import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WORK_GROUPS from "@/content/works.json";

export const metadata: Metadata = {
  title: "Works | S.Fukui",
  description: "作れる範囲と進め方・まとめ役に分けた、これまでの実績の一覧。",
};

const BEZELS = ["beige", "gray", "black"] as const;
const PHOSPHORS = ["green", "amber", "cyan"] as const;

// 積み方の無造作さ（傾き・横ずれ）は、SSRとクライアントで描画結果がずれないよう乱数ではなく固定テーブルで与える
const TILTS = [-1.6, 0.8, -0.6, 1.4, -1.0, 1.9, -0.9, 0.5, -1.7]; // deg
const SHIFTS = [0.3, -0.4, 0.5, -0.2, 0.4, -0.5, 0.2, 0.5, -0.3]; // rem

// 色・傾き・機体番号は棚をまたいだ通し番号で決め、棚が変わっても同じ見た目が続かないようにする
const SHELVES = WORK_GROUPS.map((group, g) => ({
  ...group,
  offset: WORK_GROUPS.slice(0, g).reduce((sum, prev) => sum + prev.items.length, 0),
}));

export default function PersonWorksPage() {
  return (
    <div className="theme-backroom animate-fade-in opacity-0">
      <Header roomLabel="Person" variant="backroom" />

      <main>
        <section className="mx-auto max-w-content px-6 pt-16 pb-4">
          <p className="neon-eyebrow">BACKSTAGE ／ WORKS</p>
          <div className="neon-sign">
            <h1 className="neon-title">できること・やってきたこと</h1>
          </div>
          <p className="backroom-lead">
            これまでの案件での担当を、「作れる範囲」と「進め方・まとめ役」に分けてまとめています。各項目の上に並ぶのは、使ってきた言語・ツールや、担ってきた役割です。
          </p>
          <div className="caution-tape" aria-hidden="true">
            <span>STAFF ONLY ▲ 裏方の仕事場です、ご自由にどうぞ</span>
          </div>
        </section>

        <section className="mx-auto max-w-content px-4 pt-4 pb-12 sm:px-6">
          <div className="crt-room">
            <div className="pipe" aria-hidden="true" />
            <svg className="crt-cables" viewBox="0 0 640 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M120 0 C130 50 60 40 30 80" fill="none" stroke="#050607" strokeWidth="3" />
              <path d="M300 0 C310 60 400 30 430 80" fill="none" stroke="#050607" strokeWidth="3" />
              <path d="M470 0 C460 40 560 50 610 80" fill="none" stroke="#6b1d17" strokeWidth="2.5" />
            </svg>
            {SHELVES.map((shelf) => (
              <section className="crt-shelf" key={shelf.label} aria-labelledby={`shelf-${shelf.offset}`}>
                <h2 className="crt-shelf-label" id={`shelf-${shelf.offset}`}>
                  {shelf.label}
                </h2>
                <div className="relative z-2 grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-x-8">
                  {shelf.items.map((work, j) => (
                    <CrtMonitor work={work} index={shelf.offset + j} zIndex={shelf.items.length - j} key={work.title} />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="works-next">
            <Link className="neon-exit" href="/knowledges/">
              根拠となる記事を読む（Knowledges）▶
            </Link>
          </p>
        </section>
      </main>

      <Footer backHref="/person/" backLabel="Person に戻る" variant="backroom" />
    </div>
  );
}

type Work = (typeof WORK_GROUPS)[number]["items"][number];

// 実績1件を、積み上げたCRTモニター1台として描く
// index は棚をまたいだ通し番号、zIndex は同じ棚の中で上段ほど手前に来るよう指定する
function CrtMonitor({ work, index, zIndex }: { work: Work; index: number; zIndex: number }) {
  return (
    <article
      id={work.id}
      className="crt"
      data-bezel={BEZELS[(index + Math.floor(index / 3)) % BEZELS.length]}
      data-phosphor={PHOSPHORS[(index * 2) % PHOSPHORS.length]}
      style={
        {
          "--crt-tilt": `${TILTS[index % TILTS.length]}deg`,
          "--crt-shift": `${SHIFTS[index % SHIFTS.length]}rem`,
          "--crt-z": zIndex,
        } as CSSProperties
      }
    >
      <div className="crt-vent" aria-hidden="true" />
      <div className="crt-glass">
        <div className="crt-content">
          <p className="crt-tags">
            {work.tags.map((tag) => (
              <span className="crt-tag" key={tag}>
                [{tag}]
              </span>
            ))}
          </p>
          <h3 className="crt-title">
            {/* 見出しに添えた言い換え（全角括弧部分）は途中で折り返すと読みにくいため、ひとかたまりで改行させる */}
            {work.title.split(/(（[^）]*）)/).map((part, k) =>
              part.startsWith("（") ? (
                <span className="inline-block" key={k}>
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h3>
          {work.desc
            .split("\n")
            .filter((line) => line.trim() !== "")
            .map((line) => (
              <p className="crt-desc" key={line}>
                {line}
              </p>
            ))}
          {"links" in work &&
            work.links?.map((link) => (
              <p className="crt-desc" key={link.href}>
                <Link className="crt-link" href={link.href}>
                  {link.label} ▶
                </Link>
              </p>
            ))}
        </div>
      </div>
      <div className="crt-base" aria-hidden="true">
        <span>
          <span className="crt-led" />
          PWR
        </span>
        <span>CRT-{String(index + 1).padStart(2, "0")}</span>
      </div>
    </article>
  );
}
