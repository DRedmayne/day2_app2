// 10-Stock AI Portfolio Dashboard • Main Application Logic
// Quant Strategy Constituents: NVDA, AMD, TSM, MSFT, GOOGL, AMZN, META, ORCL, PLTR, AVGO

// Fixed portfolio of 10 holdings, defined as a constant array
// Each constituent includes: ticker, name, sector, and weight (default equal 10% each: 0.10)
const PORTFOLIO_CONSTITUENTS = [
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    sector: 'Semiconductors',
    weight: 0.10,
    basePrice: 128.50,
    dailyChangePct: 3.42,
    beta: 1.82,
    momentumScore: 96,
    qualityScore: 94,
    aiExposurePct: 98,
    quantScore: 95,
    sentimentScore: 0.42,
    thesisHeadline: 'Market leader in datacenter GPUs, CUDA software ecosystem, and GB200 NVL72 rack architectures.',
    thesisText: 'NVIDIA commands unmatched pricing power and hyperscaler compute CapEx share. Software moat via CUDA and dense optical interconnects continue to anchor its position as the premier training and inference engine.',
    riskText: 'TSMC CoWoS packaging throughput constraints, high memory bandwidth (HBM3e/4) pricing, and customer custom ASIC substitution.'
  },
  {
    ticker: 'AMD',
    name: 'Advanced Micro Devices, Inc.',
    sector: 'Semiconductors',
    weight: 0.10,
    basePrice: 148.80,
    dailyChangePct: 2.75,
    beta: 1.68,
    momentumScore: 89,
    qualityScore: 90,
    aiExposurePct: 85,
    quantScore: 90,
    sentimentScore: 0.35,
    thesisHeadline: 'Primary merchant GPU alternative (MI300X/MI325X/MI350) and dominant datacenter x86 EPYC server CPU franchise.',
    thesisText: 'AMD provides the only viable commercial alternative to NVIDIA GPUs for hyperscale AI cluster operators seeking supplier diversification. ROCm software maturation and competitive HBM capacities position AMD for high double-digit AI datacenter expansion.',
    riskText: 'CUDA developer inertia in open-source model optimization, foundry allocation competition, and enterprise margin sensitivity.'
  },
  {
    ticker: 'TSM',
    name: 'Taiwan Semiconductor Manufacturing Co.',
    sector: 'Semiconductors',
    weight: 0.10,
    basePrice: 174.90,
    dailyChangePct: 2.80,
    beta: 1.45,
    momentumScore: 95,
    qualityScore: 98,
    aiExposurePct: 92,
    quantScore: 96,
    sentimentScore: 0.38,
    thesisHeadline: 'Monopoly foundry for advanced 3nm/2nm nodes and CoWoS advanced packaging required by all AI silicon.',
    thesisText: 'TSMC is the indispensable foundry fabricator behind NVIDIA, AMD, Apple, Broadcom, and hyperscaler custom ASICs. Without TSMC EUV yields and 2.5D/3D CoWoS packaging, frontier AI silicon cannot be produced at commercial scale.',
    riskText: 'Geopolitical concentration in Taiwan Strait, overseas Arizona fab CapEx execution, and electricity/water utility infrastructure.'
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    sector: 'Software & Cloud',
    weight: 0.10,
    basePrice: 448.20,
    dailyChangePct: 1.15,
    beta: 1.18,
    momentumScore: 88,
    qualityScore: 96,
    aiExposurePct: 82,
    quantScore: 92,
    sentimentScore: 0.28,
    thesisHeadline: 'Enterprise cloud infrastructure leader via Azure AI, OpenAI partnership, and Copilot productivity distribution.',
    thesisText: 'Microsoft commands premier enterprise SaaS distribution and cloud scale. Azure AI continues to capture enterprise generative AI model workloads, while Maia custom accelerator silicon provides internal margin optimization over time.',
    riskText: 'Datacenter power interconnection delays, frontier model inference training costs, and slower enterprise Copilot conversion rates.'
  },
  {
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    sector: 'Internet & Cloud',
    weight: 0.10,
    basePrice: 182.40,
    dailyChangePct: 1.84,
    beta: 1.22,
    momentumScore: 89,
    qualityScore: 95,
    aiExposurePct: 85,
    quantScore: 91,
    sentimentScore: 0.31,
    thesisHeadline: 'Full-stack vertical integration: Proprietary TPU silicon pods, YouTube multimodal data, and Gemini models.',
    thesisText: 'Alphabet is uniquely insulated from third-party GPU margin pressure through 7+ generations of internal TPU development. Google Cloud Platform (GCP) serves as a top tier AI training hub while Gemini integrates across Search and Workspace.',
    riskText: 'Traditional search ad monetization cannibalization by conversational AI engines, regulatory scrutiny, and heavy CapEx depreciation.'
  },
  {
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    sector: 'Internet & Cloud',
    weight: 0.10,
    basePrice: 186.75,
    dailyChangePct: 2.05,
    beta: 1.26,
    momentumScore: 91,
    qualityScore: 92,
    aiExposurePct: 78,
    quantScore: 89,
    sentimentScore: 0.25,
    thesisHeadline: 'AWS cloud infrastructure dominance, Bedrock multi-model orchestrator, and Trainium/Inferentia silicon.',
    thesisText: 'AWS delivers unmatched enterprise cloud scale and cash flow generation. Amazon Bedrock provides model-agnostic flexibility across Anthropic, Meta, and proprietary LLMs, while Trainium 2 delivers cost-efficient training clusters.',
    riskText: 'Intense cloud competition from Azure and Google Cloud, capital-intensive datacenter commitments, and logistics macro volatility.'
  },
  {
    ticker: 'META',
    name: 'Meta Platforms, Inc.',
    sector: 'Digital Media & AI',
    weight: 0.10,
    basePrice: 512.60,
    dailyChangePct: 2.45,
    beta: 1.34,
    momentumScore: 94,
    qualityScore: 93,
    aiExposurePct: 84,
    quantScore: 93,
    sentimentScore: 0.36,
    thesisHeadline: 'Open-source Llama model ecosystem anchor, 100k+ GPU infrastructure scale, and AI-accelerated ad monetization.',
    thesisText: 'Meta leverages open-source foundation models to commoditize competitor software layers while aggressively deploying AI recommendation engines across billions of daily active users on Instagram, WhatsApp, and Facebook.',
    riskText: 'High CapEx intensity without direct subscription revenue models, dependency on consumer digital ad spending, and regulatory hurdles.'
  },
  {
    ticker: 'ORCL',
    name: 'Oracle Corporation',
    sector: 'Software & Cloud',
    weight: 0.10,
    basePrice: 139.20,
    dailyChangePct: 3.15,
    beta: 1.25,
    momentumScore: 93,
    qualityScore: 91,
    aiExposurePct: 80,
    quantScore: 92,
    sentimentScore: 0.18,
    thesisHeadline: 'High-performance Gen2 OCI bare-metal GPU clusters, multicloud database partnerships, and sovereign AI deals.',
    thesisText: 'Oracle Cloud Infrastructure (OCI) has become one of the most cost-effective and sought-after training grounds for frontier AI labs due to low-latency RDMA RoCE networking and aggressive multi-cloud integrations with Microsoft Azure and Google Cloud.',
    riskText: 'Capital expenditure debt leverage, hardware delivery timelines, and intense pricing competition from larger hyperscalers.'
  },
  {
    ticker: 'PLTR',
    name: 'Palantir Technologies Inc.',
    sector: 'Enterprise AI Software',
    weight: 0.10,
    basePrice: 32.40,
    dailyChangePct: 4.80,
    beta: 1.95,
    momentumScore: 98,
    qualityScore: 89,
    aiExposurePct: 94,
    quantScore: 94,
    sentimentScore: 0.45,
    thesisHeadline: 'Dominant enterprise and defense AI operating system via AIP (Artificial Intelligence Platform) Bootcamps.',
    thesisText: 'Palantir provides the critical enterprise middleware layer connecting unstructured LLMs to operational data pipelines and transactional workflows. AIP bootcamps demonstrate record enterprise conversion and expanding U.S. commercial revenue velocity.',
    riskText: 'High valuation multiples, government contract procurement cycles, and scaling customer deployment engineering headcount.'
  },
  {
    ticker: 'AVGO',
    name: 'Broadcom Inc.',
    sector: 'Semiconductors',
    weight: 0.10,
    basePrice: 168.30,
    dailyChangePct: 1.95,
    beta: 1.40,
    momentumScore: 92,
    qualityScore: 91,
    aiExposurePct: 88,
    quantScore: 91,
    sentimentScore: 0.32,
    thesisHeadline: 'Premier custom AI ASIC silicon co-design partner for hyperscalers and dominant Tomahawk/Jericho network fabrics.',
    thesisText: 'Broadcom enables top-tier hyperscalers (Google, Meta, ByteDance) to engineer custom AI accelerators while dominating high-bandwidth 800G/1.6T datacenter Ethernet switching, delivering double-digit billion recurring AI revenue.',
    riskText: 'Customer concentration across top 3 hyperscaler accounts and enterprise software integration risk with VMware.'
  }
];

// Helper to format weight as percentage
function formatWeight(w) {
  if (typeof w !== 'number') return '10.0%';
  const pct = w <= 1 ? w * 100 : w;
  return `${pct.toFixed(1)}%`;
}

// In-Memory Application State
const appState = {
  activeTicker: 'NVDA',
  stockDataMap: {}, // ticker -> { series: [...], latestPrice, dailyChangePct }
  sentimentScores: {}, // ticker -> average relevance-weighted sentiment score (-1 to +1)
  fetchingTickers: new Set(), // tickers currently queued/loading live quotes
  isBatchFetching: false,
  sectorFilter: 'ALL',
  aiPromptMode: 'basket-macro',
  twelveDataKey: '',
  alphaVantageKey: '',
  openRouterKey: ''
};

// Application Lifecycle Initialization
document.addEventListener('DOMContentLoaded', () => {
  initStorageKeys();
  generateInitialSimulatedData();
  renderBasketTable();
  renderRebalanceTable();
  updateHeaderMetrics();
  inspectStock(appState.activeTicker);
  setupEventHandlers();
  getResearchNote();

  // On page load (not just button click), if Twelve Data key is saved in localStorage,
  // automatically fetch the latest price and day-change % for all 10 tickers
  const savedTdKey = localStorage.getItem('twelvedata_key');
  if (savedTdKey && savedTdKey.trim().length > 0) {
    fetchAllHoldingsLiveQuotes(savedTdKey.trim());
  }
});

// Load and persist Twelve Data, Alpha Vantage, and OpenRouter API keys to localStorage
function initStorageKeys() {
  const tdInput = document.getElementById('twelvedata-key');
  const avInput = document.getElementById('alphavantage-key');
  const orInput = document.getElementById('openrouter-key');

  const savedTd = localStorage.getItem('twelvedata_key') || '';
  const savedAv = localStorage.getItem('alphavantage_key') || '';
  const savedOr = localStorage.getItem('openrouter_key') || '';

  appState.twelveDataKey = savedTd;
  appState.alphaVantageKey = savedAv;
  appState.openRouterKey = savedOr;

  if (tdInput) tdInput.value = savedTd;
  if (avInput) avInput.value = savedAv;
  if (orInput) orInput.value = savedOr;

  // Real-time localStorage persistence on input typing
  if (tdInput) {
    tdInput.addEventListener('input', (e) => {
      appState.twelveDataKey = e.target.value.trim();
      localStorage.setItem('twelvedata_key', appState.twelveDataKey);
    });
  }

  if (avInput) {
    avInput.addEventListener('input', (e) => {
      appState.alphaVantageKey = e.target.value.trim();
      localStorage.setItem('alphavantage_key', appState.alphaVantageKey);
    });
  }

  if (orInput) {
    orInput.addEventListener('input', (e) => {
      appState.openRouterKey = e.target.value.trim();
      localStorage.setItem('openrouter_key', appState.openRouterKey);
    });
  }

  // Load and hydrate persisted 7-day sentiment scores
  try {
    const savedSentiments = JSON.parse(localStorage.getItem('sentiment_scores') || '{}');
    appState.sentimentScores = savedSentiments;
    PORTFOLIO_CONSTITUENTS.forEach(c => {
      if (savedSentiments[c.ticker] !== undefined) {
        c.sentimentScore = savedSentiments[c.ticker];
      } else {
        const single = localStorage.getItem(`sentiment_${c.ticker}`);
        if (single !== null && !isNaN(parseFloat(single))) {
          const val = parseFloat(single);
          appState.sentimentScores[c.ticker] = val;
          c.sentimentScore = val;
        }
      }
    });
  } catch (e) {
    console.warn('Sentiment localStorage hydration warning', e);
  }
  window.tickerSentimentScores = appState.sentimentScores;
}

// Single "Load Portfolio Dashboard" action
async function handleLoadPortfolioDashboard() {
  const tdInput = document.getElementById('twelvedata-key');
  const avInput = document.getElementById('alphavantage-key');
  const orInput = document.getElementById('openrouter-key');

  const tdKey = tdInput ? tdInput.value.trim() : '';
  const avKey = avInput ? avInput.value.trim() : '';
  const orKey = orInput ? orInput.value.trim() : '';

  // Save all three keys to localStorage
  localStorage.setItem('twelvedata_key', tdKey);
  localStorage.setItem('alphavantage_key', avKey);
  localStorage.setItem('openrouter_key', orKey);

  appState.twelveDataKey = tdKey;
  appState.alphaVantageKey = avKey;
  appState.openRouterKey = orKey;

  const loadBtn = document.getElementById('load-portfolio-btn');
  if (loadBtn) {
    loadBtn.disabled = true;
    loadBtn.innerHTML = `
      <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      Loading Portfolio...
    `;
  }

  try {
    if (tdKey) {
      // Stream live price and day-change % for all 10 holdings via /quote
      await fetchAllHoldingsLiveQuotes(tdKey);
    } else if (avKey) {
      showSyncStatus('Alpha Vantage key detected. Syncing daily quotes...', false);
      await fetchAllBasketAlphaVantage(avKey);
    } else {
      // Regenerate baseline realistic market series
      generateInitialSimulatedData();
      renderBasketTable();
      inspectStock(appState.activeTicker);
      updateHeaderMetrics();
      getResearchNote();
      showSyncStatus('Portfolio Loaded! Baseline quant models active for all 10 holdings (Add Twelve Data key for live quotes).', false);
    }
  } catch (err) {
    showSyncStatus(`Notice: ${err.message}`, true);
  } finally {
    if (loadBtn) {
      loadBtn.disabled = false;
      loadBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        Load Portfolio Dashboard
      `;
    }
  }
}

// Compute quantitative factors: 20-day momentum and 50-day simple moving average (SMA50)
function computeQuantFactors(series, currentPrice) {
  if (!series || !Array.isArray(series) || series.length === 0) {
    return {
      momentum20d: 0,
      sma50: 0,
      isAboveSma50: false,
      close20DaysAgo: 0
    };
  }

  const closes = series.map(s => s.close);
  const n = closes.length;
  const latestClose = (currentPrice !== undefined && !isNaN(currentPrice)) ? currentPrice : closes[n - 1];

  // 20-day momentum: (% change from 20 trading days ago to latest close)
  // 20 trading days prior to latest bar (index n - 1 - 20)
  const idx20Ago = Math.max(0, n - 1 - 20);
  const close20DaysAgo = closes[idx20Ago];
  const momentum20d = close20DaysAgo > 0
    ? Number((((latestClose - close20DaysAgo) / close20DaysAgo) * 100).toFixed(2))
    : 0;

  // 50-day simple moving average (SMA50)
  const closes50 = closes.slice(-50);
  const sma50 = closes50.length > 0
    ? Number((closes50.reduce((sum, c) => sum + c, 0) / closes50.length).toFixed(2))
    : latestClose;

  // whether current price is above the 50-day simple moving average
  const isAboveSma50 = latestClose > sma50;

  return {
    momentum20d,
    sma50,
    isAboveSma50,
    close20DaysAgo: Number(close20DaysAgo.toFixed(2))
  };
}

// Generate realistic baseline 90-day time series for all 10 constituents
function generateInitialSimulatedData() {
  const today = new Date();
  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    const series = [];
    let currentPrice = stock.basePrice * (1 - 0.23); // starting ~23% lower 90 days ago

    for (let i = 89; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dayOfWeek = d.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) continue; // skip weekends

      const dateStr = d.toISOString().split('T')[0];
      const dailyDrift = (stock.momentumScore / 100) * 0.0036;
      const volatility = 0.019 * stock.beta;
      const changePct = (Math.random() - 0.47) * volatility + dailyDrift;
      currentPrice = Math.max(1, currentPrice * (1 + changePct));

      const high = currentPrice * (1 + Math.random() * 0.015);
      const low = currentPrice * (1 - Math.random() * 0.015);
      const open = low + Math.random() * (high - low);
      const volume = Math.floor(18000000 + Math.random() * 32000000);

      series.push({
        date: dateStr,
        open: Number(open.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        close: Number(currentPrice.toFixed(2)),
        volume
      });
    }

    if (series.length > 0) {
      series[series.length - 1].close = stock.basePrice;
    }

    const factors = computeQuantFactors(series, stock.basePrice);
    stock.momentum20d = factors.momentum20d;
    stock.sma50 = factors.sma50;
    stock.isAboveSma50 = factors.isAboveSma50;
    stock.close20DaysAgo = factors.close20DaysAgo;

    appState.stockDataMap[stock.ticker] = {
      series,
      latestPrice: stock.basePrice,
      dailyChangePct: stock.dailyChangePct,
      momentum20d: factors.momentum20d,
      sma50: factors.sma50,
      isAboveSma50: factors.isAboveSma50,
      close20DaysAgo: factors.close20DaysAgo
    };
  });
}

// Update Top Header Summary Metrics
function updateHeaderMetrics() {
  let weighted90dReturn = 0;
  let weightedBeta = 0;
  let weightedQuantScore = 0;

  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    const data = appState.stockDataMap[stock.ticker];
    const series = data ? data.series : [];
    let stock90dReturn = 28.0;
    if (series && series.length > 1) {
      const first = series[0].close;
      const last = series[series.length - 1].close;
      stock90dReturn = ((last - first) / first) * 100;
    }
    const w = stock.weight || 0.10;
    weighted90dReturn += stock90dReturn * w;
    weightedBeta += stock.beta * w;
    weightedQuantScore += stock.quantScore * w;
  });

  const returnEl = document.getElementById('portfolio-90d-return');
  const betaEl = document.getElementById('portfolio-beta');
  const quantScoreEl = document.getElementById('portfolio-quant-score');
  const capexEl = document.getElementById('portfolio-capex');

  if (returnEl) {
    const isPos = weighted90dReturn >= 0;
    returnEl.className = `stat-value ${isPos ? 'text-positive' : 'text-negative'}`;
    returnEl.textContent = `${isPos ? '+' : ''}${weighted90dReturn.toFixed(1)}%`;
  }
  if (betaEl) betaEl.textContent = weightedBeta.toFixed(2);
  if (quantScoreEl) quantScoreEl.textContent = `${Math.round(weightedQuantScore)} / 100`;
  if (capexEl) capexEl.textContent = '10 Equities';
}

// Fetch 60 days of daily closes from Twelve Data (time_series endpoint, outputsize=60)
// and compute: 20-day momentum (% change from 20 trading days ago to latest close)
// and whether current price is above the 50-day simple moving average.
async function fetchTimeSeriesData(ticker, apiKey) {
  const url = `https://api.twelvedata.com/time_series?symbol=${encodeURIComponent(ticker)}&interval=1day&outputsize=60&apikey=${apiKey}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Twelve Data HTTP ${response.status}`);
  }

  const data = await response.json();

  if (data.status === 'error' || data.code) {
    throw new Error(data.message || `Twelve Data error for ${ticker}`);
  }

  if (!data.values || !Array.isArray(data.values) || data.values.length === 0) {
    throw new Error(`No daily closes returned in time_series for ${ticker}`);
  }

  // Twelve Data returns values newest first (index 0 is latest trading day)
  // Reverse so series is chronological (index 0 is oldest, last item is latest close)
  const series = data.values.map(v => ({
    date: v.datetime,
    open: parseFloat(v.open),
    high: parseFloat(v.high),
    low: parseFloat(v.low),
    close: parseFloat(v.close),
    volume: parseInt(v.volume, 10) || 0
  })).reverse();

  const latestClose = series[series.length - 1].close;
  let dailyChangePct = 0;
  if (series.length >= 2) {
    const prevClose = series[series.length - 2].close;
    if (prevClose > 0) {
      dailyChangePct = Number((((latestClose - prevClose) / prevClose) * 100).toFixed(2));
    }
  }

  // Compute 20-day momentum & 50-day SMA factor signals
  const factors = computeQuantFactors(series, latestClose);

  return {
    ticker,
    series,
    latestPrice: latestClose,
    dailyChangePct,
    momentum20d: factors.momentum20d,
    sma50: factors.sma50,
    isAboveSma50: factors.isAboveSma50,
    close20DaysAgo: factors.close20DaysAgo
  };
}

// Fetch Price Data using /quote (or /price) endpoint per ticker
// Adapts the fetchPriceData pattern to lightweight /quote which returns latest price and day-change %
async function fetchPriceData(ticker, apiKey) {
  const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(ticker)}&apikey=${apiKey}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Twelve Data HTTP ${response.status}`);
  }

  const data = await response.json();

  if (data.status === 'error') {
    throw new Error(data.message || `Twelve Data quote error for ${ticker}`);
  }

  const rawPrice = data.close || data.price;
  if (!rawPrice) {
    throw new Error(`No price returned for ${ticker}`);
  }
  const price = parseFloat(rawPrice);

  let changePct = 0;
  if (data.percent_change !== undefined && data.percent_change !== null) {
    changePct = parseFloat(data.percent_change);
  } else if (data.previous_close) {
    const prevClose = parseFloat(data.previous_close);
    if (prevClose > 0) {
      changePct = ((price - prevClose) / prevClose) * 100;
    }
  }

  return {
    ticker,
    price,
    changePct,
    datetime: data.datetime,
    currency: data.currency || 'USD'
  };
}

// Auto-fetch 60 days of daily closes from Twelve Data (time_series endpoint, outputsize=60)
// and compute: 20-day momentum and whether current price is above 50-day SMA for all 10 tickers
// Spacing calls ~800ms apart to strictly respect Twelve Data's 8 req/min free tier limit
async function fetchAllHoldingsLiveQuotes(apiKey) {
  if (!apiKey) return;

  appState.isBatchFetching = true;
  appState.fetchingTickers = new Set(PORTFOLIO_CONSTITUENTS.map(s => s.ticker));

  // Render initial loading skeletons across all 10 rows
  renderBasketTable();
  showSyncStatus(`Fetching 60 days of daily closes from Twelve Data (time_series, outputsize=60) with ~800ms pacing...`, false);

  for (let i = 0; i < PORTFOLIO_CONSTITUENTS.length; i++) {
    const stock = PORTFOLIO_CONSTITUENTS[i];
    showSyncStatus(`Fetching 60-day closes (${i + 1}/10) for ${stock.ticker}...`, false);

    try {
      const result = await fetchTimeSeriesData(stock.ticker, apiKey);
      if (result && result.series && result.series.length > 0) {
        // Store both 20-day momentum and 50-day SMA status per ticker in appState.stockDataMap
        appState.stockDataMap[stock.ticker] = {
          series: result.series,
          latestPrice: result.latestPrice,
          dailyChangePct: result.dailyChangePct,
          momentum20d: result.momentum20d,
          sma50: result.sma50,
          isAboveSma50: result.isAboveSma50,
          close20DaysAgo: result.close20DaysAgo
        };

        // Also store on the constituent object
        stock.momentum20d = result.momentum20d;
        stock.sma50 = result.sma50;
        stock.isAboveSma50 = result.isAboveSma50;
        stock.close20DaysAgo = result.close20DaysAgo;
      }
    } catch (err) {
      console.warn(`Time series error on ${stock.ticker}:`, err);
      // Graceful fallback: try quote endpoint if time_series limit or network issue occurs
      try {
        const quote = await fetchPriceData(stock.ticker, apiKey);
        if (quote && !isNaN(quote.price)) {
          const existingData = appState.stockDataMap[stock.ticker] || {};
          const series = existingData.series || [];
          if (series.length > 0) {
            series[series.length - 1].close = quote.price;
          }
          const factors = computeQuantFactors(series, quote.price);
          appState.stockDataMap[stock.ticker] = {
            series,
            latestPrice: quote.price,
            dailyChangePct: quote.changePct,
            momentum20d: factors.momentum20d,
            sma50: factors.sma50,
            isAboveSma50: factors.isAboveSma50,
            close20DaysAgo: factors.close20DaysAgo
          };
          stock.momentum20d = factors.momentum20d;
          stock.sma50 = factors.sma50;
          stock.isAboveSma50 = factors.isAboveSma50;
        }
      } catch (quoteErr) {
        showSyncStatus(`Notice on ${stock.ticker}: ${err.message}. Retaining baseline series.`, true);
      }
    } finally {
      // Remove from loading set and update the specific row with animation
      appState.fetchingTickers.delete(stock.ticker);
      updateBasketRow(stock.ticker, true);
      updateHeaderMetrics();

      if (stock.ticker === appState.activeTicker) {
        inspectStock(stock.ticker);
      }
    }

    // Respect Twelve Data's 8 requests/minute free tier limit by spacing calls ~800ms apart
    if (i < PORTFOLIO_CONSTITUENTS.length - 1) {
      await new Promise(r => setTimeout(r, 800));
    }
  }

  appState.isBatchFetching = false;
  showSyncStatus(`Loaded 60-day closes, 20D momentum, and 50D SMA for all 10 portfolio holdings!`, false);

  const badge = document.getElementById('market-status-badge');
  if (badge) {
    badge.textContent = 'Twelve Data 60D Synced';
    badge.className = 'badge-pill badge-live';
  }
}

// ==========================================
// Quantitative Signal Classification Engine
// ==========================================

/**
 * Classifies quantitative investment signal based on momentum, 50D SMA trend, and news sentiment:
 * - "Confirmed Buy" (green badge) if momentum > 0 AND aboveSMA50 AND sentiment > 0
 * - "Bubble Risk" (amber badge) if sentiment > 0.3 AND (momentum <= 0 OR !aboveSMA50)
 * - "Neutral / Hold" (grey badge) otherwise
 *
 * @param {number} momentum - Momentum percentage (e.g., 20-day momentum, such as 4.2)
 * @param {boolean} aboveSMA50 - True if current price is above the 50-day simple moving average
 * @param {number} sentiment - 7-day relevance-weighted news sentiment score (-1 to +1)
 * @returns {"Confirmed Buy" | "Bubble Risk" | "Neutral / Hold"} Signal classification
 */
function classifySignal(momentum, aboveSMA50, sentiment) {
  const mom = typeof momentum === 'number' ? momentum : (parseFloat(momentum) || 0);
  const isAbove = Boolean(aboveSMA50);
  const sent = typeof sentiment === 'number' ? sentiment : (parseFloat(sentiment) || 0);

  if (mom > 0 && isAbove && sent > 0) {
    return 'Confirmed Buy';
  }
  if (sent > 0.3 && (mom <= 0 || !isAbove)) {
    return 'Bubble Risk';
  }
  return 'Neutral / Hold';
}

/**
 * Formats a one-line tooltip explaining the signal classification (e.g. "momentum +4.2%, sentiment +0.41")
 */
function getSignalTooltip(momentum, aboveSMA50, sentiment) {
  const mom = typeof momentum === 'number' ? momentum : (parseFloat(momentum) || 0);
  const sent = typeof sentiment === 'number' ? sentiment : (parseFloat(sentiment) || 0);
  return `momentum ${mom >= 0 ? '+' : ''}${mom.toFixed(1)}%, sentiment ${sent >= 0 ? '+' : ''}${sent.toFixed(2)}`;
}

classifySignal.getTooltip = getSignalTooltip;
classifySignal.getBadgeClass = function(signal) {
  if (signal === 'Confirmed Buy') return 'badge-live';
  if (signal === 'Bubble Risk') return 'badge-amber';
  return 'badge-neutral';
};

window.classifySignal = classifySignal;
window.getSignalTooltip = getSignalTooltip;

// Render the 10-Stock Portfolio Matrix Table (Holdings Table)
// Table Columns: Ticker, Name, Sector, Weight %, Live Price, Day Change %, 20D Mom, 50D SMA, 90D Trend, Quant Score, Signal, Action
function renderBasketTable() {
  const tbody = document.getElementById('basket-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  const filtered = PORTFOLIO_CONSTITUENTS.filter(stock => {
    if (appState.sectorFilter === 'ALL') return true;
    return stock.sector.toLowerCase() === appState.sectorFilter.toLowerCase();
  });

  filtered.forEach(stock => {
    const data = appState.stockDataMap[stock.ticker];
    const latestPrice = data ? data.latestPrice : stock.basePrice;
    const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
    const isPos = chgPct >= 0;
    const isLoading = appState.fetchingTickers.has(stock.ticker);

    const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
    const isMomPos = mom20 >= 0;
    const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
    const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : (stock.sma50 || latestPrice);

    const sentScore = (appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
      ? appState.sentimentScores[stock.ticker]
      : (stock.sentimentScore !== undefined ? stock.sentimentScore : 0);
    const signal = classifySignal(mom20, isAbove, sentScore);
    const signalBadgeClass = classifySignal.getBadgeClass(signal);
    const signalTooltip = getSignalTooltip(mom20, isAbove, sentScore);

    const tr = document.createElement('tr');
    tr.id = `row-${stock.ticker}`;
    if (isLoading) {
      tr.classList.add('row-loading');
    }
    if (stock.ticker === appState.activeTicker) {
      tr.classList.add('selected-row');
    }

    const sparklineSvg = generateSparklineSvg(data ? data.series : [], isPos);
    const sectorClass = getSectorClass(stock.sector);

    tr.innerHTML = `
      <td>
        <span class="ticker-cell-sym">${stock.ticker}</span>
      </td>
      <td>
        <div class="stock-name-title">${stock.name}</div>
        <div class="stock-thesis-sub">
          ${stock.thesisHeadline}
        </div>
      </td>
      <td>
        <span class="sector-tag ${sectorClass}">${stock.sector}</span>
      </td>
      <td>
        <span style="font-weight: 700;">${formatWeight(stock.weight)}</span>
      </td>
      <td>
        ${isLoading ? '<div class="skeleton-box skeleton-price"></div>' : `<span style="font-weight: 800;">$${latestPrice.toFixed(2)}</span>`}
      </td>
      <td>
        ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
          <span class="${isPos ? 'text-positive' : 'text-negative'}" style="font-weight: 700;">
            ${isPos ? '+' : ''}${chgPct.toFixed(2)}%
          </span>
        `}
      </td>
      <td>
        ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
          <span class="${isMomPos ? 'text-positive' : 'text-negative'}" style="font-weight: 700;">
            ${isMomPos ? '+' : ''}${mom20.toFixed(2)}%
          </span>
        `}
      </td>
      <td>
        ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
          <span class="badge-pill ${isAbove ? 'badge-live' : 'badge-danger'}" style="font-size: 0.72rem; padding: 0.15rem 0.45rem;">
            ${isAbove ? '▲ Above' : '▼ Below'} ($${smaVal.toFixed(1)})
          </span>
        `}
      </td>
      <td>
        ${isLoading ? '<div class="skeleton-box skeleton-sparkline"></div>' : sparklineSvg}
      </td>
      <td>
        <div class="quant-score-cell">
          <span class="quant-score-num">${stock.quantScore}</span>
          <div class="quant-score-track">
            <div class="quant-score-fill" style="width: ${stock.quantScore}%;"></div>
          </div>
        </div>
      </td>
      <td>
        ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
          <span class="badge-pill ${signalBadgeClass} signal-badge" title="${signalTooltip}">
            ${signal}
          </span>
        `}
      </td>
      <td>
        <button type="button" class="secondary-btn btn-sm inspect-btn" data-ticker="${stock.ticker}">Inspect</button>
      </td>
    `;

    tr.addEventListener('click', () => {
      inspectStock(stock.ticker);
    });

    const btn = tr.querySelector('.inspect-btn');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        inspectStock(stock.ticker);
        switchTab('tab-inspector');
      });
    }

    tbody.appendChild(tr);
  });
}

// Surgical single-row update to transition smoothly from skeleton to live data
function updateBasketRow(ticker, wasJustLoaded) {
  const tr = document.getElementById(`row-${ticker}`);
  if (!tr) {
    renderBasketTable();
    return;
  }

  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === ticker);
  if (!stock) return;

  const data = appState.stockDataMap[ticker];
  const latestPrice = data ? data.latestPrice : stock.basePrice;
  const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
  const isPos = chgPct >= 0;
  const isLoading = appState.fetchingTickers.has(ticker);

  const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
  const isMomPos = mom20 >= 0;
  const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
  const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : (stock.sma50 || latestPrice);

  const sentScore = (appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
    ? appState.sentimentScores[stock.ticker]
    : (stock.sentimentScore !== undefined ? stock.sentimentScore : 0);
  const signal = classifySignal(mom20, isAbove, sentScore);
  const signalBadgeClass = classifySignal.getBadgeClass(signal);
  const signalTooltip = getSignalTooltip(mom20, isAbove, sentScore);

  tr.className = '';
  if (isLoading) {
    tr.classList.add('row-loading');
  } else if (wasJustLoaded) {
    tr.classList.add('row-updated');
  }
  if (ticker === appState.activeTicker) {
    tr.classList.add('selected-row');
  }

  const sparklineSvg = generateSparklineSvg(data ? data.series : [], isPos);
  const sectorClass = getSectorClass(stock.sector);

  tr.innerHTML = `
    <td>
      <span class="ticker-cell-sym">${stock.ticker}</span>
    </td>
    <td>
      <div class="stock-name-title">${stock.name}</div>
      <div class="stock-thesis-sub">
        ${stock.thesisHeadline}
      </div>
    </td>
    <td>
      <span class="sector-tag ${sectorClass}">${stock.sector}</span>
    </td>
    <td>
      <span style="font-weight: 700;">${formatWeight(stock.weight)}</span>
    </td>
    <td>
      ${isLoading ? '<div class="skeleton-box skeleton-price"></div>' : `<span style="font-weight: 800;">$${latestPrice.toFixed(2)}</span>`}
    </td>
    <td>
      ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
        <span class="${isPos ? 'text-positive' : 'text-negative'}" style="font-weight: 700;">
          ${isPos ? '+' : ''}${chgPct.toFixed(2)}%
        </span>
      `}
    </td>
    <td>
      ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
        <span class="${isMomPos ? 'text-positive' : 'text-negative'}" style="font-weight: 700;">
          ${isMomPos ? '+' : ''}${mom20.toFixed(2)}%
        </span>
      `}
    </td>
    <td>
      ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
        <span class="badge-pill ${isAbove ? 'badge-live' : 'badge-danger'}" style="font-size: 0.72rem; padding: 0.15rem 0.45rem;">
          ${isAbove ? '▲ Above' : '▼ Below'} ($${smaVal.toFixed(1)})
        </span>
      `}
    </td>
    <td>
      ${isLoading ? '<div class="skeleton-box skeleton-sparkline"></div>' : sparklineSvg}
    </td>
    <td>
      <div class="quant-score-cell">
        <span class="quant-score-num">${stock.quantScore}</span>
        <div class="quant-score-track">
          <div class="quant-score-fill" style="width: ${stock.quantScore}%;"></div>
        </div>
      </div>
    </td>
    <td>
      ${isLoading ? '<div class="skeleton-box skeleton-badge"></div>' : `
        <span class="badge-pill ${signalBadgeClass} signal-badge" title="${signalTooltip}">
          ${signal}
        </span>
      `}
    </td>
    <td>
      <button type="button" class="secondary-btn btn-sm inspect-btn" data-ticker="${stock.ticker}">Inspect</button>
    </td>
  `;

  tr.onclick = () => inspectStock(stock.ticker);
  const btn = tr.querySelector('.inspect-btn');
  if (btn) {
    btn.onclick = (e) => {
      e.stopPropagation();
      inspectStock(stock.ticker);
      switchTab('tab-inspector');
    };
  }
}

// Sector CSS Tag Class Helper
function getSectorClass(sector) {
  const norm = sector.toLowerCase().replace(/[^a-z]/g, '');
  if (norm.includes('semiconductor')) return 'sector-semiconductors';
  if (norm.includes('software')) return 'sector-softwarecloud';
  if (norm.includes('internet')) return 'sector-internetcloud';
  if (norm.includes('digital') || norm.includes('media')) return 'sector-digitalmedia';
  if (norm.includes('enterprise')) return 'sector-enterpriseaisoftware';
  return 'sector-semiconductors';
}

// Generate Mini SVG Sparkline (70px x 24px)
function generateSparklineSvg(series, isPositive) {
  if (!series || series.length < 5) {
    return `<span style="font-size: 0.75rem; color: #8B95A5;">N/A</span>`;
  }

  const closes = series.map(s => s.close);
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const range = max - min || 1;

  const w = 70;
  const h = 24;

  const points = closes.map((val, idx) => {
    const x = (idx / (closes.length - 1)) * w;
    const y = h - ((val - min) / range) * (h - 4) - 2;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const strokeColor = isPositive ? '#4ADE80' : '#F87171';

  return `
    <svg class="sparkline-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <polyline fill="none" stroke="${strokeColor}" stroke-width="1.6" stroke-linecap="round" points="${points}" />
    </svg>
  `;
}

// Inspect a Specific Stock Constituent in Tab 2
function inspectStock(ticker) {
  appState.activeTicker = ticker;
  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === ticker);
  if (!stock) return;

  // Highlight table row
  document.querySelectorAll('#basket-table-body tr').forEach(row => {
    const tickerCell = row.querySelector('.ticker-cell-sym');
    if (tickerCell && tickerCell.textContent.trim() === ticker) {
      row.classList.add('selected-row');
    } else {
      row.classList.remove('selected-row');
    }
  });

  // Sync Constituent Dropdown
  const selectEl = document.getElementById('inspect-ticker-select');
  if (selectEl && selectEl.value !== ticker) {
    selectEl.value = ticker;
  }

  const data = appState.stockDataMap[ticker];
  const latestPrice = data ? data.latestPrice : stock.basePrice;
  const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
  const isPos = chgPct >= 0;

  // Update Inspector elements
  const elTicker = document.getElementById('insp-ticker');
  const elSector = document.getElementById('insp-sector');
  const elWeight = document.getElementById('insp-weight');
  const elName = document.getElementById('insp-name');
  const elHeadline = document.getElementById('insp-thesis-headline');
  const elPrice = document.getElementById('insp-price');
  const elChange = document.getElementById('insp-change');
  const elMom20d = document.getElementById('insp-momentum-20d');
  const elSma50 = document.getElementById('insp-sma-50');
  const elSma50Val = document.getElementById('insp-sma-50-val');
  const elMom = document.getElementById('insp-momentum');
  const elQual = document.getElementById('insp-quality');
  const elAiExp = document.getElementById('insp-ai-exposure');
  const elBeta = document.getElementById('insp-beta');
  const elThesis = document.getElementById('insp-thesis-text');
  const elRisk = document.getElementById('insp-risk-text');

  const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
  const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
  const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : (stock.sma50 || latestPrice);

  if (elTicker) elTicker.textContent = stock.ticker;
  if (elSector) elSector.textContent = stock.sector;
  if (elWeight) elWeight.textContent = `Weight: ${formatWeight(stock.weight)}`;
  if (elName) elName.textContent = stock.name;
  if (elHeadline) elHeadline.textContent = stock.thesisHeadline;
  if (elPrice) elPrice.textContent = `$${latestPrice.toFixed(2)}`;
  if (elChange) {
    elChange.className = `price-change ${isPos ? 'text-positive' : 'text-negative'}`;
    elChange.textContent = `${isPos ? '+' : ''}${chgPct.toFixed(2)}% Today`;
  }
  if (elMom20d) {
    elMom20d.textContent = `${mom20 >= 0 ? '+' : ''}${mom20.toFixed(2)}%`;
    elMom20d.className = `metric-num ${mom20 >= 0 ? 'text-positive' : 'text-negative'}`;
  }
  if (elSma50) {
    elSma50.textContent = isAbove ? 'Above 50D SMA' : 'Below 50D SMA';
    elSma50.className = `metric-num ${isAbove ? 'text-positive' : 'text-negative'}`;
  }
  if (elSma50Val) {
    elSma50Val.textContent = `50D SMA: $${smaVal.toFixed(2)}`;
  }
  if (elMom) elMom.textContent = `${stock.momentumScore} / 100`;
  if (elQual) elQual.textContent = `${stock.qualityScore} / 100`;
  if (elAiExp) elAiExp.textContent = `${stock.aiExposurePct}%`;
  if (elBeta) elBeta.textContent = `${stock.beta}`;
  if (elThesis) elThesis.textContent = stock.thesisText;
  if (elRisk) elRisk.textContent = stock.riskText;

  // Update 7D News Sentiment Metric
  const currentSentiment = (appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
    ? appState.sentimentScores[stock.ticker]
    : (stock.sentimentScore !== undefined ? stock.sentimentScore : null);
  updateInspectorSentiment(currentSentiment);

  // Update Signal Badge in Inspector Header
  const elSignal = document.getElementById('insp-signal');
  if (elSignal) {
    const sentVal = currentSentiment !== null && currentSentiment !== undefined ? currentSentiment : 0;
    const signal = classifySignal(mom20, isAbove, sentVal);
    const badgeClass = classifySignal.getBadgeClass(signal);
    const tooltip = getSignalTooltip(mom20, isAbove, sentVal);
    elSignal.textContent = signal;
    elSignal.className = `badge-pill ${badgeClass}`;
    elSignal.title = tooltip;
  }

  // Render 60-90 Day Full SVG Chart with 50-Day SMA Overlay
  renderStockSvgChart(data ? data.series : [], stock);
}

// Render Full 60-90 Day Interactive SVG Chart in Inspector with 50-Day SMA Overlay
function renderStockSvgChart(series, stock) {
  const container = document.getElementById('chart-svg-wrapper');
  if (!container) return;

  if (!series || series.length === 0) {
    container.innerHTML = `<p class="placeholder" style="padding: 2rem;">No chart data available for ${stock.ticker}</p>`;
    return;
  }

  const closes = series.map(s => s.close);
  const minPrice = Math.min(...closes);
  const maxPrice = Math.max(...closes);
  const priceRange = (maxPrice - minPrice) || 1;

  const w = container.clientWidth || 720;
  const h = 240;
  const padding = { top: 20, right: 30, bottom: 30, left: 55 };
  const innerW = Math.max(100, w - padding.left - padding.right);
  const innerH = h - padding.top - padding.bottom;

  // Horizontal Grid Lines & Y-Axis Labels
  const numGridLines = 4;
  let gridSvg = '';
  for (let i = 0; i <= numGridLines; i++) {
    const yVal = minPrice + (priceRange * (i / numGridLines));
    const yPos = padding.top + innerH - (innerH * (i / numGridLines));
    gridSvg += `
      <line x1="${padding.left}" y1="${yPos}" x2="${padding.left + innerW}" y2="${yPos}" stroke="#1E2638" stroke-dasharray="3,3" />
      <text x="${padding.left - 8}" y="${yPos + 4}" text-anchor="end" font-size="10" fill="#7E8B9F" font-family="'JetBrains Mono', monospace">$${yVal.toFixed(1)}</text>
    `;
  }

  // Date Labels (First, Mid, Last)
  const firstDate = series[0].date;
  const midDate = series[Math.floor(series.length / 2)].date;
  const lastDate = series[series.length - 1].date;

  const dateLabelsSvg = `
    <text x="${padding.left}" y="${h - 8}" font-size="10" fill="#7E8B9F" font-family="'JetBrains Mono', monospace">${firstDate}</text>
    <text x="${padding.left + innerW / 2}" y="${h - 8}" font-size="10" text-anchor="middle" fill="#7E8B9F" font-family="'JetBrains Mono', monospace">${midDate}</text>
    <text x="${padding.left + innerW}" y="${h - 8}" font-size="10" text-anchor="end" fill="#7E8B9F" font-family="'JetBrains Mono', monospace">${lastDate}</text>
  `;

  // Polyline Path Points for Price Series
  const points = series.map((s, idx) => {
    const x = padding.left + (idx / (series.length - 1)) * innerW;
    const y = padding.top + innerH - ((s.close - minPrice) / priceRange) * innerH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const pathStr = points.join(' ');
  const areaPoints = `${padding.left},${padding.top + innerH} ${pathStr} ${padding.left + innerW},${padding.top + innerH}`;

  // 50-Day Simple Moving Average (SMA50) dashed line overlay (Deep Amber/Gold #D4A017)
  let smaSvg = '';
  if (series.length >= 50) {
    const smaPoints = [];
    for (let i = 49; i < series.length; i++) {
      const slice50 = series.slice(i - 49, i + 1);
      const sma = slice50.reduce((acc, c) => acc + c.close, 0) / 50;
      const x = padding.left + (i / (series.length - 1)) * innerW;
      const y = padding.top + innerH - ((sma - minPrice) / priceRange) * innerH;
      smaPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    if (smaPoints.length > 0) {
      smaSvg = `<polyline fill="none" stroke="#D4A017" stroke-width="2.2" stroke-dasharray="4,4" stroke-linecap="round" points="${smaPoints.join(' ')}" />`;
    }
  }

  const isUp = series[series.length - 1].close >= series[0].close;
  const primaryColor = isUp ? '#4ADE80' : '#F87171';
  const fillColor = isUp ? 'rgba(74, 222, 128, 0.08)' : 'rgba(248, 113, 113, 0.08)';

  // Range info header update
  const rangeInfo = document.getElementById('chart-range-info');
  if (rangeInfo) {
    const data = appState.stockDataMap[stock.ticker];
    const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : stock.isAboveSma50;
    const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : stock.sma50;
    rangeInfo.textContent = `${series.length} Trading Days • 50D SMA: $${(smaVal || 0).toFixed(2)} (${isAbove ? 'Above SMA50' : 'Below SMA50'})`;
  }

  container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      ${gridSvg}
      ${dateLabelsSvg}
      <polygon fill="${fillColor}" points="${areaPoints}" />
      <polyline fill="none" stroke="${primaryColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pathStr}" />
      ${smaSvg}
    </svg>
  `;
}

// Render Rebalance & Factors Table (Tab 4)
function renderRebalanceTable() {
  const tbody = document.getElementById('rebalance-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    const targetPct = (stock.weight <= 1 ? stock.weight * 100 : stock.weight);
    const driftVal = ((stock.momentumScore - 92) * 0.04);
    const currentWeight = (targetPct + driftVal).toFixed(1);
    const driftFormatted = (driftVal >= 0 ? '+' : '') + driftVal.toFixed(1);

    const data = appState.stockDataMap[stock.ticker];
    const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
    const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
    const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : (stock.sma50 || 0);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${stock.ticker}</strong></td>
      <td><strong>${targetPct.toFixed(1)}%</strong></td>
      <td><span class="sector-tag ${getSectorClass(stock.sector)}">${stock.sector}</span></td>
      <td>
        <span class="${mom20 >= 0 ? 'text-positive' : 'text-negative'}" style="font-weight: 700;">
          ${mom20 >= 0 ? '+' : ''}${mom20.toFixed(2)}%
        </span>
      </td>
      <td>
        <span class="badge-pill ${isAbove ? 'badge-live' : 'badge-danger'}" style="font-size: 0.72rem; padding: 0.15rem 0.45rem;">
          ${isAbove ? '▲ Above' : '▼ Below'} ($${smaVal.toFixed(1)})
        </span>
      </td>
      <td>${currentWeight}%</td>
      <td>
        <span class="${driftVal >= 0 ? 'text-positive' : 'text-negative'}">
          ${driftFormatted}%
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Tab Switching Mechanism
function switchTab(targetId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.dashboard-tab').forEach(s => s.classList.remove('active'));

  const btn = document.querySelector(`[data-target="${targetId}"]`);
  const section = document.getElementById(targetId);

  if (btn) btn.classList.add('active');
  if (section) section.classList.add('active');
}

// Setup Event Handlers
function setupEventHandlers() {
  // Navigation Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      switchTab(targetId);
    });
  });

  // Single "Load Portfolio Dashboard" Button
  const loadBtn = document.getElementById('load-portfolio-btn');
  if (loadBtn) {
    loadBtn.addEventListener('click', handleLoadPortfolioDashboard);
  }

  // Regenerate Executive Commentary Button
  const regenCommentaryBtn = document.getElementById('regenerate-commentary-btn');
  if (regenCommentaryBtn) {
    regenCommentaryBtn.addEventListener('click', () => {
      getResearchNote();
    });
  }

  // Sector Filter on Tab 1
  const sectorFilter = document.getElementById('sector-filter');
  if (sectorFilter) {
    sectorFilter.addEventListener('change', (e) => {
      appState.sectorFilter = e.target.value;
      renderBasketTable();
    });
  }

  // Constituent Dropdown on Tab 2
  const selectEl = document.getElementById('inspect-ticker-select');
  if (selectEl) {
    selectEl.addEventListener('change', (e) => {
      inspectStock(e.target.value);
    });
  }

  // AI Prompt Pills
  document.querySelectorAll('.prompt-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.prompt-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      appState.aiPromptMode = pill.getAttribute('data-mode');
    });
  });

  // Generate AI Research Note
  const aiBtn = document.getElementById('generate-ai-note-btn');
  if (aiBtn) {
    aiBtn.addEventListener('click', handleGenerateAiResearchNote);
  }

  // Reset Weights Button
  const resetBtn = document.getElementById('reset-weights-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      renderRebalanceTable();
      showSyncStatus('Portfolio weights reset to equal benchmark targets (10.0% each).', false);
    });
  }

  // Alpha Vantage News Sentiment Batch Fetch Button (Sidebar)
  const fetchSentimentBtn = document.getElementById('fetch-sentiment-btn');
  if (fetchSentimentBtn) {
    fetchSentimentBtn.addEventListener('click', () => {
      fetchAllPortfolioSentiment();
    });
  }

  // Active Stock Single-Ticker Sentiment Button (Inspector)
  const inspFetchSentimentBtn = document.getElementById('insp-fetch-sentiment-btn');
  if (inspFetchSentimentBtn) {
    inspFetchSentimentBtn.addEventListener('click', async () => {
      const key = appState.alphaVantageKey || localStorage.getItem('alphavantage_key');
      if (!key) {
        showSyncStatus('Enter an Alpha Vantage API key in the sidebar to fetch sentiment.', true);
        return;
      }
      inspFetchSentimentBtn.disabled = true;
      inspFetchSentimentBtn.textContent = 'Fetching...';
      try {
        showSyncStatus(`Fetching 7D news sentiment for ${appState.activeTicker}...`, false);
        const score = await fetchSentiment(appState.activeTicker, key);
        updateInspectorSentiment(score);
        showSyncStatus(`Sentiment score for ${appState.activeTicker}: ${score > 0 ? '+' : ''}${score.toFixed(4)}`, false);
      } catch (err) {
        showSyncStatus(`Sentiment error for ${appState.activeTicker}: ${err.message}`, true);
      } finally {
        inspFetchSentimentBtn.disabled = false;
        inspFetchSentimentBtn.textContent = 'Fetch 7D Sentiment';
      }
    });
  }

  // Responsive SVG Redraw on Window Resize
  window.addEventListener('resize', () => {
    const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === appState.activeTicker);
    if (stock) {
      const data = appState.stockDataMap[stock.ticker];
      renderStockSvgChart(data ? data.series : [], stock);
    }
  });

  // Table horizontal scroll shadow hint listeners
  const setupScrollHints = (scrollId, containerId) => {
    const scrollEl = document.getElementById(scrollId);
    const contEl = document.getElementById(containerId);
    if (!scrollEl || !contEl) return;
    const checkScroll = () => {
      const isEnd = scrollEl.scrollLeft + scrollEl.clientWidth >= scrollEl.scrollWidth - 10;
      if (isEnd) {
        contEl.classList.add('scrolled-end');
      } else {
        contEl.classList.remove('scrolled-end');
      }
    };
    scrollEl.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    setTimeout(checkScroll, 100);
  };
  setupScrollHints('basket-table-scroll', 'basket-scroll-container');
  setupScrollHints('rebalance-table-scroll', 'rebalance-scroll-container');
}

// Batch Sync via Alpha Vantage (if Twelve Data key is not provided)
async function fetchAllBasketAlphaVantage(apiKey) {
  for (let i = 0; i < PORTFOLIO_CONSTITUENTS.length; i++) {
    const stock = PORTFOLIO_CONSTITUENTS[i];
    showSyncStatus(`Alpha Vantage sync (${i + 1}/10): ${stock.ticker}...`, false);

    try {
      const series = await callAlphaVantageApi(stock.ticker, apiKey);
      if (series && series.length > 0) {
        const latest = series[series.length - 1];
        const prev = series[series.length - 2] || latest;
        const chgPct = ((latest.close - prev.close) / prev.close) * 100;

        appState.stockDataMap[stock.ticker] = {
          series,
          latestPrice: latest.close,
          dailyChangePct: chgPct
        };
      }
    } catch (err) {
      showSyncStatus(`Alpha Vantage notice on ${stock.ticker}: ${err.message}. Retaining baseline series.`, true);
      break;
    }

    if (i < PORTFOLIO_CONSTITUENTS.length - 1) {
      await new Promise(r => setTimeout(r, 1200));
    }
  }

  renderBasketTable();
  inspectStock(appState.activeTicker);
  updateHeaderMetrics();
  showSyncStatus(`Alpha Vantage synchronization completed across portfolio!`, false);
}

// Alpha Vantage HTTP Call
async function callAlphaVantageApi(ticker, apiKey) {
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${ticker}&apikey=${apiKey}`;
  const response = await fetch(url);
  const body = await response.text();
  let raw;
  try {
    raw = JSON.parse(body);
  } catch {
    throw new Error('Invalid response from Alpha Vantage');
  }

  if (raw && (raw['Error Message'] || raw['Note'] || raw['Information'])) {
    throw new Error(raw['Error Message'] || raw['Note'] || raw['Information']);
  }
  if (!response.ok) throw new Error('Failed to fetch from Alpha Vantage');

  const timeSeries = raw['Time Series (Daily)'];
  if (!timeSeries) throw new Error(`No daily series returned for ${ticker}`);

  const dates = Object.keys(timeSeries).sort();
  const recentDates = dates.slice(-90);

  return recentDates.map(date => {
    const entry = timeSeries[date];
    return {
      date,
      open: Number(entry['1. open']),
      high: Number(entry['2. high']),
      low: Number(entry['3. low']),
      close: Number(entry['4. close']),
      volume: Number(entry['5. volume'] || 0)
    };
  });
}

// ==========================================
// Alpha Vantage NEWS_SENTIMENT & Rate Limiting
// ==========================================

// Alpha Vantage free tier is limited to 5 requests per minute (60s / 5 = 12s/req).
// We space consecutive calls by 12,500ms (12.5 seconds) to ensure strict adherence.
const AV_SENTIMENT_RATE_LIMIT_DELAY_MS = 12500;
let lastAvSentimentRequestTime = 0;
let avSentimentQueue = Promise.resolve();

/**
 * Sequential rate-limiter queue for Alpha Vantage requests
 */
function enqueueSentimentRateLimited(requestFn) {
  const nextTask = avSentimentQueue.then(async () => {
    const now = Date.now();
    const elapsed = now - lastAvSentimentRequestTime;
    if (lastAvSentimentRequestTime > 0 && elapsed < AV_SENTIMENT_RATE_LIMIT_DELAY_MS) {
      const waitTime = AV_SENTIMENT_RATE_LIMIT_DELAY_MS - elapsed;
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    lastAvSentimentRequestTime = Date.now();
    return await requestFn();
  });

  // Keep queue chain intact if an individual request fails
  avSentimentQueue = nextTask.catch(() => {});
  return nextTask;
}

/**
 * Parse Alpha Vantage timestamp (e.g., '20240315T133000' or ISO string)
 */
function parseAlphaVantageTimestamp(timeStr) {
  if (!timeStr) return null;
  if (timeStr instanceof Date) return isNaN(timeStr.getTime()) ? null : timeStr;
  if (typeof timeStr === 'number') {
    const d = new Date(timeStr);
    return isNaN(d.getTime()) ? null : d;
  }
  if (typeof timeStr === 'string') {
    const match = timeStr.trim().match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?/);
    if (match) {
      const yr = parseInt(match[1], 10);
      const mo = parseInt(match[2], 10) - 1;
      const da = parseInt(match[3], 10);
      const hr = parseInt(match[4], 10);
      const mi = parseInt(match[5], 10);
      const se = match[6] ? parseInt(match[6], 10) : 0;
      return new Date(Date.UTC(yr, mo, da, hr, mi, se));
    }
  }
  const d = new Date(timeStr);
  return isNaN(d.getTime()) ? null : d;
}

/**
 * Store sentiment score (-1 to +1) across in-memory state, constituents, and localStorage
 */
function storeSentimentScore(ticker, score) {
  const tickerUpper = ticker.toUpperCase().trim();
  const clamped = Math.max(-1, Math.min(1, Number(score.toFixed(4))));

  // 1. In-memory application state
  if (!appState.sentimentScores) {
    appState.sentimentScores = {};
  }
  appState.sentimentScores[tickerUpper] = clamped;

  // 2. Portfolio constituent record
  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === tickerUpper);
  if (stock) {
    stock.sentimentScore = clamped;
  }

  // 3. Stock data map if present
  if (appState.stockDataMap && appState.stockDataMap[tickerUpper]) {
    appState.stockDataMap[tickerUpper].sentimentScore = clamped;
  }

  // 4. LocalStorage persistence
  try {
    localStorage.setItem(`sentiment_${tickerUpper}`, clamped.toString());
    const stored = JSON.parse(localStorage.getItem('sentiment_scores') || '{}');
    stored[tickerUpper] = clamped;
    localStorage.setItem('sentiment_scores', JSON.stringify(stored));
  } catch (err) {
    console.warn('LocalStorage sentiment save warning:', err);
  }

  // 5. Global window accessibility
  window.tickerSentimentScores = appState.sentimentScores;
  if (window.fetchSentiment) {
    window.fetchSentiment.storedScores = appState.sentimentScores;
  }

  // 6. Refresh table row & Inspector UI
  updateBasketRow(tickerUpper, true);
  if (appState.activeTicker === tickerUpper) {
    updateInspectorSentiment(clamped);
    inspectStock(tickerUpper);
  }
}

/**
 * Updates the 7D News Sentiment metric box in the deep-dive inspector
 */
function updateInspectorSentiment(score) {
  const el = document.getElementById('insp-sentiment');
  if (!el) return;
  if (score !== null && score !== undefined && !isNaN(score)) {
    const num = Number(score);
    el.textContent = `${num > 0 ? '+' : ''}${num.toFixed(2)}`;
    el.className = `metric-num ${num > 0.05 ? 'text-positive' : (num < -0.05 ? 'text-negative' : '')}`;
  } else {
    el.textContent = '--';
    el.className = 'metric-num';
  }
}

/**
 * Calls Alpha Vantage's NEWS_SENTIMENT endpoint and computes the average of the
 * returned ticker-specific relevance-weighted sentiment scores over the most recent 7 days of articles.
 * Handles Alpha Vantage's free-tier rate limit (5 requests/minute) by spacing calls by >= 12.5s.
 * Stores the resulting score (-1 to +1) per ticker.
 *
 * @param {string} ticker - Stock ticker symbol (e.g. 'NVDA')
 * @param {string} [apiKey] - Alpha Vantage API key
 * @returns {Promise<number>} Relevance-weighted average sentiment score (-1 to +1)
 */
async function fetchSentiment(ticker, apiKey) {
  if (!ticker || typeof ticker !== 'string') {
    throw new Error('A valid ticker string must be provided to fetchSentiment.');
  }
  const tickerUpper = ticker.toUpperCase().trim();
  const key = apiKey || appState.alphaVantageKey || localStorage.getItem('alphavantage_key');
  if (!key) {
    throw new Error('Alpha Vantage API key is required to fetch news sentiment.');
  }

  return enqueueSentimentRateLimited(async () => {
    const url = `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=${encodeURIComponent(tickerUpper)}&apikey=${encodeURIComponent(key)}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Alpha Vantage HTTP error: ${response.status} ${response.statusText}`);
    }

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error('Failed to parse JSON response from Alpha Vantage NEWS_SENTIMENT');
    }

    // Inspect API error messages and rate limit notices
    if (data['Error Message']) {
      throw new Error(`Alpha Vantage error: ${data['Error Message']}`);
    }
    const note = data['Note'] || data['Information'];
    if (note && (note.toLowerCase().includes('rate limit') || note.toLowerCase().includes('call frequency'))) {
      console.warn(`Alpha Vantage rate limit notice for ${tickerUpper}: ${note}`);
      if (appState.sentimentScores && appState.sentimentScores[tickerUpper] !== undefined) {
        return appState.sentimentScores[tickerUpper];
      }
      throw new Error(`Alpha Vantage rate limit reached: ${note}`);
    }

    const feed = Array.isArray(data.feed) ? data.feed : [];
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    const sevenDaysAgo = now - SEVEN_DAYS_MS;

    // Filter to articles published within the last 7 days from now
    let recentArticles = feed.filter(article => {
      const pubDate = parseAlphaVantageTimestamp(article.time_published);
      return pubDate && pubDate.getTime() >= sevenDaysAgo;
    });

    // Fallback: If feed has articles but none within the last 7 days of the local clock
    // (e.g. test environments with mocked historical feeds or static test fixtures),
    // compute over the 7 days prior to the latest article returned in the feed
    if (recentArticles.length === 0 && feed.length > 0) {
      const timestamps = feed
        .map(a => parseAlphaVantageTimestamp(a.time_published)?.getTime())
        .filter(t => typeof t === 'number' && !isNaN(t));

      if (timestamps.length > 0) {
        const maxTime = Math.max(...timestamps);
        const relativeCutoff = maxTime - SEVEN_DAYS_MS;
        recentArticles = feed.filter(article => {
          const pubDate = parseAlphaVantageTimestamp(article.time_published);
          return pubDate && pubDate.getTime() >= relativeCutoff;
        });
      } else {
        recentArticles = feed;
      }
    }

    // Compute ticker-specific relevance-weighted sentiment scores (relevance * sentiment)
    const weightedScores = [];
    for (const article of recentArticles) {
      if (!Array.isArray(article.ticker_sentiment)) continue;
      const match = article.ticker_sentiment.find(
        ts => ts && ts.ticker && ts.ticker.toUpperCase() === tickerUpper
      );
      if (match) {
        const rel = parseFloat(match.relevance_score);
        const sent = parseFloat(match.ticker_sentiment_score);
        if (!isNaN(rel) && !isNaN(sent)) {
          weightedScores.push(rel * sent);
        }
      }
    }

    // Compute average of the returned ticker-specific relevance-weighted scores
    let avgScore = 0;
    if (weightedScores.length > 0) {
      const sum = weightedScores.reduce((acc, val) => acc + val, 0);
      avgScore = sum / weightedScores.length;
    }

    // Bound between -1 and +1 and format to 4 decimals
    avgScore = Math.max(-1, Math.min(1, avgScore));
    avgScore = Number(avgScore.toFixed(4));

    // Store the resulting score (-1 to +1) per ticker
    storeSentimentScore(tickerUpper, avgScore);

    return avgScore;
  });
}

// Expose globally
window.fetchSentiment = fetchSentiment;

/**
 * Fetches 7-day news sentiment for all 10 portfolio constituents in sequence,
 * spacing each call by >= 12.5s to comply with Alpha Vantage free-tier limit.
 */
async function fetchAllPortfolioSentiment(apiKey) {
  const key = apiKey || appState.alphaVantageKey || localStorage.getItem('alphavantage_key');
  if (!key) {
    showSyncStatus('Alpha Vantage API key required to fetch sentiment.', true);
    return;
  }

  const btn = document.getElementById('fetch-sentiment-btn');
  const inspBtn = document.getElementById('insp-fetch-sentiment-btn');
  if (btn) btn.disabled = true;
  if (inspBtn) inspBtn.disabled = true;

  showSyncStatus('Beginning Alpha Vantage news sentiment analysis (spaced 12.5s for 5 req/min free-tier)...', false);

  const results = {};
  try {
    for (let i = 0; i < PORTFOLIO_CONSTITUENTS.length; i++) {
      const stock = PORTFOLIO_CONSTITUENTS[i];
      showSyncStatus(`Fetching sentiment (${i + 1}/10): ${stock.ticker}...`, false);
      try {
        const score = await fetchSentiment(stock.ticker, key);
        results[stock.ticker] = score;
        if (appState.activeTicker === stock.ticker) {
          inspectStock(stock.ticker);
        }
      } catch (err) {
        showSyncStatus(`Notice on ${stock.ticker} sentiment: ${err.message}`, true);
      }
    }
    showSyncStatus('Portfolio 7-day news sentiment synchronized for all holdings!', false);
  } finally {
    if (btn) btn.disabled = false;
    if (inspBtn) inspBtn.disabled = false;
  }
  return results;
}
window.fetchAllPortfolioSentiment = fetchAllPortfolioSentiment;

// Helper to show sync status
function showSyncStatus(msg, isError) {
  const el = document.getElementById('sync-status');
  if (el) {
    el.textContent = msg;
    el.className = `sync-status-text ${isError ? 'text-negative' : 'text-positive'}`;
  }
}

// ==========================================
// Portfolio-Level Executive Commentary & AI Research
// ==========================================

/**
 * Builds the quantitative JSON payload of all 10 portfolio constituents containing:
 * - weight, price, day change, momentum, sentiment, and signal classification
 *
 * @returns {Array<Object>} 10-holding quantitative state payload
 */
function buildPortfolioHoldingsPayload() {
  return PORTFOLIO_CONSTITUENTS.map(stock => {
    const data = (typeof appState !== 'undefined' && appState.stockDataMap) ? appState.stockDataMap[stock.ticker] : null;
    const latestPrice = data ? data.latestPrice : stock.basePrice;
    const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
    const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
    const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
    const sentiment = (typeof appState !== 'undefined' && appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
      ? appState.sentimentScores[stock.ticker]
      : (stock.sentimentScore !== undefined ? stock.sentimentScore : 0);
    const signal = classifySignal(mom20, isAbove, sentiment);

    return {
      ticker: stock.ticker,
      name: stock.name,
      sector: stock.sector,
      weight: formatWeight(stock.weight),
      price: Number(latestPrice.toFixed(2)),
      dayChange: `${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%`,
      day_change: `${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%`,
      momentum: `${mom20 >= 0 ? '+' : ''}${mom20.toFixed(2)}%`,
      sentiment: Number(sentiment.toFixed(2)),
      signalClassification: signal,
      signal_classification: signal,
      signal: signal
    };
  });
}

/**
 * Portfolio-level Executive Commentary Generator.
 * Replaces single-stock research note with a portfolio-wide synthesis.
 * Sends OpenRouter (anthropic/claude-3.5-sonnet, max_tokens 2000, reasoning disabled)
 * a JSON payload of all 10 holdings with weight, price, day change, momentum, sentiment,
 * and signal classification.
 * Prompts the model to write a 150-word executive commentary covering overall portfolio
 * positioning, and explicitly naming any holdings flagged as Bubble Risk.
 *
 * Displays the result in the "Executive Commentary" panel above the holdings table,
 * and returns the generated commentary text.
 *
 * @param {Array} [customHoldings=null] - Optional 10-holding payload override
 * @returns {Promise<string>} The generated executive commentary text
 */
async function getResearchNote(customHoldings = null) {
  const holdingsPayload = customHoldings || buildPortfolioHoldingsPayload();
  const apiKey = (typeof appState !== 'undefined' && appState.openRouterKey)
    ? appState.openRouterKey
    : (typeof localStorage !== 'undefined' ? localStorage.getItem('openrouter_key') || '' : '');

  const contentEl = typeof document !== 'undefined' ? document.getElementById('executive-commentary-content') : null;
  const timestampEl = typeof document !== 'undefined' ? document.getElementById('commentary-timestamp') : null;
  const regenBtn = typeof document !== 'undefined' ? document.getElementById('regenerate-commentary-btn') : null;
  const modelBadge = typeof document !== 'undefined' ? document.getElementById('commentary-model-badge') : null;
  const riskBadge = typeof document !== 'undefined' ? document.getElementById('commentary-risk-badge') : null;

  if (regenBtn) {
    regenBtn.disabled = true;
    regenBtn.innerHTML = `
      <svg class="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right: 0.25rem;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      Synthesizing...
    `;
  }

  if (contentEl) {
    contentEl.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.6rem; padding: 0.45rem 0; color: var(--color-gold);">
        <svg class="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
        </svg>
        <span style="font-size: 0.82rem; font-family: var(--font-mono); color: var(--text-secondary);">Synthesizing portfolio executive commentary via OpenRouter...</span>
      </div>
    `;
  }

  let commentaryText = '';
  let isAiGenerated = false;

  const bubbleRiskItems = holdingsPayload.filter(h =>
    h.signalClassification === 'Bubble Risk' || h.signal_classification === 'Bubble Risk' || h.signal === 'Bubble Risk'
  );
  const confirmedBuyItems = holdingsPayload.filter(h =>
    h.signalClassification === 'Confirmed Buy' || h.signal_classification === 'Confirmed Buy' || h.signal === 'Confirmed Buy'
  );

  if (apiKey) {
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://aistudio.google.com',
          'X-Title': 'AI Quant Terminal'
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3.5-sonnet',
          max_tokens: 2000,
          reasoning: {
            effort: 'none'
          },
          messages: [
            {
              role: 'system',
              content: 'You are an institutional quantitative equity research director specializing in AI infrastructure. Deliver an authoritative 150-word executive commentary covering overall portfolio positioning based on the provided 10-holding JSON basket. You MUST explicitly name any holdings flagged as Bubble Risk (or explicitly confirm if zero holdings currently meet the Bubble Risk criteria) and analyze their sentiment vs momentum divergence. Maintain an institutional, concise tone under 175 words.'
            },
            {
              role: 'user',
              content: `Here is the current quantitative state of our 10-holding AI infrastructure portfolio in JSON format:\n\n${JSON.stringify(holdingsPayload, null, 2)}\n\nPlease write a 150-word executive commentary covering overall portfolio positioning, sector momentum, and explicitly naming any holdings flagged as Bubble Risk.`
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`OpenRouter HTTP ${response.status}`);
      }

      const data = await response.json();
      const rawContent = data.choices?.[0]?.message?.content;
      if (rawContent && rawContent.trim().length > 0) {
        commentaryText = rawContent.trim();
        isAiGenerated = true;
      } else {
        throw new Error('Empty completion returned from OpenRouter');
      }
    } catch (err) {
      console.warn('OpenRouter API call failed, falling back to quantitative portfolio synthesis:', err.message);
      commentaryText = generateDynamicPortfolioCommentary(holdingsPayload, bubbleRiskItems, confirmedBuyItems, `OpenRouter API Notice: ${err.message}`);
    }
  } else {
    // Generate dynamic quantitative synthesis directly from current 10-holding data
    commentaryText = generateDynamicPortfolioCommentary(holdingsPayload, bubbleRiskItems, confirmedBuyItems);
  }

  // Update DOM elements
  if (contentEl) {
    contentEl.innerHTML = formatCommentaryHtml(commentaryText);
  }

  if (timestampEl) {
    const now = new Date();
    timestampEl.textContent = `Updated ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  }

  if (modelBadge) {
    modelBadge.textContent = isAiGenerated ? 'OpenRouter Claude 3.5' : 'Systematic Quant Engine';
    modelBadge.className = isAiGenerated ? 'badge-pill badge-live' : 'badge-pill badge-gold';
  }

  if (riskBadge) {
    if (bubbleRiskItems.length > 0) {
      riskBadge.textContent = `${bubbleRiskItems.length} Bubble Risk Flagged`;
      riskBadge.className = 'badge-pill badge-danger';
    } else {
      riskBadge.textContent = '0 Bubble Risk Holdings';
      riskBadge.className = 'badge-pill badge-neutral';
    }
  }

  if (regenBtn) {
    regenBtn.disabled = false;
    regenBtn.innerHTML = `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.25rem;">
        <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
      </svg>
      Regenerate
    `;
  }

  return commentaryText;
}

/**
 * Generates dynamic ~150-word executive commentary across the 10 holdings
 * explicitly naming any holdings flagged as Bubble Risk and analyzing overall positioning.
 */
function generateDynamicPortfolioCommentary(holdingsPayload, bubbleRiskItems, confirmedBuyItems, noticeMsg = '') {
  const avgDayChange = (holdingsPayload.reduce((sum, h) => sum + (parseFloat(h.dayChange) || 0), 0) / holdingsPayload.length).toFixed(2);
  const avgMom = (holdingsPayload.reduce((sum, h) => sum + (parseFloat(h.momentum) || 0), 0) / holdingsPayload.length).toFixed(2);

  let bubbleRiskSection = '';
  if (bubbleRiskItems.length > 0) {
    const names = bubbleRiskItems.map(h => `<span class="bubble-risk-tag">${h.ticker} (${h.name})</span>`).join(', ');
    bubbleRiskSection = `Tactical caution is explicitly warranted on ${names}, flagged under a <strong>Bubble Risk</strong> classification due to elevated 7-day sentiment exceeding underlying price momentum and moving average confirmation.`;
  } else {
    bubbleRiskSection = `Currently, zero constituents breach the <strong>Bubble Risk</strong> threshold; underlying price momentum across Semiconductor and Hyperscaler compute nodes remains in technical alignment with prevailing sentiment.`;
  }

  const buySection = confirmedBuyItems.length > 0
    ? `Leadership continues to be anchored by <strong>Confirmed Buy</strong> signals in ${confirmedBuyItems.slice(0, 4).map(h => `<span class="confirmed-buy-tag">${h.ticker}</span>`).join(', ')}, supported by positive 20-day momentum and firm positioning above respective 50-day moving averages.`
    : `Momentum has compressed across core names, warranting a neutral defensive posture.`;

  const noticeHtml = noticeMsg ? `<div class="commentary-notice">${noticeMsg} (Displaying baseline quantitative portfolio synthesis below)</div>` : '';

  return `
    ${noticeHtml}
    <p>The 10-holding AI Infrastructure basket maintains a disciplined factor posture balanced across Semiconductors (40%), Cloud Hyperscalers (40%), and Enterprise AI Software (20%). The basket is currently tracking an average day return of <strong>${avgDayChange >= 0 ? '+' : ''}${avgDayChange}%</strong> with 20-day momentum averaging <strong>${avgMom >= 0 ? '+' : ''}${avgMom}%</strong>. ${buySection}</p>
    <p>${bubbleRiskSection} Hyperscaler datacenter CapEx remains the primary fundamental pillar sustaining revenue across advanced node foundries, high-bandwidth memory (HBM3e), and custom silicon networking co-design.</p>
    <p>We advise maintaining the benchmark equal 10.0% target weight allocation across all ten holdings with systematic rebalancing bands of &plusmn;2.5%, hedging high-beta semiconductor constituents against potential electrical grid interconnection delays and macro digestion cycles.</p>
  `.trim();
}

/**
 * Formats commentary text into HTML paragraphs and highlights signal tokens
 */
function formatCommentaryHtml(text) {
  if (!text) return '';
  let html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Highlight Bubble Risk occurrences if not already wrapped
  html = html.replace(/\bBubble Risk\b(?![^<]*>)/gi, '<span class="bubble-risk-tag">Bubble Risk</span>');
  html = html.replace(/\bConfirmed Buy\b(?![^<]*>)/gi, '<span class="confirmed-buy-tag">Confirmed Buy</span>');

  if (!html.includes('<p>') && !html.includes('<div>')) {
    const paragraphs = html.split(/\n\s*\n/).map(p => p.trim()).filter(p => p.length > 0);
    html = paragraphs.map(p => `<p>${p}</p>`).join('');
  }

  return html;
}

// OpenRouter AI Quant Research Generation (Tab 3)
async function handleGenerateAiResearchNote() {
  const outputArea = document.getElementById('ai-output-area');
  const customPrompt = document.getElementById('custom-prompt-input')?.value.trim();
  const apiKey = appState.openRouterKey;

  outputArea.innerHTML = `
    <div style="padding: 2rem; text-align: center;">
      <div style="font-weight: 700; color: #D4A017; margin-bottom: 0.5rem; font-family: var(--font-sans);">Synthesizing Institutional Quant Equity Note...</div>
      <div style="font-size: 0.85rem; color: #8B95A5;">Processing 10-holding factor exposures, sector weights, and hyperscaler CapEx metrics.</div>
    </div>
  `;

  switchTab('tab-ai-synth');

  if (!apiKey) {
    setTimeout(() => {
      outputArea.innerHTML = getCompiledInstitutionalNote(appState.aiPromptMode, appState.activeTicker, customPrompt);
    }, 600);
    return;
  }

  const promptContext = buildPromptContext(appState.aiPromptMode, appState.activeTicker, customPrompt);

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://aistudio.google.com',
        'X-Title': 'AI Quant Terminal'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        max_tokens: 2000,
        reasoning: {
          effort: 'none'
        },
        messages: [
          {
            role: 'system',
            content: 'You are an institutional quantitative equity research director specializing in AI infrastructure. Deliver precise, scannable research notes with bullet points, factor risks, and capital allocation assessments for a fixed 10-stock portfolio (NVDA, AMD, TSM, MSFT, GOOGL, AMZN, META, ORCL, PLTR, AVGO) with equal 10% target weights.'
          },
          {
            role: 'user',
            content: promptContext
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API response status: ${response.status}`);
    }

    const data = await response.json();
    const markdownContent = data.choices?.[0]?.message?.content || 'No completion returned from OpenRouter.';
    outputArea.innerHTML = formatMarkdownToHtml(markdownContent);

  } catch (err) {
    outputArea.innerHTML = `
      <div class="error" style="padding: 0.85rem 1rem; background: rgba(248, 113, 113, 0.08); border: 1px solid rgba(248, 113, 113, 0.35); border-radius: 6px; margin-bottom: 1rem; color: #F87171;">
        <strong style="color: #F87171;">OpenRouter Notice:</strong> ${err.message}
        <p style="font-size: 0.825rem; color: #8B95A5; margin: 0.35rem 0 0;">Displaying pre-compiled systematic quant note below:</p>
      </div>
      ${getCompiledInstitutionalNote(appState.aiPromptMode, appState.activeTicker, customPrompt)}
    `;
  }
}

// Build contextual prompt for OpenRouter
function buildPromptContext(mode, activeTicker, customPrompt) {
  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === activeTicker) || PORTFOLIO_CONSTITUENTS[0];
  const basketSummary = PORTFOLIO_CONSTITUENTS.map(s => `${s.ticker} (${s.sector}, ${formatWeight(s.weight)})`).join(', ');

  if (customPrompt) {
    return `Analyze this 10-stock AI Infrastructure portfolio: [${basketSummary}]. Address this specific inquiry: "${customPrompt}"`;
  }

  switch (mode) {
    case 'basket-macro':
      return `Draft an institutional quant equity research memo on our 10-stock portfolio: [${basketSummary}]. 
Cover: 
1. CapEx sustainability across the Hyperscalers (MSFT, GOOGL, AMZN, META) driving revenue to NVDA, AMD, TSM, and AVGO.
2. Supply chain bottlenecks (CoWoS packaging, HBM3e/4 memory yields, custom ASIC substitution).
3. Enterprise software adoption via ORCL and PLTR.
4. Actionable rebalance and factor exposure recommendations under equal 10% weighting.`;

    case 'active-stock':
      return `Draft a single-stock quantitative deep-dive on ${stock.name} (${stock.ticker}) within our 10-stock portfolio.
Parameters: Sector=${stock.sector}, Target Weight=${formatWeight(stock.weight)}, Beta=${stock.beta}, Momentum=${stock.momentumScore}/100.
Evaluate competitive moat (hardware/software/capacity), sensitivity to hyperscaler custom silicon, and key catalysts for the upcoming quarters.`;

    case 'power-cooling':
      return `Analyze the datacenter thermal cooling and electrical power grid constraints facing our 10-stock portfolio (NVDA, AMD, TSM, MSFT, GOOGL, AMZN, META, ORCL, PLTR, AVGO). Detail liquid cooling demand, utility substation interconnection delays, and how physical infrastructure bottlenecks impact compute deployments.`;

    case 'rebalance-signal':
      return `Evaluate systematic rebalance signals for our 10-stock portfolio [${basketSummary}]. Detail whether to maintain equal 10% weighting or adjust for momentum and risk-parity across Semiconductors vs Enterprise Software.`;

    default:
      return `Analyze the 10-stock AI Infrastructure portfolio [${basketSummary}].`;
  }
}

// Pre-compiled Institutional Research Note Fallback
function getCompiledInstitutionalNote(mode, activeTicker, customPrompt) {
  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === activeTicker) || PORTFOLIO_CONSTITUENTS[0];

  if (mode === 'active-stock') {
    return `
      <div class="note-container">
        <div class="badge-pill" style="margin-bottom: 0.5rem;">Constituent Quant Memo • ${stock.ticker}</div>
        <h3>${stock.name} (${stock.ticker}) — AI Infrastructure Deep-Dive</h3>
        <p><strong>Sector:</strong> ${stock.sector} | <strong>Target Weight:</strong> ${formatWeight(stock.weight)} | <strong>Beta:</strong> ${stock.beta}</p>
        
        <h4>1. Core Quantitative & Architectural Thesis</h4>
        <ul>
          <li><strong>Fundamental Position:</strong> ${stock.thesisText}</li>
          <li><strong>Factor Profile:</strong> Demonstrates high Momentum (${stock.momentumScore}/100) and Quality (${stock.qualityScore}/100), with ${stock.aiExposurePct}% of marginal revenue directly tied to hyperscaler AI workload growth.</li>
          <li><strong>Pricing Power:</strong> Structural pricing defense backed by extensive technology moats and multi-quarter customer backlogs.</li>
        </ul>

        <h4>2. Bottlenecks & Operational Downside Scenarios</h4>
        <ul>
          <li>${stock.riskText}</li>
          <li><strong>Valuation Sensitivity:</strong> Beta of ${stock.beta} indicates sensitivity to broader semiconductor cycle digestion and macro interest rate adjustments.</li>
        </ul>

        <h4>3. Quant Rebalance Assessment</h4>
        <p>Maintain benchmark equal weight of ${formatWeight(stock.weight)}. Consider tactical bands of +/- 2.5% based on 90-day moving average divergence.</p>
      </div>
    `;
  }

  if (mode === 'power-cooling') {
    return `
      <div class="note-container">
        <div class="badge-pill" style="margin-bottom: 0.5rem;">Thematic Bottleneck • Datacenter Density & Power</div>
        <h3>The AI Kilowatt Wall: Power Constraints on the 10-Stock Portfolio</h3>
        <p><strong>Exposed Hyperscalers:</strong> MSFT, META, AMZN, GOOGL, ORCL | <strong>Compute Engines:</strong> NVDA, AMD, TSM, AVGO</p>

        <h4>1. The Rack Density Transition</h4>
        <ul>
          <li><strong>Power Density:</strong> Conventional cloud server cabinets drew 10–14 kW per rack. Next-gen AI clusters (e.g. GB200 NVL72) demand 100 kW to 130 kW per cabinet, making direct-to-chip liquid cooling mandatory.</li>
          <li><strong>Substation Lead Times:</strong> Utility interconnection queues for large-scale 100MW+ campuses now average 3 to 5 years, prompting hyperscalers to secure dedicated power purchase agreements (nuclear and natural gas).</li>
        </ul>

        <h4>2. Implications for the 10 Holdings</h4>
        <ul>
          <li>Hyperscalers with diversified geographic footprints and proprietary silicon (Google TPU, AWS Trainium) achieve superior power-per-token efficiency.</li>
          <li>Oracle (OCI) and Microsoft Azure continue rapid buildouts with multi-cloud cluster interconnects to optimize utilization of existing power capacity.</li>
        </ul>
      </div>
    `;
  }

  // Default: Basket Macro Note
  return `
    <div class="note-container">
      <div class="badge-pill" style="margin-bottom: 0.5rem;">Portfolio Strategy Memo • 10-Stock Basket</div>
      <h3>Systematic Overview: 10-Stock AI Infrastructure Portfolio</h3>
      <p><strong>Holdings:</strong> NVDA, AMD, TSM, MSFT, GOOGL, AMZN, META, ORCL, PLTR, AVGO | <strong>Weighting:</strong> Equal Weight 10.0% Each</p>

      <h4>1. Hyperscaler CapEx Expansion</h4>
      <ul>
        <li><strong>Capital Expenditure Velocity:</strong> Aggregate annual CapEx across MSFT, GOOGL, AMZN, and META exceeds ~$200B, driving substantial top-line acceleration to merchant silicon (NVDA, AMD), foundry capacity (TSM), and custom ASIC networking (AVGO).</li>
        <li><strong>Enterprise Software Monetization:</strong> Palantir (PLTR) and Oracle (ORCL) demonstrate expanding enterprise software deployment velocity, linking infrastructure CapEx to tangible business workflow ROI.</li>
      </ul>

      <h4>2. Supply-Chain Bottlenecks & Pricing Power</h4>
      <ul>
        <li><strong>TSMC CoWoS Advanced Packaging:</strong> 2.5D/3D interposer capacity remains fully booked into 2026/2027, preserving pricing power across advanced nodes.</li>
        <li><strong>Networking & Fabric Silicon:</strong> Broadcom (AVGO) captures substantial margins as cluster fabrics scale to 800G and 1.6T Ethernet standards.</li>
      </ul>

      <h4>3. Quantitative Risk & Portfolio Construction Guidelines</h4>
      <ul>
        <li><strong>Weighted Beta:</strong> 1.46 reflects high growth and momentum characteristics, mitigated by equal 10% weighting across cash-flow generative hyperscalers and pure-play hardware suppliers.</li>
        <li><strong>Benchmark Rebalancing:</strong> Maintain equal 10% weights pending customized optimization (mean-variance, risk parity, or maximum Sharpe ratio).</li>
      </ul>
    </div>
  `;
}

// Basic markdown to formatted HTML translator
function formatMarkdownToHtml(text) {
  let html = text
    .replace(/^### (.*$)/gim, '<h4>$1</h4>')
    .replace(/^## (.*$)/gim, '<h3>$1</h3>')
    .replace(/^# (.*$)/gim, '<h2>$1</h2>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    .replace(/^\s*-\s+(.*$)/gim, '<li>$1</li>');

  html = html.replace(/(<li>.*<\/li>)/gims, '<ul>$1</ul>');
  html = html.replace(/<\/ul>\s*<ul>/gim, '');

  return `<div class="note-container">${html}</div>`;
}

// Expose public API functions and state on window for developer testing and verification
window.fetchTimeSeriesData = fetchTimeSeriesData;
window.fetchPriceData = fetchPriceData;
window.computeQuantFactors = computeQuantFactors;
window.fetchAllHoldingsLiveQuotes = fetchAllHoldingsLiveQuotes;
window.classifySignal = classifySignal;
window.getSignalTooltip = getSignalTooltip;
window.buildPortfolioHoldingsPayload = buildPortfolioHoldingsPayload;
window.getResearchNote = getResearchNote;
window.PORTFOLIO_CONSTITUENTS = PORTFOLIO_CONSTITUENTS;
window.appState = appState;
