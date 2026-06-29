"use client";

import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { MdSecurity, MdSupportAgent, MdVerified } from "react-icons/md";
import { HiUserGroup } from "react-icons/hi";

const stats = [
  { value: "15,000+", label: "Verified Properties" },
  { value: "2,500+", label: "Trusted Agents & Families" },
  { value: "8,700+", label: "Active Listing Nationwide" },
];

const features = [
  {
    icon: <MdVerified size={16} color="#1A6B3C" />,
    title: "Verified Listings",
    desc: "Every property on our platform undergoes a strict verification process.",
    dark: false,
  },
  {
    icon: <HiUserGroup size={16} color="#ffffff" />,
    title: "Trusted Agents",
    desc: "Work with top-rated professionals who know the market inside out.",
    dark: true,
  },
  {
    icon: <MdSecurity size={16} color="#1A6B3C" />,
    title: "Safe & Secure",
    desc: "Your payments and personal data are protected with bank-grade security.",
    dark: false,
  },
  {
    icon: <MdSupportAgent size={16} color="#1A6B3C" />,
    title: "24/7 Support",
    desc: "Our dedicated team is always here to help you at every step.",
    dark: false,
  },
];

export default function Across() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div className="space-y-8">
          <div className="grid gap-7 md:grid-cols-[1.15fr_1.35fr] md:items-start lg:grid-cols-1">
            <div className="max-w-md">
              <h2 className="max-w-sm text-2xl font-bold leading-[1.12] text-[#141414] md:text-[32px]">
                We&apos;re Across Every Corner of Nigeria.
              </h2>
              <p className="mt-3 max-w-md text-[13px] leading-6 text-[#9A9A9A]">
                From Lagos to Abuja, Port Harcourt to Kano, Havena connects
                buyers, verified agents, and seamless property experiences
                wherever you are.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-7">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <p className="whitespace-nowrap text-xl font-bold leading-none text-[#141414] md:text-[26px]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] font-medium leading-[1.35] text-[#9A9A9A]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-[365px]">
            <h3 className="text-[26px] font-bold leading-tight text-[#141414]">
              Why Choose Havena
            </h3>
            <p className="mt-2 text-[13px] leading-6 text-[#8F8F8F]">
              We&apos;re redefining the real estate experience in Nigeria with
              trust and transparency.
            </p>

            <div className="mt-5 space-y-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className={`flex min-h-[74px] items-center gap-3 rounded-lg px-4 py-3 ${
                    feature.dark ? "bg-[#050505]" : "bg-[#EAF4EF]"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                      feature.dark ? "bg-[#1A6B3C]" : "bg-[#CBE7D8]"
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[13px] font-bold leading-tight ${
                        feature.dark ? "text-white" : "text-[#151515]"
                      }`}
                    >
                      {feature.title}
                    </p>
                    <p
                      className={`mt-1 text-[10px] leading-[1.45] ${
                        feature.dark ? "text-white/55" : "text-[#777777]"
                      }`}
                    >
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-5 flex items-center gap-2 rounded-full bg-[#1A6B3C] px-4 py-2 text-[12px] font-bold text-white transition hover:bg-[#155c32]">
              Explore Listing
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1A6B3C]">
                <FiArrowUpRight size={14} />
              </span>
            </button>
          </div>
        </div>

        <div className="grid gap-4 self-stretch sm:grid-cols-[1.08fr_0.92fr]">
          <div className="relative min-h-[245px] overflow-hidden rounded-lg sm:col-span-2 md:min-h-[285px] lg:min-h-[318px]">
            <Image
              src="/car.svg"
              alt="Cars parked in front of a modern home"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
              priority
            />
          </div>

          <div className="relative min-h-[190px] sm:min-h-[220px]">
            <div className="absolute inset-x-3 bottom-0 top-4 rounded-lg bg-[#050505]" />
            <div className="absolute inset-0 overflow-hidden rounded-lg shadow-[0_18px_36px_rgba(0,0,0,0.18)]">
              <Image
                src="/house.svg"
                alt="Modern duplex house"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 270px, 50vw"
              />
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col justify-between rounded-lg bg-[#050505] p-6 text-white sm:min-h-[220px]">
            <div>
              <p className="text-[38px] font-black leading-none text-[#FF7A1A]">
                95%
              </p>
              <p className="mt-2 max-w-[160px] text-base font-bold leading-tight">
                Customer Satisfaction
              </p>
            </div>
            <p className="max-w-[190px] text-[12px] leading-5 text-white/62">
              Delivering exceptional service and simple property journeys every
              step of the way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
