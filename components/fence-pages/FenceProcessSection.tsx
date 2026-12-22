import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import type { FencePageProcessStep } from "@/lib/fence-pages/types";
import {
  SECTION_CONTAINER,
  SECTION_CONTENT_MT,
  FENCE_SECTION_PY,
  SECTION_TITLE,
} from "@/lib/section-styles";

type FenceProcessSectionProps = {
  title: string;
  steps: FencePageProcessStep[];
};

export function FenceProcessSection({ title, steps }: FenceProcessSectionProps) {
  return (
    <section className={`bg-background ${FENCE_SECTION_PY}`}>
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
