import { type SettingsEnv, type SettingSection } from "./types";
import type { SettingsPane } from "../../../state/settings/settingsWindows";
import { keyText } from "../../../state/commands/keyText";
import { PLATFORM_FEATURES } from "../../../lib/platformFeatures";
import { PLATFORM_TERMS } from "../../../lib/platformTerms";

const syncOn = (_: unknown, env: SettingsEnv) => !!env.syncOn;

export const profileRows = {
  profiles: [
    {
      section: "Profiles",
      rows: {
        profiles: {
          title: "Profiles",
          explained: true,
          description: `Pick one to edit it; drag to reorder. ${keyText("⌃1")}–${keyText("⌃9")} switch.`,
          keywords: ["create profile", "new profile", "delete profile", "reorder", "work", "personal", "drag", "switch profiles", "profile settings"],
        },
      },
    },
    {
      section: "For all profiles",
      rows: {
        defaultProfile: {
          title: "Default profile",
          description: "Used for new windows.",
          keywords: ["new window"],
        },
        showProfileDots: {
          title: "Show the profile switcher in the sidebar",
          explained: true,
          description: "A dot for each profile, or its icon if you gave it one.",
          keywords: ["dots", "pager", "profile switcher", "page dots", "sidebar footer", "hide", "show profile dots", "spaces", "space icons", "profile dots", "switcher", "emoji", "symbol", "arc", "show profile icons instead of dots", "profile icons", "switcher in the sidebar shows", "nothing"],
        },
        sidebarSpaceHeader: {
          title: "Show the profile name above the tabs",
          explained: true,
          description: "The name sits below the Top Apps, as the space name does in Arc.",
          keywords: ["space header", "space name", "arc", "sidebar header", "profile name"],
        },
        hoverCardPreview: {
          title: "Show a picture of the page in the tab's hover card",
          explained: true,
          description: "The card of a tab that is not showing has the last picture of its page.",
          keywords: ["hover preview", "tab preview", "page preview", "thumbnail", "arc previews"],
        },
        centredAddress: {
          title: "Show the address in the middle of the toolbar",
          explained: true,
          description: "The toolbar shows a link icon and the name of the site in its middle, as Arc does.",
          keywords: ["centered address", "centred", "arc toolbar", "url in the middle", "link icon"],
        },
        captureDrag: {
          title: "Shift-Command-drag on a page makes a Capture",
          explained: true,
          description: "Hold Shift and Command, then drag on the page. The picture goes to the clipboard only.",
          keywords: ["screenshot", "capture", "drag", "arc capture", "quick capture"],
        },
        incognitoWindows: {
          title: "Incognito windows",
          explained: true,
          description: "When this is off, the browser has no command, menu item or shortcut that opens an Incognito window.",
          keywords: ["incognito", "private window", "private browsing", "disable incognito"],
        },
        shortTabSwitcher: {
          title: "Five pictures at most in the switcher",
          explained: true,
          description: "The picture row for the tabs that you used last stops at five tabs, as Arc does.",
          keywords: ["five tabs", "short row"],
        },
        instantLinks: {
          title: "Shift-Return opens the first result of a search",
          explained: true,
          description: "The command bar opens the first result in a new tab. The result comes from DuckDuckGo.",
          keywords: ["instant links", "first result", "lucky", "arc max"],
        },
        tidyPinnedTitles: {
          title: "Tidy the titles of tabs that you pin",
          explained: true,
          description: "A tab that you pin shows its title without the name of the site. A name that you gave stays.",
          keywords: ["tidy tab titles", "short titles", "short names", "arc max"],
        },
        arcCommandBar: {
          title: "Give the centered command bar the look of Arc",
          explained: true,
          description: "The bar is in the middle of the window, with large rows and no buttons below the field.",
          keywords: ["arc command bar", "spotlight", "centered bar", "bar look"],
        },
        soundEffects: {
          title: "Play sound effects",
          explained: true,
          description: "A short sound plays when a Capture is saved.",
          keywords: ["sounds", "sound effects", "audio feedback", "arc sound effects"],
        },
        closedPeeksCanReopen: {
          title: "Keep a closed Peek in the Archive",
          explained: true,
          description: "Reopen Closed Tab brings the page of a Peek back as a tab, as Arc lets you undo a closed Peek.",
          keywords: ["peek", "undo closed peek", "reopen peek", "arc", "archive"],
        },
        numberKeysSkipTopApps: {
          title: "Number shortcuts skip the Top Apps",
          explained: true,
          description: "The number keys start at the first pinned tab, as when Arc leaves Favorites out of the order.",
          keywords: ["include favorites in ordering", "number keys", "command 1", "top apps", "favorites", "arc"],
        },
        pageThemeColors: {
          title: "Let websites read the profile color",
          explained: true,
          description: "Pages get the --arc-palette variables that Arc gives them. A site can then tell your profile color.",
          keywords: ["theme data", "arc palette", "css variables", "allow websites to get your theme data", "space theme"],
        },
        sidebarFooterButtons: {
          title: "Show the Library and New buttons in the sidebar",
          explained: true,
          description: "The Library button and a plus menu sit beside the profile switcher, as in Arc.",
          keywords: ["library button", "plus menu", "new menu", "arc", "sidebar footer", "archive button"],
        },
        shareTopApps: {
          title: "Share Top Apps",
          keywords: ["pinned tabs", "favorites", "essentials", "spaces", "shared"],
        },
        spacesFollowAppearance: {
          title: "Profile colors follow the theme",
          explained: true,
          description: "Every profile follows this, whatever its theme says.",
          keywords: ["space", "profile theme", "arc theme", "follow system", "profile themes follow this appearance"],
        },
      },
    },
    {
      section: "This profile",
      rows: {
        themeColor: {
          title: "Colour",
          description: "Pick a theme colour and edit it: colours, intensity, blur, noise and direction.",
          keywords: ["theme", "theme colour", "theme color", "color", "gradient", "custom theme", "custom colour", "edit theme", "reset theme", "intensity", "pass-through blur", "noise", "grain", "direction", "tint"],
        },
        syncThisProfile: {
          title: "Sync this profile",
          keywords: ["sync profile", "sync"],
          shown: syncOn,
          needs: "Turn on Sync to use this",
        },
        profileDownloadsFolder: {
          title: "Downloads folder",
          keywords: ["download location", "save to", "folder"],
          shown: (s) => s.separateDownloadFolders,
          needs: "Turn on Separate folder for each profile in General",
        },
        preloadPages: {
          title: "Preload pages",
          explained: true,
          description: "Links open faster, but pages you may never visit are fetched too.",
          keywords: ["preload", "prerender", "preconnect", "prefetch", "speed", "faster", "slow connection", "latency", "network predictions"],
          shown: () => PLATFORM_FEATURES.preloadPages,
        },
        siteSettings: {
          title: "Site settings",
          description: "Permissions, autoplay, notifications and zoom.",
          keywords: ["camera", "microphone", "location", "popups", "cookies", "javascript", "clear site data", "website settings", "site permissions", "autoplay", "auto play", "videos playing", "stop videos", "media autoplay", "muted autoplay", "block autoplay on every site", "push notifications", "notification prompts", "notification requests", "stop asking", "notification spam", "block requests to send notifications", "zoom levels", "permissions", "notifications"],
        },
      },
    },
    {
      section: "Search",
      rows: {
        searchEngine: {
          title: "Search engine",
          description: "Used by the command bar and the New Tab page.",
          keywords: ["google", "duckduckgo", "bing", "kagi", "ecosia", "default search engine"],
        },
        otherEngines: {
          title: "Other search engines",
          description: "Type a shortcut and press Tab to search a site directly.",
          keywords: ["custom search", "site search", "keyword"],
        },
        suggestWhileTyping: {
          title: "Suggest while typing",
          explained: true,
          description: "Searches and pages from your history.",
          keywords: ["autocomplete", "show search suggestions", "history", "visited pages", "browsing history", "hide history", "autofill", "inline completion", "recent pages", "command bar", "omnibox", "suggest pages from history", "search suggestions", "history suggestions"],
        },
        showSelectionSearch: {
          title: "Search button on selected text",
          description: "Shows a Search button over text you select.",
          keywords: ["selection", "selected text", "popover", "popup", "highlight", "show search button when selecting text"],
        },
      },
    },
    {
      section: "Passwords and autofill",
      rows: {
        passwordManager: {
          title: "Password manager",
          description: "Ardia's own, a plugin, or none for an extension.",
          keywords: ["password manager", "passwords app", "passkeys", "verification codes", "2fa", "one time code", "autofill passwords", "password manager plugin", "extension", "logins", "none"],
          shown: () => PLATFORM_FEATURES.systemPasswordManagers && PLATFORM_FEATURES.plugins,
        },
        offerToSavePasswords: {
          title: "Save and fill passwords",
          description: "Offers to save logins and fills saved ones.",
          keywords: ["password manager", "logins", "credentials", "keychain", "offer to save and fill passwords"],
          shown: () => PLATFORM_FEATURES.passwordAutofillSwitch,
        },
        passwords: {
          title: "Passwords",
          description: "Saved passwords, import and export.",
          keywords: ["csv", "logins", "import passwords", "backup", "export passwords", "saved passwords", "never saved", "1password", "bitwarden", "password manager"],
        },
        addresses: {
          title: "Save and fill addresses",
          description: "Names, addresses, email addresses and phone numbers.",
          keywords: ["forms", "contact", "phone", "email", "add address", "addresses"],
        },
        savedAddresses: {
          title: "Saved addresses",
          description: "Names, addresses, email addresses and phone numbers.",
          keywords: ["edit address", "add address", "contact", "phone", "email"],
        },
        cards: {
          title: "Save and fill cards",
          explained: true,
          description: `Showing or filling a card asks for ${PLATFORM_TERMS.deviceUnlock}.`,
          keywords: ["payment", "debit card", "forms", "save and fill credit cards", "credit cards"],
        },
        savedCards: {
          title: "Saved cards",
          keywords: ["edit card", "add card", "payment", "credit card", "debit card"],
        },
      },
    },
    {
      section: "Extensions",
      rows: {
        extensions: {
          title: "Installed extensions",
          description: "From the Chrome Web Store. Each profile has its own.",
          keywords: ["add ons", "plugins", "installed", "extensions", "install extension", "url", "add from a link", "developer mode", "load unpacked extension"],
        },
        webStore: {
          title: "Get extensions",
          description: "Add to Ardia installs into this profile.",
          keywords: ["install extension", "chrome web store"],
        },
      },
    },
    {
      section: "Data",
      rows: {
        exportBookmarks: {
          title: "Export bookmarks",
          description: "As an HTML file any browser can import.",
          keywords: ["backup", "html", "netscape", "bookmarks.html", "save bookmarks", "transfer"],
          shown: () => PLATFORM_FEATURES.exportsBookmarksAndPasswords,
        },
        clearBrowsingData: {
          title: "Clear browsing data",
          keywords: ["clear history", "cookies", "cache", "delete data"],
        },
      },
    },
  ],
} satisfies Pick<Record<SettingsPane, SettingSection[]>, "profiles">;
