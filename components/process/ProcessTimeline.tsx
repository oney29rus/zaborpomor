import type { FencePageProcessStep } from "@/lib/fence-pages/types";
import { PROCESS_STEPS } from "@/lib/process/steps";
import { ProcessStepItem } from "./ProcessStepItem";

export function ProcessTimeline({ steps = PROCESS_STEPS }: { steps?: FencePageProcessStep[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {steps.map((step) => <ProcessStepItem key={step.step} step={step} />)}
    </ol>
  );
}
