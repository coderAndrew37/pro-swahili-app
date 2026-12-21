"use client";

import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/constants/gameData";

export const FAQ = () => (
  <section id="faq" className="section" aria-labelledby="faq-heading">
    <div className="container-x">
      <div className="text-center max-w-xl mx-auto mb-10">
        <p className="eyebrow mb-2">FAQ</p>
        <h2 id="faq-heading" className="h-section">
          Swahili lessons —{" "}
          <span className="text-accent">questions answered.</span>
        </h2>
      </div>

      <div className="max-w-2xl mx-auto">
        <Accordion items={FAQ_ITEMS} />
      </div>
    </div>
  </section>
);
