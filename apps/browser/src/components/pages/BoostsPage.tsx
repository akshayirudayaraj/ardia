import { useEffect, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSettings, useTab } from "../../state/browser/hooks";
import { openInternalPage } from "../../state/pages/urls";
import { boostOrNew, boostSummary, removeBoost, saveBoost, toggleBoost } from "../../state/site/boostApply";
import { BOOST_TEXT_SIZES, boostHost, isBoostColor, type Boost, type BoostColors, type BoostFont } from "../../state/site/boosts";
import { Box, Button, Checkbox, EmptyState, Group, PopUp, Row, space, Text, TextField, type Option, useTheme } from "../ui";
import { matchesQuery, PAGE_WIDTH, PageHeader } from "./PageLayout";
import { BOOST_BACKGROUNDS, BOOST_INKS, boostSwatch, pageList } from "./tokens";

const SIZES: Option<string>[] = BOOST_TEXT_SIZES.map((size) => ({ value: String(size), title: size === 100 ? "Page size" : `${size}%` }));
const COLORS: Option<BoostColors>[] = [
  { value: "page", title: "Page colors" },
  { value: "dark", title: "Dark" },
  { value: "sepia", title: "Sepia" },
  { value: "gray", title: "Grayscale" },
];
const FONTS: Option<BoostFont>[] = [
  { value: "page", title: "Page font" },
  { value: "system", title: "System" },
  { value: "serif", title: "Serif" },
  { value: "rounded", title: "Rounded" },
  { value: "mono", title: "Monospace" },
];

export function BoostsPage({ tabId, site }: { tabId: string; site: string }) {
  const windowId = useTab(tabId, (t) => t?.windowId ?? "");
  const boosts = useSettings((s) => s.boosts);
  const editing = boostHost(`https://${site}/`);
  const [query, setQuery] = useState("");
  const hosts = Object.keys(boosts).sort().filter((h) => matchesQuery(query, h));
  const edit = (host: string | null) => openInternalPage("boosts", windowId, host ? { query: host } : {});

  return (
    <View style={FILL}>
      <PageHeader title="Boosts" query={query} onQuery={setQuery} actions={editing ? <Button title="All Boosts" onPress={() => edit(null)} /> : null} />
      <ScrollView contentContainerStyle={LIST}>
        <View style={COLUMN}>
          {editing ? <BoostEditor key={editing} host={editing} boost={boostOrNew(boosts, editing)} saved={!!boosts[editing]} onDone={() => edit(null)} /> : null}
          {!editing && hosts.length === 0 ? (
            <EmptyState symbol="paintbrush" title={query ? "No Boosts matching that search" : "Change how a site looks"} subtitle="Open a site, then run New Boost from the command bar." />
          ) : null}
          {!editing && hosts.length > 0 ? (
            <Group>
              {hosts.map((host) => (
                <Row key={host} title={host} description={boosts[host]!.enabled ? boostSummary(boosts[host]!) : "Off"}>
                  <Box row gap="m">
                    <Checkbox value={boosts[host]!.enabled} onChange={() => toggleBoost(host)} />
                    <Button title="Edit" onPress={() => edit(host)} />
                  </Box>
                </Row>
              ))}
            </Group>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

function ColorField({ value, swatches, onChange }: { value: string; swatches: readonly string[]; onChange: (color: string) => void }) {
  const theme = useTheme();
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <Box row style={SWATCH_ROW}>
      {swatches.map((color) => (
        <Pressable key={color} onPress={() => onChange(color)}>
          <View style={[SWATCH, { backgroundColor: color, borderColor: color.toLowerCase() === value.toLowerCase() ? theme.accent : theme.groupBorder }]} />
        </Pressable>
      ))}
      <Button title="Page" onPress={() => onChange("")} />
    <TextField
      value={text}
      onChangeText={(next) => {
        setText(next);
        const color = next.trim();
        if (isBoostColor(color)) onChange(color);
      }}
      placeholder="Page color"
      invalid={!isBoostColor(text.trim())}
      mono
      width={HEX_WIDTH}
    />
    </Box>
  );
}

function BoostEditor({ host, boost, saved, onDone }: { host: string; boost: Boost; saved: boolean; onDone: () => void }) {
  const [draft, setDraft] = useState(boost);
  useEffect(() => setDraft(boost), [boost]);
  const change = (patch: Partial<Boost>) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    saveBoost(host, next);
  };
  return (
    <View style={EDITOR}>
      <Text weight="semibold" size="large">
        {host}
      </Text>
      <Group>
        <Row title="Boost this site" description="Turn the Boost off to see the site as it is.">
          <Checkbox value={draft.enabled} onChange={(enabled) => change({ enabled })} />
        </Row>
        <Row title="Text size">
          <PopUp value={String(draft.textSize)} options={SIZES} onChange={(size) => change({ textSize: Number(size) })} minWidth={POPUP_WIDTH} />
        </Row>
        <Row title="Colors">
          <PopUp value={draft.colors ?? "page"} options={COLORS} onChange={(colors) => change({ colors })} minWidth={POPUP_WIDTH} />
        </Row>
        <Row title="Background color" description="A hex color: # and six digits. Empty keeps the page's own.">
          <ColorField value={draft.background ?? ""} swatches={BOOST_BACKGROUNDS} onChange={(background) => change({ background })} />
        </Row>
        <Row title="Text color" description="Links keep their own color.">
          <ColorField value={draft.ink ?? ""} swatches={BOOST_INKS} onChange={(ink) => change({ ink })} />
        </Row>
        <Row title="Font">
          <PopUp value={draft.font} options={FONTS} onChange={(font) => change({ font })} minWidth={POPUP_WIDTH} />
        </Row>
      </Group>
      <Text weight="medium">CSS</Text>
      <TextField value={draft.css} onChangeText={(css) => change({ css })} placeholder="body { background: black !important; }" multiline mono width="100%" />
      <Text weight="medium">JavaScript</Text>
      <TextField value={draft.js} onChangeText={(js) => change({ js })} placeholder="Runs once on each page of this site" multiline mono width="100%" />
      <Box row gap="m">
        <Button title="Done" onPress={onDone} />
        {saved ? (
          <Button
            title="Delete Boost"
            kind="destructive"
            onPress={() => {
              removeBoost(host);
              onDone();
            }}
          />
        ) : null}
      </Box>
    </View>
  );
}

const FILL = { flex: 1 } as const;
const POPUP_WIDTH = 150;
const HEX_WIDTH = 96;
const SWATCH_ROW = { alignItems: "center", gap: boostSwatch.gap } as const;
const SWATCH = { width: boostSwatch.size, height: boostSwatch.size, borderRadius: boostSwatch.size / 2, borderWidth: 2 } as const;
const LIST = { alignItems: "center", paddingTop: space.m, paddingBottom: pageList.endPad } as const;
const COLUMN = { width: PAGE_WIDTH - 2 * space.xl, maxWidth: "100%", gap: space.l } as const;
const EDITOR = { gap: space.m } as const;
