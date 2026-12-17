import { useEffect, useRef } from "react";
import { useLocale } from "../i18n";

export type LightboxImage = {
  src: string;
  alt: string;
  caption?: string;
};

type LightboxProps = {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
};

export default function Lightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const { locale } = useLocale();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex! - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex! + 1) % images.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const current = images[activeIndex];
  const prevIdx = (activeIndex - 1 + images.length) % images.length;
  const nextIdx = (activeIndex + 1) % images.length;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={
        locale === "zh" ? "案例图片灯箱浏览" : "Case study image viewer"
      }
    >
      <button
        type="button"
        className="lightbox-scrim"
        tabIndex={-1}
        aria-label={locale === "zh" ? "关闭大图背景" : "Close viewer backdrop"}
        onClick={onClose}
      />

      <div className="lightbox-bar">
        <span className="lightbox-counter">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label={locale === "zh" ? "关闭大图浏览" : "Close image viewer"}
        >
          {locale === "zh" ? "关闭 ×" : "Close ×"}
        </button>
      </div>

      <div className="lightbox-stage">
        <button
          type="button"
          className="lightbox-nav-btn"
          onClick={() => onNavigate(prevIdx)}
          aria-label={locale === "zh" ? "上一张图片" : "Previous image"}
        >
          ←
        </button>
        <img src={current.src} alt={current.alt} />
        <button
          type="button"
          className="lightbox-nav-btn"
          onClick={() => onNavigate(nextIdx)}
          aria-label={locale === "zh" ? "下一张图片" : "Next image"}
        >
          →
        </button>
      </div>

      <p className="lightbox-caption">{current.caption ?? current.alt}</p>
    </div>
  );
}
