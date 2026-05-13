export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#9a7136]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl font-semibold leading-[0.98] text-[#181512] text-balance md:text-6xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-base leading-8 text-[#6f675d] md:text-lg">{body}</p>
      ) : null}
    </div>
  );
}
