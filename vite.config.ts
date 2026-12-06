import react from '@vitejs/plugin-react';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import { clinic } from './src/content/clinic';
import { faq } from './src/content/faq';
import { seo } from './src/content/seo';

const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
const pad = (h: number) => `${String(h).padStart(2, '0')}:00`;

function seoTags(): Plugin {
  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' });
  const ld = (data: object): HtmlTagDescriptor => ({
    tag: 'script',
    attrs: { type: 'application/ld+json' },
    children: jsonLd(data),
    injectTo: 'head',
  });
  return {
    name: 'seo-tags',
    transformIndexHtml: () => [
      meta({ name: 'description', content: seo.description }),
      meta({ property: 'og:type', content: 'website' }),
      meta({ property: 'og:locale', content: 'ru_RU' }),
      meta({ property: 'og:site_name', content: clinic.fullName }),
      meta({ property: 'og:title', content: seo.ogTitle }),
      meta({ property: 'og:description', content: seo.description }),
      { tag: 'link', attrs: { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }, injectTo: 'head' },
      ld({
        '@context': 'https://schema.org',
        '@type': 'Dentist',
        name: clinic.fullName,
        telephone: clinic.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: clinic.address.replace(/^[^,]+,\s*/, ''),
          addressLocality: clinic.city,
          addressCountry: 'RU',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: pad(clinic.openHours[0]),
          closes: pad(clinic.openHours[1]),
        },
      }),
      ld({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }),
    ],
  };
}

export default defineConfig({
  plugins: [react(), seoTags()],
});
