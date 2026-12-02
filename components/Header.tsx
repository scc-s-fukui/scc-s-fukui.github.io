"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type NavItem = {
  href: string;
  label: string;
};

/** ページの世界観。plain以外は app/retro/*.css の見た目クラスを使う */
export type RetroVariant = "plain" | "museum" | "backroom" | "board" | "arcade";

type HeaderProps = {
  /** いまいる部屋の名前。ロゴの横にリンクではないラベルとして添える（ポータルでは省略） */
  roomLabel?: string;
  /** 部屋間の移動ナビ。省略すると3つの部屋を並べ、空配列にするとナビを出さない */
  navItems?: NavItem[];
  variant?: RetroVariant;
};

// 全ページ共通の部屋間ナビ。各部屋のトップへ飛び、いまいる部屋を強調する
const ROOM_NAV: NavItem[] = [
  { href: "/person/", label: "Person" },
  { href: "/knowledges/", label: "Knowledges" },
  { href: "/playground/", label: "Playground" },
];

// 見た目（色・枠・書体）のクラスだけを世界観ごとに切り替える。レイアウト用ユーティリティは共通
const STYLES: Record<
  RetroVariant,
  { header: string; logo: string; panel: string; link: string; active: string; idle: string }
> = {
  plain: {
    header: "border-b border-line bg-bg/85 backdrop-blur-md",
    logo: "text-lg font-bold text-ink no-underline",
    panel: "border-b border-line bg-bg md:border-none md:bg-transparent",
    link: "border-b border-line md:border-b-2 transition-colors",
    active: "text-ink md:border-accent",
    idle: "text-muted hover:text-ink md:border-transparent",
  },
  museum: {
    header: "hdr hdr-museum",
    logo: "hdr-logo",
    panel: "hdr-panel",
    link: "hdr-link",
    active: "is-active",
    idle: "",
  },
  backroom: {
    header: "hdr hdr-backroom",
    logo: "hdr-logo",
    panel: "hdr-panel",
    link: "hdr-link",
    active: "is-active",
    idle: "",
  },
  board: {
    header: "hdr hdr-board",
    logo: "hdr-logo",
    panel: "hdr-panel",
    link: "hdr-link",
    active: "is-active",
    idle: "",
  },
  arcade: {
    header: "hdr hdr-arcade",
    logo: "hdr-logo",
    panel: "hdr-panel",
    link: "hdr-link",
    active: "is-active",
    idle: "",
  },
};

export default function Header({ roomLabel, navItems = ROOM_NAV, variant = "plain" }: HeaderProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const s = STYLES[variant];

  return (
    <header className={`sticky top-0 z-10 ${s.header}`}>
      <div className="relative mx-auto flex h-16 max-w-content items-center justify-between px-6">
        <div className="flex min-w-0 items-baseline gap-2">
          <Link href="/" className={s.logo}>
            S.Fukui
          </Link>
          {roomLabel && (
            <span className="hdr-room" aria-label={`いまいる部屋: ${roomLabel}`}>
              ／ {roomLabel}
            </span>
          )}
        </div>
        {navItems.length > 0 && (
          <>
            <button
              className="hdr-burger flex min-h-11 min-w-11 flex-col items-center justify-center gap-1 md:hidden"
              aria-label="メニューを開閉"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className="h-0.5 w-5.5 bg-current" />
              <span className="h-0.5 w-5.5 bg-current" />
              <span className="h-0.5 w-5.5 bg-current" />
            </button>
            <nav
              aria-label="部屋の移動"
              className={`${isOpen ? "flex" : "hidden"} ${s.panel} absolute inset-x-0 top-16 flex-col gap-0 md:static md:flex md:flex-row md:gap-6`}
            >
              {navItems.map((item) => {
                // 前方一致で現在地を判定するが、/person/ と /person/works/ のように入れ子の項目があるときは最も長く一致した1つだけを点灯する
                const matchLength = (href: string) =>
                  pathname === href || (href !== "/" && pathname.startsWith(href)) ? href.length : 0;
                const longest = Math.max(...navItems.map((i) => matchLength(i.href)));
                const isActive = longest > 0 && matchLength(item.href) === longest;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`${s.link} px-6 py-4 text-sm no-underline md:px-0 md:py-1.5 ${isActive ? s.active : s.idle}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
