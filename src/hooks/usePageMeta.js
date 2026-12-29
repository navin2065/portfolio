import { useEffect } from 'react';

const DEFAULT_TITLE = 'Navin V — Java Full Stack Developer';
const DEFAULT_DESC =
  'Portfolio of Navin V — Java Full Stack Developer, Software Developer at DVein Innovations Pvt. Ltd., Team Lead, and Freelance Developer.';

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Navin V` : DEFAULT_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || DEFAULT_DESC);
    }
  }, [title, description]);
}
