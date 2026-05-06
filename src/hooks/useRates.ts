import { useCallback, useEffect, useState } from "react";
import type { Rates } from "../types";
import { FALLBACK_RATES, fetchRates } from "../services/rates";

export type RatesState = {
  rates: Rates;
  loading: boolean;
  error: string | null;
  isStale: boolean;
  fromCache: boolean;
};

export function useRates() {
  const [state, setState] = useState<RatesState>({
    rates: FALLBACK_RATES,
    loading: true,
    error: null,
    isStale: true,
    fromCache: false,
  });

  const load = useCallback(async (force = false) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    const result = await fetchRates(force);
    if (result.ok) {
      setState({
        rates: result.rates,
        loading: false,
        error: null,
        isStale: false,
        fromCache: result.fromCache,
      });
    } else {
      setState({
        rates: result.staleRates ?? FALLBACK_RATES,
        loading: false,
        error: result.error,
        isStale: true,
        fromCache: !!result.staleRates,
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refresh: () => load(true) };
}
