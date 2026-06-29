import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#16804B] text-white">
      {/* Background Text */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[120px] md:text-[220px] font-bold text-white/5 select-none">
        Havena
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        {/* Top Section */}
        <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-2 md:items-center">
          {/* Left */}
          <div>
            <h2 className="text-3xl font-bold md:text-5xl">
              Let's Find your dream Home
            </h2>

            <p className="mt-4 max-w-lg text-white/80">
              Let our expert team provide you with outstanding support as you
              navigate the real estate market.
            </p>
          </div>

          {/* Right */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">
              Stay Updated with Real Estate Insights
            </h3>

            <form className="flex flex-col gap-4 md:flex-row">
              <input
                type="email"
                placeholder="Your Email Address"
                className="h-12 flex-1 rounded-full border border-white/30 bg-transparent px-5 outline-none placeholder:text-white/60"
              />

              <button className="rounded-full bg-[#F59E0B] px-6 py-3 font-semibold text-white transition hover:bg-[#d88c09]">
                Join Our Newsletter
              </button>
            </form>
          </div>
        </div>

        {/* Middle */}
        <div className="grid gap-10 py-12 md:grid-cols-4">
          {/* Logo */}
          <div>
            <Image
              src="/white.svg"
              alt="Havena"
              width={170}
              height={50}
              className="mb-6"
            />

            <p className="text-white/80 leading-7">
              The most trusted real estate platform in Nigeria. Discover, rent,
              buy, or book property inspections with confidence.
            </p>

            <div className="mt-8 flex gap-3">
              {[
                <FaFacebookF />,
                <FaTwitter />,
                <FaInstagram />,
                <FaLinkedinIn />,
              ].map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#16804B] transition hover:scale-105"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-5 text-lg font-semibold">Explore</h4>

            <div className="space-y-3 text-white/80">
              <Link href="#">Buy Property</Link>
              <br />
              <Link href="#">Rent Property</Link>
              <br />
              <Link href="#">Short-lets</Link>
              <br />
              <Link href="#">Find Agents</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-5 text-lg font-semibold">Company</h4>

            <div className="space-y-3 text-white/80">
              <Link href="#">About Us</Link>
              <br />
              <Link href="#">Careers</Link>
              <br />
              <Link href="#">Blog</Link>
              <br />
              <Link href="#">Contact</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Subscribe to Newsletter
            </h4>

            <p className="leading-7 text-white/80">
              Get the latest property updates and market insights directly in
              your inbox.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/20 pt-8 text-sm text-white/70 md:flex-row">
          <p>© 2026 Havena. All rights reserved.</p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}