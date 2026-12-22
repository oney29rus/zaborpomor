import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import type { FencePageProcessStep } from "@/lib/fence-pages/types";
import {
  FENCE_SECTION_PY,
  SECTION_CONTAINER,
  SECTION_CONTENT_MT,
  SECTION_TITLE,
} from "@/lib/section-styles";

type CityProcessSectionProps = {
  title: string;
  steps: FencePageProcessStep[];
  className?: string;
};

export function CityProcessSection({
  title,
  steps,
  className = "bg-background",
}: CityProcessSectionProps) {
  return (
    <section className={`${className} ${FENCE_SECTION_PY}`}>
      <div className={SECTION_CONTAINER}>
        <h2 className={`max-w-2xl ${SECTION_TITLE.replace("mt-2 ", "")}`}>
          {title}
        </h2>

        <div className={SECTION_CONTENT_MT}>
          <ProcessTimeline steps={steps} />
        </div>
      </div>
    </section>
  );
}
