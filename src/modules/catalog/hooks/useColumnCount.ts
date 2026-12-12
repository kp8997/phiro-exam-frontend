import { useEffect, useState } from 'react';

const MOBILE_COLUMNS = 2;

const BREAKPOINTS = [
  { minWidth: 1280, columns: 6 },
  { minWidth: 1024, columns: 5 },
  { minWidth: 640, columns: 3 },
];

const getColumnCount = () =>
  BREAKPOINTS.find(({ minWidth }) => window.innerWidth >= minWidth)?.columns ??
  MOBILE_COLUMNS;

const useColumnCount = () => {
  const [columnCount, setColumnCount] = useState(getColumnCount);

  useEffect(() => {
    const updateColumnCount = () => setColumnCount(getColumnCount());

    window.addEventListener('resize', updateColumnCount);

    return () => window.removeEventListener('resize', updateColumnCount);
  }, []);

  return columnCount;
};

export default useColumnCount;
