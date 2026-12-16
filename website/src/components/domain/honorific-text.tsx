import { Fragment } from "react";

/**
 * The Prophetic honorific ﷺ (U+FDFA, ARABIC LIGATURE SALLALLAHOU ALAYHE
 * WASALLAM). It appears inside English course descriptions ("the life of
 * Prophet Muhammad ﷺ") sourced from the curriculum catalogue.
 */
export const PROPHET_HONORIFIC = "\uFDFA";

/**
 * Renders prose that may contain the Prophetic honorific ﷺ.
 *
 * Latin serif webfonts do not carry U+FDF2 and would render a tofu box, so
 * every occurrence is wrapped in the Arabic typeface (Amiri with Naskh
 * fallbacks) with an explicit RTL context. Text without the honorific
 * renders as a plain span.
 */
export function TextWithHonorific({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  if (!text.includes(PROPHET_HONORIFIC)) {
    return <span className={className}>{text}</span>;
  }

  const parts = text.split(PROPHET_HONORIFIC);
  return (
    <span className={className}>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? (
            <span lang="ar" dir="rtl" className="font-arabic">
              {PROPHET_HONORIFIC}
            </span>
          ) : null}
          {part}
        </Fragment>
      ))}
    </span>
  );
}
