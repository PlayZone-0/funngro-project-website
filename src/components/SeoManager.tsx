import { useEffect } from 'react';
import {
  FUNNGRO_VERIFIED_FACTS,
  COMPANY_FAQS,
  TEEN_FAQS,
} from '../data/funngroData';

export type PageRoute = 'company' | 'teen';

interface SeoManagerProps {
  page: PageRoute;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoManager({ page }: SeoManagerProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const isTeen = page === 'teen';
    const canonicalPath = isTeen ? '/teen' : '/company';
    const canonicalUrl = `${origin}${canonicalPath}`;

    const title = isTeen
      ? 'Funngro for Teens – Freelance Projects & Earn Real Money'
      : 'Funngro for Companies – Hire Verified Gen-Z Teenlancers';

    const description = isTeen
      ? 'Join 70+ Lakh Indian Teenlancers (ages 14–25) on Funngro. Learn skills across 12+ categories, work with brands remotely, and get paid via UPI.'
      : 'Partner with 70+ Lakh Indian Teenlancers on Funngro for social media marketing, video creation, app testing, and campus outreach. Trusted by 5,000+ brands.';

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const schema = isTeen
      ? {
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
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ],
        }
      : {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${origin}/#organization`,
              name: FUNNGRO_VERIFIED_FACTS.brandName,
              legalName: FUNNGRO_VERIFIED_FACTS.legalEntity,
              url: origin,
              email: FUNNGRO_VERIFIED_FACTS.emails.company,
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
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ],
        };

    let ldScript = document.getElementById('funngro-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'funngro-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schema);
  }, [page]);

  return null;
}
