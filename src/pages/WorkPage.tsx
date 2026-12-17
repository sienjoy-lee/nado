import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import {
  projects,
  type ProjectCategory,
  type ProjectSummary,
} from "../data/projects";
import { useLocale } from "../i18n";
import { assetUrl } from "../utils/asset";

type FilterKey = "all" | ProjectCategory;

export default function WorkPage() {
  const { locale, pick } = useLocale();
  const isZh = locale === "zh";
  const location = useLocation();

  const [view, setView] = useState<"gallery" | "index">(() =>
    window.location.hash === "#index" ? "index" : "gallery",
  );
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<ProjectSummary | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.title = isZh
      ? "作品档案 — NADU 纳度品牌咨询"
      : "Archive — NADU Brand Consultancy";
  }, [isZh]);

  useEffect(() => {
    if (location.hash === "#index") {
      setView("index");
    } else if (location.hash === "#gallery") {
      setView("gallery");
    }
  }, [location.hash]);

  useEffect(() => {
    if (!selected) return;
    dialogRef.current?.showModal();
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [filter]);

  function switchView(next: "gallery" | "index") {
    setView(next);
    window.history.replaceState(null, "", `#${next}`);
  }

  function closeModal() {
    dialogRef.current?.close();
    setSelected(null);
  }

  const filterTabs: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: isZh ? "全部作品" : "All" },
    { key: "strategy", label: isZh ? "品牌战略" : "Strategy" },
    { key: "identity", label: isZh ? "视觉识别" : "Identity" },
    { key: "spatial", label: isZh ? "空间与系统" : "Spatial & Systems" },
  ];

  return (
    <>
      <main className="gallery-shell archive-page">
        <header className="archive-header enter-1">
          <span className="rail-label">
            {isZh ? "作品档案 / 2015–2024" : "Exhibition Archive / 2015–2024"}
          </span>
          <div>
            <h1>{isZh ? "作品档案。" : "Archive."}</h1>
            <p>
              {isZh
                ? "涵盖品牌战略、视觉识别与空间体验的精选实践。不同行业课题，始终如一的细节尺度。"
                : "A curated archive of brand strategy, visual identity and spatial systems across industries."}
            </p>
          </div>
        </header>

        <div className="archive-controls enter-2">
          <div
            className="discipline-tabs"
            role="group"
            aria-label={isZh ? "按专业领域筛选" : "Filter projects by discipline"}
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className="discipline-tab"
                aria-pressed={filter === tab.key}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="view-toggle"
            aria-label={isZh ? "视图切换" : "View mode"}
          >
            <span className="view-count">
              {String(filteredProjects.length).padStart(2, "0")}{" "}
              {isZh ? "件展品" : "WORKS"}
            </span>
            <button
              type="button"
              aria-pressed={view === "gallery"}
              onClick={() => switchView("gallery")}
            >
              ▦ {isZh ? "展陈" : "Exhibition"}
            </button>
            <button
              type="button"
              aria-pressed={view === "index"}
              onClick={() => switchView("index")}
            >
              ☰ {isZh ? "索引" : "Index"}
            </button>
          </div>
        </div>

        {view === "gallery" ? (
          <div className="exhibition-grid">
            {filteredProjects.map((p, idx) => {
              const coverSrc = p.workCover ?? p.image;
              const altText = isZh
                ? `${p.title} 品牌识别展示`
                : `${p.title} brand identity`;
              const layoutClass =
                idx % 4 === 0
                  ? "is-wide-plate"
                  : idx % 4 === 1
                    ? "is-companion-plate"
                    : "";

              const cardContent = (
                <>
                  <div className="exhibition-cover">
                    <img src={assetUrl(coverSrc)} alt={altText} loading="lazy" />
                  </div>
                  <div className="exhibition-caption">
                    <div>
                      <div className="exhibition-caption-meta">
                        <span>Pl. {p.no}</span>
                        <h2>{p.title}</h2>
                      </div>
                      <p>
                        {pick(p.industry)} · {pick(p.scope)}
                      </p>
                    </div>
                    <span className="exhibition-arrow" aria-hidden="true">
                      {p.href ? "↗" : "+"}
                    </span>
                  </div>
                </>
              );

              return (
                <Reveal
                  key={p.id}
                  as="article"
                  className={`exhibition-card ${layoutClass}`.trim()}
                  delay={(idx % 2) * 80}
                >
                  <div id={p.id}>
                    {p.href ? (
                      <Link to={p.href}>{cardContent}</Link>
                    ) : (
                      <button
                        type="button"
                        className="archive-modal-trigger"
                        onClick={() => setSelected(p)}
                        aria-label={
                          isZh ? `预览 ${p.title} 图片` : `Preview ${p.title}`
                        }
                      >
                        {cardContent}
                      </button>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div>
            <div className="index-table-head">
              <span>{isZh ? "序号" : "Pl."}</span>
              <span>{isZh ? "缩略图" : "Preview"}</span>
              <span>{isZh ? "项目名称" : "Project"}</span>
              <span>{isZh ? "所属行业" : "Industry"}</span>
              <span>{isZh ? "服务范围" : "Scope"}</span>
              <span />
            </div>

            {filteredProjects.map((p) => {
              const coverSrc = p.workCover ?? p.image;
              const altText = isZh
                ? `${p.title} 品牌识别展示`
                : `${p.title} brand identity`;

              const rowContent = (
                <div className="index-row-inner">
                  <span className="index-no">{p.no}</span>
                  <div className="index-thumb">
                    <img src={assetUrl(coverSrc)} alt={altText} loading="lazy" />
                  </div>
                  <div className="index-title-cell">
                    <h2>{p.title}</h2>
                    {!p.href && (
                      <span className="index-preview-tag">
                        {isZh ? "图片预览" : "Image preview"}
                      </span>
                    )}
                  </div>
                  <span className="index-industry">{pick(p.industry)}</span>
                  <span className="index-scope">{pick(p.scope)}</span>
                  <span className="index-action arrow-shift" aria-hidden="true">
                    {p.href ? "↗" : "+"}
                  </span>
                </div>
              );

              return (
                <Reveal key={p.id} as="article" className="index-row">
                  <div id={p.id}>
                    {p.href ? (
                      <Link to={p.href}>{rowContent}</Link>
                    ) : (
                      <button
                        type="button"
                        className="archive-modal-trigger"
                        onClick={() => setSelected(p)}
                        aria-label={
                          isZh ? `预览 ${p.title} 图片` : `Preview ${p.title}`
                        }
                      >
                        {rowContent}
                      </button>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        <dialog
          ref={dialogRef}
          className="archive-dialog"
          onCancel={closeModal}
          aria-labelledby="archive-modal-title"
        >
          <div className="dialog-header">
            <div>
              <h2 id="archive-modal-title">{selected?.title}</h2>
              <p>{selected ? pick(selected.scope) : ""}</p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="dialog-close-btn"
              onClick={closeModal}
              aria-label={isZh ? "关闭图片预览" : "Close preview"}
            >
              {isZh ? "关闭 ×" : "Close ×"}
            </button>
          </div>
          {selected && (
            <img
              src={assetUrl(selected.image)}
              alt={
                isZh
                  ? `${selected.title} 品牌形象展示`
                  : `${selected.title} identity presentation`
              }
            />
          )}
          <p className="dialog-caption">
            {selected ? pick(selected.description) : ""} ·{" "}
            {isZh ? "完整案例详情即将上线。" : "Full monograph to follow."}
          </p>
        </dialog>
      </main>

      <SiteFooter />
    </>
  );
}
