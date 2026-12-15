import React from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { HERO_IMAGE } from '../data/media';

interface HeroSectionProps {
  totalRecipes: number;
  totalGroups: number;
  onBrowseRecipes: () => void;
  onFocusSearch: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalRecipes,
  totalGroups,
  onBrowseRecipes,
  onFocusSearch,
}) => {
  return (
    <section id="top" className="border-b border-[#E5DEC9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78350F] mb-4">
                Tirunelveli Home Archive · Curated Family Cookbook
              </p>
              <h1
                className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.08] tracking-tight text-[#1C1917] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Kanthi Pichaiah’s Homegrown Tirunelveli South Indian Kitchen
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#44403C] max-w-xl mb-8">
                A complete, searchable preservation of my mother’s home-cooked recipes, sun-dried
                spice powders, Tirunelveli heirloom dishes, and time-tested natural home remedies
                originally chronicled on{' '}
                <a
                  href="https://kanthirecipes.blogspot.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#92400E]/40 underline-offset-4 hover:text-[#14532D] transition-colors"
                >
                  kanthirecipes.blogspot.com
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onBrowseRecipes}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Explore All Recipes</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onFocusSearch}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1C1917] bg-[#F1ECE3] hover:bg-[#E7E0D3] border border-[#DFD7C5] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <Search className="w-4 h-4 text-[#57534E]" />
                <span>Search Ingredients</span>
              </button>
            </div>
          </div>

          {/* Right visual container at matching height */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[380px] rounded-xl overflow-hidden bg-[#EBE6DF] border border-[#E5DEC9]">
                <img
                  src={HERO_IMAGE}
                  alt="Traditional South Indian home-cooked meal featuring brass bowl of vegetable sodhi, rice, chutneys, and spice jars"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                Fig. 01 — Tirunelveli vegetable sodhi, seasoned rice, chutneys, and whole spices prepared in brass and stoneware.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width archival index strip below split */}
        <dl className="mt-10 pt-6 border-t border-[#E5DEC9] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <dt className="text-xs uppercase tracking-widest text-[#57534E]">Archive Collection</dt>
            <dd className="mt-1 font-serif text-2xl font-medium text-[#1C1917] tabular-nums">
              {totalRecipes} Recipes
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-[#57534E]">Organized By</dt>
            <dd className="mt-1 font-serif text-2xl font-medium text-[#1C1917] tabular-nums">
              {totalGroups} Food Groups
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-[#57534E]">Culinary Lineage</dt>
            <dd className="mt-1 font-serif text-2xl font-medium text-[#1C1917]">
              Tirunelveli Heritage
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-[#57534E]">Kitchen Inquiries</dt>
            <dd className="mt-1 text-sm font-medium text-[#14532D] pt-1.5 truncate">
              <a href="mailto:kanthi.pichaiah@gmail.com" className="hover:underline underline-offset-4">
                kanthi.pichaiah@gmail.com
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
