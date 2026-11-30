import Image from "next/image";
import Link from "next/link";

import { AnimatePresence } from "framer-motion";

import FadeUp from "@/animation/fade-up";
import FadeRight from "@/animation/fade-right";

export default function AboutHero() {
  return (
    <div className="mx-auto mt-0 flex max-w-5xl flex-col items-center px-6 pt-12 text-center sm:px-14 md:mt-12 md:px-20 lg:pt-16">
      <div className="w-full">
        <AnimatePresence>
          <FadeUp key="title-greeting" duration={0.6}>
            <h1 className="text-5xl font-bold text-accent sm:text-6xl md:text-7xl">
              Hi, I&apos;m Ansh Tyagi
            </h1>
          </FadeUp>
          <FadeUp key="description-1" duration={0.6} delay={0.2}>
            <p className="mx-auto mt-8 max-w-3xl text-base font-medium text-zinc-900 dark:text-zinc-300 sm:text-lg md:text-xl">
              Detail-oriented and analytical Computer Science undergraduate
              specializing in Data Analytics and Business Intelligence.
              Proficient in Python, SQL, Power BI, and Advanced Excel with
              hands-on experience in exploratory data analysis, data cleaning,
              and KPI dashboard development. Adept at leveraging modern AI tools
              to accelerate analytical workflows and translating complex
              datasets into actionable business insights.
            </p>
          </FadeUp>
          <FadeUp key="description-2" duration={0.6} delay={0.4}>
            <p className="mx-auto mt-6 max-w-3xl text-base font-medium text-zinc-900 dark:text-zinc-300 sm:text-lg md:text-xl">
              Explore my latest{" "}
              <Link href="/projects" className="underline underline-offset-4">
                <span className="font-semibold text-accent">projects</span>
              </Link>{" "}
              showcasing my expertise in Python, SQL, Power BI, Advanced Excel,
              and data storytelling.
            </p>
          </FadeUp>
          <FadeRight
            key="hero-location"
            duration={0.6}
            delay={0.6}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <div className="relative flex w-10 gap-4 overflow-hidden rounded-md">
              <Image
                className="-z-10 h-full w-full bg-cover bg-no-repeat"
                alt="Indian flag"
                src="https://flagcdn.com/in.svg"
                width={15}
                height={15}
              />
            </div>
            <span className="text-lg font-medium text-foreground">
              Ghaziabad, Uttar Pradesh, India
            </span>
          </FadeRight>
        </AnimatePresence>
      </div>
    </div>
  );
}
