import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Globe, Loader2, Search } from 'lucide-react';

interface GroundingSource {
  title: string;
  uri: string;
}

interface ProgressStep {
  type: string;
  summary: string;
}

interface MarketResearchAssistantProps {
  audience: 'company' | 'teen';
}

export function MarketResearchAssistant({ audience }: MarketResearchAssistantProps) {
  const [activeTab, setActiveTab] = useState<'search' | 'deep'>('search');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Search Grounding state
  const [answer, setAnswer] = useState<string>('');
  const [sources, setSources] = useState<GroundingSource[]>([]);

  // Deep Research state
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [researchStatus, setResearchStatus] = useState<string>('');
  const [progressSteps, setProgressSteps] = useState<ProgressStep[]>([]);
  const [deepReport, setDeepReport] = useState<string>('');
  const pollTimerRef = useRef<number | null>(null);

  const isCompany = audience === 'company';

  const quickQueries = isCompany
    ? [
        'Funngro Shark Tank India Season 2 deal and founders background',
        'Youth and Gen-Z digital marketing adoption trends in India',
        'Campus ambassador and UGC marketing benchmarks for Indian D2C brands',
      ]
    : [
        'Digital skills in high demand for Indian college and school students',
        'How UPI and teen financial literacy work safely in India',
        'Video editing and UI design freelancing basics for beginners',
      ];

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) {
        window.clearTimeout(pollTimerRef.current);
      }
    };
  }, []);

  const runSearchInsights = async (overrideQuery?: string) => {
    const clean = (overrideQuery ?? query).trim();
    if (clean.length < 4) {
      setError('Enter a question (at least 4 characters) to query Google Search.');
      return;
    }
    setLoading(true);
    setError(null);
    setAnswer('');
    setSources([]);

    try {
      const res = await fetch('/api/search-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audience, query: clean }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch search-grounded answer.');
      }
      setAnswer(data.answer || '');
      setSources(data.sources || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete search request.');
    } finally {
      setLoading(false);
    }
  };

  const pollDeepResearch = async (id: string) => {
    try {
      const res = await fetch(`/api/deep-research/${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to poll deep research status.');
      }
      setResearchStatus(data.status || '');
      setProgressSteps(data.progressSteps || []);
      if (data.status === 'completed') {
        setDeepReport(data.report || '');
        setLoading(false);
        return;
      }
      if (data.status === 'failed') {
        setError('Deep Research interaction failed to complete.');
        setLoading(false);
        return;
      }
      pollTimerRef.current = window.setTimeout(() => pollDeepResearch(id), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error polling research progress.');
      setLoading(false);
    }
  };

  const runDeepResearch = async (overrideTopic?: string) => {
    const clean = (overrideTopic ?? query).trim();
    if (clean.length < 5) {
      setError('Enter a research topic (at least 5 characters) to start Deep Research.');
      return;
    }
    if (pollTimerRef.current) {
      window.clearTimeout(pollTimerRef.current);
    }
    setLoading(true);
    setError(null);
    setDeepReport('');
    setProgressSteps([]);
    setInteractionId(null);
    setResearchStatus('starting');

    try {
      const res = await fetch('/api/deep-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audience, topic: clean }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not start Deep Research agent.');
      }
      setInteractionId(data.interactionId);
      setResearchStatus(data.status || 'in_progress');
      pollTimerRef.current = window.setTimeout(() => pollDeepResearch(data.interactionId), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start Deep Research.');
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === 'search') {
      runSearchInsights();
    } else {
      runDeepResearch();
    }
  };

  return (
    <div className="bg-white border border-[#0B1215]/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0B1215]/10">
        <div>
          <p className="text-sm font-medium text-[#047857]">Verified Web Research</p>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0B1215] mt-1">
            {isCompany
              ? 'Verify Funngro facts & Gen-Z market benchmarks live'
              : 'Explore live digital skill demand & career insights'}
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F3] rounded-lg self-start">
          <button
            type="button"
            onClick={() => {
              setActiveTab('search');
              setError(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'search'
                ? 'bg-white text-[#0B1215] shadow-sm'
                : 'text-[#475569] hover:text-[#0B1215]'
            }`}
          >
            Live Search Insights
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('deep');
              setError(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'deep'
                ? 'bg-white text-[#0B1215] shadow-sm'
                : 'text-[#475569] hover:text-[#0B1215]'
            }`}
          >
            Deep Research Brief
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                activeTab === 'search'
                  ? 'Ask a question grounded in live Google Search...'
                  : 'Enter a topic for multi-step Deep Research synthesis...'
              }
              aria-label="Research query input"
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm bg-[#F8FAF9] border border-[#0B1215]/15 rounded-lg text-[#0B1215] placeholder:text-[#64748B] focus:border-[#047857] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#0B1215] hover:bg-[#1E293B] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{activeTab === 'search' ? 'Searching...' : 'Researching...'}</span>
              </>
            ) : (
              <>
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>{activeTab === 'search' ? 'Verify with Search' : 'Run Deep Research'}</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#475569]">
          <span className="font-medium text-[#0B1215]">Suggested queries:</span>
          {quickQueries.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                setQuery(q);
                if (activeTab === 'search') {
                  runSearchInsights(q);
                } else {
                  runDeepResearch(q);
                }
              }}
              className="text-left underline decoration-[#047857]/40 underline-offset-4 hover:text-[#047857] transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-5 p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900"
        >
          {error}
        </div>
      )}

      {activeTab === 'search' && answer && (
        <div className="mt-6 pt-6 border-t border-[#0B1215]/10 space-y-5">
          <div className="prose prose-sm max-w-none text-[#1E293B] whitespace-pre-line leading-relaxed">
            {answer}
          </div>
          {sources.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#0B1215] mb-2">
                Cited Web Sources ({sources.length})
              </p>
              <div className="flex flex-wrap gap-3">
                {sources.map((src) => (
                  <a
                    key={src.uri}
                    href={src.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#047857] hover:text-[#065F46] underline underline-offset-4"
                  >
                    <span className="truncate max-w-[260px]">{src.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'deep' && (interactionId || progressSteps.length > 0 || deepReport) && (
        <div className="mt-6 pt-6 border-t border-[#0B1215]/10 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#475569]">
            <span>
              Research status: <strong className="text-[#0B1215]">{researchStatus}</strong>
            </span>
            {interactionId && (
              <span className="font-mono truncate max-w-[220px]">{interactionId}</span>
            )}
          </div>

          {progressSteps.length > 0 && (
            <div className="bg-[#F8FAF9] border border-[#0B1215]/10 rounded-lg p-4 space-y-2">
              <p className="text-xs font-semibold text-[#0B1215]">Live Agent Progress</p>
              <ul className="space-y-1.5 text-xs text-[#475569]">
                {progressSteps.map((st, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="font-medium text-[#047857]">{st.type}:</span> {st.summary}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {deepReport && (
            <div className="prose prose-sm max-w-none text-[#1E293B] whitespace-pre-line leading-relaxed pt-2">
              {deepReport}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
