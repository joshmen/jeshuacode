"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import { useLanguage } from "@/lib/language-context";
import SectionHead from "./section-head";
import RepartyaShowcase from "./repartya-showcase";
import ProjectCards from "./project-cards";
import BotsShowcase from "./bots-showcase";

export default function Projects() {
  const { t } = useLanguage();
  const reveal = {
    variants: fadeInUp,
    initial: "hidden",
    whileInView: "visible",
    // amount 0: el bloque de Repartya es mas alto que la pantalla
    viewport: { once: true, amount: 0 },
  } as const;

  return (
    <section id="proyectos" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <SectionHead eyebrow={t.projEy} title={t.projTitle} sub={t.projSub} centered />

        <motion.div {...reveal} className="mt-14">
          <RepartyaShowcase t={t} />
        </motion.div>

        <motion.div {...reveal} className="mt-6">
          <BotsShowcase t={t} onLanding />
        </motion.div>

        <motion.div {...reveal} className="mt-6">
          <ProjectCards t={t} />
        </motion.div>

        <motion.div
          {...reveal}
          className="mt-6 flex flex-col items-start gap-5 rounded-2xl border-2 border-dashed border-accent/30 bg-accent-light/40 p-[30px] md:flex-row md:items-center"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-accent-ink">
            <Plus size={22} strokeWidth={2.2} />
          </div>
          <div className="flex-1">
            <div className="text-2xl font-extrabold tracking-[-0.015em] text-navy">{t.proj3Name}</div>
            <div className="mt-1.5 text-[15.5px] font-medium leading-relaxed text-muted">{t.proj3Desc}</div>
          </div>
          <a
            href="#contacto"
            className="inline-flex items-center gap-[9px] whitespace-nowrap rounded-[11px] btn-primary px-[22px] py-[13px] text-[15px] font-bold leading-none transition-all hover:-translate-y-px"
          >
            {t.proj3Cta} →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
