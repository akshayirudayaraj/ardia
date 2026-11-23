import type { CleanedUrl, LinkText } from "@ardia/core";
import { nativeModule } from "@ardia/shell";

const Shell = nativeModule("ArdiaShell");

export const copyText = (text: string) => Shell.copyText(text);
export const copyLink = (link: LinkText) => Shell.copyText(link);
export const copyAddress = (url: CleanedUrl) => (Shell.copyURL ? Shell.copyURL(url) : Shell.copyText(url));
export const copyUncleanedUrl = (url: string) => Shell.copyText(url);
export const readText = () => Shell.readText();
export const saveCapture = (dataURL: string, name: string, copy: boolean, crop: readonly number[] | null = null, portrait = ""): Promise<string | null> =>
  Shell.saveCapture?.(dataURL, name, copy, crop ?? [], portrait) ?? Promise.resolve(null);
export const importArcCaptures = (arcFolder: string, destination: string) => Shell.importArcCaptures?.(arcFolder, destination) ?? Promise.resolve([]);
export const saveStitchedCapture = (tiles: readonly string[], offsets: readonly number[], name: string, copy: boolean): Promise<string | null> =>
  Shell.saveStitchedCapture?.(tiles, offsets, name, copy) ?? Promise.resolve(null);
export const playSound = (name: string) => void Shell.playSound?.(name);
