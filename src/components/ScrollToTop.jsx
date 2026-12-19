import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* React Router keeps the old scroll position between pages. Reset it on
   every path change so pages open at the top, and scroll to the matching
   section when the link has a hash (e.g. /#contact). Filter changes on
   /projects only touch the query string, so they keep their position. */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  // `key` changes on every navigation; only count it for hash links, so a
  // second click on "Let's talk" scrolls again but filter clicks don't jump.
  const hashVisit = hash ? key : null;

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section exists after a page change
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, hashVisit]);

  return null;
}
