import { useEffect } from 'react';

const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title;
  }, [title]); // The dependency array makes this run whenever the 'title' changes.
};

export default useDocumentTitle;