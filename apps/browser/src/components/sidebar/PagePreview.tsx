import { useMemo, useSyncExternalStore } from "react";
import { Image } from "react-native";
import { lastPicture, onPicturesChanged } from "../../state/tabs/tabPictures";
import { radius, space } from "../ui";

export function PagePreview({ tabId }: { tabId: string }) {
  const picture = useSyncExternalStore(onPicturesChanged, () => lastPicture(tabId));
  const data = picture?.data;
  const source = useMemo(() => (data ? { uri: `data:image/jpeg;base64,${data}` } : null), [data]);
  if (!picture || !source) return null;
  const [, , width, height] = picture.frame;
  if (!(width > 0) || !(height > 0)) return null;
  return <Image source={source} resizeMode="cover" style={{ width: "100%", aspectRatio: width / height, borderRadius: radius.control, marginTop: space.m }} />;
}
