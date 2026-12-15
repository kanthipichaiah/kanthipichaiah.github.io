import React from 'react';
import { KANTHI_CONTACT_EMAIL } from '../utils/feedbackLogic';

export const Footer: React.FC = () => {
  return (
    <footer className="py-10 bg-[#F6F2EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
        <div>
          <p className="font-serif text-base font-medium text-[#1C1917]">Kanthi’s Kitchen</p>
          <p className="mt-1">
            Curated from{' '}
            <a
              href="https://kanthirecipes.blogspot.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-[#14532D]"
            >
              kanthirecipes.blogspot.com
            </a>{' '}
            · Preserved for family & home cooks everywhere
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${KANTHI_CONTACT_EMAIL}`}
            className="hover:text-[#14532D] underline underline-offset-4"
          >
            {KANTHI_CONTACT_EMAIL}
          </a>
          <span aria-hidden="true">·</span>
          <a href="#top" className="hover:text-[#14532D]">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
