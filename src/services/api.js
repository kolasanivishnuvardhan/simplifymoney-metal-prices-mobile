const METAL_BASE_DATA = {
  gold: {
    name: 'Gold',
    basePrice: 6000,
    previousOpen: 5985,
    previousClose: 5992,
  },
  silver: {
    name: 'Silver',
    basePrice: 75,
    previousOpen: 74.8,
    previousClose: 75.2,
  },
  platinum: {
    name: 'Platinum',
    basePrice: 2500,
    previousOpen: 2490,
    previousClose: 2498,
  },
  palladium: {
    name: 'Palladium',
    basePrice: 3000,
    previousOpen: 2990,
    previousClose: 3005,
  },
};

const DELAY_BY_METAL = {
  gold: 700,
  silver: 1100,
  platinum: 900,
  palladium: 1300,
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const randomPriceDelta = () => Number((Math.random() * 50 - 25).toFixed(2));

export const METAL_LIST = Object.entries(METAL_BASE_DATA).map(([key, value]) => ({
  key,
  name: value.name,
}));

export async function fetchMetalQuote(metalKey) {
  const metal = METAL_BASE_DATA[metalKey];

  if (!metal) {
    throw new Error('Invalid metal selected.');
  }

  await wait(DELAY_BY_METAL[metalKey] ?? 800);

  const currentPrice = Number((metal.basePrice + randomPriceDelta()).toFixed(2));
  const priceChange = Number((currentPrice - metal.previousClose).toFixed(2));
  const changePercent = Number(
    ((priceChange / metal.previousClose) * 100).toFixed(2)
  );
  const trend =
    priceChange > 0 ? 'up' : priceChange < 0 ? 'down' : 'flat';
  const fetchedAt = new Date().toISOString();

  return {
    id: metalKey,
    name: metal.name,
    currentPrice,
    previousOpen: metal.previousOpen,
    previousClose: metal.previousClose,
    priceChange,
    changePercent,
    trend,
    unit: 'gram',
    fetchedAt,
  };
}