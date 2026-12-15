import React from 'react';
import { BookOpen, LayoutGrid, List, MessageSquare, Search, X } from 'lucide-react';
import { FOOD_GROUPS, type FoodGroupId, type Recipe } from '../data/recipes';
import {
  SPECIAL_TAGS,
  getFoodGroupMeta,
  getRecipeExcerpt,
  groupRecipesByFoodType,
} from '../utils/recipeLogic';
import type { RecipeComment } from '../utils/feedbackLogic';

interface RecipeCatalogProps {
  filteredRecipes: Recipe[];
  allRecipesCount: number;
  query: string;
  selectedGroup: FoodGroupId | 'all';
  selectedTag: string | 'all';
  viewMode: 'grouped' | 'index';
  commentsByRecipe: Record<string, RecipeComment[]>;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onQueryChange: (q: string) => void;
  onSelectGroup: (group: FoodGroupId | 'all') => void;
  onSelectTag: (tag: string | 'all') => void;
  onViewModeChange: (mode: 'grouped' | 'index') => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onResetFilters: () => void;
}

const POPULAR_SEARCHES = ['Sodhi', 'Kootan Sadham', 'Adai', 'Mango Thokku', 'Payasam', 'Coconut'];

const RecipePhotoThumb: React.FC<{ src: string; alt: string; className: string }> = ({
  src,
  alt,
  className,
}) => {
  const [failed, setFailed] = React.useState(false);
  if (failed) return null;
  return (
    <div className={`overflow-hidden bg-[#EBE6DF] border border-[#E5DEC9] shrink-0 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export const RecipeCatalog: React.FC<RecipeCatalogProps> = ({
  filteredRecipes,
  allRecipesCount,
  query,
  selectedGroup,
  selectedTag,
  viewMode,
  commentsByRecipe,
  searchInputRef,
  onQueryChange,
  onSelectGroup,
  onSelectTag,
  onViewModeChange,
  onOpenRecipe,
  onResetFilters,
}) => {
  const grouped = groupRecipesByFoodType(filteredRecipes);
  const hasActiveFilter = Boolean(query.trim()) || selectedGroup !== 'all' || selectedTag !== 'all';

  return (
    <section id="recipes" className="py-14 lg:py-16 border-b border-[#E5DEC9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & View Mode */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78350F] mb-2">
              Search & Recipe Index
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917]">
              From Kanthi’s Notebook
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-xs font-mono text-[#57534E] tabular-nums">
              Showing {filteredRecipes.length} of {allRecipesCount}
            </span>
            <div
              role="group"
              aria-label="Catalog layout"
              className="inline-flex items-center p-1 bg-[#F1ECE3] border border-[#DFD7C5] rounded-lg"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'grouped'}
                onClick={() => onViewModeChange('grouped')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grouped'
                    ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grouped</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'index'}
                onClick={() => onViewModeChange('index')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'index'
                    ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Index List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-[#F6F2EA] border border-[#E5DEC9] rounded-xl p-4 sm:p-6 mb-10 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-7">
              <label
                htmlFor="recipe-search-input"
                className="block text-xs font-medium text-[#44403C] mb-1.5"
              >
                Search by recipe name, ingredient, or technique
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  ref={searchInputRef}
                  id="recipe-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Try sodhi, tamarind, adai, coconut, murukku..."
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#FFFFFF] text-[#1C1917] placeholder:text-[#78716C] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D] focus:ring-1 focus:ring-[#14532D] min-h-[44px]"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => onQueryChange('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#57534E] hover:text-[#1C1917] rounded-md cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label
                  htmlFor="food-group-select"
                  className="block text-xs font-medium text-[#44403C] mb-1.5"
                >
                  Food Group
                </label>
                <select
                  id="food-group-select"
                  value={selectedGroup}
                  onChange={(e) => onSelectGroup(e.target.value as FoodGroupId | 'all')}
                  className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] text-[#1C1917] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D] focus:ring-1 focus:ring-[#14532D] min-h-[44px]"
                >
                  <option value="all">All Food Groups ({allRecipesCount})</option>
                  {FOOD_GROUPS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1">
                <label
                  htmlFor="dietary-tag-select"
                  className="block text-xs font-medium text-[#44403C] mb-1.5"
                >
                  Collection Focus
                </label>
                <select
                  id="dietary-tag-select"
                  value={selectedTag}
                  onChange={(e) => onSelectTag(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] text-[#1C1917] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D] focus:ring-1 focus:ring-[#14532D] min-h-[44px]"
                >
                  <option value="all">All Collections</option>
                  {SPECIAL_TAGS.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Food Group Tab Ribbon */}
          <div className="flex items-center gap-1.5 flex-wrap pt-1" role="group" aria-label="Quick food group filters">
            <button
              type="button"
              aria-pressed={selectedGroup === 'all'}
              onClick={() => onSelectGroup('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                selectedGroup === 'all'
                  ? 'bg-[#14532D] text-[#FBF9F5]'
                  : 'bg-[#FFFFFF] text-[#44403C] border border-[#DFD7C5] hover:border-[#14532D]'
              }`}
            >
              All Groups
            </button>
            {FOOD_GROUPS.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectGroup(group.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    active
                      ? 'bg-[#14532D] text-[#FBF9F5]'
                      : 'bg-[#FFFFFF] text-[#44403C] border border-[#DFD7C5] hover:border-[#14532D]'
                  }`}
                >
                  {group.shortLabel}
                </button>
              );
            })}
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="ml-auto px-3 py-1.5 text-xs font-medium text-[#78350F] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredRecipes.length === 0 ? (
          <div className="py-16 px-6 text-center bg-[#F6F2EA] border border-[#E5DEC9] rounded-xl">
            <BookOpen className="w-8 h-8 text-[#78350F] mx-auto mb-3" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-medium text-[#1C1917] mb-2">
              No matching recipes found
            </h3>
            <p className="text-sm text-[#57534E] max-w-md mx-auto mb-6">
              Nothing in the archive matched your current search or filter combination. Try another
              ingredient or jump to one of Kanthi’s signature dishes below.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    onResetFilters();
                    onQueryChange(term);
                  }}
                  className="px-3 py-1.5 text-xs font-medium bg-[#FFFFFF] border border-[#D6CEBE] text-[#1C1917] rounded-md hover:border-[#14532D] cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 text-xs font-semibold bg-[#14532D] text-[#FBF9F5] rounded-md hover:bg-[#166534] cursor-pointer"
            >
              Show All {allRecipesCount} Recipes
            </button>
          </div>
        ) : viewMode === 'grouped' ? (
          /* Grouped by Food Type View */
          <div className="space-y-14" data-testid="grouped-recipe-list">
            {grouped.map(({ group, recipes }, groupIndex) => (
              <div key={group.id} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#78350F] tabular-nums">
                        {String(groupIndex + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                        {group.label}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-[#57534E]">{group.description}</p>
                  </div>
                  <span className="text-xs font-mono text-[#57534E] tabular-nums whitespace-nowrap shrink-0">
                    {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {recipes.map((recipe) => {
                    const commentCount = (commentsByRecipe[recipe.id] ?? []).length;
                    return (
                      <button
                        key={recipe.id}
                        type="button"
                        onClick={() => onOpenRecipe(recipe)}
                        className="group text-left p-5 bg-[#FFFFFF] border border-[#E5DEC9] hover:border-[#14532D] rounded-xl transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                      >
                        <div>
                          {/* Unboxed metadata with typographic separators */}
                          <div className="flex items-center gap-2 text-xs text-[#57534E] mb-2 flex-wrap">
                            <span>{group.shortLabel}</span>
                            {recipe.ingredients.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {recipe.ingredients.length} ingredients
                                </span>
                              </>
                            )}
                            {recipe.tags.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#78350F]">{recipe.tags[0]}</span>
                              </>
                            )}
                          </div>

                          <div className="flex items-start justify-between gap-3.5">
                            <div className="min-w-0 flex-1">
                              <h4 className="font-serif text-xl font-medium text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug">
                                {recipe.title}
                              </h4>

                              <p className="mt-2 text-sm text-[#57534E] leading-relaxed line-clamp-3">
                                {getRecipeExcerpt(recipe)}
                              </p>
                            </div>
                            {recipe.images && recipe.images.length > 0 && (
                              <RecipePhotoThumb
                                src={recipe.images[0]}
                                alt={recipe.title}
                                className="w-20 h-20 sm:w-22 sm:h-22 rounded-lg mt-0.5"
                              />
                            )}
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#F1ECE3] flex items-center justify-between text-xs text-[#57534E]">
                          <span>
                            {recipe.contributor === 'Kanthi Pichaiah'
                              ? 'Kanthi Pichaiah'
                              : `Contributed by ${recipe.contributor}`}
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums text-[#44403C]">
                            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{commentCount}</span>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Compact Editorial Index List View */
          <div
            className="bg-[#FFFFFF] border border-[#E5DEC9] rounded-xl divide-y divide-[#EBE6DF]"
            data-testid="index-recipe-list"
          >
            {filteredRecipes.map((recipe) => {
              const group = getFoodGroupMeta(recipe.foodGroup);
              const commentCount = (commentsByRecipe[recipe.id] ?? []).length;
              return (
                <button
                  key={recipe.id}
                  type="button"
                  onClick={() => onOpenRecipe(recipe)}
                  className="w-full text-left px-5 py-4 hover:bg-[#F6F2EA] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {recipe.images && recipe.images.length > 0 && (
                      <RecipePhotoThumb
                        src={recipe.images[0]}
                        alt={recipe.title}
                        className="w-11 h-11 rounded-md"
                      />
                    )}
                    <div className="min-w-0">
                      <h4 className="font-serif text-lg font-medium text-[#1C1917] truncate">
                        {recipe.title}
                      </h4>
                      <p className="text-xs text-[#57534E] mt-0.5 truncate">
                        {group.label}
                        {recipe.tags.length > 0 ? ` · ${recipe.tags.join(' · ')}` : ''}
                        {recipe.contributor !== 'Kanthi Pichaiah'
                          ? ` · By ${recipe.contributor}`
                          : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-[#57534E] shrink-0 tabular-nums">
                    {recipe.ingredients.length > 0 && (
                      <span>{recipe.ingredients.length} ingr.</span>
                    )}
                    <span>{commentCount} comments</span>
                    <span className="font-sans font-semibold text-[#14532D]">Open</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
