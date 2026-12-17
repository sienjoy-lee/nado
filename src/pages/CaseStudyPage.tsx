import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CatalogueBar from "../components/CatalogueBar";
import Lightbox, { type LightboxImage } from "../components/Lightbox";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import { caseStudies, type CaseImageItem } from "../data/caseStudies";
import { projects } from "../data/projects";
import { useLocale } from "../i18n";
import { assetUrl } from "../utils/asset";

function MultiLine({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, idx) => (
        <Fragment key={idx}>
          {idx > 0 && (
            <>
              {" "}
              <br />
            </>
          )}
          {line}
        </Fragment>
      ))}
    </>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, pick } = useLocale();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const study = slug ? caseStudies[slug] : undefined;

  useEffect(() => {
    if (study) {
      document.title = study.seoTitle;
    }
  }, [study]);

  const { allImages, indexBySrc } = useMemo(() => {
    if (!study) {
      return {
        allImages: [] as LightboxImage[],
        indexBySrc: new Map<string, number>(),
      };
    }
    const list: LightboxImage[] = [];
    const map = new Map<string, number>();

    const register = (item: CaseImageItem) => {
      if (!map.has(item.src)) {
        map.set(item.src, list.length);
        list.push({
          src: assetUrl(item.src),
          alt: pick(item.alt),
          caption: pick(item.alt),
        });
      }
    };

    register(study.heroImage);
    for (const block of study.blocks) {
      if (block.type === "wide") register(block.image);
      if (block.type === "proposition") register(block.image);
      if (block.type === "pair") {
        register(block.images[0]);
        register(block.images[1]);
      }
    }
    return { allImages: list, indexBySrc: map };
  }, [study, pick]);

  if (!study) {
    return <Navigate to="/work" replace />;
  }

  const nextStudy = caseStudies[study.nextSlug];
  const nextSummary = projects.find((p) => p.id === study.nextSlug);

  function renderFigure(
    item: CaseImageItem,
    extraClass = "",
    priority = false,
  ) {
    const idx = indexBySrc.get(item.src) ?? 0;
    const altText = pick(item.alt);
    const figureClass = [extraClass, item.contain ? "is-contain" : ""]
      .filter(Boolean)
      .join(" ");

    return (
      <figure
        className={figureClass || undefined}
        style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}
      >
        <button
          type="button"
          className="monograph-figure-btn"
          onClick={() => setLightboxIndex(idx)}
          aria-label={
            locale === "zh"
              ? `放大查看图片：${altText}`
              : `Open larger view: ${altText}`
          }
        >
          <img
            src={assetUrl(item.src)}
            alt={altText}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            style={
              item.objectPosition
                ? { objectPosition: item.objectPosition }
                : undefined
            }
          />
        </button>
      </figure>
    );
  }

  return (
    <>
      <main className="gallery-shell">
        <CatalogueBar
          label={pick(study.eyebrow)}
          nextName={nextStudy.title}
          nextHref={`/work/${nextStudy.slug}`}
        />

        <article className="monograph-body">
          <header className="monograph-header enter-1">
            <div className="monograph-side">
              <p className="rail-label">{pick(study.eyebrow)}</p>
              <p className="monograph-meta">
                <MultiLine lines={pick(study.metaLines)} />
              </p>
            </div>
            <div>
              <h1>{study.title}</h1>
              <p className="monograph-deck">{pick(study.deck)}</p>
            </div>
          </header>

          <div className="enter-2">
            {renderFigure(study.heroImage, "monograph-wide", true)}
          </div>

          {study.blocks.map((block, idx) => {
            if (block.type === "facts") {
              return (
                <Reveal key={idx} as="section" className="monograph-facts">
                  <p className="rail-label">
                    {locale === "zh" ? "项目概览" : "Project brief"}
                  </p>
                  <div className="monograph-facts-grid">
                    {block.items.map((item, itemIdx) => (
                      <div key={itemIdx}>
                        <span>{pick(item.label)}</span>
                        <p>
                          <MultiLine lines={pick(item.lines)} />
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              );
            }

            if (block.type === "intro" || block.type === "result") {
              return (
                <Reveal key={idx} as="section" className="monograph-chapter">
                  <p className="rail-label">{pick(block.eyebrow)}</p>
                  <div className="monograph-chapter-main">
                    <h2>
                      <MultiLine lines={pick(block.heading)} />
                    </h2>
                    <div className="monograph-cols">
                      <p>{pick(block.columns[0])}</p>
                      <p>{pick(block.columns[1])}</p>
                    </div>
                  </div>
                </Reveal>
              );
            }

            if (block.type === "text") {
              return (
                <Reveal key={idx} as="section" className="monograph-chapter">
                  <p className="rail-label">{pick(block.eyebrow)}</p>
                  <div className="monograph-chapter-main">
                    <h2>
                      <MultiLine lines={pick(block.heading)} />
                    </h2>
                    <p className="monograph-prose">{pick(block.body)}</p>
                  </div>
                </Reveal>
              );
            }

            if (block.type === "proposition") {
              return (
                <Reveal key={idx} as="section" className="monograph-proposition">
                  <div className="monograph-proposition-copy">
                    <div>
                      <p className="rail-label">{pick(block.eyebrow)}</p>
                      <h2>
                        <MultiLine lines={pick(block.heading)} />
                      </h2>
                    </div>
                    <p>{pick(block.body)}</p>
                  </div>
                  {renderFigure(block.image)}
                </Reveal>
              );
            }

            if (block.type === "wide") {
              return (
                <Reveal key={idx}>
                  {renderFigure(block.image, "monograph-wide")}
                </Reveal>
              );
            }

            if (block.type === "pair") {
              return (
                <Reveal key={idx} as="section" className="monograph-pair">
                  {renderFigure(block.images[0])}
                  {renderFigure(block.images[1])}
                </Reveal>
              );
            }

            return null;
          })}

          <Reveal as="footer" className="monograph-next">
            <div className="monograph-next-info">
              <p className="rail-label">
                {locale === "zh" ? "继续浏览下一个案例" : "Next monograph"}
              </p>
              <h2>{nextStudy.title}</h2>
              <p>
                {nextSummary
                  ? pick(nextSummary.scope)
                  : pick(nextStudy.metaLines).join(" · ")}
              </p>
              <div className="monograph-next-links">
                <Link
                  className="gallery-link klein"
                  to={`/work/${nextStudy.slug}`}
                >
                  {locale === "zh"
                    ? `阅读 ${nextStudy.title} 案例`
                    : `Read ${nextStudy.title}`}{" "}
                  <span className="arrow-shift" aria-hidden="true">
                    ↗
                  </span>
                </Link>
                <Link className="gallery-link" to="/work">
                  {locale === "zh" ? "← 返回全部档案" : "← Back to archive"}
                </Link>
              </div>
            </div>

            <Link
              className="monograph-next-thumb"
              to={`/work/${nextStudy.slug}`}
              aria-label={
                locale === "zh"
                  ? `查看下一个案例：${nextStudy.title}`
                  : `View next monograph: ${nextStudy.title}`
              }
            >
              <img
                src={assetUrl(nextStudy.heroImage.src)}
                alt={pick(nextStudy.heroImage.alt)}
                loading="lazy"
              />
            </Link>
          </Reveal>
        </article>
      </main>

      <SiteFooter />

      <Lightbox
        images={allImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </>
  );
}
