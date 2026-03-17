import { useState } from "react";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { PracticeCard } from "@/components/practice/PracticeCard";

type AreaId = typeof PRACTICE_AREAS[number]["id"];

export function PracticeGrid() {
  const [openId, setOpenId] = useState<AreaId | null>(null);

  const toggle = (id: AreaId) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-10 lg:py-20 bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRACTICE_AREAS.map((area, i) => {
            const isLastCard = i === PRACTICE_AREAS.length - 1;
            return (
              <div key={area.id} className={isLastCard ? "md:col-span-2" : ""}>
                <PracticeCard
                  area={area}
                  delay={i * 50}
                  isOpen={openId === area.id}
                  onToggle={() => toggle(area.id)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}