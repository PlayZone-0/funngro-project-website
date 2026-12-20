import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowRight, Paperclip, Search, X } from 'lucide-react';
import type { FunngroCategory } from '../data/funngroData';

interface MatchResult {
  category: FunngroCategory;
  similarity: number;
}

interface SmartCategoryMatcherProps {
  mode: 'company' | 'teen';
  onSelectCategory?: (categoryTitle: string) => void;
}

export function SmartCategoryMatcher({ mode, onSelectCategory }: SmartCategoryMatcherProps) {
  const [query, setQuery] = useState('');
  const [mediaFile, setMediaFile] = useState<{
    name: string;
    mimeType: string;
    base64: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [matches, setMatches] = useState<MatchResult[]>([]);

  const isCompany = mode === 'company';

  const samplePrompts = isCompany
    ? [
        'Launch Instagram Reels & product sampling across Mumbai and Pune colleges',
        'Test our new Android fintech app for onboarding bugs and UX friction',
        'Write SEO blog articles and design clean social carousels for Gen-Z',
      ]
    : [
        'I love editing short vertical videos and shooting product reels on my phone',
        'I know Figma basics and enjoy designing clean website wireframes',
        'I like trying new mobile apps, spotting bugs, and giving detailed feedback',
      ];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') && !file.type.startsWith('audio/')) {
      setError('Please upload an image (PNG/JPG/WEBP) or audio (MP3/WAV) sample.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Sample file must be under 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      setMediaFile({ name: file.name, mimeType: file.type, base64 });
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const runMatch = async (overrideQuery?: string) => {
    const activeQuery = (overrideQuery ?? query).trim();
    if (!activeQuery && !mediaFile) {
      setError(
        isCompany
          ? 'Describe your campaign goal or attach a visual/audio brief to match categories.'
          : 'Describe your hobbies or skills—or attach a sample—to find matching projects.'
      );
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          query: activeQuery,
          mediaBase64: mediaFile?.base64,
          mediaMimeType: mediaFile?.mimeType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not compute category match.');
      }
      setMatches(data.matches || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach matching service.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runMatch();
  };

  return (
    <div className="bg-white border border-[#0B1215]/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-medium text-[#047857]">
            {isCompany ? 'Semantic Project Matcher' : 'Skill-to-Project Matcher'}
          </p>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0B1215] mt-1">
            {isCompany
              ? 'Match your business goal to the right Funngro categories'
              : 'Find which Funngro earning categories fit your strengths'}
          </h3>
        </div>
        <p className="text-xs text-[#475569] shrink-0">
          Multimodal text, image &amp; audio cosine ranking
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isCompany
                  ? 'Describe your campaign, deliverables, or product audience...'
                  : 'Describe what you enjoy doing—editing, writing, coding, testing...'
              }
              aria-label={isCompany ? 'Campaign goal input' : 'Skill interest input'}
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm bg-[#F8FAF9] border border-[#0B1215]/15 rounded-lg text-[#0B1215] placeholder:text-[#64748B] focus:border-[#047857] focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#0B1215] bg-[#F8FAF9] hover:bg-[#EEF2F0] border border-[#0B1215]/15 rounded-lg cursor-pointer transition-colors whitespace-nowrap shrink-0">
            <Paperclip className="w-4 h-4 text-[#475569]" aria-hidden="true" />
            <span>{mediaFile ? 'Change Sample' : 'Attach Image / Audio'}</span>
            <input
              type="file"
              accept="image/*,audio/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{loading ? 'Matching...' : 'Match Categories'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {mediaFile && (
          <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-[#F1F5F3] rounded-lg text-xs text-[#0B1215]">
            <span className="truncate">
              Attached sample: <strong className="font-medium">{mediaFile.name}</strong> ({mediaFile.mimeType})
            </span>
            <button
              type="button"
              onClick={() => setMediaFile(null)}
              aria-label="Remove attached file"
              className="p-1 text-[#475569] hover:text-[#0B1215] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#475569]">
          <span className="font-medium text-[#0B1215]">Try an example:</span>
          {samplePrompts.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setQuery(sample);
                runMatch(sample);
              }}
              className="text-left underline decoration-[#047857]/40 underline-offset-4 hover:text-[#047857] transition-colors cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-5 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {matches.length > 0 && (
        <div className="mt-6 pt-6 border-t border-[#0B1215]/10">
          <p className="text-xs font-medium text-[#475569] mb-4">
            Top Ranked Funngro Categories by Semantic Similarity
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matches.map(({ category, similarity }) => (
              <div
                key={category.id}
                className="p-4 rounded-lg bg-[#F8FAF9] border border-[#0B1215]/10 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display font-semibold text-base text-[#0B1215]">
                      {category.title}
                    </h4>
                    <span className="font-mono text-xs font-medium text-[#047857] tabular-nums shrink-0">
                      {similarity.toFixed(1)}% match
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-1">
                    {category.shortTag} · {category.typicalFormat}
                  </p>
                  <p className="text-sm text-[#334155] mt-2 leading-relaxed">
                    {isCompany ? category.companySummary : category.teenSummary}
                  </p>
                </div>

                {onSelectCategory && (
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.title)}
                    className="self-start text-xs font-medium text-[#047857] hover:text-[#065F46] underline underline-offset-4 cursor-pointer"
                  >
                    {isCompany ? 'Use in project brief →' : 'Select as primary skill →'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
