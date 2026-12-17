import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLocale } from "../i18n";

export default function SiteHeader() {
  const { pathname } = useLocation();
  const { locale, toggleLocale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const drawerOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  function handleInquireClick(e: MouseEvent<HTMLAnchorElement>) {
    setOpenPath(null);
    if (pathname === "/about") {
      e.preventDefault();
      const target = document.getElementById("contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", "/about#contact");
      }
    }
  }

  const isSelected = pathname === "/";
  const isArchive = pathname.startsWith("/work");
  const isStudio = pathname === "/about";

  return (
    <>
      <header
        className="exhibition-header"
        data-scrolled={scrolled ? "true" : "false"}
      >
        <div className="exhibition-header-inner">
          <Link
            to="/"
            className="brand-mark-link"
            aria-label={locale === "zh" ? "返回 NADU 首页" : "NADU home"}
          >
            <span className="nadu-wordmark">NADU</span>
            <span className="brand-coord">
              {locale === "zh" ? "佛山 · 服务全球" : "Foshan · Worldwide"}
            </span>
          </Link>

          <nav
            className="exhibition-nav"
            aria-label={locale === "zh" ? "主导航" : "Main navigation"}
          >
            <Link to="/" aria-current={isSelected ? "page" : undefined}>
              <span className="nav-dot" aria-hidden="true" />
              {locale === "zh" ? "精选展陈" : "Selected"}
            </Link>
            <Link to="/work" aria-current={isArchive ? "page" : undefined}>
              <span className="nav-dot" aria-hidden="true" />
              {locale === "zh" ? "作品档案" : "Archive"}
            </Link>
            <Link to="/about" aria-current={isStudio ? "page" : undefined}>
              <span className="nav-dot" aria-hidden="true" />
              {locale === "zh" ? "工作室" : "Studio"}
            </Link>
          </nav>

          <div className="header-right">
            <button
              type="button"
              className="lang-switch"
              onClick={toggleLocale}
              aria-label={
                locale === "zh"
                  ? "Switch language to English"
                  : "切换网站语言为中文"
              }
            >
              <span className={locale === "en" ? "is-active" : undefined}>
                EN
              </span>
              <span className="sep">/</span>
              <span className={locale === "zh" ? "is-active" : undefined}>
                中
              </span>
            </button>

            <Link
              to="/about#contact"
              className="inquire-link"
              onClick={handleInquireClick}
            >
              {locale === "zh" ? "合作咨询" : "Inquire"}{" "}
              <span className="arrow-shift" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <div className="mobile-header-actions">
            <button
              type="button"
              className="lang-switch"
              onClick={toggleLocale}
              aria-label={
                locale === "zh"
                  ? "Switch language to English"
                  : "切换网站语言为中文"
              }
            >
              <span className={locale === "en" ? "is-active" : undefined}>
                EN
              </span>
              <span className="sep">/</span>
              <span className={locale === "zh" ? "is-active" : undefined}>
                中
              </span>
            </button>

            <button
              type="button"
              className="mobile-menu-trigger"
              aria-expanded={drawerOpen}
              aria-controls="mobile-exhibition-drawer"
              onClick={() =>
                setOpenPath((prev) => (prev === pathname ? null : pathname))
              }
            >
              {drawerOpen
                ? locale === "zh"
                  ? "关闭"
                  : "Close"
                : locale === "zh"
                  ? "菜单"
                  : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          id="mobile-exhibition-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "zh" ? "移动端菜单" : "Mobile navigation"}
        >
          <nav aria-label={locale === "zh" ? "移动导航" : "Mobile links"}>
            <Link
              to="/"
              aria-current={isSelected ? "page" : undefined}
              onClick={() => setOpenPath(null)}
            >
              <span>{locale === "zh" ? "精选展陈" : "Selected"}</span>
              <span>↗</span>
            </Link>
            <Link
              to="/work"
              aria-current={isArchive ? "page" : undefined}
              onClick={() => setOpenPath(null)}
            >
              <span>{locale === "zh" ? "作品档案" : "Archive"}</span>
              <span>↗</span>
            </Link>
            <Link
              to="/about"
              aria-current={isStudio ? "page" : undefined}
              onClick={() => setOpenPath(null)}
            >
              <span>{locale === "zh" ? "工作室" : "Studio"}</span>
              <span>↗</span>
            </Link>
            <Link to="/about#contact" onClick={handleInquireClick}>
              <span>{locale === "zh" ? "合作咨询" : "Inquire"}</span>
              <span>↗</span>
            </Link>
          </nav>

          <div className="mobile-drawer-footer">
            <span>
              {locale === "zh"
                ? "NADU 纳度品牌咨询 · 佛山 / 服务全球"
                : "NADU Brand Consultancy · Foshan, China / Working worldwide"}
            </span>
            <a href="mailto:travis@bynadu.com?subject=Project%20inquiry%20%E2%80%94%20NADU">
              travis@bynadu.com ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
}
