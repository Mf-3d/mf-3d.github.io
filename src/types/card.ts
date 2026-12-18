export type Card = {
  title: string,
  image?: string,
  description?: string,
  contents: CardContent[],
};

export type CardboardItem = {
  type: "cardboard";
  size: "small" | "medium" | "large";
};

export type RobotItem = {
  type: "robot";
  color: "blue" | "green" | "orange";
};

export type MarqueeItem = Card | CardboardItem | RobotItem;

export function isCardboardItem(
  item: MarqueeItem
): item is CardboardItem {
  return "type" in item && item.type === "cardboard";
}

export function isRobotItem(
  item: MarqueeItem
): item is RobotItem {
  return "type" in item && item.type === "robot";
}

type MarkdownContent = {
  type: "md";
  text: string;
};

type LinkContent = {
  type: "link";
  links: { title: string; url: string }[];
};

// --- 今後ここに追加 ------------------
// type ImageContent = { type: "image"; src: string };
// type CodeContent  = { type: "code"; lang: string; code: string };
// -------------------------------------

type KnownCardContent = MarkdownContent | LinkContent;

type UnknownCardContent = {
  type: string;
  [k: string]: unknown;
};

type CardContent = KnownCardContent | UnknownCardContent;

export function isKnownCardContent(
  c: CardContent
): c is KnownCardContent {
  return c.type === "md" || c.type === "link";
}

export function isLinkContent(
  c: CardContent
): c is LinkContent {
  return c.type === "link";
}

export function isMarkdownContent(
  c: CardContent
): c is MarkdownContent {
  return c.type === "md";
}