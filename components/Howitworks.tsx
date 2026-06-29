"use client";

import Image from "next/image";
import { FiCalendar, FiCheckCircle, FiHome, FiSearch } from "react-icons/fi";
import type { IconType } from "react-icons";

const steps: {
  icon: IconType;
  title: string;
  description: string;
}[] = [
  {
    icon: FiSearch,
    title: "Search Properties",
    description: "Browse thousands of verified listings tailored to your needs.",
  },
  {
    icon: FiCalendar,
    title: "Book Inspection",
    description: "Schedule an in-person or virtual tour at your convenience.",
  },
  {
    icon: FiCheckCircle,
    title: "Make Decision",
    description: "Review, negotiate, and finalize your choice securely.",
  },
  {
    icon: FiHome,
    title: "Move In",
    description: "Get your keys and step into your new dream home.",
  },
];

export default function Howitworks() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <h2 className="text-2xl font-bold leading-tight text-[#111111] md:text-[30px]">
            How it works
          </h2>
          <p className="max-w-[260px] text-[12px] font-medium leading-5 text-[#B0B4B1] md:text-right">
            Your journey to a new home, simplified into four easy steps.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.title} className="min-w-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B7E0CD] text-[#1A6B3C]">
                  <Icon size={17} />
                </div>
                <h3 className="mt-4 text-[13px] font-bold leading-tight text-[#151515]">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[190px] text-[10px] font-medium leading-[1.55] text-[#A4AAA6]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="relative mt-10 aspect-[1.22/1] overflow-hidden rounded-lg bg-[#EAF4EF] shadow-[0_18px_38px_rgba(17,17,17,0.08)] sm:aspect-[2.25/1] lg:aspect-[2.55/1]">
          <Image
            src="/bighome.svg"
            alt="Modern homes lined along a residential street"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 1152px, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
