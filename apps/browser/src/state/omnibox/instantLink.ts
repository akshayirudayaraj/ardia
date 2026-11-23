export const instantLinkUrl = (query: string) => `https://duckduckgo.com/?q=${encodeURIComponent(`! ${query.trim()}`)}`;
