export interface RecipeComment {
  id: string;
  recipeId: string;
  author: string;
  location?: string;
  message: string;
  createdAt: string;
}

export interface CommentInput {
  author: string;
  location?: string;
  message: string;
}

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult<T> {
  ok: boolean;
  errors: Partial<Record<keyof T, string>>;
}

export const KANTHI_CONTACT_EMAIL = 'kanthi.pichaiah@gmail.com';
export const COMMENTS_STORAGE_KEY = 'kanthi_kitchen_comments_v1';

export const SEED_COMMENTS: RecipeComment[] = [
  {
    id: 'seed-sodhi-1',
    recipeId: 'sodhi',
    author: 'Meenakshi Sundaram',
    location: 'Chennai',
    message: 'Made this Tirunelveli Sodhi for Sunday lunch with ginger chutney and potato curry. Grinding the cashews with ginger and green chillies gives it such an authentic velvety finish.',
    createdAt: '2025-11-12',
  },
  {
    id: 'seed-kootan-1',
    recipeId: 'kootan-sadham',
    author: 'Aravind Narayanan',
    location: 'Bengaluru',
    message: 'Just like my grandmother used to prepare! Adding fried onion vadagam right at the end makes the whole house smell wonderful.',
    createdAt: '2025-12-03',
  },
  {
    id: 'seed-adai-1',
    recipeId: 'adai',
    author: 'Lakshmi Venkataraman',
    location: 'San Jose',
    message: 'Followed the exact proportions for the four dhals and coconut scrapings. Crisp on the edges and hearty.',
    createdAt: '2026-01-19',
  },
];

export function validateCommentInput(input: CommentInput): ValidationResult<CommentInput> {
  const errors: Partial<Record<keyof CommentInput, string>> = {};
  if (!input.author.trim() || input.author.trim().length < 2) {
    errors.author = 'Please enter your name (at least 2 characters).';
  }
  if (!input.message.trim() || input.message.trim().length < 5) {
    errors.message = 'Please share a note or question (at least 5 characters).';
  }
  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactInput(input: ContactInput): ValidationResult<ContactInput> {
  const errors: Partial<Record<keyof ContactInput, string>> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const email = input.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address so Kanthi can reply.';
  }
  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please write a message (at least 10 characters).';
  }
  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoLink(input: ContactInput): string {
  const subject = encodeURIComponent(`[Kanthi's Kitchen] ${input.subject.trim()}`);
  const body = encodeURIComponent(
    `Hello Kanthi,\n\n${input.message.trim()}\n\nWarm regards,\n${input.name.trim()} (${input.email.trim()})`
  );
  return `mailto:${KANTHI_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function parseStoredComments(raw: string | null): RecipeComment[] {
  if (!raw) return [...SEED_COMMENTS];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...SEED_COMMENTS];
    return parsed.filter(
      (item): item is RecipeComment =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.recipeId === 'string' &&
        typeof item.author === 'string' &&
        typeof item.message === 'string' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [...SEED_COMMENTS];
  }
}

export function addCommentToList(
  existing: RecipeComment[],
  recipeId: string,
  input: CommentInput,
  nowDate = new Date().toISOString().slice(0, 10)
): RecipeComment[] {
  const next: RecipeComment = {
    id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    recipeId,
    author: input.author.trim(),
    location: input.location?.trim() ? input.location.trim() : undefined,
    message: input.message.trim(),
    createdAt: nowDate,
  };
  return [next, ...existing];
}
