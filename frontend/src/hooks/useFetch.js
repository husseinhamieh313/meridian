import { useState, useEffect, useRef } from "react";

/**
 * Simple data-fetching hook.
 *
 * @param {Function} fetcher - async function returning an axios response
 * @param {Array}    deps    - dependency array (re-fetches when changed)
 *
 * @returns {{ data, loading, error, refetch }}
 */
export function useFetch(fetcher, deps = []) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const cancelled = useRef(false);

  async function run() {
    cancelled.current = false;
    setLoading(true);
    setError(null);
    try {
      const res = await fetcher();
      if (!cancelled.current) setData(res.data);
    } catch (err) {
      if (!cancelled.current) {
        setError(err?.response?.data?.message || err.message || "Something went wrong.");
      }
    } finally {
      if (!cancelled.current) setLoading(false);
    }
  }

  useEffect(() => {
    run();
    return () => { cancelled.current = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, refetch: run };
}
