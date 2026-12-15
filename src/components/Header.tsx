import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5DEC9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          Kanthi’s Kitchen
        </a>

        {/* Zone 2: Concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <a
            href="#food-groups"
            onClick={(e) => handleLinkClick(e, 'food-groups')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Food Groups
          </a>
          <a
            href="#recipes"
            onClick={(e) => handleLinkClick(e, 'recipes')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Recipes
          </a>
          <a
            href="#our-story"
            onClick={(e) => handleLinkClick(e, 'our-story')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Our Story
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            Write to Kanthi
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1917] border border-[#E5DEC9] rounded-md hover:bg-[#F1ECE3] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5DEC9] bg-[#FBF9F5] px-4 py-4 flex flex-col gap-2"
        >
          <a
            href="#food-groups"
            onClick={(e) => handleLinkClick(e, 'food-groups')}
            className="py-2.5 px-3 text-sm font-medium text-[#1C1917] hover:bg-[#F1ECE3] rounded-md"
          >
            Food Groups
          </a>
          <a
            href="#recipes"
            onClick={(e) => handleLinkClick(e, 'recipes')}
            className="py-2.5 px-3 text-sm font-medium text-[#1C1917] hover:bg-[#F1ECE3] rounded-md"
          >
            Recipes
          </a>
          <a
            href="#our-story"
            onClick={(e) => handleLinkClick(e, 'our-story')}
            className="py-2.5 px-3 text-sm font-medium text-[#1C1917] hover:bg-[#F1ECE3] rounded-md"
          >
            Our Story
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="py-2.5 px-3 text-sm font-semibold text-[#14532D] hover:bg-[#F1ECE3] rounded-md"
          >
            Write to Kanthi
          </a>
        </nav>
      )}
    </header>
  );
};
