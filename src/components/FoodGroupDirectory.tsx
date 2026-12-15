import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FOOD_GROUPS, type FoodGroupId } from '../data/recipes';
import { FOOD_GROUP_IMAGES } from '../data/media';

interface FoodGroupDirectoryProps {
  counts: Record<FoodGroupId, number>;
  selectedGroup: FoodGroupId | 'all';
  onSelectGroup: (groupId: FoodGroupId) => void;
}

export const FoodGroupDirectory: React.FC<FoodGroupDirectoryProps> = ({
  counts,
  selectedGroup,
  onSelectGroup,
}) => {
  const featuredGroups = FOOD_GROUPS.filter((g) => Boolean(FOOD_GROUP_IMAGES[g.id]));
  const archivalGroups = FOOD_GROUPS.filter((g) => !FOOD_GROUP_IMAGES[g.id]);

  return (
    <section id="food-groups" className="py-14 lg:py-16 border-b border-[#E5DEC9] bg-[#F6F2EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78350F] mb-2">
              Browse by Type of Food
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917]">
              Ten Chapters of Everyday Cooking
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md">
            Select any food group below to jump directly to its recipes, ingredients, and step-by-step preparations.
          </p>
        </div>

        {/* Tier 1: Featured visual culinary chapters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
          {featuredGroups.map((group, idx) => {
            const img = FOOD_GROUP_IMAGES[group.id];
            const isActive = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => onSelectGroup(group.id)}
                className={`group text-left flex flex-col rounded-xl overflow-hidden border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  isActive
                    ? 'bg-[#FFFFFF] border-[#14532D] ring-1 ring-[#14532D]'
                    : 'bg-[#FBF9F5] border-[#E5DEC9] hover:border-[#B6AC96]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF]">
                  {img && (
                    <img
                      src={img.src}
                      alt={img.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-1.5">
                      <span className="font-mono tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {counts[group.id] ?? 0} recipes
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#57534E] group-hover:text-[#14532D] transition-colors shrink-0" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                      {group.label}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs text-[#57534E] line-clamp-2">{group.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier 2: Compact editorial directory rows for remaining 5 groups */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {archivalGroups.map((group, idx) => {
            const isActive = selectedGroup === group.id;
            const chapterNum = featuredGroups.length + idx + 1;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => onSelectGroup(group.id)}
                className={`group text-left p-4 rounded-xl border transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  isActive
                    ? 'bg-[#FFFFFF] border-[#14532D] ring-1 ring-[#14532D]'
                    : 'bg-[#FBF9F5] border-[#E5DEC9] hover:border-[#B6AC96]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-2">
                    <span className="font-mono tabular-nums">
                      {String(chapterNum).padStart(2, '0')} · {counts[group.id] ?? 0} entries
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#57534E] group-hover:text-[#14532D] transition-colors shrink-0" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                    {group.label}
                  </h3>
                  <p className="mt-1 text-xs text-[#78350F]">{group.tamilSubtitle}</p>
                </div>
                <p className="mt-2.5 text-xs text-[#57534E] line-clamp-2">{group.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
