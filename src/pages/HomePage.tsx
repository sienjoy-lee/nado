import { useEffect } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import { projects } from "../data/projects";
import { useLocale } from "../i18n";
import { assetUrl } from "../utils/asset";

export default function HomePage() {
  const { locale, pick } = useLocale();
  const isZh = locale === "zh";

  useEffect(() => {
    document.title = isZh
      ? "NADU 纳度品牌咨询 — 策略与视觉识别"
      : "NADU Brand Consultancy — Strategy & Identity";
  }, [isZh]);

  const teaserProjects = projects.filter((p) => !p.href);
  const disciplines = isZh
    ? ["品牌战略", "视觉识别", "艺术指导", "品牌系统", "空间体验"]
    : [
        "Brand Strategy",
        "Brand Identity",
        "Visual Direction",
        "Brand Systems",
        "Spatial Design",
      ];

  return (
    <>
      <main>
        <div className="gallery-shell">
          {/* Exhibition Opening */}
          <section className="exhibition-opening">
            <div className="opening-bar mono-label enter-1">
              <span>
                {isZh
                  ? "NADU 纳度品牌咨询 — 中国佛山 · 服务全球"
                  : "NADU Brand Consultancy — Foshan · Working Worldwide"}
              </span>
              <span>{isZh ? "创立于 2015 年" : "Est. 2015"}</span>
            </div>

            <div className="opening-grid">
              <h1 className="enter-2">
                {isZh ? (
                  <>
                    清晰先于形式，
                    <br />
                    为长久而造品牌。
                  </>
                ) : (
                  <>
                    Clarity before form.
                    <br />
                    Brands built to endure.
                  </>
                )}
              </h1>

              <div className="opening-thesis enter-3">
                <p>
                  {isZh
                    ? "我们将商业战略、视觉识别与真实的空间场景串联成克制而有力的品牌系统，使每个决定在时间与尺度面前都站得住脚。"
                    : "We connect strategy, visual identity and physical space into disciplined brand systems built to hold their value across markets and time."}
                </p>
                <span className="klein">
                  {isZh
                    ? "创始人主理 · 从第一个问题直至最终落地"
                    : "Founder-led since 2015 · Direct from first question to launch"}
                </span>
              </div>
            </div>
          </section>

          {/* Room 01 — UBESS */}
          <Reveal as="section" className="room-ubess" aria-label="UBESS">
            <Link
              to="/work/ubess"
              className="plate-frame ubess-hero-plate"
              aria-label={isZh ? "查看 UBESS 完整案例" : "Explore UBESS monograph"}
            >
              <img
                src={assetUrl("/work/ubess/hero-architecture-v2.jpg")}
                alt={
                  isZh
                    ? "UBESS 建筑外立面品牌标识应用"
                    : "UBESS identity on an architectural facade"
                }
              />
            </Link>

            <div className="ubess-diptych">
              <div className="ubess-diptych-left">
                <Link
                  to="/work/ubess"
                  className="plate-frame"
                  aria-label="UBESS wordmark"
                >
                  <img
                    src={assetUrl("/work/ubess/01.webp")}
                    alt={isZh ? "UBESS 标准字标" : "UBESS wordmark"}
                    loading="lazy"
                  />
                </Link>

                <div className="wall-label">
                  <span className="wall-label-code">
                    {isZh ? "展品 01 — UBESS" : "Pl. 01 — UBESS"}
                  </span>
                  <h2>UBESS</h2>
                  <p className="wall-label-scope">
                    {isZh
                      ? "品牌定位 · 视觉识别 · 延展应用 / 2024"
                      : "Brand positioning · Identity · Applications / 2024"}
                  </p>
                  <p className="wall-label-note">
                    {isZh
                      ? "以色彩与肌理为支点的模块化识别系统，将上游材料企业重塑为面向设计师的家居色彩品牌。"
                      : "A modular identity linking texture and colour, repositioning a material manufacturer as a design-led home brand."}
                  </p>
                  <Link className="gallery-link" to="/work/ubess">
                    {isZh ? "阅读完整案例" : "View monograph"}{" "}
                    <span className="arrow-shift" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <Link
                to="/work/ubess"
                className="plate-frame ubess-diptych-right"
                aria-label="UBESS colour proposition"
              >
                <img
                  src={assetUrl("/work/ubess/06.webp")}
                  alt={
                    isZh
                      ? "UBESS 色彩与材质品牌主张"
                      : "UBESS colour and material brand proposition"
                  }
                  loading="lazy"
                />
              </Link>
            </div>
          </Reveal>

          {/* Room 02 — PAIDO */}
          <Reveal as="section" className="room-paido" aria-label="PAIDO">
            <div className="paido-hang">
              <div className="paido-hang-meta">
                <div className="wall-label">
                  <span className="wall-label-code">
                    {isZh ? "展品 02 — PAIDO" : "Pl. 02 — PAIDO"}
                  </span>
                  <h2>PAIDO</h2>
                  <p className="wall-label-scope">
                    {isZh
                      ? "视觉识别 · 规范手册 · 展厅空间 / 2024"
                      : "Visual identity · Brand guidelines · Showroom / 2024"}
                  </p>
                  <p className="wall-label-note">
                    {isZh
                      ? "从产品细节、吊牌物料延伸至极简展厅与导视系统的全链路门窗视觉规范。"
                      : "A restrained black-and-white identity system carried from product tags and manuals into the showroom."}
                  </p>
                  <Link className="gallery-link" to="/work/paido">
                    {isZh ? "阅读完整案例" : "View monograph"}{" "}
                    <span className="arrow-shift" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>

              <Link
                to="/work/paido"
                className="plate-frame paido-panorama"
                aria-label={isZh ? "查看 PAIDO 完整案例" : "Explore PAIDO monograph"}
              >
                <img
                  src={assetUrl("/work/paido/104.webp")}
                  alt={
                    isZh
                      ? "PAIDO 极简门窗展厅前厅形象墙"
                      : "PAIDO wordmark on the wall of a light-filled showroom reception"
                  }
                  loading="lazy"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Room 03 — Full-Bleed Dark Exhibition Interlude (DELOSA) */}
        <section className="dark-room" aria-label="DELOSA">
          <div className="gallery-shell">
            <Reveal className="dark-room-header">
              <span className="dark-room-code">
                {isZh ? "暗房展陈 03 — DELOSA" : "Dark Room · Pl. 03 — DELOSA"}
              </span>
              <div className="dark-room-title">
                <h2>
                  {isZh ? (
                    <>
                      一个字形。
                      <br />
                      一套语言。
                      <br />
                      整个品牌系统。
                    </>
                  ) : (
                    <>
                      A letterform.
                      <br />
                      A language.
                      <br />
                      A whole system.
                    </>
                  )}
                </h2>
                <div className="dark-room-copy">
                  <p>
                    {isZh
                      ? "以圆形、弧线与三角几何单元，将建筑门窗的精密结构转化为跨越五金、印刷物与数字界面的统一秩序。"
                      : "Circles, curves and triangles extend DELOSA’s wordmark across hardware, print and architectural surfaces."}
                  </p>
                  <Link
                    className="gallery-link dark-room-link"
                    to="/work/delosa"
                  >
                    {isZh ? "进入 DELOSA 展陈" : "Explore DELOSA monograph"}{" "}
                    <span className="arrow-shift" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal className="dark-room-plates">
              <Link
                to="/work/delosa"
                className="plate-frame dark-room-lead"
                aria-label="DELOSA geometric graphic system"
              >
                <img
                  src={assetUrl("/work/delosa/15.webp")}
                  alt={
                    isZh
                      ? "DELOSA 几何图形识别系统"
                      : "DELOSA geometric graphic system"
                  }
                  loading="lazy"
                />
              </Link>
              <div className="dark-room-stack">
                <Link
                  to="/work/delosa"
                  className="plate-frame"
                  aria-label="DELOSA door hardware application"
                >
                  <img
                    src={assetUrl("/work/delosa/16.webp")}
                    alt={
                      isZh
                        ? "DELOSA 门窗五金细节应用"
                        : "DELOSA door hardware application"
                    }
                    loading="lazy"
                  />
                </Link>
                <Link
                  to="/work/delosa"
                  className="plate-frame"
                  aria-label="DELOSA printed brand materials"
                >
                  <img
                    src={assetUrl("/work/delosa/24.webp")}
                    alt={
                      isZh
                        ? "DELOSA 品牌印刷物料"
                        : "DELOSA printed brand materials"
                    }
                    loading="lazy"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Room 04 — Archive Teaser Strip & Studio Perspective */}
        <div className="gallery-shell">
          <Reveal as="section" className="archive-teaser">
            <div className="archive-teaser-head">
              <span className="rail-label">
                {isZh ? "档案索引预览" : "Archive Index"}
              </span>
              <div className="archive-teaser-sub">
                <div>
                  <h2>
                    {isZh
                      ? "更多行业实践与视觉档案。"
                      : "Further works in the archive."}
                  </h2>
                  <p>
                    {isZh
                      ? "涵盖家居生活、精密五金、新型材料、门窗与珠宝领域。"
                      : "Spanning home living, precision hardware, new materials, glazing and jewellery."}
                  </p>
                </div>
                <Link className="gallery-link" to="/work">
                  {isZh ? "进入全部 08 个项目档案" : "Enter full archive (08)"}{" "}
                  <span className="arrow-shift" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            <div className="teaser-list">
              {teaserProjects.map((p) => (
                <Link
                  key={p.id}
                  to={`/work#${p.id}`}
                  className="teaser-card"
                >
                  <div className="teaser-thumb">
                    <img
                      src={assetUrl(p.workCover ?? p.image)}
                      alt={p.title}
                      loading="lazy"
                    />
                  </div>
                  <span>Pl. {p.no}</span>
                  <h3>{p.title}</h3>
                  <small>{pick(p.industry)}</small>
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" className="studio-perspective">
            <span className="rail-label">
              {isZh ? "工作室 / 我们的视角" : "The Studio / Perspective"}
            </span>
            <div className="studio-perspective-main">
              <h2>
                {isZh ? (
                  <>
                    更紧密的协同关系，
                    <br />
                    更长远的品牌视野。
                  </>
                ) : (
                  <>
                    A close working relationship.
                    <br />
                    A wider view of your brand.
                  </>
                )}
              </h2>
              <p>
                {isZh
                  ? "NADU 纳度是一家立足中国佛山的独立品牌咨询机构。我们将品牌战略、视觉识别与品牌系统整合于同一条工作脉络中，由创始人全程深度参与策略判断与最终落地。"
                  : "NADU is an independent brand consultancy based in Foshan, China. We bring strategy, visual identity and brand systems together, with direct founder involvement throughout the work."}
              </p>
              <div className="discipline-tags">
                {disciplines.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <Link className="gallery-link klein" to="/about">
                {isZh ? "了解 NADU 工作室" : "Meet the studio"}{" "}
                <span className="arrow-shift" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
