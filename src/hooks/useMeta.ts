import { useEffect } from 'react';

const SITE = 'Tracy Ann Jacot';

/** Sets the document title and meta description for the current page. */
export function useMeta(title: string | undefined, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Product Designer`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
