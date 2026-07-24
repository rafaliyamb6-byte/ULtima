import React from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function UltimaLanding() {
  const navItems = ["Main", "Services", "Process", "FAQ", "Contacts"];
  const partners = ["COOTY", "NOKTI", "OBSIDIAN", "M!X", "PRANA", "DB"];

  return (
    <div className="relative min-h-screen w-full text-white overflow-hidden bg-gradient-to-b from-black to-orange-600">
      <div className="relative mx-auto max-w-6xl px-6 py-6">
        <header className="flex items-center justify-between rounded-2xl bg-[#111111]/80 px-6 py-3 border border-white/5">
          <div className="flex items-center gap-1 text-lg font-extrabold tracking-tight">
            ULTIMA
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-orange-500 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-orange-600 transition-colors">
            Get in touch
          </button>
        </header>

        <section className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          
          <div className="flex flex-col gap-4">
            <div className="flex-1 rounded-2xl bg-[#141414] border border-white/5 p-8 flex flex-col justify-center">
              <h1 className="text-4xl md:text-2.6rem font-extrabold leading-1.05 tracking-tight">
                THE MOST EFFECTIVE
                <br />
                ADS IN BALI
              </h1>
              <p className="mt-4 max-w-sm text-sm text-white/60 leading-relaxed">
                Connect with tourists who can't be reached through
                conventional targeted ads, maximizing your exposure to new
                audiences.
              </p>
              <button className="mt-6 w-fit rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold hover:bg-red-600 transition-opacity">
                Get in Touch
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#141414] border border-white/5 p-5 flex flex-col justify-between">
                <div>
                  <div className="text-3xl font-extrabold leading-none">5</div>
                  <div className="mt-1 text-11px uppercase tracking-wide text-white/50">
                    Prime
                    <br />
                    Locations
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-10 w-14 rounded-lg bg-gradient-to-br from-orange-800/60 to-black bg-cover bg-center" />
                  <button className="flex items-center gap-1 text-11px text-white/70 hover:text-white">
                    see all
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#141414] border border-white/5 p-5 flex flex-col justify-between">
                <div>
                  <div className="text-3xl font-extrabold leading-none">
                    80%
                  </div>
                  <div className="mt-1 text-11px uppercase tracking-wide text-white/50">
                    Reach
                    <br />
                    Rate
                  </div>
                </div>
                <div className="mt-4 h-10 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-black to-orange-700" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-380px rounded-2xl overflow-hidden border border-white/5">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2yMZuGUrZLSQA-2VqrU3GLBwzP8RUL7oZJsNRMr_d7cMKd6hNpA9w5o0&s"
              alt="Bali street with tropical foliage"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/10" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-32 h-48 md:w-40 md:h-60 rounded-md bg-black/90 border border-white/10 shadow-2xl flex items-center justify-center">
                <span className="text-white font-bold text-sm tracking-wide">
                  ULTIMA
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/15 px-4 py-1 text-[11px] uppercase tracking-wide text-white/60">
              About
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
              REVOLUTIONIZING
              <br />
              BALI'S OUTDOOR
              <br />
              ADVERTISING
            </h2>
          </div>
          <div className="flex flex-col justify-center gap-4 text-sm text-white/60 leading-relaxed">
            <p>
              Welcome to X FANS, a groundbreaking project already making
              waves in Ubud, Canggu, and Pererenan. Our innovative approach
              allows you to capture attention with dynamic video content.
            </p>
            <p>
              Stay tuned as we expand our locations to Uluwatu, Kuta, and
              Seminyak, bringing cutting-edge advertising to more of Bali.
            </p>
            <button className="mt-2 w-fit rounded-full text-white bg-gradient-to-r from-orange-600 to-red-600 px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
              Get in Touch
            </button>
          </div>
        </section>

        <section className="mt-24">
          <p className="text-center text-xs text-white/40">
            Trusted by our customers & partners
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p}
                className="flex h-25 items-center justify-center rounded-xl bg-[#141414] border border-white/5 text-xs font-semibold tracking-wide text-white/70"
              >
                {p}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 pb-16">
          <span className="inline-block rounded-full border border-white/15 px-4 py-1 text-[11px] uppercase tracking-wide text-white/60">
            Our Advantages
          </span>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-[#141414] border border-white/5 p-8 min-h-220px flex flex-col justify-between">
              <h3 className="text-2xl font-extrabold leading-tight">
                AVOID ADS
                <br />
                BLINDNESS
              </h3>
              <p className="mt-6 text-sm text-white/50 leading-relaxed max-w-sm">
                Traditional billboards are easily ignored by potential
                customers. Stand out with eye-catching, dynamic visuals that
                ensure your ad gets noticed.
              </p>
            </div>

            <div className="rounded-2xl bg-[#141414] border border-white/5 p-8 md:row-span-2 min-h-220px flex flex-col justify-between">
              <h3 className="text-2xl font-extrabold leading-tight">
                REACH
                <br />
                THE TOURISTS
              </h3>
              <p className="text-sm text-white/50 leading-relaxed max-w-sm">
                Connect with tourists who can't be reached through
                conventional targeted ads, maximizing your exposure to new
                audiences.
              </p>
              <button className="mt-6 flex w-fit items-center gap-2 text-sm font-semibold text-white hover:text-orange-500 transition-colors">
                EXPLORE ALL LOCATIONS
                <ArrowUpRight size={20} />
              </button>
            </div>

            <div className="rounded-2xl bg-[#141414] border border-white/5 p-8 min-h-220px flex flex-col justify-between">
              <h3 className="text-2xl font-extrabold leading-tight">
                AFFORDABLE
                <br />
                PRICING
              </h3>
              <p className="mt-6 text-sm text-white/50 leading-relaxed">
                Get the best rates for businesses of any size, ensuring you
                maximize your ad spend without overspending.
              </p>
            </div>

            <div className="rounded-2xl bg-[#141414] border border-white/5 p-8 min-h-220px flex flex-col justify-between">
              <h3 className="text-2xl font-extrabold leading-tight">
                PRIME
                <br />
                LOCATIONS
              </h3>
              <p className="mt-6 text-sm text-white/50 leading-relaxed">
                Gain access to top Bali spots at unbeatable rates, ensuring
                maximum impact for your ads.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
