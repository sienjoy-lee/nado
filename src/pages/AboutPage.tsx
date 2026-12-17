import { useEffect } from "react";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import { useLocale } from "../i18n";
import { assetUrl } from "../utils/asset";

export default function AboutPage() {
  const { locale } = useLocale();
  const isZh = locale === "zh";

  useEffect(() => {
    document.title = isZh
      ? "关于工作室 — NADU 纳度品牌咨询"
      : "Studio — NADU Brand Consultancy";
  }, [isZh]);

  const offerings = [
    {
      no: "01",
      title: isZh ? "品牌战略 Brand Strategy" : "Brand Strategy",
      desc: isZh
        ? "帮助企业厘清品牌应站在何处、为何重要，将商业抱负转化为可执行、可增长的清晰品牌方向。"
        : "We clarify where a brand should stand and why it should matter, turning business ambition into a focused direction for decisions and growth.",
      deliverables: isZh
        ? "市场调研、受众定义、品牌定位、品牌架构、命名方向"
        : "Research, audience definition, positioning, brand architecture, naming direction",
    },
    {
      no: "02",
      title: isZh ? "品牌识别 Brand Identity" : "Brand Identity",
      desc: isZh
        ? "构建具有高度辨识度的品牌视觉基石，精准传达战略内核，让品牌在跨市场竞争中脱颖而出。"
        : "We create distinctive identity foundations that express the strategy clearly and give the brand a recognisable presence across markets.",
      deliverables: isZh
        ? "识别概念、标志设计、字体系统、色彩体系、语言与视觉原则"
        : "Identity concepts, logo, typography, color, verbal and visual principles",
    },
    {
      no: "03",
      title: isZh ? "视觉指导 Visual Direction" : "Visual Direction",
      desc: isZh
        ? "围绕品牌识别延展视觉语言，让传播画面、产品摄影与日常内容保持内在统一而不流于单调。"
        : "We shape the visual language around the identity so campaigns, imagery and communications feel coherent without becoming repetitive.",
      deliverables: isZh
        ? "艺术指导、图像视觉规范、传播主视觉、核心品牌物料应用"
        : "Art direction, image systems, campaign language, key brand applications",
    },
    {
      no: "04",
      title: isZh ? "品牌系统 Brand Systems" : "Brand Systems",
      desc: isZh
        ? "将抽象的品牌理念转化为内部团队与合作伙伴真正好用的落地工具，支撑业务与触点的持续演进。"
        : "We translate the idea into practical tools that teams and partners can use consistently as the organisation and its touchpoints evolve.",
      deliverables: isZh
        ? "品牌规范手册、版式模板、工具包、多媒介应用与落地陪伴"
        : "Guidelines, templates, toolkits, application systems, implementation support",
    },
    {
      no: "05",
      title: isZh ? "空间设计 Spatial Design" : "Spatial Design",
      desc: isZh
        ? "将品牌带入真实的物理环境之中，在人体尺度与建筑尺度上连接视觉识别、信息沟通与现场体验。"
        : "We bring the brand into physical environments, connecting identity, communication and experience at a human and architectural scale.",
      deliverables: isZh
        ? "品牌展厅、展会空间、零售与办公环境、导视与环境图形"
        : "Showrooms, exhibitions, retail and brand spaces, environmental graphics, wayfinding",
    },
  ];

  return (
    <>
      <main className="gallery-shell studio-monograph">
        <header className="studio-hero">
          <p className="rail-label enter-1">
            {isZh
              ? "关于我们 / NADU 纳度品牌咨询"
              : "Studio / NADU Brand Consultancy"}
          </p>
          <div>
            <h1 className="enter-2">
              {isZh
                ? "由创始人直连主理，从第一个问题到最终落地交付。"
                : "Founder-led from first question to final delivery."}
            </h1>
            <div className="studio-lead enter-3">
              <p>
                {isZh
                  ? "NADU 纳度品牌咨询创立于中国佛山，是一家专注于品牌表达与市场增长关系的独立品牌咨询机构。我们打造战略先行、秩序清晰的视觉系统，帮助品牌建立明确站位与长久信任。"
                  : "NADU Brand Consultancy is an independent brand consultancy based in Foshan, China. We study the relationship between brand expression and marketing growth, creating strategy-led visual systems that clarify position and build meaningful trust with audiences."}
              </p>
              <p>
                {isZh
                  ? "创始人兼设计总监 Lee Travis 全程主导策略分析、设计定位与最终交付。这种高度连续的工作方式减少了沟通损耗，确保从首次对话到上线落地的每一步始终对齐。"
                  : "Founder and Design Director Lee Travis leads the strategic analysis, design positioning and final delivery. This continuity keeps decisions direct and the work aligned from the first conversation to launch."}
              </p>
            </div>
          </div>
        </header>

        <Reveal as="section" className="studio-team-plate">
          <figure>
            <img
              src={assetUrl("/about/team-placeholder.jpg")}
              alt="Temporary placeholder for the NADU team photograph"
            />
          </figure>
          <p className="placeholder-note">
            {isZh
              ? "团队照片与成员资料为阶段性占位内容，正式团队信息将于后续补充。"
              : "Temporary photography for layout review. To be replaced with the NADU team portrait before public launch."}
          </p>
        </Reveal>

        <Reveal as="section" className="studio-overview-grid">
          <article>
            <span className="rail-label">
              {isZh ? "我们的机构" : "Our consultancy"}
            </span>
            <p>
              {isZh
                ? "成立于 2015 年，NADU 是一支 15 人规模的资深团队，将市场策略判断与视觉系统设计融为同一条完整的工作流程。"
                : "Founded in 2015, NADU is a 15-person team bringing marketing strategy and visual design into one connected brand-building process."}
            </p>
          </article>
          <article>
            <span className="rail-label">
              {isZh ? "商务合作" : "New business"}
            </span>
            <p>
              {isZh ? (
                <>
                  中国 · 佛山
                  <br />
                  中文与英文双语服务
                  <br />
                  支持全球远程协作
                </>
              ) : (
                <>
                  Foshan, China
                  <br />
                  Chinese and English
                  <br />
                  Remote collaboration worldwide
                </>
              )}
            </p>
            <a className="gallery-link klein" href="#contact">
              {isZh ? "开始沟通 ↓" : "Start a conversation ↓"}
            </a>
          </article>
        </Reveal>

        <Reveal as="section" className="studio-pillars">
          <article>
            <span className="rail-label">
              {isZh ? "01 / 方法" : "01 / Approach"}
            </span>
            <h2>
              {isZh
                ? "保持好奇心的资深经验。"
                : "Experience with an active curiosity."}
            </h2>
            <p>
              {isZh
                ? "我们将多年实战积累与对既有答案的持续追问结合在一起。策略决定正确方向，设计则让这种方向在市场中变得清晰、独特而有力。"
                : "We combine years of practice with a willingness to question familiar answers. Strategy sets the direction; design makes that direction clear, distinctive and useful in the market."}
            </p>
          </article>
          <article>
            <span className="rail-label">
              {isZh ? "02 / 结构" : "02 / Structure"}
            </span>
            <h2>
              {isZh ? "直接对话，高效决策。" : "Direct access, faster decisions."}
            </h2>
            <p>
              {isZh
                ? "创始人在所有决定项目走向的关键时刻保持深度在场。扁平直接的沟通、敏捷反馈与灵活协作机制，让团队始终聚焦在真正重要的事情上。"
                : "The founder remains involved in the moments that define the work. Direct communication, rapid feedback and a flexible structure keep the process focused."}
            </p>
          </article>
          <article>
            <span className="rail-label">
              {isZh ? "03 / 交付" : "03 / Delivery"}
            </span>
            <h2>
              {isZh ? "立足中国，服务全球。" : "Based in China. Built to travel."}
            </h2>
            <p>
              {isZh
                ? "我们以中英双语服务中国本土、亚洲、北美及其他海外市场客户，通过清晰的远程协作流程确保跨地域项目顺利交付。"
                : "We work in Chinese and English with clients across China, Asia, North America and other international markets through a clear remote collaboration process."}
            </p>
          </article>
        </Reveal>

        <Reveal as="section">
          <header className="studio-offerings-head">
            <p className="rail-label">{isZh ? "核心服务" : "Core offerings"}</p>
            <h2>
              {isZh
                ? "策略与设计无缝连接，从方向判断直至终端交付。"
                : "Strategy and design, connected from direction to delivery."}
            </h2>
          </header>
          <div className="offering-rows">
            {offerings.map((item) => (
              <article key={item.no}>
                <span>{item.no}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <small>{item.deliverables}</small>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="studio-facts">
          <div>
            <h2>{isZh ? "成立背景" : "Established"}</h2>
            <p>
              {isZh ? (
                <>
                  创立于 2015 年
                  <br />
                  15 人专业团队
                  <br />
                  中文及英文工作语言
                </>
              ) : (
                <>
                  Founded in 2015
                  <br />
                  15-person team
                  <br />
                  Chinese and English
                </>
              )}
            </p>
          </div>
          <div>
            <h2>{isZh ? "协作方式" : "Working model"}</h2>
            <p>
              {isZh ? (
                <>
                  创始人主理制
                  <br />
                  直接透明沟通
                  <br />
                  快速迭代反馈
                  <br />
                  灵活远程协同
                </>
              ) : (
                <>
                  Founder-led
                  <br />
                  Direct communication
                  <br />
                  Rapid feedback
                  <br />
                  Flexible collaboration
                </>
              )}
            </p>
          </div>
          <div>
            <h2>{isZh ? "服务区域" : "Reach"}</h2>
            <p>
              {isZh ? (
                <>
                  中国及亚洲市场
                  <br />
                  北美市场
                  <br />
                  全球远程服务
                </>
              ) : (
                <>
                  China and Asia
                  <br />
                  North America
                  <br />
                  Worldwide remote
                </>
              )}
            </p>
          </div>
        </Reveal>

        {/* Preserved Leadership & Team Section */}
        <Reveal as="section" className="studio-members">
          <div className="studio-members-head">
            <p className="rail-label">
              {isZh ? "主理人与核心团队" : "Leadership and team"}
            </p>
            <h2>
              {isZh
                ? "制定方向的人，始终站在项目最前线。"
                : "The people setting the direction stay close to the work."}
            </h2>
          </div>
          <div className="member-grid">
            <article>
              <figure className="member-photo portrait-one">
                <img
                  src={assetUrl("/about/leadership-placeholder.jpg")}
                  alt="Temporary portrait placeholder for Lee Travis"
                />
              </figure>
              <span>01</span>
              <h3>Lee Travis</h3>
              <h4>
                {isZh ? "创始人 & 设计总监" : "Founder & Design Director"}
              </h4>
              <p>
                {isZh
                  ? "主导策略研究与品牌设计定位，并在每个项目从立项至最终交付的全程中保持直接参与。"
                  : "Leads strategic analysis and design positioning, and remains directly involved through the final delivery of each engagement."}
              </p>
            </article>
            <article>
              <figure className="member-photo portrait-two">
                <img
                  src={assetUrl("/about/leadership-placeholder.jpg")}
                  alt="Temporary portrait placeholder for a core team member"
                />
              </figure>
              <span>02</span>
              <h3>Profile forthcoming</h3>
              <h4>Core team member</h4>
              <p>
                Name, role and biography will be added after the team
                information has been confirmed.
              </p>
            </article>
            <article>
              <figure className="member-photo portrait-three">
                <img
                  src={assetUrl("/about/leadership-placeholder.jpg")}
                  alt="Temporary portrait placeholder for a core team member"
                />
              </figure>
              <span>03</span>
              <h3>Profile forthcoming</h3>
              <h4>Core team member</h4>
              <p>
                Name, role and biography will be added after the team
                information has been confirmed.
              </p>
            </article>
          </div>
          <p className="placeholder-note">
            Team photography and the remaining profiles are temporary
            placeholders and will be replaced before public launch.
          </p>
        </Reveal>
      </main>

      <SiteFooter id="contact" variant="about" />
    </>
  );
}
