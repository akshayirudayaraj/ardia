# Arc feature parity

Arc = `/Applications/Arc.app`, version 1.174.1. Arc stops on 2026-12-22 (the binary has the string "Arc is sunsetting on December 22, 2026").
Ardia = the `arc-mode` working tree on 2026-11-22.

This list is a checklist for the work to make Ardia a full Arc clone. It uses Arc's behavior and names as a specification. It does not copy Arc's assets.

## Changes on the `arc-mode` branch

We made these changes after the first list. The base is upstream `main` of 2026-11-23.

- Commands mode: Tab in the empty command bar shows all the commands. The list moves with the selection.
- The command bar has 16 more commands that Ardia had only in menus.
- The command bar has Expand All Folders, Collapse All Folders, Clear Cookies and Refresh, and View Archive.
- Split view holds a maximum of 4 panes.
- The Archive page (`ardia://archive`) shows closed tabs and cleaned tabs. It has a search field, a filter, and a restore action.
- The preset `extras/arc-mode/config.json` sets the Arc layout and makes ⌘D the shortcut for Move to Pinned.
- The command bar has Focus Split View Pane 1 to 4, Reveal Current Tab in Sidebar, and Reset All Pinned Tabs.
- Capture (⇧⌘2, File › Capture) lets you select a part of the page or the whole page. It saves the picture to `~/Pictures/Arc Captures` and copies the picture.
- Boosts: `ardia://boosts` sets the text size, the font, CSS and JavaScript for a site.
- The sidebar has a Library button, a plus menu and a space header. The settings are `sidebarFooterButtons` and `sidebarSpaceHeader`.
- The Library page (`ardia://library`) has the Archive, Downloads, Media, Spaces, Boosts, Notes and Easels sections.
- Easels: `ardia://easels` keeps boards of text cards and captures.
- Use Arc Layout in the command bar sets the Arc settings and the ⌘D shortcut in one step. Settings › Profiles has switches for the space header and the footer buttons.
- Capture Full Page takes the full length of a page.
- The Portrait switch in the Capture bar puts the picture on a background in the profile color.
- The setting `pageThemeColors` gives pages the `--arc-palette` variables of Arc.
- Turn This Space into a Folder in the command bar moves the tabs of a space into a folder in a different space.
- A notice shows when a second ad blocker is on. The setting `soundEffects` plays a sound when a Capture is saved.
- ⌥⌘G opens the command bar in the ChatGPT scope. Show Space Header and Hide Space Header are commands. Easels have boxes.
- The hover card of a tab can show a picture of its page. The Read view of a note shows bold, italic, code and links. You can draw lines on an Easel.
- ⌃⇧1 to ⌃⇧4 focus a pane of a split view. In the Arc layout, ⇧⌘D shows or hides the toolbar.
- Site Controls has a Capture tile. The Archive has a filter for little windows. A notice shows when a tab moves to a different space.
- AppleScript has `stop`, `select` and the tab property `location`.
- An `arc://` address opens the `ardia://` page of the same name.
- ⇧Return in the command bar opens the first result of a search (`instantLinks`). ⌥⇧Return opens a result in a little window.
- The bar has Manage Spaces, Edit Theme Color, Replace Pin with Current Page, Join Next Video Conference, Capture in Portrait Mode, Manage Passwords, Air Traffic Control and Copy Current URL as Quote.
- A pinned tab can show its title without the name of the site (`tidyPinnedTitles`).
- The centered command bar can have the look of Arc (`arcCommandBar`). We measured the bar of Arc 1.x in a window of 1728 by 1084 points: 764 points wide, in the middle of the window, 34% down, rows of 46 points.
- With the look of Arc, the field row shows "Search *site* Tab" or an info button. Site search has a purple chip and a purple selection. Command rows show their keys in a chip. ⌘L on a page shows the page and the recent pages.
- With the look of Arc, Tab in the empty bar shows an Actions chip in the color of the space. Escape in a search scope empties the bar. A tab in a different space shows the name of that space.
- With the footer buttons of Arc, the space switcher shows with one space, so that you can set the icon of that space. The Arc layout sets the large sidebar text. The space header has the dim color of Arc.
- We read the menu bar of Arc with the accessibility API. The Arc layout now has the keys of Arc for New Easel (⌃⇧E), Open Library (⇧⌘L) and Save Page As (⇧⌘S). The menu bar has Library, Archive, New Easel, New Note and Capture Full Page.
- Notes have a Read view with to-do boxes. Boosts have color buttons. The Library lists the tabs of each space with a Move button.
- `extras/arc-mode/install.sh` installs the build as `Arc Clone.app` with its own data folder. If Arc is installed, the script makes the icon from the icon of that Arc with a different hue. The icon is not in the repository.
- Library, Archive, New Note, New Easel, Capture Full Page and Focus Split View Pane 1 to 4 are commands that can have keys in Settings › Shortcuts.
- Import Arc Captures in the command bar brings the capture pictures of Arc into the Media section.
- A drag on a page with ⇧⌘ held makes a Capture of that part (`captureDrag`). The Capture bar does not show.
- The Arc layout sets `batterySaverWhen` to `never`. Battery saver decreased the frame rate of pages to 30 when the Mac was in Low Power Mode. The swipe between spaces now moves the same distance as the fingers, and its spring is faster.
- We measured the command bar of Arc in window captures and set the same sizes: width 766, border 1, field 64, rows 46, title 14, hint 13, the info button and the arrow box. The position of each edge is the same to 1 point.
- `sidebarTextSize` has the value `arc`: titles 14 medium, rows 36 with a gap of 5, icons 16, and a selected row with a light fill and no rim. The Arc layout uses it and sets `selectedTabGlow` to `off`.
- The Arc layout now puts the address in the toolbar (`addressBar: toolbar`). With `centredAddress`, the toolbar shows a link icon and the name of the site in its middle. In the Arc look the toolbar is 32 points high, Back and Forward are arrows, the field buttons always show, the frame around the page is 10 points and the sidebar is 211 points wide. Top Apps tiles are 47 points high and always have a fill.
- In the Arc look, a pinned row shows the host of the page below its title when Tidy Pinned Titles removed the site name from the title. The host text is 12 points, medium. We saw this in Arc only for Google Docs pages. We do not know the full rule of Arc.
- In the Arc look, the line below the pinned rows is solid and its band is 30 points high. The gap between the Top Apps tiles is 8 points. The tiles start 44 points below the top of the sidebar.
- With `centredAddress`, the right side of the toolbar shows only Site Controls and Split View, in that order, 36 points apart. The Bookmark button and the Reader button do not show there.
- The arrow in the rows of the command bar is bold and the hint text is semibold, as in Arc.
- New commands: Copy URL as Quote (⌃⇧⌘C) copies a link to the selected text, or the URL of the page if there is no selection. Blank Window (⌃⌘N in the Arc layout) opens a new window. It is the same as New Window: Ardia has no window without the sidebar of the space.
- In the Arc look, the toolbar icons have a dim tint (36% of the text color) and the link icon in the middle is larger, as in Arc.
- Arc look: the Actions chip and the site search chip in the command bar have the position, the width and the glow of the chip in Arc.
- The sidebar does not show the space name at the top when the list shows the space name.
- In the centered toolbar, the URL field has no fill until the pointer is on it.
- When a page sets a `theme-color` for the dark scheme and draws a light page, the toolbar uses the color of the page.
- A capture goes to `~/Pictures/Arc Captures`, not to Downloads.
- A capture from a drag with ⇧⌘ held goes to the clipboard only. The browser does not save a file and does not add the capture to the Media section.
- The setting `incognitoWindows` removes Incognito windows when it is off. The Arc layout sets it to off. The command, the menu items, the shortcut and AppleScript then open no Incognito window.
- The Arc layout gives ⌃Tab and ⌃⇧Tab to the tab switcher. The setting `shortTabSwitcher` shows the five tabs that you used last. The Arc layout sets it to on.
- The Spaces section of the Library has a search field. It finds a space by its name and a tab by its title.
- A built-in page (Library, Archive, Downloads and the others) shows its name in the toolbar of Arc, not its `ardia://` address. Its tab and its row in the command bar show a symbol for the page.
- The command bar of Arc does not show a page a second time when a Switch to Tab row has the same address. In the dark theme, the selected row shows the site icon without the white tile.
- With the footer buttons of Arc, the Downloads list opens above the footer, and the Archive command opens the Archive section of the Library. The tab switcher of Arc does not show an empty tab. The hover card of a built-in page shows no address line.
- The Media section of the Library has a title and a search field. The command bar of Arc does not show the same site a second time.
- With the footer buttons of Arc, the Library tab closes when you go to a different tab, as the Library of Arc does. The Archive does not record it. A Library tab that is pinned or in a split view stays.
- With the space name in the sidebar, an empty space shows the divider line below its name.
- The File menu does not show New Incognito Window when `incognitoWindows` is off. The Capture bar closes when the command bar opens. Search Tabs shows no address for a built-in page.
- In a split view, the toolbar and the tab list of an empty pane show the name of a built-in page. The buttons in the header of a page do not go across the search field in a narrow pane.
- Separate from Pinned Tab is a command in the bar. The Archive has an All Spaces switch.
- Adjust Tab Volume in the command bar sets how loud a page plays.
- Notes: `ardia://notes` keeps plain text notes.
- The command bar has Copy Spaces and Tabs as Markdown, and Close Little Windows.
- A Boost can set Dark, Sepia or Grayscale colors.

We did a test of each change in a hidden instance. We also looked at window snapshots of the pages and the sidebar. We sent the ⇧⌘2 key and clicks to the Capture bar, the Library button and an Archive row, and each one did its work. We also sent drags: a drag moved an Easel card, a drag of its corner changed its size, and a drag in the Capture layer saved that part of the page. With the `appMenu` test mode we read the menus that the app made: the plus menu had its eight items and New Note made a note, Turn This Space into a Folder moved the tabs into a folder in the other space, Adjust Tab Volume set a video to 25 percent, and a click on the space name opened the profiles menu.

To install the build as an app of its own, run `extras/arc-mode/install.sh`. The script makes `Arc Clone.app` with its own data folder, so the data of an official Ardia stays as it is. We did a test of the script in a temporary folder: the app started and used its own data folder.

Known problems:

- A test instance has its own clipboard. Thus we did not see the picture of a Capture on the system clipboard.

## How we made this list

- Arc side: a `strings` dump of the Arc binary, the `ARC_<Feature>.bundle` names in `Contents/Resources`, and `Arc.sdef`. Swift stores short strings (15 bytes or less) inline, so short menu titles are not in the dump. For those items the evidence is "from memory".
- Ardia side: `docs/dia-feature-parity.md` (cited as "parity §N"), `settings.ts`, `commandCatalog.ts`, `barActions.ts`, `organizeActions.ts`, and a `grep` of `apps/browser/src`.
- We did not build or start an app. We did not do a test of a feature in a window.

Evidence column:

- **bin** = a string in the Arc binary. The quoted text is the string.
- **bundle** = a resource bundle in Arc.app.
- **sdef** = Arc's AppleScript dictionary.
- **from memory** = known from use of Arc, not found in the binary.

Status column:

- **Has** = Ardia does this by default.
- **Has behind a setting: `name`** = Ardia does this when you change the setting.
- **Partial** = Ardia does a part. The cell tells you the difference.
- **Missing** = no code found in Ardia.
- **Unknown** = we did not make sure of Ardia's side.

A status of "Has" comes from the parity document or from the source, not from a test in a window.

## The Arc setup for Ardia

These settings give Arc's layout. Use Arc Layout in the command bar sets them together. The file `extras/arc-mode/config.json` has the same values for a config folder.

| Setting | Arc value | Default |
|---|---|---|
| `addressBar` | `sidebar` | `toolbar` |
| `newTabOpens` | `commandBar` | `page` |
| `commandBarPlacement` | `centred` | `field` |
| `newTabPosition` | `top` or `bottom` (Arc has no "next to current") | `bottom` |
| `shareTabsAcrossWindows` | `true` | `false` |
| `undoReopensClosedTab` | `true` | `false` |
| `balancedTopApps` | `true` | `false` |
| `cleanUpInactiveTabsAfterMinutes` | `720` (Arc's default is 12 hours) | `null` |
| `playingNowAcrossProfiles` | `true` | `false` |
| `peekModifier` | `shift` | `shift` |
| `peekLinksToOtherSites` | `true` | `true` |
| `openLinksInLittleArdia` | `true` | `true` |
| `tidyTabs` | `true` (Arc Max only) | `false` |
| Shortcut: Move to Pinned | `⌘D` | `⌥⇧⌘D` |
| Shortcut: Tab Switcher | `⌃Tab` (Settings › Appearance › Switching tabs) | Next Tab |

## 1. Window & sidebar

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Vertical sidebar with the tabs | bin: `Arc/SidebarViewController.swift` | Has | parity §4. |
| Address bar in the sidebar, no toolbar above the page | bin: "Search or Enter URL" | Has behind a setting: `addressBar: "sidebar"` | parity §4. |
| Show or hide the toolbar (⇧⌘D) | bin: "Shows or hides the toolbar at the top of your window." | Has | The Arc layout gives ⇧⌘D to Show Address Bar in Sidebar. The key moves the address bar between the sidebar and a toolbar. Bookmark All Tabs has no key in the Arc layout. |
| Show or hide the sidebar (⌘S) | bin: "Shows or hides your Sidebar from the left edge of your window." | Has | `toggleSidebar`. A page that uses ⌘S gets the first press. |
| Hidden sidebar shows when the pointer is at the window edge | from memory | Has | parity §4, "Peek sidebar on hover". |
| Sidebar on the right | from memory (Arc setting "Sidebar position") | Has behind a setting: `sidebarSide: "right"` | parity §4. |
| Change the sidebar width, double-click to reset | from memory | Has | parity §4. |
| Window buttons are in the sidebar | from memory | Has | parity §1. |
| Move the window from the empty sidebar and the page margins | bin: "Allow window dragging from the top of webpages" | Partial: Ardia moves the window from the sidebar, the margins and the top strip. It has no switch for a drag from the top of a web page. | parity §1. |
| Back, forward and reload buttons in the sidebar header | from memory | Has | With `addressBar: "sidebar"`. |
| Reload button menu: Force refresh, Clear Cookies and Refresh | bin: "Force refresh page", "Clear Cookies and Refresh" | Has | The reload button menu has Clear Cookies and Site Data. The bar has Clear Cookies and Refresh. |
| Favorites grid at the top (Top Apps) | bundle: `ARC_AppTray`; bin: "Drag to add Favorites" | Has | Ardia name: Top Apps. |
| Favorites rows become larger tiles when the sidebar is wide | from memory | Has behind a setting: `balancedTopApps` | parity §2. |
| Favorites stay the same in all spaces of one profile | from memory | Has behind a setting: Share Top Apps (per profile) | parity §5. The profiles must share data. |
| Pinned section for each space | bin: "Move to Pinned in " | Has | Pinned rows, parity §4. |
| Fold the pinned section | bin: "Collapse Pinned Tabs", "Expand Pinned Tabs" | Has | parity §4. |
| Today section (unpinned tabs) below a line | bin: "Move to Today in ", "Clear Today tabs" | Has | Ardia has no "Today" label. |
| Clear button on the line | bin: "Clear unselected Today tabs", "MenuItem title to clear unpinned tabs" | Has | `showClearButton`, ⇧⌘K. |
| New Tab row in the sidebar | bundle: `ARC_SidebarPlusButton` | Has | `newTabButtonPosition`. |
| Plus menu: New Folder, New Space, New Easel, New Note, New Split View | bundle: `ARC_SidebarPlusButton`, `ARC_SpaceCreation`; bin: "Space creation dock item" | Has behind a setting: `sidebarFooterButtons` | The menu has New Tab, New Folder, New Split View, New Little Window, New Note, New Easel, New Boost and New Space. |
| Space switcher icons at the bottom of the sidebar | bin: "Drag to Reorder Space" | Has | parity §5. `showProfileDots`. |
| Library button at the bottom of the sidebar | bin: `LibraryData`; "Saved to Library" | Has behind a setting: `sidebarFooterButtons` | The button opens `ardia://library`. |
| Space header (name and icon above the pinned tabs), show or hide | bin: "Show Space Header", "Hide Space Header" | Has behind a setting: `sidebarSpaceHeader` | The header shows the icon and the name below the Top Apps. Show Space Header and Hide Space Header are commands in the bar. |
| Reveal the current tab in the sidebar | bin: "Reveals the current tab in your Sidebar." | Has | Reveal Current Tab in Sidebar is a command in the bar. It has no key. |
| Sidebar banners (update is ready, sign in again) | bundle: `ARC_SidebarBanner` | Partial: Ardia has notice cards for clean-up and updates. | Not compared one by one. |
| Website color in the window chrome | from memory | Has | `extendWebsiteColor`. |
| Full screen like Arc (no window buttons at rest) | from memory | Has | parity §1. |
| Keep Window on Top | bin: "Keep Window on Top" | Has | Window menu. |
| Merge All Windows | from memory | Has | parity §1. |
| The last window comes back from the Dock | from memory | Has | parity §1. |
| Battery Saver notices | bin: "Battery Saver Mode Activated" | Has | parity §1. |
| Sad tab page and reload | bundle: `ARC_SadTab` | Has | parity §1. |
| Sound effects | bundle: `ARC_SoundEffects`; bin: "Play Arc sound effects" | Partial: the setting `soundEffects` plays a system sound when a Capture is saved. | Ardia does not use the sounds of Arc. Other actions have no sound. |
| Loading indicator with a glow | bundle: `ARC_GlowProgressLoadingIndicator` | Has | Glow in the address field, parity §8. |

## 2. Spaces & profiles

Ardia has no object with the name "space". An Ardia profile is an Arc space. Profiles that share one set of browser data are Arc spaces on one Arc profile.

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Spaces: each has its own pinned tabs and Today tabs | sdef: class `space` | Has | As profiles. |
| Swipe with two fingers on the sidebar to change space | bin: "Slides to the next Space in your Sidebar." | Has | parity §5. |
| Next and previous space (⌥⌘→ / ⌥⌘←) | bin: same strings | Has | `nextProfile`, `previousProfile`. |
| Go to space 1–9 (⌃1–⌃9) | bin: "Jumps over to your %@ Space without needing to swipe." | Has | `switchProfile`. |
| New Space | bundle: `ARC_SpaceCreation`; bin: "Creates a new Space " | Has | New Profile… |
| Rename a space, change its icon | bin: "Change Space Icon" | Has | Icon picker, parity §5. |
| Space theme: 1 to 3 colors, intensity, noise, light or dark | bundle: `ARC_SpaceStyleEditor`, `ARC_WindowThemeUI`; bin: "Edit Theme Color", "Cycle noise texture" | Has | parity §21. The editor is in Settings and on the New Tab page, not in a popover on the sidebar. |
| Change the order of spaces by a drag in the switcher | bin: "Drag to Reorder Space" | Has | parity §5. |
| Delete a space | bin: "Menu item to delete a space from the sidebar" | Has | Delete a profile. This also deletes its data if no other profile shares it. |
| Manage Spaces (Space Manager: all spaces side by side) | bin: "Opens the Space Manager, where you can rearrange your Spaces, folders, tabs, and more." | Partial: the Spaces section of the Library lists each space with its tabs. A button moves a tab to a different space. You can go to a space or make a new one. | The spaces are in a list, not side by side. You cannot move a tab with a drag there. |
| Move a tab to a different space | bin: "Move to Today in ", " and switch there" | Has | Move Tab to Profile. The page loads again if the data is not shared. |
| Drag a tab to a different space | from memory | Has | parity §2, 2026-11-19. |
| Turn a space into a folder | bin: "Menu Item title to turn a space into a folder", "Space turned into folder" | Partial: Turn This Space into a Folder in the bar moves the tabs of the space into a folder in a different space. | The command does not delete the empty space. |
| Share a space as a link | bin: "Title for the 'Share' menuItem in the Space Context Menu." | Missing | Needs The Browser Company's servers. |
| Profiles: separate cookies, logins, history, extensions | bundle: `ARC_ProfilesUI`; bin: "Profiles make your Spaces truly separate " | Has | parity §5. |
| Assign a profile to a space | bin: "Which Spaces should use this Profile?", "Edit Space profile" | Partial: Ardia sets shared data when it makes a profile. | We did not find a way to change the data owner of a profile that exists. Not verified. |
| Each profile has its own search engine, download folder and archive time | bin: "Manage your default search engine, Auto-Archive, and downloads in Profile Settings." | Partial: the download folder is per profile. The search engine and the clean-up time are global. | `searchEngine`, `cleanUpInactiveTabsAfterMinutes`. |
| Delete profiles that have no space | bin: "Delete unused Profiles" | Has | Delete a profile. |
| Incognito window | bin: "New Incognito Window" | Has | ⇧⌘N. |
| Windows of one space show the same tabs | from memory | Has behind a setting: `shareTabsAcrossWindows` | The parity row is 🧪 (not checked in an instance). |
| New window opens in the same space | from memory | Has | |

## 3. Tabs, pins & folders

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Pinned tabs keep their URL | bin: "Back to Pinned URL" | Has | parity §2. |
| A pinned tab away from its URL shows "/" and the new title | from memory | Has | parity §2. |
| Reset a pinned tab (click the icon, or ⌘↩) | bin: "Reset tab to original URL." | Has | `returnToPinnedUrl`. |
| Reset all pinned tabs in the space | bin: "Resets all your pinned tabs in the current Space." | Has | Reset All Pinned Tabs is a command in the bar. |
| Separate from Pinned Tab (⌘-hover the icon) | bin: "Separate From Pinned Tab" | Partial: Separate from Pinned Tab is a command in the bar. It opens the page in a new tab and sets the pinned tab back to its URL. | There is no ⌘-hover on the icon. |
| Replace Pin with Current Page | bin: "Replace Pinned URL with Current" | Replace Pin with Current Page | Has |
| Edit the pinned URL | bin: "Edit the pinned URL" | Has | Edit Pinned Page… |
| ⌘W on a pinned tab closes the page and keeps the pin | bin: "Close and Keep Pinned" | Has | parity §2. |
| Close a pin that is not loaded removes it | bin: "Archive this tab" | Has | With an Undo notice. |
| Pin or unpin with ⌘D | bin: "Adds or removes the current tab from the pinned section of your Sidebar." | Has behind a setting: Use Arc Layout | Use Arc Layout gives ⌘D to Move to Pinned. |
| Add to and remove from Favorites | bin: "Move to Top Apps", "Remove from Top Apps" | Has | `togglePin`. |
| Folders in the pinned section, with folders in folders | bin: "Create New Folder", "New Folder with " | Has | Ardia name: pinned groups. |
| New Folder from Selection | bin: "New Folder from Selection" | Has | New Group with N Tabs (⌃⌘N). |
| A closed folder shows its open tabs | from memory | Has | parity §3. |
| Hover a closed folder to see its tabs | from memory | Has | parity §3, "Peek group". |
| Expand All Folders, Collapse All Folders | bin: "Expand all folders in your current space." | Has | Commands in the bar. |
| Archive a folder | bin: "Tooltip for the button to archive a folder." | Has | Close Group puts the folder in the Archive as one entry. A click restores the folder with its tabs. |
| Folder icon and name | bin: "Reset Name and Icon" | Has | |
| Share a folder as a link | bundle: `ARC_SharableObjectsFeature`; bin: "Copied Folder URL", "Default title for a shared folder." | Partial: Ardia shares a folder through iCloud Drive. It makes no web link. | `docs/shared-folders.md`. Arc's links need The Browser Company's servers. |
| Live Folders (GitHub pull requests and others) | bin: "Live Folder Created", "Automatic Live Folders" | Has | parity §3. You supply a token. |
| Drag to change the order, into folders and between sections | from memory | Has | parity §2. |
| Drag a tab onto a tab to make a split | from memory | Has | parity §2. |
| Select many tabs (⌘-click, ⇧-click) | from memory | Has | |
| Rename a tab (double-click) | bin: "Double-click to rename" | Has | |
| Change a tab icon | from memory | Has | |
| Copy Link, Copy Link as Markdown, Copy All Links as Markdown | bin: "Copy links as Markdown", "Copy All Links as Markdown" | Has | parity §2. |
| Duplicate a tab | bin: "Duplicates selected tabs." | Has | |
| Mute a tab, sound indicator | bin: "Context menu action to mute the selected tab" | Has | |
| Archive Other Tabs, Archive Tabs Above, Archive Tabs Below | bin: "Archive Tabs Below", "Archive Other Tabs" | Has | Close Other Tabs, Above, Below. They go to Recently Closed. |
| Auto-archive tabs after 12 hours, 24 hours, 7 days or 30 days | bin: "Archive tabs after", "Auto archived %d tabs" | Has behind a setting: `cleanUpInactiveTabsAfterMinutes` | Arc default: 12 hours. Ardia default: off. |
| Tabs that play media are not archived | from memory | Has | parity §2. |
| Tab switcher on ⌃Tab (recent tabs, with pictures) | bin: "Opens the tab switcher, where you can cycle through recent tabs " | Has | The Arc layout gives ⌃Tab to the switcher. The setting `shortTabSwitcher` shows the five tabs that you used last. Without the Arc layout, the default is Next Tab. |
| Next and previous tab (⌥⌘↓ / ⌥⌘↑) | bin: "Jumps to the next tab in your Sidebar." | Has | |
| Go to sidebar item 1–9 (⌘1–⌘9) | bin: "Go to Sidebar Item 9" | Has | |
| Setting: include Favorites in ⌘1–⌘9 | bin: "Include Favorites in ordering." | Has | The setting `numberKeysSkipTopApps` leaves the Top Apps out. Settings › Profiles has the switch. |
| Reopen the last closed tab (⇧⌘T) | bin: "Reopens the most recently closed tab." | Has | |
| ⌘Z reopens a closed tab | bin: "Copy for Command Z keys in undo shortcut" | Has behind a setting: `undoReopensClosedTab` | |
| Back at the start of history closes a tab that a link opened | from memory | Has | parity §8. |
| Tab badges for unread items | bin: `HomeBadging`, "WhatsAppBadgeRed" | Has behind a setting: `showUnreadCounts` | Off by default. |
| Hover card on a tab (title and URL) | bin: "Arc.HoverHint" | Has | `showTabHoverMenu`. |
| Hover previews for Gmail, Calendar, Notion, Figma, Linear, GitHub, Outlook | bin: "Previews Settings", "Recent pages on Linear, Notion, and Figma", "Sign in to your Email to see messages at a glance." | Partial: the setting `hoverCardPreview` shows the last picture of the page in the hover card of a tab. Ardia also has the calendar preview and live folders. It has no list of mail, Notion, Figma or Linear items. | Arc got those lists through its connections to each service. |
| Sign-in code from Gmail is copied automatically | bin: "Auth code for %@ copied to clipboard" | Partial: a plugin can offer a verification code in a prompt on the page. Ardia does not read Gmail. | Arc got the code through its Gmail connection. |
| Next-meeting countdown and Join button on the calendar tab | bin: "Show Time to Next Meeting", "Open meeting link for your next event." | Has | parity §11. |
| Haptic feedback on reorder | bin: "Haptic feedback when reordering tabs" | Has | `tabReorderHaptics`. |
| Tidy button for unpinned tabs | bin: "Button Title; Tidy unpinned tabs in this space" | Has behind a setting: `tidyTabs` | Rule-based. Arc uses AI. |
| Bookmarks | from memory (Arc has no bookmarks UI) | Has | Ardia has more. `showBookmarks: false` hides them. |

## 4. Command bar

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| ⌘T opens a bar in the center of the window, over the page | bundle: `ARC_CommandBar`; bin: "Open the Command Bar to create a new tab" | Has behind a setting: `newTabOpens: "commandBar"` | parity §7. |
| ⌘L opens the bar with the current URL | bundle: `ARC_URLInputter` | Has behind a setting: `commandBarPlacement: "centred"` | Default opens at the field. |
| The empty bar shows open tabs, most recent first | bin: "Switch to a Recent Tab" | Has | parity §7. |
| Suggestions: history, open tabs, search, bookmarks, calculator | bin: "Chromium: History", "Chromium: Search Calculator Answer" | Has | parity §7. |
| Inline completion of a URL | from memory | Has | |
| Site Search with Tab or Space | bin: "Hint for using the Tab key to enter Site Search", "Space or Tab" | Has | With a color pulse like Arc. |
| Change or remove a Site Search | bin: "Change Site Search" | Has | Custom search engines with keywords. |
| Delete a suggestion | bin: "Delete Suggestion" | Has | "removable rows", parity §7. |
| Commands in the bar | bin: "title for scoped search of browser actions in Arc" | Has | See "Command-bar commands" below. |
| A mode that shows only commands | bin: `scopedSearchType` | Has | Tab in the empty bar. The list shows 12 rows and moves with the selection. |
| ⌥↩ opens the result in a split | from memory | Has | parity §7. |
| ⇧↩ opens the result in a new window | bin: "Open %@ in a new window" | Has | |
| Result opens in Little Arc | bin: "Open %@ in Little Arc" | Has | ⌥⇧Return on a bar result opens it in a little window. Open This Page in a Little Window is in the bar. The key of Arc is not known. |
| New document commands (Google Docs, Sheets, Notion and others) | bin: "New Document Created", "Default Document App" | Partial: Ardia has 17 `*.new` shortcuts. It has no "Default Document App" setting. | |
| Extensions in the bar | bin: `webContentExtension:` | Has | The parity row is 🧪. |
| ChatGPT in the bar (type "ChatGPT", then Tab) | bin: "ChatGPT in the Command Bar" | Has | ChatGPT is a search engine with Tab-to-search, and ⌥⌘G opens the bar in the ChatGPT scope. |
| Ranking uses site engagement and recent tabs | bin: `siteEngagementScore`, `veryRecentTabOrDocumentBoost` | Partial: Ardia uses frecency. | Not compared in detail. |
| Bangs (`!gh`) | — | Has | An Ardia extra. |

## 5. Split view

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Split view side by side | bin: "View multiple websites side-by-side" | Has | |
| A maximum of 4 panes | bin: "Jumps to the fourth Split View page in your current window." | Has | An Arc split of 4 imports as one split. |
| Add a pane (⌃⇧=) | bin: "Adds a new page to your current Split View." | Has | `openSplitPane`. |
| Horizontal and vertical layout, convert between them | bin: "Convert to Horizontal Split View", "Add Bottom Split" | Has | |
| Close a pane | bin: "Closes the Split View page that" | Has | |
| Separate a page from the split, Separate All Tabs | bin: "Separate Page from Split View.", "Separate All Tabs" | Has | |
| Focus pane 1, 2, 3, 4 by key | bin: "Jumps to the first Split View page in your current window." | Has | ⌃⇧1 to ⌃⇧4 focus pane 1 to 4. The keys come from a published list of Arc 1.96 shortcuts. You can change them in Settings › Shortcuts. |
| Focus next and previous pane | bin: "Jumps to the next Split View page in your current window." | Has | ⌃⇧] and ⌃⇧[. |
| Open a link in a split (context menu, modifier click) | bin: "Open in Split View" | Has | ⌥⇧-click. |
| One sidebar row for one split | bin: "Split View Context Menu" | Has | |
| Pin a split | from memory | Has | |
| Drag the divider to change the size | from memory | Has | Double-click makes the panes equal. |
| Split view title field | bin: "Split view title text field placeholder" | Unknown | We did not find a name field for a split row. |
| Share a split view as a link | bin: "Share Split View", "Shared Split View" | Missing | Needs The Browser Company's servers. |

## 6. Little Arc & Peek

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Little Arc window (⌥⌘N) | bundle: `ARC_LittleBrowser`; bin: "Open Little Arc window for quick searches." | Has | Ardia name: Little Ardia. |
| Links from other apps open in Little Arc | bin: "Links from other apps open in Little Arc" | Has | `openLinksInLittleArdia`. |
| "Open In" menu to select a space (⌘O) | bin: "Presents the Little Arc ", "Opens your current Little Arc tab in the Space of your choosing." | Has | Profile button and ⌘O. |
| Move to main window | bin: "Move to main window" | Has | ⌘O keeps the live page. |
| Little Arc shortcut from other apps | bin: "Open Little Arc when I press " | Has behind a setting: `littleArdiaShortcutFromAnyApp` | |
| Open Little Arc when you click a link with a modifier | bin: "Open Little Arc when clicking on links with " | Partial: Ardia sends new-tab links to Little Ardia with `newTabLinksOpenIn: "littleArdia"`. It has no modifier key for this. | |
| Archive Little Arcs after a time | bin: "Archive Little Arcs after:" | Has behind a setting: `archiveLittleWindowsAfterMinutes` | A little window that you did not touch for the set time closes. Its page goes to the Archive. Use Arc Layout sets 12 hours. There is no row in Settings. |
| Show Little Arc Windows, Close Little Arc Windows (Dock menu) | bin: "Makes all Little Arc windows visible", "Closes all open Little Arc windows" | Has | Show Little Windows and Close Little Windows are commands in the bar. They are not in the Dock menu. |
| Air Traffic Control: rules that send links to a space | bin: "Air Traffic Control", "Choose where links open inside Arc." | Has | Settings › Air Traffic Control. Not synced. |
| Peek: a link from a pinned tab or a Favorite to a different site opens in a card | bin: "Open a Peek window when clicking on links to other sites" | Has | `peekLinksToOtherSites`. |
| Peek with ⇧-click | bin: "Open a Peek window when clicking on links with Shift held" | Has | `peekModifier`. |
| Peek buttons: close, expand to a tab, split, at the side of the card | bin: `peeked-modal-controls-alternate-order-enabled` | Has | `peekButtons`. |
| ⌘O in a Peek opens it as a tab | from memory | Has | |
| Esc closes a Peek | bin: "Exit the current context. Such as closing a Peek window or exiting fullscreen." | Has | |
| Undo reopens a closed Peek | bin: "Undo prompt for re-opening a closed Peek" | Has behind a setting: `closedPeeksCanReopen` | A closed Peek goes to the Archive. Reopen Closed Tab opens its page as a tab, not as a Peek. Use Arc Layout turns the setting on. |
| Mark on the tab that has a Peek | from memory | Has | parity §1. |

## 7. Library, Archive & Downloads

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Library panel with sections: Media, Downloads, Easels, Notes, Boosts, Spaces, Archived Tabs | bin: `LibraryData`, "Your Media in the Library", "Opens the Downloads section of your Library." | Partial: `ardia://library` has Archive, Downloads, Media, Spaces, Boosts, Notes and Easels. It is a page, not a panel. | View Library in the bar opens it. |
| Archive view: closed tabs, with search | bin: "Opens the Archive, where all your closed tabs live.", "No tabs matching that search" | Has | `ardia://archive` shows Recently Closed and Recently Cleaned. Ardia keeps 50 closed tabs, and 100 cleaned tabs for 7 days. |
| Archive filters: by space, Little Arc, manually closed or auto-archived | bin: "Filter Archived Tabs", "Where was the tab?", "Manually Closed" | Has | The Archive has filters for manually closed tabs, auto-archived tabs and little windows, and an All Spaces switch. |
| Restore a tab or a folder from the Archive to its space | bin: "Tab restored to ", "Folder restored to " | Has | A click on an Archive entry restores the tab or the folder to its place. |
| Clear Archive | bin: "Are you sure you'd like to Clear Archive?" | Has | Clear Recently Closed. |
| Archive is synced | bin: "Error fetching synced archive value: " | Missing | Ardia sync does not carry Recently Closed. |
| Downloads list with filters | bin: "Filter Downloads", "Download list filter - profiles section" | Partial: the Downloads page has a filter by kind of file. It has no filter by profile. | |
| Recent downloads in the sidebar, drag a file out | bin: "Sidebar download cell file type copy for a video.", `animateDownload(source:destination:)` | Has | Downloads button, the "magnet" motion, drag out. |
| Lock the downloads pane open | bin: "MenuItem title to lock close the downloads pane" | Unknown | |
| Download location, ask each time | bin: "Download location", `arc.promptForDownload` | Has | Per profile. |
| Media section: screenshots and pictures you made | bin: "Show media from:" | Has | The Media section of the Library lists the captures. |
| History page (⌘Y) | bin: "Opens your History in a new Today tab." | Has | `ardia://history`. |
| Export Arc data (spaces and tabs) as Markdown | bin: "Button label; exports Arc Spaces and tabs as Markdown.", "Arc Data Export.md" | Has | Copy Spaces and Tabs as Markdown in the bar puts the Markdown on the clipboard. |

## 8. Media

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Picture in Picture opens when you go away from a video tab | bundle: `ARC_PictureInPicture`; bin: "Enable Picture in Picture when you leave a video tab" | Has | `autoPictureInPicture`. |
| PiP window: Back to Tab, close, play, skip 15 seconds | bin: "Skip back 15 seconds", "Back to Tab tooltip." | Has | Ardia skips 10 seconds in the window. |
| Push the PiP window off the screen edge to hide it | bin: `stashable`, `swipeToDismissAtEdge` | Has | parity §18. |
| PiP for a video call, with microphone button | bin: "Toggle Microphone" | Partial: Ardia opens Document PiP for a call. It adds no microphone button of its own. | |
| Mini player in the sidebar for a tab that plays media | bundle: `ARC_MediaControlsFeature`; bin: "Close Mini Player" | Has | `sidebarMediaControls`. |
| Mini player stays when you change space | from memory | Has behind a setting: `playingNowAcrossProfiles` | |
| Adjust the volume of a tab | bin: "Adjust Tab Volume" | Has | Adjust Tab Volume in the bar sets 100, 75, 50, 25 or 10 percent for the page. A page load sets the volume back to 100 percent. |
| YouTube player integration | bundle: `YouTubePlayerKit_YouTubePlayerKit` | Unknown | We do not know what Arc uses this for. |
| Cast | bin: "Casts your current tab to an external screen." | Has | The parity row is 🧪 (needs a Cast device). |
| "Share this tab instead" during a screen share | bin: "Share this tab instead" | Has | |
| Protected video (Netflix and others) | from memory (Arc has Widevine) | Partial: Ardia opens these sites in WebKit with FairPlay. Chromium tabs have no Widevine. | parity §18. Google controls the Widevine license. |

## 9. Boosts, Easels, Notes & Capture

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Boosts: change the colors, fonts and text size of a site | bundle: `ARC_BoostsEditor`, `ARC_BoostsDialog`; bin: "Edit the Internet with Boosts", "Advanced color controls", "Change text size" | Partial: a Boost sets the text size, the font, a background color, a text color, and Dark, Sepia or Grayscale colors. You select a color from a set, or type a hex value. There is no free color picker. | |
| Boosts: Zap (hide elements of a site) | bin: "Zap all related elements", "Copy selector for this" | Partial: Ardia has Hide Element… (⇧⌘H). The rules are uBlock Origin filters. | Chromium tabs only. |
| Boosts: custom CSS and JavaScript for a site | from memory | Has | `ardia://boosts`. The JavaScript runs one time for each page, after the document loads. |
| Boosts: share, install from a link, gallery | bin: "Add this Boost to Arc?", "Delete and unshare this Boost?" | Missing | Needs The Browser Company's servers. |
| Manage Boosts, on or off for each site | bin: "Manage Boosts", "Enable Boosts on websites you visit" | Has | Manage Boosts in the bar. Each Boost has an on and off switch. |
| Websites can read the space theme colors | bin: "Allow websites to get your theme data" | Has behind a setting: `pageThemeColors` | Pages get the `--arc-palette` and `--arc-background` variables. The colors come from the profile color, not from the full Arc theme. |
| Easels (a canvas for captures, text and shapes) | bundle: `ARC_EaselUI`; bin: "Creates a new Easel " | Partial: `ardia://easels` has boards with text cards, captures, boxes and lines that you draw. A drag moves a card, and a drag of its corner changes its size. Lines have one color and one width, and you cannot move a line. | New Easel and View Easels are in the bar. The plus menu has New Easel. |
| Share an Easel, collaborate | bin: "Share or Invite Collaborator", "Copied Easel URL" | Missing | Needs The Browser Company's servers. |
| Export Easels | bin: "Export All Easels", "Your Easels are yours to keep" | Has | Copy as Markdown on an Easel, and Copy All as Markdown on the list, put the text and the captures on the clipboard. |
| Notes (rich text notes in the sidebar) | bundle: `ARC_ArcRichTextEditor`, `ARC_TextEditor`; bin: "Creates a new Note beside your current page." | Partial: `ardia://notes` has notes with a search field. You write text with marks, and the Read view shows headings, bullets, to-do boxes, bold, italic, code and links. New Note Beside This Page opens a note in a split. You cannot format the text while you write, and a note has no pictures. | New Note and View Notes are in the bar. The plus menu has New Note. |
| Capture a part of the page (⇧⌘2) | bundle: `ARC_Capture`; bin: "Capture a part of the page, then save it or add it to an Easel." | Has | ⇧⌘2 shows a selection on the page. A drag saves that part. Whole Page saves all that shows. The picture goes to `~/Pictures/Arc Captures`, the clipboard and the Media section. With `captureDrag`, a drag with ⇧⌘ held copies that part to the clipboard only, and no bar shows. |
| Capture the full page | bin: "Capture Full Page" | Has | Capture Full Page in the bar, or Full Page in the Capture bar. The app scrolls the page, takes each screen and joins the pictures. The maximum is 40 screens. |
| Capture in Portrait Mode (with a background) | bin: "Capture in Portrait Mode", "Use Desktop Wallpaper" | Partial: the Portrait switch in the Capture bar puts the picture on a background in the profile color, with round corners and a shadow. | You cannot use the desktop wallpaper as the background. |
| Shared Quotes: select text, copy a link to the quote | bin: "Enable Shared Quotes when highlighting text.", "Copy Current URL as Quote" | Has | Copy Quote Link, ⇧⌘C with a selection. |

## 10. Site Control Center & page tools

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Site Control Center panel from the address field | bundle: `ARC_SiteControlCenter` | Has | Ardia name: Site Controls. |
| Tiles: Share, Copy Link, Capture, extensions | bin: "Extensions button", "Capture the full page" | Has | Site Controls has a Capture tile. |
| Extensions grid with pin, and a picker for pinned extensions | bin: "Open pinned extensions picker." | Partial: Ardia has the grid. It has no key that opens a picker. | |
| Site settings: permissions, View Site Settings, All Site Settings | bin: "View Site Settings", "All Site Settings" | Has | |
| Ad blocker switch for the site | bundle: `ARC_AdBlocking`; bin: "Block Ads & Trackers" | Has | uBlock Origin. |
| Block cookie banners | bin: "Block Cookie Banners" | Has | |
| Notice for more than one ad blocker | bin: "Speed up Arc by choosing one ad blocker" | Has | A notice shows one time when an extension that blocks ads is on. |
| Developer Mode for a site (a bar with console, network and inspect buttons) | bin: "Turn on Developer Mode for this site", "Toggle Network Panel" | Missing | Off in the app. It will come back as a plugin (parity §23). |
| Translate a page | bundle: `ARC_Translation`; bin: "Translate this page to %@?", "Never Translate This Site" | Has | On-device, macOS 26. |
| Find in page | bin: "Text field placeholder for Find in Page" | Has | |
| Find and Replace | bin: "Finds text on a page with the option to replace it." | Has | |
| Copy the URL without trackers (⇧⌘C) | bin: "Copies the current URL to your clipboard without any trackers." | Has | |
| Copy the URL as Markdown (⌥⇧⌘C) | bin: same family | Has | |
| Share the page | bin: "Share the URL of the current page.", "Send via iMessage" | Has | |
| Save Page As | bin: "Save the current page" | Has | No default key. |
| Print | bin: "Prints the current page, or save it as a PDF." | Has | |
| Zoom | bin: "Increases the magnification of the current website." | Has | |
| Developer tools, console, inspect, view source | bin: "Opens the element inspector." | Has | |
| Save password prompt, password list | bin: "Save this password?", "Manage Passwords" | Has | |
| iCloud Passwords extension | bin: "Add iCloud Passwords Extension" | Has | Needs the release build with Apple's entitlement. |
| Passkeys | bin: `company.thebrowser.browser.webauthn` | Partial: iCloud Keychain passkeys are 🟡 in the parity document. | |
| Permission prompts | bin: "Allow %@ to send you notifications?" | Has | |
| Extensions from the Chrome Web Store | bin: "Add Extension", "Manage Extensions" | Has | |
| Extension shortcuts | bin: "Extension Shortcuts" | Has | |

## 11. Settings & shortcuts

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Settings window with panes: General, Profiles, Links, Shortcuts, Max, Icon, Account, Advanced | bundle: `ARC_PreferencesFeature`, `Settings_Settings`; bin: "General Preferences", "Link Preferences" | Has | Ardia panes: General, Profiles, Tabs, Appearance, Automations, Shortcuts, Advanced. |
| Change each shortcut | bin: "Edit the shortcut", "Reset Shortcut to Default" | Has | |
| Remove a shortcut that conflicts | bin: "Remove Conflicting Shortcuts" | Has | Conflict filter. |
| Shortcut priority: Arc wins or the website wins | bin: "When shortcuts conflict, Arc wins.", "When shortcuts conflict, the website wins." | Partial: in Ardia the page gets the keys first, but not the reserved keys. There is no switch. | |
| Restore windows from the last session | bin: "When opening Arc, restore windows from previous session" | Has | `restoreSession`. |
| Warn before quitting | bin: "Warn before quitting" | Has behind a setting: `warnBeforeQuitting` | Arc default is on. |
| Default browser, try for one week | bin: "Try Arc as default for one week" | Has | |
| Show the full URL | bin: "Show full URL when Toolbar is enabled" | Has behind a setting: `showFullUrl` | |
| Default search engine, search suggestions | bin: "Include search engine suggestions" | Has | |
| App icon choice | bundle: `ARC_AboutWindow`; bin: "New Arc Icon Unlocked" | Has | 7 icons. No unlock by referral. |
| Automatic updates | bundle: `ARC_SoftwareUpdaterClient`; bin: "Automatically update my Arc" | Has | Sparkle. |
| Early Birds channel | bin: "Hey there, Early Bird!" | Has | Nightly channel. |
| Light, dark or automatic appearance | bin: "Automatic Appearance" | Has | |
| Clear Browsing Data | bin: "Clear Browsing Data" | Has | |
| Import from other browsers | bundle: `ARC_ImportFeature`, `ARC_ImportMenuFeature` | Has | Ardia also imports from Arc. |
| Onboarding | bundle: `ARC_WelcomeToArcFeature` | Has | With an Arc preset. |
| Shortcut lessons ("Learn the Essential Shortcuts") | bin: "Essential Keyboard Shortcuts" | Partial: Ardia has a Tool Tour and a Keyboard Shortcuts page. | |
| Help & Resources, Contact the Team | bin: "Help & Resources", "Contact the Team" | Has | Help & Resources in the bar opens ardia.dev. Report a Problem opens a GitHub issue. |
| AppleScript: windows, tabs, spaces, `execute`, `focus`, `select` | sdef | Partial: Ardia has `profile` where Arc has `space`. It has `focus`, `select`, `stop` and the tab property `location` (topApp, pinned, unpinned). | `Ardia.sdef`. Arc scripts need a change of `space` to `profile`. |
| Raycast extension | from memory | Has | `extras/raycast-ardia`. |

## 12. Arc Max / AI

The owner's rule in `AGENTS.md`: the base browser has no AI. AI comes only as a plugin. These rows stay Missing until the plugin has them.

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Ask on Page (⌘F answers a question about the page) | bin: "Press Command + F on any page to ask a question and let Max answer it for you in seconds." | Missing | AI. Needs a model provider. |
| 5-Second Previews (hover a link for a summary) | bin: "5-Second Previews" | Missing | AI. |
| Tidy Tab Titles (short names for pinned tabs) | bin: "Have your tabs automatically renamed with tidier, shorter titles when you Pin them." | Partial: the setting `tidyPinnedTitles` removes the name of the site from the title of a pinned tab. It uses rules, not AI. | The Arc layout sets this. |
| Tidy Downloads (rename downloads) | bin: "Download renamed!", "Revert to original name" | Missing | AI. |
| Tidy Tabs (AI groups for Today tabs) | bin: "Organize Today Tabs", `tidyTabsDescription` | Partial: Ardia makes groups by site, with rules. | `tidyTabs`. |
| ChatGPT in the Command Bar (⌥⌘G) | bin: "Compose a ChatGPT message in the Command Bar." | Has | ⌥⌘G opens the command bar in the ChatGPT scope. Enter opens the question on chatgpt.com. |
| Instant Links (⇧↩ opens the top result) | bin: `instantLinksDescription`, "Caption for an Instant Open Command Bar result." | Has behind a setting: `instantLinks` | ⇧Return on a search opens the first result in a new tab. DuckDuckGo gives the result. The Arc layout sets this. |
| Browse for Me | bundle: `ARC_AskArc`; bin: "Browse for Me" | Missing | The Ardia phone app has Browse for Me. The Mac app does not. |
| Arc Max settings pane | bin: "Arc Max Preferences" | Missing | |

## 13. Sync & account

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Arc account (sign in, email, password) | bundle: `ARC_AuthFeature`, `Firebase_FirebaseAuth` | Missing | Needs The Browser Company's servers. Ardia has no account by design. |
| Sidebar sync: spaces, pinned tabs, folders | bundle: `ARC_SidebarSyncCloudKit`, `Firebase_FirebaseFirestore`; bin: "Arc Sync is end-to-end encrypted, only you can see your data. " | Has | Ardia writes encrypted files in a folder you select (iCloud Drive by default). `docs/sync.md`. |
| Recovery phrase and recovery card | bin: "ARC RECOVERY PHRASE", "Your Recovery Card" | Has | 24 words and a Recovery Kit PDF. |
| Sync of unpinned (Today) tabs | from memory | Has behind a setting: Sync All Open Tabs (per profile) | parity §20. |
| Sync of passwords, history, bookmarks | from memory (Arc does not sync these) | Has | An Ardia extra. |
| Arc for iPhone (Arc Search) with the same sidebar | bin: `hasSeeniOSShareExtensionEdu` | Partial: `apps/phone` joins Ardia sync. We did not compare it with Arc Search. | `docs/phone.md`. |
| Arc for Windows | bin: "Windows Buddy Day" | Partial: Ardia for Windows is a prerelease (`windows-alpha`). | |
| Delete account, delete sync data | bundle: `ARC_DeleteAccountFeature`; bin: "DELETE SYNC DATA" | Partial: Ardia has Stop Syncing and Delete Sync Data. It has no account. | |
| Referral codes, gift Arc, membership card | bundle: `ARC_ReferralCodeFeature`, `ARC_MembershipCard` | Missing | Needs The Browser Company's servers. Not useful for Ardia. |
| Handoff | from memory | Has | parity §19. |

## 14. Misc

| Arc feature | Evidence | Ardia status | Notes |
|---|---|---|---|
| Import Arc data into Ardia (spaces, pins, folders, themes, splits, Air Traffic Control, archive) | — | Has | parity §20. Import before 2026-12-22 to be safe. |
| Import Arc Boosts, Easels and Notes | — | Partial: Import Arc Captures in the bar copies the capture pictures of Arc to `~/Pictures/Arc Captures` and lists them in the Media section. | There is no import for Arc Boosts, Easels or Notes. |
| Arc's `arc://` pages (settings, boosts) | bin: "Button Label; Clicking opens arc://settings." | Has | An `arc://` address opens the `ardia://` page of the same name. `arc://settings` and `ardia://settings` open the Settings window. |
| Location and notification permission help | bin: "Arc Needs Location Permission" | Has | |
| "Tab moved! Click to go there." notice | bin: same string | Has | A move from the Spaces section of the Library shows a notice with a Go There button. |
| Undo for sidebar changes (move, rename, delete a space, theme) | bin: "Undo moving a space", "Undo updating a space's theme" | Partial: Ardia has Undo notices for close, clear, tidy and remove a pin. It has no general ⌘Z for sidebar changes. | |
| Memory: sleep tabs that you do not use | bin: "Time Decay: Frozen", "Time Decay: Discarded" | Has | Chrome's Memory Saver plus a tab budget. |
| Task Manager | from memory | Has | |
| Web lifecycle and ranking debug tools | bin: "Web Lifecycle Debugger" | Missing | Internal Arc tools. Not necessary. |

## Command-bar commands

The left column is Arc's command list as far as we can recover it. Arc's command titles are often short, so many are not in the dump. The right column is the Ardia bar action (`barActions.ts`, `organizeActions.ts`).

| Arc command | Evidence | Ardia bar action | Status |
|---|---|---|---|
| New Tab | from memory | New Tab | Has |
| New Window | bin: "Creates a new window" | New Window | Has |
| New Incognito Window | bin: "New Incognito Window" | New Incognito Window | Has |
| New Little Arc Window | bin: "Open Little Arc window for quick searches." | New Little Ardia Window | Has |
| New Space | bin: "Creates a new Space " | New Profile | Has |
| Go to space "name" | bin: "Title for an action that goes to a target space" | Switch to "profile" | Has |
| Search Spaces | bin: "Search Spaces" | Manage Spaces | Has: the Spaces section of the Library has a search field for spaces and their tabs. |
| Manage Spaces | bin: "Manage Spaces" | Manage Spaces | Has: it opens the Spaces section of the Library. |
| Edit Theme Color | bin: "Edit Theme Color" | Edit Theme Color | Has: it opens Settings › Profiles, which has the theme color. |
| Create New Folder | bin: "Create New Folder" | New Group with Tab | Has |
| Expand All Folders / Collapse All Folders | bin: both strings | Expand All Folders, Collapse All Folders | Has |
| Clean up Folders / Close All Folders / Reveal All Folders | bin: all three strings | Collapse All Folders, Expand All Folders, Reveal Current Tab in Sidebar | Has |
| Pin Tab / Unpin Tab | bin: "Move to Pinned in " | Move to Pinned in "profile" / Unpin Tab | Has |
| Move to Top Apps / Remove from Top Apps | bin: both strings | Move to Top Apps / Unpin from Top Apps | Has |
| Move to Today in "space" | bin: "Move to Today in " | Move Tab to "profile" | Has |
| Replace Pin with Current Page | bin: same string | Replace Pin with Current Page | Has |
| Reset tab to the pinned URL | bin: "Reset tab to original URL." | Back to Pinned URL | Has |
| Rename Current Tab | bin: same string | Rename Tab | Has |
| Duplicate Current Tab | bin: same string | Duplicate Tab | Has |
| Close Tab | from memory | Close Tab | Has |
| Clear Today tabs / Archive unpinned tabs | bin: "Moves all your unpinned tabs to the Archive." | Close All Tabs (keywords "clear today") | Has |
| Reopen Closed Tab | bin: "Reopens the most recently closed tab." | Reopen Closed Tab | Has |
| View Archive | bin: "Opens the Archive, where all your closed tabs live." | View Archive | Has |
| Clear Archive | bin: "Clears all tabs in the Archive." | Clear Recently Closed | Has |
| View History | bin: "Opens your History in a new Today tab." | History | Has |
| View Downloads | bin: "View Downloads" | Downloads | Has |
| View Easels & Notes | bin: same string | View Easels, View Notes | Has |
| New Easel | bin: "Creates a new Easel " | New Easel | Has |
| New Note | bin: "Action to open new Arc Note" | New Note | Has |
| Capture / Capture Full Page / Capture in Portrait Mode | bin: all three | Capture, Capture Full Page, Capture in Portrait Mode | Has |
| Add Split View / New Vertical Split View | bin: "Add Vertical Split View" | Split View Side by Side, Add Tab to Split View… | Has |
| Add Bottom Split / New Bottom Split | bin: both strings | Split View Stacked | Has |
| Convert to Horizontal / Vertical Split View | bin: both strings | split:convert, Flip Split View | Has |
| Close Split View Pane / Separate from Split View | bin: "Remove Tab from Split View" | Remove from Split View, Exit Split View | Has |
| Copy URL | bin: "Copied Current URL" | Copy URL | Has |
| Copy URL as Markdown | bin: "Copy URL as Markdown" | Copy URL as Markdown | Has |
| Copy URL as Quote | menu of Arc | Copy URL as Quote | Has |
| Copy Current URL as Quote | bin: same string | Copy Current URL as Quote | Has: it copies a link to the text that you selected. |
| Share | bin: "Share the URL of the current page." | Share | Has |
| Refresh / Force Refresh | bin: "Refreshes the page and clears any local caching." | Reload Page / Force Reload Page | Has |
| Clear Cookies and Refresh | bin: same string | Clear Cookies and Refresh | Has |
| Find in Page | bin: "Opens a search box to find words on the current page." | Find in Page | Has |
| Print | bin: same family | Print | Has |
| Save Page As | bin: "Save the current page" | Save Page As | Has |
| Zoom In / Out / Actual Size | bin: "Zoom to actual page size." | Zoom In / Zoom Out / Actual Size | Has |
| Developer Tools / JavaScript Console / Inspect Element / View Source | bin: "Opens the JavaScript console." | Developer Tools / JavaScript Console / Inspect Elements / View Source | Has |
| Toggle Network Panel | bin: same string | — | Missing |
| Toggle Developer Mode for the site | bin: "Toggles developer mode on or off for the current site." | — | Missing |
| Cast | bin: "Casts your current tab to an external screen." | Cast | Has |
| Toggle Sidebar | bin: "Shows or hides your Sidebar…" | Auto-Hide Tabs (keywords "toggle sidebar") | Has |
| Toggle Toolbar | bin: "Shows or hides the toolbar…" | Show Address Bar in Sidebar | Has: the command moves the address bar between the sidebar and a toolbar. |
| Mute / Unmute Tab | bin: "Context menu action to mute the selected tab" | Mute Tab, Mute Site | Has |
| Settings | bin: "Opens Arc preferences…" | Settings | Has |
| Edit Keyboard Shortcuts | bin: "Edit Keyboard Shortcuts", "edit keyboard shortcuts" | Keyboard Shortcuts | Has |
| Air Traffic Control | bin: "Action to open Air Traffic Control routes." | Air Traffic Control | Has: it opens Settings › Automations. |
| Link Preferences | bin: "link preferences" | Air Traffic Control | Has: the words "link preferences" find it. |
| Manage Passwords | bin: "Action to manage passwords" | Manage Passwords | Has: it opens the passwords of the profile in Settings. |
| Manage Extensions / Add Extension | bin: "Opens extensions management website." | Manage Extensions / Add Extension | Has |
| Manage Boosts | bin: "Manage Boosts" | Manage Boosts | Has |
| Arc Max settings | bin: "arc max settings" | — | Missing |
| Join next video conference | bin: "Join next video conference", `joinNextMeeting:` | Join Next Video Conference | Has: it opens the meeting link of the next calendar event. |
| Import from another browser | bin: "Import from Safari." | Import Browser Data | Has |
| Clear Browsing Data | bin: same string | Clear Browsing Data | Has |
| Light / Dark / Automatic Appearance | bin: "Light Appearance" | Light Appearance / Dark Appearance / Use System Appearance | Has |
| Task Manager | from memory | Task Manager | Has |
| New Google Doc, Sheet, Notion page and other new-document commands | bin: "New Repl", "Create a new list" | 17 `*.new` shortcuts | Has |
| Open extension "name" | bin: `webContentExtension:` | Open Extension | Has |

Ardia bar actions that Arc does not have: Bookmark This Page, Toggle Bookmarks Bar, Manage Bookmarks, Export Bookmarks, Tidy Pins, Clean Up Tabs, Show Tabs Across the Top, Show Full URL, Merge All Windows, Move Tab to New Profile, Rename Profile.

## Keyboard shortcuts

The Arc binary has the description of each shortcut but not the default key. The Arc keys below are from memory, and those with "?" are not sure. Do a check of each key in Arc's Settings › Shortcuts before Arc stops. Ardia keys are from `commandCatalog.ts`.

| Action | Arc default (from memory) | Ardia default | Status |
|---|---|---|---|
| New Tab (command bar) | ⌘T | ⌘T | Has |
| Open the command bar on the URL | ⌘L | ⌘L | Has |
| New Window | ⌘N | ⌘N | Has |
| Blank Window | ⌃⌘N | ⌃⌘N in the Arc layout | Partial: it opens a usual window. |
| New Incognito Window | ⇧⌘N | ⇧⌘N | Has |
| New Little Arc Window | ⌥⌘N | ⌥⌘N | Has |
| Open Little Arc page in a space | ⌘O | ⌘O | Has |
| Close Tab | ⌘W | ⌘W | Has |
| Close Window | ⇧⌘W | ⇧⌘W | Has |
| Reopen Closed Tab | ⇧⌘T | ⇧⌘T | Has |
| Undo close tab | ⌘Z | ⌘Z with `undoReopensClosedTab` | Has behind a setting: `undoReopensClosedTab` |
| Toggle Sidebar | ⌘S | ⌘S | Has |
| Toggle Toolbar | ⇧⌘D ? | ⇧⌘D in the Arc layout | Has |
| Pin / Unpin Tab | ⌘D | ⌘D in the Arc layout | Has |
| Copy URL | ⇧⌘C | ⇧⌘C | Has |
| Copy URL as Markdown | ⌥⇧⌘C | ⌥⇧⌘C | Has |
| Copy URL as Quote | ⌃⇧⌘C | ⌃⇧⌘C | Has |
| Clear unpinned tabs (archive) | ⇧⌘K | ⇧⌘K | Has |
| View Archive | not recovered | none | Missing |
| Tab switcher (recent tabs) | ⌃Tab / ⌃⇧Tab | Next / Previous Tab | Has: the Arc layout binds the switcher |
| Next / Previous Tab | ⌥⌘↓ / ⌥⌘↑ | ⌥⌘↓ / ⌥⌘↑ (also ⇧⌘] / ⇧⌘[) | Has |
| Next / Previous Space | ⌥⌘→ / ⌥⌘← | ⌥⌘→ / ⌥⌘← | Has |
| Go to Space 1–9 | ⌃1–⌃9 | ⌃1–⌃9 | Has |
| Go to sidebar item 1–8, last item | ⌘1–⌘8, ⌘9 | ⌘1–⌘8, ⌘9 | Has |
| Reset pinned tab | ⌘↩ ? | ⌘↩ | Has |
| Add Split View | ⌃⇧= | ⌃⇧= | Has |
| Close Split View pane | ⌃⇧- ? | ⌃⇧- | Has: Close Split View Pane closes the pane that has the focus. |
| Focus Split View pane 1–4 | ⌃⇧1–⌃⇧4 ? | ⌃⇧1–⌃⇧4 | Has |
| Focus next / previous pane | not recovered | ⌃⇧] / ⌃⇧[ | Has |
| Capture | ⇧⌘2 | ⇧⌘2 | Has |
| Capture Full Page | not recovered | none | Missing |
| New Easel / New Note | not recovered | ⌃⇧E for New Easel in the Arc layout | Partial: Arc has no key for New Note. |
| Toggle Developer Mode | not recovered | none | Missing |
| Developer Tools | ⌥⌘I | ⌥⌘I | Has |
| Inspect Element | ⌥⌘C | ⌥⌘C | Has |
| JavaScript Console | ⌥⌘J | ⌥⌘J | Has |
| View Source | ⌥⌘U | ⌥⌘U | Has |
| Refresh / Force Refresh | ⌘R / ⇧⌘R | ⌘R / ⇧⌘R | Has |
| Find / Find Next / Find Previous | ⌘F / ⌘G / ⇧⌘G | same | Has |
| Use Selection for Find | ⌘E | ⌘E | Has |
| Zoom In / Out / Actual Size | ⌘+ / ⌘- / ⌘0 | same | Has |
| Back / Forward | ⌘[ / ⌘] | same | Has |
| Stop | ⌘. | ⌘. | Has |
| History | ⌘Y | ⌘Y | Has |
| Downloads | ⌥⌘L ? | ⇧⌘J and ⌥⌘L | Has |
| Print | ⌘P | ⌘P | Has |
| Settings | ⌘, | ⌘, | Has |
| Full Screen | ⌃⌘F | 🌐F and ⌃⌘F | Has |
| Minimize / Minimize All | ⌘M / ⌥⌘M | same | Has |
| Exit the current context (close a Peek, exit full screen) | Esc | Esc | Has |
| ChatGPT in the command bar | ⌥⌘G | ⌥⌘G | Has |
| Open the pinned extensions picker | not recovered | none | Missing |
| Open the next meeting link | not recovered | none | Missing |
| Expand / Collapse all folders | not recovered | none | Missing |

## What we could not find out

- The default keys of Arc's shortcuts. The binary has only the descriptions.
- Arc's menu bar items one by one. Short titles are not in the dump.
- The full list of Arc's command-bar commands. The list above is a minimum.
- What `YouTubePlayerKit` does in Arc.
- If Ardia can change the shared data of a profile after it makes the profile.
- If Ardia's bar can open a result in Little Ardia.
- How Ardia Scripts (`platform/userScripts.ts`) compare with Boost code injection.
- All rows with status "Has" that the parity document marks 🧪: a person must do a test in a window.
