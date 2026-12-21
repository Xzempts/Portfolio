import {
  siArduino,
  siBurpsuite,
  siC,
  siCplusplus,
  siCss,
  siElastic,
  siGnubash,
  siHtml5,
  siLinux,
  siMetasploit,
  siMysql,
  siPfsense,
  siPython,
  siSnort,
  siWireshark,
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
};

// 3×5 grid — consumed by the 3D keyboard (one icon per keycap) and, on mobile,
// by the flat list below for the static skills grid that replaces the
// hover-driven keyboard interaction. Icons map to the security toolkit on the
// résumé. Taglines live in the i18n dictionary under `keyboard.taglines.<slug>`.
export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [siPython, siGnubash, siMysql, siHtml5, siCss],
  [siMetasploit, siBurpsuite, siWireshark, siSnort, siElastic],
  // pfSense's brand hex (#212121) is near-black and vanishes on the dark
  // keycaps/cards, so it renders in a lifted slate instead.
  [{ ...siPfsense, hex: "B0BEC5" }, siLinux, siC, siCplusplus, siArduino],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();
