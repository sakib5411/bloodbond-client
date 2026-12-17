import { initials } from "@/lib/format";

export function Avatar({
  name,
  src,
  size = "md",
}: {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
}) {
  const dimensions = {
    sm: "h-8 w-8 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-20 w-20 text-xl",
  }[size];

  if (src) {
    return (
      // External avatar URLs come from ImgBB; plain img avoids remote loader config.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={name} className={`${dimensions} rounded-full object-cover`} />
    );
  }
  return (
    <span
      className={`${dimensions} inline-flex items-center justify-center rounded-full bg-blood-100 font-bold text-blood-700`}
    >
      {initials(name)}
    </span>
  );
}
