import React, { useEffect, useState } from 'react';
import { ExternalLink, MessageSquare, Printer, X } from 'lucide-react';
import type { Recipe } from '../data/recipes';
import { getFoodGroupMeta } from '../utils/recipeLogic';
import {
  validateCommentInput,
  type CommentInput,
  type RecipeComment,
} from '../utils/feedbackLogic';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  comments: RecipeComment[];
  onClose: () => void;
  onAddComment: (recipeId: string, input: CommentInput) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  comments,
  onClose,
  onAddComment,
}) => {
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof CommentInput, string>>>({});
  const [submittedNote, setSubmittedNote] = useState(false);

  useEffect(() => {
    setCheckedIngredients({});
    setErrors({});
    setSubmittedNote(false);
  }, [recipe?.id]);

  useEffect(() => {
    if (!recipe) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [recipe, onClose]);

  if (!recipe) return null;

  const group = getFoodGroupMeta(recipe.foodGroup);

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateCommentInput({ author, location, message });
    if (!result.ok) {
      setErrors(result.errors);
      setSubmittedNote(false);
      return;
    }
    onAddComment(recipe.id, { author, location, message });
    setAuthor('');
    setLocation('');
    setMessage('');
    setErrors({});
    setSubmittedNote(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1C1917]/60 backdrop-blur-xs overflow-y-auto p-3 sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl bg-[#FBF9F5] border border-[#D6CEBE] rounded-2xl shadow-2xl overflow-hidden my-auto">
        {/* Top Modal Action Bar */}
        <div className="no-print flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#E5DEC9] bg-[#F6F2EA]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] min-w-0 truncate">
            <span className="text-[#78350F]">{group.label}</span>
            {recipe.published && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{recipe.published}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#FFFFFF] border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors cursor-pointer min-h-[36px]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#FFFFFF] border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors min-h-[36px]"
            >
              <span>Original Post</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              aria-label="Close recipe"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 text-[#1C1917] bg-[#FFFFFF] border border-[#D6CEBE] hover:bg-[#EBE6DF] rounded-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recipe Header */}
        <div className="px-5 sm:px-8 pt-8 pb-6 border-b border-[#E5DEC9]">
          <h2
            id="recipe-modal-title"
            className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] leading-tight"
          >
            {recipe.title}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span>By {recipe.contributor}</span>
            {recipe.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#78350F]">{recipe.tags.join(' · ')}</span>
              </>
            )}
          </div>
        </div>

        {/* Original Recipe Photo(s) */}
        {recipe.images && recipe.images.length > 0 && (
          <div className="px-5 sm:px-8 pt-6">
            <figure>
              <div
                className={
                  recipe.images.length > 1
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
                    : 'w-fit max-w-full'
                }
              >
                {recipe.images.map((src, idx) => (
                  <div
                    key={src}
                    className="bg-[#F1ECE3] border border-[#E5DEC9] rounded-xl overflow-hidden flex items-center justify-center p-2"
                  >
                    <img
                      src={src}
                      alt={
                        recipe.images && recipe.images.length > 1
                          ? `${recipe.title} — original kitchen photo ${idx + 1}`
                          : `${recipe.title} — original kitchen photo`
                      }
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-[360px] object-contain rounded-lg"
                    />
                  </div>
                ))}
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-[#57534E]">
                Original {recipe.images.length > 1 ? 'photos' : 'photo'} from Kanthi’s recipe post.
              </figcaption>
            </figure>
          </div>
        )}

        {/* Recipe Body */}
        <div className="px-5 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {recipe.ingredients.length > 0 && (
            <div className="lg:col-span-5">
              <div className="bg-[#F6F2EA] border border-[#E5DEC9] rounded-xl p-5">
                <h3 className="font-serif text-xl font-medium text-[#1C1917] mb-1">
                  Ingredients
                </h3>
                <p className="text-xs text-[#57534E] mb-4">
                  Check off items as you gather them on your counter.
                </p>
                <ul className="space-y-2.5">
                  {recipe.ingredients.map((item, idx) => {
                    const checked = Boolean(checkedIngredients[idx]);
                    const isSubheading = item.endsWith(':') || /^for\s+/i.test(item);
                    if (isSubheading) {
                      return (
                        <li
                          key={idx}
                          className="pt-2 text-xs font-mono uppercase tracking-wider text-[#78350F]"
                        >
                          {item}
                        </li>
                      );
                    }
                    return (
                      <li key={idx}>
                        <label className="flex items-start gap-2.5 text-sm text-[#1C1917] cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIngredient(idx)}
                            className="mt-0.5 w-4 h-4 accent-[#14532D] rounded cursor-pointer shrink-0"
                          />
                          <span className={checked ? 'line-through text-[#78716C]' : ''}>
                            {item}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          <div className={recipe.ingredients.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
            {recipe.steps.length > 0 && (
              <div className="mb-8">
                <h3 className="font-serif text-xl font-medium text-[#1C1917] mb-4">
                  Preparation Method
                </h3>
                <ol className="space-y-4">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-[#292524]">
                      <span className="font-mono text-xs font-medium text-[#14532D] bg-[#F1ECE3] border border-[#DFD7C5] w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {recipe.notes.length > 0 && (
              <div className="max-w-prose">
                <h3 className="font-serif text-xl font-medium text-[#1C1917] mb-3">
                  {recipe.steps.length === 0 ? 'Kitchen Notes & Story' : 'Notes from Kanthi'}
                </h3>
                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#44403C]">
                  {recipe.notes.map((note, idx) => (
                    <p
                      key={idx}
                      className={
                        recipe.steps.length === 0 && idx === 0
                          ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                          : ''
                      }
                    >
                      {note}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Comments & Kitchen Notes Section */}
        <div className="no-print px-5 sm:px-8 py-8 border-t border-[#E5DEC9] bg-[#F6F2EA]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
              <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                Reader Comments & Kitchen Notes
              </h3>
            </div>
            <span className="text-xs font-mono text-[#57534E] tabular-nums">
              {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Existing comments */}
            <div className="lg:col-span-7 space-y-4">
              {comments.length === 0 ? (
                <p className="text-sm text-[#57534E] py-4">
                  No comments on this recipe yet. Leave a note if you tried making {recipe.title} or
                  have a question for Kanthi.
                </p>
              ) : (
                comments.map((c) => (
                  <article
                    key={c.id}
                    className="p-4 bg-[#FFFFFF] border border-[#E5DEC9] rounded-xl"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-1.5">
                      <span className="font-semibold text-[#1C1917]">
                        {c.author}
                        {c.location ? ` · ${c.location}` : ''}
                      </span>
                      <time className="font-mono tabular-nums">{c.createdAt}</time>
                    </div>
                    <p className="text-sm text-[#44403C] leading-relaxed">{c.message}</p>
                  </article>
                ))
              )}
            </div>

            {/* Leave a comment form */}
            <form
              onSubmit={handleCommentSubmit}
              noValidate
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5DEC9] rounded-xl p-5 space-y-4 self-start"
            >
              <h4 className="font-serif text-lg font-medium text-[#1C1917]">Leave a Comment</h4>

              {submittedNote && (
                <p
                  role="status"
                  className="text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#A7F3D0] rounded-md px-3 py-2"
                >
                  Thank you! Your kitchen note has been added to this recipe.
                </p>
              )}

              <div>
                <label
                  htmlFor="comment-author"
                  className="block text-xs font-medium text-[#44403C] mb-1"
                >
                  Your Name *
                </label>
                <input
                  id="comment-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Meenakshi"
                  className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#14532D]"
                />
                {errors.author && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.author}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="comment-location"
                  className="block text-xs font-medium text-[#44403C] mb-1"
                >
                  City (optional)
                </label>
                <input
                  id="comment-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Tirunelveli or Bay Area"
                  className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#14532D]"
                />
              </div>

              <div>
                <label
                  htmlFor="comment-message"
                  className="block text-xs font-medium text-[#44403C] mb-1"
                >
                  Your Note or Variation *
                </label>
                <textarea
                  id="comment-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How did this dish turn out in your kitchen?"
                  className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#14532D]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors cursor-pointer min-h-[40px]"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
