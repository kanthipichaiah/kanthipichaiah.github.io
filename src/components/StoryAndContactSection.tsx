import React, { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import type { Recipe } from '../data/recipes';
import {
  KANTHI_CONTACT_EMAIL,
  buildMailtoLink,
  validateContactInput,
  type ContactInput,
} from '../utils/feedbackLogic';

interface StoryAndContactSectionProps {
  cancerStoryRecipe?: Recipe;
  onOpenRecipe: (recipe: Recipe) => void;
}

export const StoryAndContactSection: React.FC<StoryAndContactSectionProps> = ({
  cancerStoryRecipe,
  onOpenRecipe,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [readyMailto, setReadyMailto] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<ContactInput | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(KANTHI_CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input: ContactInput = { name, email, subject, message };
    const result = validateContactInput(input);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    const mailto = buildMailtoLink(input);
    setErrors({});
    setReadyMailto(mailto);
    setSubmittedPreview(input);
  };

  const handleCopyMessageDraft = async () => {
    if (!submittedPreview) return;
    const text = `To: ${KANTHI_CONTACT_EMAIL}\nSubject: ${submittedPreview.subject}\nFrom: ${submittedPreview.name} (${submittedPreview.email})\n\n${submittedPreview.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 3000);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <>
      {/* Our Story */}
      <section id="our-story" className="py-14 lg:py-16 border-b border-[#E5DEC9] bg-[#F6F2EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78350F] mb-2">
              Family Heritage & Stewardship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] mb-5">
              Preserving Mother’s Kitchen Notes for Every Generation
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#44403C] max-w-prose">
              <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
                Beginning in 2011, Kanthi Pichaiah documented more than a hundred household recipes—from
                Tirunelveli wedding classics like Sodhi and Kootan Sadham to everyday diabetic-friendly
                dosais, post-pregnancy pathiya saapadu, and natural baby remedies passed down from
                her elders.
              </p>
              <p>
                Alongside treasured contributions from other members of the family, each entry
                captures exact proportions, roasting cues, and gentle reminders written the way a
                mother teaches at the stove. This site organizes the complete archive so anyone in
                the family—or any home cook—can search an ingredient and cook with confidence.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5DEC9] rounded-xl p-6 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#78350F]">
              Special Personal Entry · 2013
            </p>
            <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
              My Fight with Cancer — A Recipe for Survival
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              In May 2013, Kanthi shared a deeply candid chronicle of her breast cancer diagnosis in
              California, her treatment journey, and her strength through recovery to help others
              facing unanswered questions.
            </p>
            {cancerStoryRecipe && (
              <button
                type="button"
                onClick={() => onOpenRecipe(cancerStoryRecipe)}
                className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors cursor-pointer min-h-[40px]"
              >
                Read Kanthi’s Story
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Contact Kanthi */}
      <section id="contact" className="py-14 lg:py-16 border-b border-[#E5DEC9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78350F] mb-2">
                Ask Kanthi
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] mb-3">
                Questions, Variations & Family Notes
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Looking for an ingredient substitution, clarifying a soaking time, or sharing how a
                dish turned out for a family gathering? Write directly to Kanthi.
              </p>
            </div>

            <div className="p-5 bg-[#F6F2EA] border border-[#E5DEC9] rounded-xl space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#57534E]">Direct Email</p>
              <p className="font-mono text-sm sm:text-base font-medium text-[#1C1917] break-all">
                {KANTHI_CONTACT_EMAIL}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${KANTHI_CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors min-h-[38px]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#FFFFFF] border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors cursor-pointer min-h-[38px]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14532D]" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] border border-[#E5DEC9] rounded-xl p-6 sm:p-8 space-y-4"
            >
              <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                Compose a Note to Kanthi
              </h3>

              {readyMailto && submittedPreview && (
                <div
                  role="status"
                  className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg space-y-3"
                >
                  <p className="text-sm font-medium text-[#14532D]">
                    Your message to {KANTHI_CONTACT_EMAIL} is ready to send.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={readyMailto}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send via Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessageDraft}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#FFFFFF] border border-[#A7F3D0] rounded-md cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#14532D]" />
                          <span>Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#44403C] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Raman"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D] min-h-[44px]"
                  />
                  {errors.name && <p className="mt-1 text-xs text-[#991B1B]">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#44403C] mb-1">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D] min-h-[44px]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#991B1B]">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#44403C] mb-1">
                  Recipe or Topic *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Question about Kootan Sadham spice ratio"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D] min-h-[44px]"
                />
                {errors.subject && <p className="mt-1 text-xs text-[#991B1B]">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#44403C] mb-1">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question, recipe request, or note..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#14532D]"
                />
                {errors.message && <p className="mt-1 text-xs text-[#991B1B]">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors cursor-pointer min-h-[44px]"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Message to Kanthi</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
