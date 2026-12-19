/** One heading pattern for every section: title, short blue bar, optional intro. */
export default function SectionHead({ title, intro, align = "center", light = false }: { title: string; intro?: string; align?: "center" | "left"; light?: boolean }) {
  const center = align === "center";
  return (
    <div className={`flex flex-col ${center ? "items-center text-center" : "items-start"}`}>
      <h2 className="h2">{title}</h2>
      <span className={`title-bar ${light ? "!bg-white" : ""}`} />
      {intro && <p className={`mt-6 max-w-2xl text-xl ${light ? "text-white/85" : "text-ink-700"}`}>{intro}</p>}
    </div>
  );
}
