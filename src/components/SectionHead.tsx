import type { ReactNode } from "react";

export default function SectionHead({
  kicker,
  title,
  text,
  light = false,
}: {
  kicker: string;
  title: ReactNode;
  text?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-head ${light ? "light" : ""}`}>
      <p className="kicker" data-anim="fade-up">
        {kicker}
      </p>
      <h2 data-anim="fade-up" data-delay="100">
        {title}
      </h2>
      {text && (
        <p data-anim="fade-up" data-delay="200">
          {text}
        </p>
      )}
    </div>
  );
}
