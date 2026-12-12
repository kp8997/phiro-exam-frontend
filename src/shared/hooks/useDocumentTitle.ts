import { useEffect } from 'react';

const useDocumentTitle = (title: string) => {
  useEffect(() => {
    document.title = `${title} | Phiro`;
  }, [title]);
};

export default useDocumentTitle;
