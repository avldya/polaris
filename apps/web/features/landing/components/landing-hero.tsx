"use client";

import Image from "next/image";

export function LandingHero() {
  return (
    <div
      id="product"
      className="relative min-h-screen w-full overflow-hidden bg-[#05070b]"
    >
      {/* Full-bleed brand key visual. Replace the file at
          apps/web/public/images/landing-bg.png to change it. */}
      <Image
        src="/images/landing-bg.png"
        alt="Polaris — 企业增效的多 Agent 协同方案"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Readability scrim so the overlay copy stays legible over the poster. */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05070b]/80 via-[#05070b]/40 to-[#05070b]/80" />

      {/* Hero overlay copy. */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-[1320px] px-4 pt-[76px] sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              企业增效 多 Agent 协同方案
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              把 AI 智能体编入你的团队，与成员并肩协作——分配任务、跟踪进度、沉淀经验，在一处统一编排人与 AI
              的协同，持续提升企业效率。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
