import { useState, useEffect } from "react";

// Custom hook to fetch Gold (XAU) and Silver (XAG) rates
function useMetalsAPI(apiKey, base = "USD") {
  const [data, setData] = useState({
    loading: false,
    error: null,
    rates: null,
    date: null,
  });

  useEffect(() => {
    if (!apiKey) return;

    async function fetchRates() {
      setData({ loading: true, error: null, rates: null, date: null });

      try {
        const url = `https://metals-api.com/api/latest?access_key=${apiKey}&base=${base}&symbols=XAU,XAG`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        setData({
          loading: false,
          error: null,
          rates: json.rates,
          date: json.date,
        });
      } catch (err) {
        setData({ loading: false, error: err.message, rates: null, date: null });
      }
    }

    fetchRates();
  }, [apiKey, base]);

  return data;
}

export default useMetalsAPI;
                        