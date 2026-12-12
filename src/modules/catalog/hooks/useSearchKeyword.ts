import { useSearchParams } from 'react-router';

const KEYWORD_PARAM = 'q';

const useSearchKeyword = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get(KEYWORD_PARAM) ?? '';

  const setKeyword = (newKeyword: string) =>
    setSearchParams(newKeyword ? { [KEYWORD_PARAM]: newKeyword } : {}, {
      replace: true,
      flushSync: true,
    });

  return { keyword, setKeyword };
};

export default useSearchKeyword;
