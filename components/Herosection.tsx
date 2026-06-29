"use client";

import { useState } from "react";
import Image from "next/image";
import { MdVerified, MdSecurity } from "react-icons/md";
import { FiSearch, FiChevronDown } from "react-icons/fi";
import { HiUserGroup } from "react-icons/hi";
import { MdLocationOn } from "react-icons/md";

const tabs = ["Buy", "Rent", "Short-let"];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <section className="relative w-full h-[520px] md:h-[600px] overflow-hidden">

      {/* Full Background Image */}
      <Image
        src="/hero.jpg"
        alt="Find Your Safe Place"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Subtle left gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent z-10" />

      {/* Top-left Hero Text */}
      <div className="absolute top-10 md:top-16 left-6 md:left-14 z-20 max-w-xs md:max-w-sm">
        <h1 className="text-2xl md:text-4xl font-bold text-white leading-snug mb-3">
          Find Your Safe Place
        </h1>
        <p className="text-xs md:text-sm text-gray-200 leading-relaxed mb-5">
          Discover verified properties across Nigeria. Buy, rent, or book inspections with confidence.
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <span className="flex items-center gap-1.5 text-white text-xs font-medium">
            <MdVerified size={14} color="#4ade80" />
            Verified Listings
          </span>
          <span className="flex items-center gap-1.5 text-white text-xs font-medium">
            <HiUserGroup size={14} color="#4ade80" />
            Trusted Agents
          </span>
          <span className="flex items-center gap-1.5 text-white text-xs font-medium">
            <MdSecurity size={14} color="#4ade80" />
            Secure Payments
          </span>
        </div>
      </div>

      {/* Search Box — bottom center */}
      <div className="absolute bottom-8 md:bottom-10 left-6 md:left-14 right-6 md:right-14 z-20">
        <div className="max-w-2xl w-full">

          {/* Tabs above card */}
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 text-sm font-medium rounded-t-lg transition-all ${
                  activeTab === tab
                    ? "bg-white text-[#1A6B3C] font-semibold"
                    : "bg-transparent text-white/80 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* White Search Card */}
          <div className="bg-white rounded-b-2xl rounded-tr-2xl shadow-2xl px-5 py-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-0">

              {/* Location */}
              <div className="flex-1 md:pr-5 md:border-r border-gray-200">
                <p className="text-[11px] text-gray-400 mb-1">Location</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <MdLocationOn size={16} color="#9ca3af" />
                    <span className="text-sm font-medium text-gray-800">Abuja, Nigeria</span>
                  </div>
                  <FiChevronDown size={14} color="#9ca3af" />
                </div>
              </div>

              {/* Property Type */}
              <div className="flex-1 md:px-5 md:border-r border-gray-200">
                <p className="text-[11px] text-gray-400 mb-1">Property Type</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800">Duplex House</span>
                  <FiChevronDown size={14} color="#9ca3af" />
                </div>
              </div>

              {/* Price Range */}
              <div className="flex-1 md:px-5">
                <p className="text-[11px] text-gray-400 mb-1">Price Range</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800">₦5,000,000- ₦8,000,000</span>
                  <FiChevronDown size={14} color="#9ca3af" />
                </div>
              </div>

              {/* Search Button */}
              <div className="md:pl-4">
                <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#1A6B3C] hover:bg-[#155c32] transition-colors text-white text-sm font-semibold px-6 py-3 rounded-xl whitespace-nowrap">
                  <FiSearch size={16} />
                  Search
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
