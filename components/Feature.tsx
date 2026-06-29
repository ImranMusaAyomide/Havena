"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  FiArrowUpRight,
  FiHeart,
  FiHome,
  FiMapPin,
} from "react-icons/fi";
import { LuBath, LuBedDouble } from "react-icons/lu";
import { MdOutlineGarage } from "react-icons/md";

const filters = ["All", "Rent", "Buy", "Short-let"];

const properties = [
  {
    image: "/view1.svg",
    tag: "For Sale",
    tagTone: "bg-[#FF7A1A]",
    price: "150,000,000/yr",
    name: "Luxury 5-Bed Detached Duplex",
    location: "Lekki Phase 1, Lagos",
    rating: "4.2",
    size: "450sqm",
    beds: "4 Beds",
    baths: "5 Bathrooms",
  },
  {
    image: "/view2.svg",
    tag: "For Rent",
    tagTone: "bg-[#FF7A1A]",
    price: "5,000,000/yr",
    name: "Modern 3-Bed Apartment",
    location: "Victoria Island, Lagos",
    rating: "3.8",
    size: "230sqm",
    beds: "3 Beds",
    baths: "3 Bathrooms",
  },
  {
    image: "/view3.svg",
    tag: "Short-let",
    tagTone: "bg-[#FF7A1A]",
    price: "150,000/yr",
    name: "Cozy Studio Short-let",
    location: "Ikeja, Lagos",
    rating: "3.1",
    size: "85sqm",
    beds: "1 Bed",
    baths: "1 Bathroom",
  },
  {
    image: "/view4.svg",
    tag: "Hot Rent",
    tagTone: "bg-[#FF7A1A]",
    price: "81,000,000/yr",
    name: "Ocean Breeze Villa",
    location: "Banana Island, Lagos",
    rating: "3.8",
    size: "360sqm",
    beds: "4 Beds",
    baths: "4 Bathrooms",
  },
  {
    image: "/view5.svg",
    tag: "Short-let",
    tagTone: "bg-[#FF7A1A]",
    price: "50,000,000/yr",
    name: "Villa Esperanza",
    location: "Eko Atlantic City, Lagos",
    rating: "3.2",
    size: "400sqm",
    beds: "6 Beds",
    baths: "6 Bathrooms",
  },
  {
    image: "/view6.svg",
    tag: "For Sale",
    tagTone: "bg-[#FF7A1A]",
    price: "1,000,000,000/yr",
    name: "Casa Del Mar",
    location: "Ikoyi Phase 1, Lagos",
    rating: "4.6",
    size: "420sqm",
    beds: "6 Beds",
    baths: "6 Bathrooms",
  },
];

export default function Feature() {
  return (
    <section className="w-full bg-[#F7F8F7] px-5 py-12 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-normal text-[#111111] md:text-[30px]">
              Featured Properties
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={`rounded-full px-4 py-2 text-[11px] font-semibold transition ${
                    filter === "All"
                      ? "bg-[#1A6B3C] text-white shadow-[0_10px_24px_rgba(26,107,60,0.18)]"
                      : "bg-white text-[#A0A4A1] ring-1 ring-black/5 hover:text-[#1A6B3C]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-[310px] md:text-right">
            <p className="text-[12px] font-medium leading-5 text-[#3D403E]">
              Handpicked premium properties available right now.
            </p>
            <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1A6B3C] px-4 py-2.5 text-[12px] font-bold text-white transition hover:bg-[#155c32]">
              Discover More
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1A6B3C]">
                <FiArrowUpRight size={14} />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <article
              key={property.name}
              className="group min-w-0 rounded-lg transition duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[1.08/1] overflow-hidden rounded-lg bg-white shadow-[0_18px_38px_rgba(17,17,17,0.08)]">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                />
                <span
                  className={`absolute left-3 top-3 rounded px-3 py-1.5 text-[10px] font-bold text-white ${property.tagTone}`}
                >
                  {property.tag}
                </span>
                <button
                  aria-label={`Save ${property.name}`}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#AEB5AF] shadow-sm transition hover:text-[#1A6B3C]"
                >
                  <FiHeart size={16} />
                </button>
              </div>

              <div className="pt-4">
                <p className="text-[15px] font-black leading-none text-[#111111]">
                  &#8358;{property.price}
                </p>
                <h3 className="mt-2 truncate text-[13px] font-bold text-[#1E1E1E]">
                  {property.name}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#8C928E]">
                  <FiMapPin size={12} color="#1A6B3C" />
                  <span className="truncate">{property.location}</span>
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <InfoChip
                    icon={<span className="text-[11px] text-[#FFB020]">&#9733;</span>}
                    label={property.rating}
                  />
                  <InfoChip icon={<FiHome />} label={property.size} />
                  <InfoChip icon={<LuBedDouble />} label={property.beds} />
                  <InfoChip icon={<LuBath />} label={property.baths} />
                  <InfoChip icon={<MdOutlineGarage />} label="Parking" hideOnSmall />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoChip({
  icon,
  label,
  hideOnSmall = false,
}: {
  icon: ReactNode;
  label: string;
  hideOnSmall?: boolean;
}) {
  return (
    <span
      className={`inline-flex h-6 items-center gap-1 rounded-full bg-white px-2.5 text-[10px] font-semibold text-[#9AA09C] ring-1 ring-black/5 ${
        hideOnSmall ? "hidden xl:inline-flex" : ""
      }`}
    >
      <span className="text-[12px] text-[#A5ACA7]">{icon}</span>
      {label}
    </span>
  );
}
