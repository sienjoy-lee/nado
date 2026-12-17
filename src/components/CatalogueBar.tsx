import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLocale } from "../i18n";

export default function CatalogueBar({
  label,
  nextName,
  nextHref,
}: {
  label: string;
  nextName: string;
  nextHref: string;
}) {
  const { locale } = useLocale();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <nav
      className="catalogue-bar"
      aria-label={locale === "zh" ? "案例导航" : "Monograph navigation"}
    >
      <button type="button" onClick={() => navigate("/work")}>
        {locale === "zh" ? "← 返回档案" : "← Archive"}
      </button>
      <span className="catalogue-title">{label}</span>
      <Link className="catalogue-next" to={nextHref}>
        {locale === "zh" ? `下一个：${nextName} →` : `Next: ${nextName} →`}
      </Link>
      <div className="catalogue-progress-track" aria-hidden="true">
        <div
          className="catalogue-progress-fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </nav>
  );
}
