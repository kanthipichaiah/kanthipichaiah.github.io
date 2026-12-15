import { useEffect, useMemo, useRef, useState } from 'react';
import { FOOD_GROUPS, RECIPES, type FoodGroupId, type Recipe } from './data/recipes';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FoodGroupDirectory } from './components/FoodGroupDirectory';
import { RecipeCatalog } from './components/RecipeCatalog';
import { RecipeDetailModal } from './components/RecipeDetailModal';
import { StoryAndContactSection } from './components/StoryAndContactSection';
import { Footer } from './components/Footer';
import { countByFoodGroup, filterRecipes } from './utils/recipeLogic';
import {
  COMMENTS_STORAGE_KEY,
  addCommentToList,
  parseStoredComments,
  type CommentInput,
  type RecipeComment,
} from './utils/feedbackLogic';

export default function App() {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<FoodGroupId | 'all'>('all');
  const [selectedTag, setSelectedTag] = useState<string | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grouped' | 'index'>('grouped');
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [comments, setComments] = useState<RecipeComment[]>(() => {
    if (typeof window === 'undefined') return parseStoredComments(null);
    return parseStoredComments(window.localStorage.getItem(COMMENTS_STORAGE_KEY));
  });

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [comments]);

  const groupCounts = useMemo(() => countByFoodGroup(RECIPES), []);

  const filteredRecipes = useMemo(
    () =>
      filterRecipes(RECIPES, {
        query,
        foodGroup: selectedGroup,
        tag: selectedTag,
      }),
    [query, selectedGroup, selectedTag]
  );

  const commentsByRecipe = useMemo(() => {
    const map: Record<string, RecipeComment[]> = {};
    for (const c of comments) {
      if (!map[c.recipeId]) map[c.recipeId] = [];
      map[c.recipeId].push(c);
    }
    return map;
  }, [comments]);

  const cancerStoryRecipe = useMemo(
    () => RECIPES.find((r) => r.id.includes('fight-with-cancer')),
    []
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectGroupAndScroll = (groupId: FoodGroupId) => {
    setSelectedGroup(groupId);
    scrollToSection('recipes');
  };

  const handleFocusSearch = () => {
    scrollToSection('recipes');
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 300);
  };

  const handleResetFilters = () => {
    setQuery('');
    setSelectedGroup('all');
    setSelectedTag('all');
  };

  const handleAddComment = (recipeId: string, input: CommentInput) => {
    setComments((prev) => addCommentToList(prev, recipeId, input));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          totalRecipes={RECIPES.length}
          totalGroups={FOOD_GROUPS.length}
          onBrowseRecipes={() => scrollToSection('recipes')}
          onFocusSearch={handleFocusSearch}
        />

        <FoodGroupDirectory
          counts={groupCounts}
          selectedGroup={selectedGroup}
          onSelectGroup={handleSelectGroupAndScroll}
        />

        <RecipeCatalog
          filteredRecipes={filteredRecipes}
          allRecipesCount={RECIPES.length}
          query={query}
          selectedGroup={selectedGroup}
          selectedTag={selectedTag}
          viewMode={viewMode}
          commentsByRecipe={commentsByRecipe}
          searchInputRef={searchInputRef}
          onQueryChange={setQuery}
          onSelectGroup={setSelectedGroup}
          onSelectTag={setSelectedTag}
          onViewModeChange={setViewMode}
          onOpenRecipe={setActiveRecipe}
          onResetFilters={handleResetFilters}
        />

        <StoryAndContactSection
          cancerStoryRecipe={cancerStoryRecipe}
          onOpenRecipe={setActiveRecipe}
        />
      </main>

      <Footer />

      <RecipeDetailModal
        recipe={activeRecipe}
        comments={activeRecipe ? commentsByRecipe[activeRecipe.id] ?? [] : []}
        onClose={() => setActiveRecipe(null)}
        onAddComment={handleAddComment}
      />
    </div>
  );
}
