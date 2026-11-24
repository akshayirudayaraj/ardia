import AppKit
import CoreImage

let args = CommandLine.arguments
guard args.count == 3, let source = NSImage(contentsOfFile: args[1]) else {
  FileHandle.standardError.write("icon: usage: icon.swift <source.icns> <out.iconset>\n".data(using: .utf8)!)
  exit(1)
}
let side = 1024
guard let best = source.representations.max(by: { $0.pixelsWide < $1.pixelsWide }),
      let cg = best.cgImage(forProposedRect: nil, context: nil, hints: nil) else { exit(1) }
let context = CIContext()
let hue = CIFilter(name: "CIHueAdjust")!
hue.setValue(CIImage(cgImage: cg), forKey: kCIInputImageKey)
hue.setValue(0.55, forKey: kCIInputAngleKey)
guard let shifted = hue.outputImage, let out = context.createCGImage(shifted, from: shifted.extent) else { exit(1) }
try FileManager.default.createDirectory(atPath: args[2], withIntermediateDirectories: true)
for (points, scale) in [(16, 1), (16, 2), (32, 1), (32, 2), (128, 1), (128, 2), (256, 1), (256, 2), (512, 1), (512, 2)] {
  let pixels = points * scale
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: pixels, pixelsHigh: pixels, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  NSGraphicsContext.current?.imageInterpolation = .high
  NSGraphicsContext.current?.cgContext.draw(out, in: CGRect(x: 0, y: 0, width: pixels, height: pixels))
  NSGraphicsContext.restoreGraphicsState()
  let name = scale == 1 ? "icon_\(points)x\(points).png" : "icon_\(points)x\(points)@2x.png"
  try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[2]).appendingPathComponent(name))
}
_ = side
