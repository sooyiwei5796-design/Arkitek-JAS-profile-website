import { nav } from "./site";

export type Style = "modern" | "classic" | "classic2";

/** Link to a page inside one prototype style, e.g. href("modern", "team") -> "/modern/team". */
export const href = (style: Style, page: string) =>
  page ? `/${style}/${page}` : `/${style}/`;

export const navFor = (style: Style, current: string) =>
  nav.map((item) => ({
    ...item,
    url: href(style, item.href),
    current: item.href === current,
  }));
