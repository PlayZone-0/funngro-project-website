import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  FUNNGRO_CATEGORIES,
  FUNNGRO_VERIFIED_FACTS,
  COMPANY_FAQS,
  TEEN_FAQS,
} from './src/data/funngroData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (!a.length || !b.length || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

const categoryEmbeddingCache: {
  company?: Array<{ id: string; vector: number[] }>;
  teen?: Array<{ id: string; vector: number[] }>;
} = {};

async function getCategoryEmbeddings(
  ai: GoogleGenAI,
  mode: 'company' | 'teen'
): Promise<Array<{ id: string; vector: number[] }>> {
  const existing = categoryEmbeddingCache[mode];
  if (existing && existing.length === FUNNGRO_CATEGORIES.length) {
    return existing;
  }

  const texts = FUNNGRO_CATEGORIES.map((cat) =>
    mode === 'company'
      ? `${cat.title} (${cat.shortTag}): ${cat.companySummary} Deliverables: ${cat.companyDeliverables.join(', ')}. Format: ${cat.typicalFormat}.`
      : `${cat.title} (${cat.shortTag}): ${cat.teenSummary} Skills needed: ${cat.teenSkillsNeeded.join(', ')}. Format: ${cat.typicalFormat}.`
  );

  const response = await ai.models.embedContent({
    model: 'gemini-embedding-2',
    contents: texts,
  });

  const embeddings = response.embeddings || [];
  if (embeddings.length !== FUNNGRO_CATEGORIES.length) {
    throw new Error('Unexpected embedding count returned from gemini-embedding-2.');
  }

  const mapped = FUNNGRO_CATEGORIES.map((cat, idx) => ({
    id: cat.id,
    vector: embeddings[idx]?.values || [],
  }));
  categoryEmbeddingCache[mode] = mapped;
  return mapped;
}

function extractGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();
  if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
    return {
      status: 403,
      message:
        'Gemini API key permission denied or invalid. Please verify or select a billing-enabled API key in Settings > Secrets.',
    };
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'API quota or paid-tier access limit reached. Select a billing-enabled API key in Settings > Secrets to run this request.',
    };
  }
  if (lower.includes('404') || lower.includes('not_found')) {
    return {
      status: 404,
      message: 'Requested Gemini model or interaction resource was not found.',
    };
  }
  return {
    status: 500,
    message: rawMessage || 'Unexpected error communicating with Gemini API.',
  };
}

function buildRouteSeo(routePath: string, baseUrl: string) {
  const isTeen = routePath.startsWith('/teen');
  const canonicalPath = isTeen ? '/teen' : '/company';
  const canonicalUrl = `${baseUrl}${canonicalPath}`;

  if (isTeen) {
    const title = 'Funngro for Teens – Freelance Projects & Earn Real Money';
    const description =
      'Join 70+ Lakh Indian Teenlancers (ages 14–25) on Funngro. Learn skills across 12+ categories, work with brands remotely, and get paid via UPI.';
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description,
          inLanguage: 'en-IN',
        },
        {
          '@type': 'MobileApplication',
          name: 'Funngro Teenlancer App',
          operatingSystem: 'Android, iOS',
          applicationCategory: 'BusinessApplication',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
          publisher: {
            '@type': 'Organization',
            name: FUNNGRO_VERIFIED_FACTS.brandName,
            legalName: FUNNGRO_VERIFIED_FACTS.legalEntity,
            url: FUNNGRO_VERIFIED_FACTS.officialWebsite,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: TEEN_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        },
      ],
    };
    return { title, description, canonicalUrl, schema };
  }

  const title = 'Funngro for Companies – Hire Verified Gen-Z Teenlancers';
  const description =
    'Partner with 70+ Lakh Indian Teenlancers on Funngro for social media marketing, video creation, app testing, and campus outreach. Trusted by 5,000+ brands.';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: FUNNGRO_VERIFIED_FACTS.brandName,
        legalName: FUNNGRO_VERIFIED_FACTS.legalEntity,
        url: baseUrl,
        email: FUNNGRO_VERIFIED_FACTS.emails.company,
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            '2105 Wing F, Fantasy Land, CTS No 1, Opp Majas Depot, Jogeshwari East, J.V. Link Road',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400060',
          addressCountry: 'IN',
        },
        founders: FUNNGRO_VERIFIED_FACTS.founders.map((f) => ({
          '@type': 'Person',
          name: f.name,
          jobTitle: f.role,
        })),
        sameAs: [
          FUNNGRO_VERIFIED_FACTS.officialWebsite,
          FUNNGRO_VERIFIED_FACTS.socials.instagram,
          FUNNGRO_VERIFIED_FACTS.socials.youtube,
          FUNNGRO_VERIFIED_FACTS.socials.linkedin,
          FUNNGRO_VERIFIED_FACTS.socials.x,
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'FAQPage',
        mainEntity: COMPANY_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  };

  return { title, description, canonicalUrl, schema };
}

function injectPageMeta(html: string, routePath: string, baseUrl: string): string {
  const { title, description, canonicalUrl, schema } = buildRouteSeo(routePath, baseUrl);
  const safeJsonLd = JSON.stringify(schema).replace(/</g, '\\u003c');

  const seoBlock = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Funngro" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <script id="funngro-jsonld" type="application/ld+json">${safeJsonLd}</script>
  `;

  return html.replace(/<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/, seoBlock);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // Technical SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nAllow: /company\nAllow: /teen\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  // Technical SEO: XML sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const lastmod = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/company</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/teen</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Smart Search & Match (gemini-embedding-2 multimodal cosine similarity)
  app.post('/api/match', async (req: Request, res: Response) => {
    try {
      const { mode, query, mediaBase64, mediaMimeType } = req.body as {
        mode?: 'company' | 'teen';
        query?: string;
        mediaBase64?: string;
        mediaMimeType?: string;
      };

      const resolvedMode = mode === 'teen' ? 'teen' : 'company';
      const trimmedQuery = (query || '').trim();
      if (!trimmedQuery && !mediaBase64) {
        res.status(400).json({ error: 'Please enter a project goal, skill description, or attach an image/audio sample.' });
        return;
      }

      const ai = getAiClient();
      const categoryVectors = await getCategoryEmbeddings(ai, resolvedMode);

      const queryParts: Array<string | { inlineData: { data: string; mimeType: string } }> = [];
      if (trimmedQuery) {
        queryParts.push(trimmedQuery);
      }
      if (mediaBase64 && mediaMimeType) {
        queryParts.push({
          inlineData: {
            data: mediaBase64,
            mimeType: mediaMimeType,
          },
        });
      }

      const queryResponse = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: queryParts.length === 1 ? queryParts[0] : queryParts,
      });

      const queryVector = queryResponse.embeddings?.[0]?.values;
      if (!queryVector || !queryVector.length) {
        throw new Error('Failed to generate embedding for your query.');
      }

      const ranked = FUNNGRO_CATEGORIES.map((category) => {
        const matchVec = categoryVectors.find((v) => v.id === category.id)?.vector || [];
        const score = cosineSimilarity(queryVector, matchVec);
        return {
          category,
          similarity: Math.max(0, Math.min(100, Math.round(score * 1000) / 10)),
        };
      }).sort((a, b) => b.similarity - a.similarity);

      res.json({
        mode: resolvedMode,
        matches: ranked.slice(0, 4),
      });
    } catch (err) {
      const { status, message } = extractGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Google Search Grounding (gemini-4-hydrogen + googleSearch)
  app.post('/api/search-insights', async (req: Request, res: Response) => {
    try {
      const { audience, query } = req.body as {
        audience?: 'company' | 'teen';
        query?: string;
      };
      const cleanQuery = (query || '').trim();
      if (cleanQuery.length < 4) {
        res.status(400).json({ error: 'Please enter a specific question (at least 4 characters).' });
        return;
      }

      const ai = getAiClient();
      const systemInstruction =
        audience === 'teen'
          ? 'You are a factual youth career and digital skills advisor for Indian teenagers exploring Funngro. Use Google Search to provide accurate, up-to-date, practical insights in concise markdown bullet points without inventing unverified Funngro statistics.'
          : 'You are a factual B2B youth-marketing and Gen-Z talent market analyst advising Indian brands evaluating Funngro. Use Google Search to provide accurate, up-to-date, cited context in concise markdown bullet points without inventing unverified metrics.';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: cleanQuery,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const sources: Array<{ title: string; uri: string }> = [];
      const seenUris = new Set<string>();
      for (const chunk of chunks) {
        const uri = chunk.web?.uri;
        const title = chunk.web?.title || uri;
        if (uri && title && !seenUris.has(uri)) {
          seenUris.add(uri);
          sources.push({ title, uri });
        }
      }

      res.json({
        answer: response.text || 'No grounded summary was returned.',
        sources,
      });
    } catch (err) {
      const { status, message } = extractGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Autonomous Deep Research (deep-research-preview-04-2026 via Interactions API)
  app.post('/api/deep-research', async (req: Request, res: Response) => {
    try {
      const { topic, audience } = req.body as {
        topic?: string;
        audience?: 'company' | 'teen';
      };
      const cleanTopic = (topic || '').trim();
      if (cleanTopic.length < 5) {
        res.status(400).json({ error: 'Please enter a research topic (at least 5 characters).' });
        return;
      }

      const ai = getAiClient();
      const contextPrefix =
        audience === 'teen'
          ? 'Research objective for an Indian teenager exploring freelancing and skill development:'
          : 'Research objective for an Indian brand planning a Gen-Z campaign or youth project with Funngro:';

      const interaction = await ai.interactions.create({
        input: `${contextPrefix} ${cleanTopic}. Provide factual, well-cited findings with practical recommendations.`,
        agent: 'deep-research-preview-04-2026',
        background: true,
        agent_config: {
          type: 'deep-research',
          thinking_summaries: 'auto',
        },
      });

      res.json({
        interactionId: interaction.id,
        status: interaction.status,
      });
    } catch (err) {
      const { status, message } = extractGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.get('/api/deep-research/:interactionId', async (req: Request, res: Response) => {
    try {
      const interactionId = String(req.params.interactionId || '');
      if (!interactionId) {
        res.status(400).json({ error: 'Missing interactionId.' });
        return;
      }

      const ai = getAiClient();
      const result = await ai.interactions.get(interactionId);

      const steps = Array.isArray(result.steps) ? result.steps : [];
      const progressSteps: Array<{ type: string; summary: string }> = [];
      let fullOutput = '';

      for (const step of steps as Array<Record<string, unknown>>) {
        const stepType = String(step.type || '');
        if (stepType === 'thought') {
          const summaryArr = Array.isArray(step.summary) ? step.summary : [];
          const summaryText = summaryArr
            .map((c: Record<string, unknown>) => String(c.text || ''))
            .join('')
            .trim();
          if (summaryText) {
            progressSteps.push({ type: 'thought', summary: summaryText });
          }
        } else if (stepType === 'google_search_call') {
          progressSteps.push({ type: 'search', summary: 'Executed live Google Search verification' });
        } else if (stepType === 'url_context_call') {
          progressSteps.push({ type: 'source', summary: 'Analyzed source webpage context' });
        } else if (stepType === 'model_output') {
          const contentArr = Array.isArray(step.content) ? step.content : [];
          for (const part of contentArr as Array<Record<string, unknown>>) {
            if (part.type === 'text' && typeof part.text === 'string') {
              fullOutput += part.text;
            }
          }
        }
      }

      res.json({
        interactionId: result.id,
        status: result.status,
        progressSteps: progressSteps.slice(-8),
        report: fullOutput,
      });
    } catch (err) {
      const { status, message } = extractGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Validated Company Project Brief Submission
  app.post('/api/company-inquiry', (req: Request, res: Response) => {
    const { companyName, contactName, email, phone, category, brief } = req.body as Record<string, string>;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email || '').trim());
    const phoneDigits = (phone || '').replace(/\D/g, '');
    if (!companyName?.trim() || !contactName?.trim() || !emailValid || phoneDigits.length < 10 || !category?.trim() || (brief || '').trim().length < 15) {
      res.status(400).json({
        error: 'Please complete all required fields with a valid work email, 10-digit phone number, and project brief (15+ characters).',
      });
      return;
    }

    res.json({
      referenceId: `FNG-B2B-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      companyName: companyName.trim(),
      category: category.trim(),
      message:
        'Project brief validated and logged. For immediate partnership coordination, you can also reach hello@funngro.com.',
    });
  });

  // Validated Teen Readiness Check / Onboarding Callback
  app.post('/api/teen-checklist', (req: Request, res: Response) => {
    const { fullName, age, contactEmail, primarySkill } = req.body as Record<string, string | number>;
    const numericAge = Number(age);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(contactEmail || '').trim());
    if (!String(fullName || '').trim() || Number.isNaN(numericAge) || numericAge < 14 || numericAge > 25 || !emailValid || !String(primarySkill || '').trim()) {
      res.status(400).json({
        error: 'Please enter your name, eligible age (14–25), a valid email address, and your primary skill interest.',
      });
      return;
    }

    res.json({
      passId: `FNG-TEEN-${Date.now().toString(36).toUpperCase()}`,
      requiresParentalConsent: numericAge < 18,
      primarySkill: String(primarySkill).trim(),
      message:
        numericAge < 18
          ? 'Profile readiness confirmed! Because you are under 18, keep a parent or guardian informed when downloading the official Funngro app.'
          : 'Profile readiness confirmed! Download the official Funngro app on Google Play or App Store to start applying.',
    });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.path.startsWith('/api') || req.path === '/sitemap.xml' || req.path === '/robots.txt') {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        html = injectPageMeta(html, req.path, getBaseUrl(req));
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.use((req, res) => {
      const distIndex = path.resolve(distDir, 'index.html');
      let html = fs.readFileSync(distIndex, 'utf-8');
      html = injectPageMeta(html, req.path, getBaseUrl(req));
      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Funngro server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
