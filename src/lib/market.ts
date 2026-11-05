import { useEffect, useState } from 'react';

export const PAIRS = [
  { symbol: 'BTCUSDT', label: 'BTC/USDT', name: 'Bitcoin' },
  { symbol: 'ETHUSDT', label: 'ETH/USDT', name: 'Ethereum' },
  { symbol: 'SOLUSDT', label: 'SOL/USDT', name: 'Solana' },
  { symbol: 'BNBUSDT', label: 'BNB/USDT', name: 'BNB' },
  { symbol: 'ADAUSDT', label: 'ADA/USDT', name: 'Cardano' },
  { symbol: 'XRPUSDT', label: 'XRP/USDT', name: 'XRP' },
  { symbol: 'DOGEUSDT', label: 'DOGE/USDT', name: 'Dogecoin' },
  { symbol: 'TRXUSDT', label: 'TRX/USDT', name: 'TRON' },
  { symbol: 'LTCUSDT', label: 'LTC/USDT', name: 'Litecoin' },
  { symbol: 'AVAXUSDT', label: 'AVAX/USDT', name: 'Avalanche' },
  { symbol: 'LINKUSDT', label: 'LINK/USDT', name: 'Chainlink' },
  { symbol: 'DOTUSDT', label: 'DOT/USDT', name: 'Polkadot' },
  { symbol: 'TONUSDT', label: 'TON/USDT', name: 'Toncoin' },
  { symbol: 'SHIBUSDT', label: 'SHIB/USDT', name: 'Shiba Inu' },
  { symbol: 'EURUSDT', label: 'EUR/USDT', name: 'Euro' },
  { symbol: 'GBPUSDT', label: 'GBP/USDT', name: 'British Pound' },
  { symbol: 'AUDUSDT', label: 'AUD/USDT', name: 'Australian Dollar' },
  { symbol: 'PAXGUSDT', label: 'XAU/USDT', name: 'Gold' },
] as const;

export type Ticker = { price: number; change: number; volume: number };
export type Candle = { t: number; o: number; h: number; l: number; c: number; v: number };

const API = 'https://api.binance.com/api/v3';

/** Live prices, refreshed every 5 seconds. */
export function useTickers() {
  const [data, setData] = useState<Record<string, Ticker>>({});
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const q = encodeURIComponent(JSON.stringify(PAIRS.map((p) => p.symbol)));
        const res = await fetch(`${API}/ticker/24hr?symbols=${q}`);
        const rows = (await res.json()) as { symbol: string; lastPrice: string; priceChangePercent: string; volume: string }[];
        if (!alive || !Array.isArray(rows)) return;
        setData(Object.fromEntries(rows.map((r) => [r.symbol, { price: +r.lastPrice, change: +r.priceChangePercent, volume: +r.volume }])));
      } catch { /* keep last values */ }
    };
    void load();
    const id = setInterval(load, 5000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  return data;
}

export function useCandles(symbol: string, interval: string) {
  const [candles, setCandles] = useState<Candle[]>([]);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(`${API}/klines?symbol=${symbol}&interval=${interval}&limit=120`);
        const rows = (await res.json()) as string[][];
        if (alive && Array.isArray(rows)) setCandles(rows.map((r) => ({ t: Number(r[0]), o: Number(r[1]), h: Number(r[2]), l: Number(r[3]), c: Number(r[4]), v: Number(r[5]) })));
      } catch { /* ignore */ }
    };
    void load();
    const id = setInterval(load, 10000);
    return () => { alive = false; clearInterval(id); };
  }, [symbol, interval]);
  return candles;
}
