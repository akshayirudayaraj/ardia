import AppKit
import CryptoKit
import ArdiaCore
import ExpoModulesCore

public class ShellModule: Module {
  private static var quitCancelledOwner: ObjectIdentifier?

  private let lifetime = ModuleLifetime()
  private var appearanceObservation: NSKeyValueObservation?
  private var sidebarObservers: [(NotificationCenter, NSObjectProtocol)] = []
  private var flagsMonitor: Any?

  public func definition() -> ModuleDefinition {
    Name("ArdiaShell")
    Events(ShellEvents.Channel.openURLs.rawValue, ShellEvents.Channel.app.rawValue)

    OnCreate {
      _ = installTextFieldSelectAll
      _ = installViewSelectAll
      _ = installSubmenuAction
      _ = installHoverAfterWindowMoves
      _ = installInputSourceKeys
      _ = installScrollViewInsetFix
      _ = installStripWheel
      _ = installOutsidePressMonitor
      _ = installWindowMoveFallback
      _ = installCenteredResize
      FullScreenLifecycle.shared.stateOf = { ArdiaChromeWindowHost.windowIsFullScreen($0) }
      FullScreenLifecycle.shared.settledByCheck = { WindowManager.shared.recordFullScreen($0, on: $1) }
      FullScreenLifecycle.shared.start()
      self.lifetime.begin(self) {
        self.appearanceObservation?.invalidate()
        self.appearanceObservation = nil
        for (center, token) in self.sidebarObservers { center.removeObserver(token) }
        self.sidebarObservers = []
        if let monitor = self.flagsMonitor { NSEvent.removeMonitor(monitor) }
        self.flagsMonitor = nil
        if Self.quitCancelledOwner == ObjectIdentifier(self) {
          Self.quitCancelledOwner = nil
          ArdiaHost.quitCancelledHandler = nil
        }
        ShellEvents.retire(self)
      }
      self.lifetime.onMain { [weak self] in
        guard let self else { return }
        self.appearanceObservation = NSApp.observe(\.effectiveAppearance) { _, _ in
          ShellEvents.send(.app, ["type": "appearance", "dark": ShellModule.isDark])
        }
        self.observeForSidebar()
        LittleArdiaHandoff.shared.start()
        LittleArdiaHotKey.shared.start()
        ArdiaHost.quitCancelledHandler = { ShellEvents.send(.app, ["type": "quitCancelled"]) }
        Self.quitCancelledOwner = ObjectIdentifier(self)
      }
    }

    OnDestroy {
      self.lifetime.end()
      ShellEvents.detach(self)
    }

    OnStartObserving(ShellEvents.Channel.app.rawValue) { ShellEvents.attach(.app, to: self, while: self.lifetime) }

    OnStartObserving(ShellEvents.Channel.openURLs.rawValue) { ShellEvents.attach(.openURLs, to: self, while: self.lifetime) }

    AsyncFunction("setAppearance") { (mode: String) in
      NSApp.appearance = mode == "light" ? NSAppearance(named: .aqua) : mode == "dark" ? NSAppearance(named: .darkAqua) : nil
    }.runOnQueue(.main)
    AsyncFunction("isDarkAppearance") { () -> Bool in ShellModule.isDark }.runOnQueue(.main)
    Function("startDictation") {
      DispatchQueue.main.async { NSApp.sendAction(Selector(("startDictation:")), to: nil, from: nil) }
    }
    AsyncFunction("fetchBangList") { (etag: String?, promise: Promise) in
      BangListFetch.start(etag: etag) { result in
        switch result {
        case .success(let reply): promise.resolve(reply)
        case .failure(let error): promise.reject("ERR_BANG_LIST", error.localizedDescription)
        }
      }
    }
    Function("copyText") { (text: String) in
      DispatchQueue.main.async {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(text, forType: .string)
      }
    }
    Function("copyURL") { (address: String) in
      DispatchQueue.main.async {
        let board = NSPasteboard.general
        board.clearContents()
        if let url = URL(string: address), url.scheme != nil { board.writeObjects([url as NSURL]) }
        board.setString(address, forType: .string)
      }
    }
    AsyncFunction("readText") { () -> String in NSPasteboard.general.string(forType: .string) ?? "" }.runOnQueue(.main)
    Function("playSound") { (name: String) in
      DispatchQueue.main.async { NSSound(named: NSSound.Name(name))?.play() }
    }
    AsyncFunction("importArcCaptures") { (arcFolder: String, destination: String) -> [[String: Any]] in
      let fm = FileManager.default
      let source = URL(fileURLWithPath: (arcFolder as NSString).expandingTildeInPath)
      let target = URL(fileURLWithPath: (destination as NSString).expandingTildeInPath)
      guard let data = try? Data(contentsOf: source.appendingPathComponent("StorableCaptures.json")),
        let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
        let items = root["items"] as? [Any]
      else { return [] }
      try? fm.createDirectory(at: target, withIntermediateDirectories: true)
      var out: [[String: Any]] = []
      for case let item as [String: Any] in items {
        guard let id = item["id"] as? String, let created = item["createdDate"] as? Double else { continue }
        let name = Insecure.MD5.hash(data: Data(id.utf8)).map { String(format: "%02x", $0) }.joined() + ".png"
        let from = source.appendingPathComponent("Captures").appendingPathComponent(name)
        guard fm.fileExists(atPath: from.path) else { continue }
        let to = target.appendingPathComponent(name)
        if !fm.fileExists(atPath: to.path) { guard (try? fm.copyItem(at: from, to: to)) != nil else { continue } }
        out.append(["path": to.path, "title": item["text"] as? String ?? "", "url": item["url"] as? String ?? "", "at": (created + 978_307_200) * 1000])
      }
      return out
    }
    AsyncFunction("saveStitchedCapture") { (tiles: [String], offsets: [Double], name: String, copy: Bool) -> String? in
      let images = tiles.compactMap { Data(base64Encoded: $0).flatMap { NSBitmapImageRep(data: $0)?.cgImage } }
      guard !images.isEmpty, images.count == tiles.count, offsets.count == tiles.count, let first = images.first,
        let folder = capturesFolder()
      else { return nil }
      let tileHeight = Double(first.height)
      let height = Int((offsets.max() ?? 0) * tileHeight) + first.height
      guard height > 0, height <= 60_000,
        let context = CGContext(data: nil, width: first.width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)
      else { return nil }
      for (image, offset) in zip(images, offsets) {
        let top = Int(offset * tileHeight)
        context.draw(image, in: CGRect(x: 0, y: height - top - image.height, width: image.width, height: image.height))
      }
      guard let whole = context.makeImage(), let png = NSBitmapImageRep(cgImage: whole).representation(using: .png, properties: [:]) else { return nil }
      let safe = name.replacingOccurrences(of: "/", with: "-").replacingOccurrences(of: ":", with: ".")
      var file = folder.appendingPathComponent("\(safe).png")
      var n = 2
      while FileManager.default.fileExists(atPath: file.path) {
        file = folder.appendingPathComponent("\(safe) \(n).png")
        n += 1
      }
      do { try png.write(to: file, options: .atomic) } catch { return nil }
      if copy {
        let board = NSPasteboard.general
        board.clearContents()
        board.declareTypes([.png], owner: nil)
        board.setData(png, forType: .png)
      }
      return file.path
    }.runOnQueue(.main)
    AsyncFunction("saveCapture") { (dataURL: String, name: String, copy: Bool, crop: [Double], portrait: String) -> String? in
      let encoded = dataURL.hasPrefix("data:") ? dataURL.firstIndex(of: ",").map { String(dataURL[dataURL.index(after: $0)...]) } : dataURL
      guard let encoded, let raw = Data(base64Encoded: encoded), let whole = NSBitmapImageRep(data: raw) else { return nil }
      var bitmap = whole
      if crop.count == 4, let image = whole.cgImage {
        let w = Double(image.width), h = Double(image.height)
        let rect = CGRect(x: crop[0] * w, y: crop[1] * h, width: crop[2] * w, height: crop[3] * h).integral
        if let part = image.cropping(to: rect) { bitmap = NSBitmapImageRep(cgImage: part) }
      }
      if !portrait.isEmpty, let shot = bitmap.cgImage {
        let w = shot.width, h = shot.height
        let margin = max(48, min(w, h) / 10)
        let radius = CGFloat(max(12, min(w, h) / 40))
        let hex = UInt32(portrait.dropFirst(), radix: 16) ?? 0x8855CC
        let accent = CGColor(red: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255, blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
        let space = CGColorSpaceCreateDeviceRGB()
        if let context = CGContext(data: nil, width: w + 2 * margin, height: h + 2 * margin, bitsPerComponent: 8, bytesPerRow: 0, space: space, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue),
          let soft = accent.copy(alpha: 0.55),
          let gradient = CGGradient(colorsSpace: space, colors: [accent, soft, CGColor(red: 1, green: 1, blue: 1, alpha: 1)] as CFArray, locations: [0, 0.6, 1])
        {
          context.drawLinearGradient(gradient, start: CGPoint(x: 0, y: CGFloat(h + 2 * margin)), end: CGPoint(x: CGFloat(w + 2 * margin), y: 0), options: [])
          let frame = CGRect(x: margin, y: margin, width: w, height: h)
          let card = CGPath(roundedRect: frame, cornerWidth: radius, cornerHeight: radius, transform: nil)
          context.saveGState()
          context.setShadow(offset: CGSize(width: 0, height: -CGFloat(margin) / 6), blur: CGFloat(margin) / 2, color: CGColor(red: 0, green: 0, blue: 0, alpha: 0.35))
          context.addPath(card)
          context.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
          context.fillPath()
          context.restoreGState()
          context.addPath(card)
          context.clip()
          context.draw(shot, in: frame)
          if let framed = context.makeImage() { bitmap = NSBitmapImageRep(cgImage: framed) }
        }
      }
      guard let png = bitmap.representation(using: .png, properties: [:]), !png.isEmpty else { return nil }
      if name.isEmpty {
        let board = NSPasteboard.general
        board.clearContents()
        board.declareTypes([.png, .tiff], owner: nil)
        board.setData(png, forType: .png)
        if let tiff = bitmap.tiffRepresentation { board.setData(tiff, forType: .tiff) }
        return ""
      }
      guard let folder = capturesFolder() else { return nil }
      let safe = name.replacingOccurrences(of: "/", with: "-").replacingOccurrences(of: ":", with: ".")
      var file = folder.appendingPathComponent("\(safe).png")
      var n = 2
      while FileManager.default.fileExists(atPath: file.path) {
        file = folder.appendingPathComponent("\(safe) \(n).png")
        n += 1
      }
      do { try png.write(to: file, options: .atomic) } catch { return nil }
      if copy {
        let board = NSPasteboard.general
        board.clearContents()
        board.declareTypes([.png, .tiff], owner: nil)
        board.setData(png, forType: .png)
        if let tiff = bitmap.tiffRepresentation { board.setData(tiff, forType: .tiff) }
      }
      return file.path
    }.runOnQueue(.main)
  }

  private func observeForSidebar() {
    let emit: (String) -> Void = { ShellEvents.send(.app, ["type": $0]) }
    let quiet = { NSApp.modalWindow == nil && !NSApp.windows.contains { $0.attachedSheet != nil || $0.isSheet && $0.isVisible } }
    let workspace = NotificationCenter.default
    sidebarObservers.append((workspace, workspace.addObserver(forName: NSApplication.didResignActiveNotification, object: nil, queue: .main) { _ in
      if quiet() { emit("resignActive") }
    }))
    let distributed = DistributedNotificationCenter.default()
    sidebarObservers.append((distributed, distributed.addObserver(forName: .init("com.apple.screenIsLocked"), object: nil, queue: .main) { _ in
      emit("lockedOrAsleep")
      if quiet() { emit("screenLocked") }
    }))
    let session = NSWorkspace.shared.notificationCenter
    for name in [NSWorkspace.willSleepNotification, NSWorkspace.screensDidSleepNotification, NSWorkspace.sessionDidResignActiveNotification] {
      sidebarObservers.append((session, session.addObserver(forName: name, object: nil, queue: .main) { _ in emit("lockedOrAsleep") }))
    }
    flagsMonitor = NSEvent.addLocalMonitorForEvents(matching: .flagsChanged) { event in
      if SwitcherHold.released(by: event.modifierFlags) { emit("switcherReleased") }
      if let held = CaptureHold.changed(by: event.modifierFlags) { ShellEvents.send(.app, ["type": "captureHold", "held": held]) }
      return event
    }
  }

  static var isDark: Bool {
    NSApp.effectiveAppearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
  }
}

private func capturesFolder() -> URL? {
  guard let pictures = FileManager.default.urls(for: .picturesDirectory, in: .userDomainMask).first else { return nil }
  let folder = pictures.appendingPathComponent("Arc Captures", isDirectory: true)
  do { try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true) } catch { return nil }
  return folder
}
