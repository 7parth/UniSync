import { useState, useEffect, useCallback } from 'react';

const useFetch = (fetchFn, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Memoize the fetch function to avoid stale closures
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const stableFetchFn = useCallback(fetchFn, deps);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    stableFetchFn()
      .then((res) => { if (!cancelled) setData(res.data); })
      .catch((err) => { if (!cancelled) setError(err.response?.data?.message || 'Something went wrong'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [stableFetchFn]);

  const refetch = useCallback(() => {
    setLoading(true);
    setError(null);
    stableFetchFn()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Something went wrong'))
      .finally(() => setLoading(false));
  }, [stableFetchFn]);

  return { data, loading, error, refetch };
};

export default useFetch;
