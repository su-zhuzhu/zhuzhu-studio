import SITE from "../data/site";
import { useLang } from "../hooks/useLang";
import { t } from "../lib/i18n";

export default function Footer() {
  const lang = useLang();
  // 全站 select-none（海报不该被整段复制），但邮箱和备案号这类要被人抄走的字留个口子
  const linkCls =
    "selectable inline-flex min-h-[32px] items-center no-underline decoration-2 hover:underline";
  return (
    <footer
      id="contact"
      className="mt-0 rule-soft-t bg-[var(--shell-bg)] text-[var(--shell-fg)]"
    >
      <div className="container-zz grid gap-10 py-8 md:grid-cols-[0.75fr_1.25fr] md:items-start">
        <div>
          <p className="selectable m-0 mb-1 font-bold">
            {t(lang, "footer.rights")}
          </p>
        </div>
        <div>
          <p className="mb-1 max-w-[60ch] font-bold leading-[1.55]">
            {t(lang, "footer.vision")}
          </p>
          <nav
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[.95rem]"
            aria-label="Legal"
          >
            {SITE.footerLinks
              .filter((l) => !l.zhOnly || lang === "zh")
              .map((l) => (
                <a key={l.key} href={l.url} className={linkCls}>
                  {l.text || t(lang, "footer." + l.key)}
                </a>
              ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
