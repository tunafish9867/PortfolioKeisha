import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* React Router keeps the old scroll position between pages. Reset it on
   every path change so project pages open at the top. Filter changes on
   /projects only touch the query string, so they keep their position. */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
