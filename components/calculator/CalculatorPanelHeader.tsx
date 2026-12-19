type CalculatorPanelHeaderProps = {
  step: string;
  title: string;
  compactMobile?: boolean;
};

export function CalculatorPanelHeader({
  step,
  title,
  compactMobile = false,
}: CalculatorPanelHeaderProps) {
  return (
    <div
      className={`mb-3 flex gap-2.5 ${compactMobile ? "items-center" : "items-baseline"}`}
    >
      <span className={`text-xs font-semibold ${compactMobile ? "inline-flex size-6 items-center justify-center rounded-full bg-[#11783f] text-white" : "tracking-[0.12em] text-accent"}`}>
        {compactMobile ? Number(step) : step}
      </span>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
    </div>
  );
}
