import { useLocale } from "../i18n";

type SiteFooterProps = {
  id?: string;
  variant?: "default" | "about";
};

export default function SiteFooter({
  id,
  variant = "default",
}: SiteFooterProps) {
  const { locale } = useLocale();
  const isZh = locale === "zh";

  const eyebrow =
    variant === "about"
      ? isZh
        ? "开始对话"
        : "Start a conversation"
      : isZh
        ? "委托咨询"
        : "Commission";

  const heading =
    variant === "about"
      ? isZh
        ? "有一个值得认真解决的品牌课题？"
        : "Have a brand challenge worth solving?"
      : isZh
        ? "你正在打造什么样的品牌？"
        : "What are you building?";

  const subtitle =
    variant === "about"
      ? isZh
        ? "告诉我们你正在构建的业务、所处阶段与需要改变的关键问题，我们会以清晰的下一步方向回复你。"
        : "Tell us what you are building, where you are and what needs to change. We will respond with a focused next step."
      : isZh
        ? "让我们从提出正确的问题开始。"
        : "Let’s start with the right questions.";

  return (
    <footer id={id} className="klein-wall-footer">
      <div className="klein-wall-inner">
        <div>
          <p className="klein-wall-eyebrow">{eyebrow}</p>
          <h2>{heading}</h2>
          <p className="klein-wall-sub">{subtitle}</p>
        </div>

        <a
          className="klein-wall-email"
          href="mailto:travis@bynadu.com?subject=Project%20inquiry%20%E2%80%94%20NADU"
        >
          travis@bynadu.com{" "}
          <span className="arrow-shift" aria-hidden="true">
            ↗
          </span>
        </a>

        <div className="klein-wall-colophon">
          <span>
            {isZh
              ? "NADU 纳度品牌咨询 · 策略与视觉系统"
              : "NADU · Brand consultancy"}
          </span>
          <span>
            {isZh
              ? "中国佛山 · 23.02°N · 面向全球远程协作"
              : "Foshan, China · 23.02°N · Working worldwide"}
          </span>
        </div>
      </div>
    </footer>
  );
}
