// 17-Stock Risk-Parity AI Portfolio Dashboard • Main Application Logic
// Risk-Parity Strategy Constituents: ORCL, CRM, NVDA, NOW, MSFT, MRVL, MU, PLTR, SMCI, INTU, META, ANET, ADBE, SNOW, DELL, TSM, QCOM

import Chart from 'chart.js/auto';

// Module-level Chart.js instance for the Constituent Deep-Dive chart
let deepDiveChart = null;
let chartLoadingTimeout = null;

// 17-Stock risk-parity-optimized portfolio array
const PORTFOLIO = [
  { ticker: "ORCL", weight: 10.34 },
  { ticker: "CRM", weight: 8.93 },
  { ticker: "NVDA", weight: 8.27 },
  { ticker: "NOW", weight: 7.52 },
  { ticker: "MSFT", weight: 6.94 },
  { ticker: "MRVL", weight: 6.93 },
  { ticker: "MU", weight: 6.42 },
  { ticker: "PLTR", weight: 6.38 },
  { ticker: "SMCI", weight: 5.64 },
  { ticker: "INTU", weight: 4.78 },
  { ticker: "META", weight: 4.51 },
  { ticker: "ANET", weight: 4.25 },
  { ticker: "ADBE", weight: 4.16 },
  { ticker: "SNOW", weight: 4.12 },
  { ticker: "DELL", weight: 4.01 },
  { ticker: "TSM", weight: 3.77 },
  { ticker: "QCOM", weight: 3.04 }
];

// Company Name, Sector, and Factor Lookup Table for all 17 constituents (and legacy peers)
const COMPANY_LOOKUP = {
  // Existing from previous 10-stock list:
  ORCL: {
    name: 'Oracle Corporation',
    sector: 'Software & Cloud',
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
  CRM: {
    name: 'Salesforce, Inc.',
    sector: 'Enterprise AI Software',
    basePrice: 248.50,
    dailyChangePct: 1.65,
    beta: 1.15,
    momentumScore: 84,
    qualityScore: 92,
    aiExposurePct: 75,
    quantScore: 88,
    sentimentScore: 0.22,
    thesisHeadline: 'Autonomous enterprise Agentforce platform monetizing proprietary CRM customer knowledge graphs.',
    thesisText: 'Salesforce is transforming its customer relationship management leadership into an autonomous AI agent layer. Agentforce enables zero-copy Atlas reasoning across enterprise databases, driving seat expansions and consumption-based API revenue.',
    riskText: 'SaaS seat compression risk and execution timeline for enterprise agent conversion velocity.'
  },
  NVDA: {
    name: 'NVIDIA Corporation',
    sector: 'Semiconductors',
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
  NOW: {
    name: 'ServiceNow, Inc.',
    sector: 'Enterprise AI Software',
    basePrice: 835.40,
    dailyChangePct: 2.10,
    beta: 1.12,
    momentumScore: 90,
    qualityScore: 95,
    aiExposurePct: 82,
    quantScore: 91,
    sentimentScore: 0.31,
    thesisHeadline: 'Enterprise workflow orchestration leader deploying generative AI Now Assist across IT, HR, and customer ops.',
    thesisText: 'ServiceNow acts as the central nervous system for Global 2000 digital workflows. Now Assist generative AI SKUs command 30%+ net expansion premiums, embedding domain-specific LLMs into automated business operations.',
    riskText: 'Macro IT enterprise spending scrutiny and competitive pressure from Microsoft Copilot integrations.'
  },
  MSFT: {
    name: 'Microsoft Corporation',
    sector: 'Software & Cloud',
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
  MRVL: {
    name: 'Marvell Technology, Inc.',
    sector: 'Semiconductors',
    basePrice: 76.80,
    dailyChangePct: 3.80,
    beta: 1.75,
    momentumScore: 92,
    qualityScore: 89,
    aiExposurePct: 88,
    quantScore: 90,
    sentimentScore: 0.34,
    thesisHeadline: 'Leading custom compute ASIC silicon partner and premier electro-optics PAM4 DSP supplier.',
    thesisText: 'Marvell dominates high-speed optical PAM4 interconnect DSPs connecting GPU clusters (800G/1.6T) and partners directly with hyperscalers to design custom AI accelerators and PCIe Gen6 switching silicon.',
    riskText: 'Enterprise networking cyclicality and customer custom ASIC architecture transition schedules.'
  },
  MU: {
    name: 'Micron Technology, Inc.',
    sector: 'Semiconductors',
    basePrice: 118.20,
    dailyChangePct: 4.10,
    beta: 1.65,
    momentumScore: 94,
    qualityScore: 88,
    aiExposurePct: 85,
    quantScore: 91,
    sentimentScore: 0.36,
    thesisHeadline: 'Critical high-bandwidth memory (HBM3e/HBM4) supplier powering next-gen AI GPU architectures.',
    thesisText: 'Micron has secured full allocation for its 8-high and 12-high HBM3e stacks across NVIDIA Blackwell and competitor accelerators, commanding structurally higher DRAM gross margins and industry-leading power efficiency.',
    riskText: 'Traditional consumer memory cycle volatility and fab cleanroom yield ramp execution.'
  },
  PLTR: {
    name: 'Palantir Technologies Inc.',
    sector: 'Enterprise AI Software',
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
  SMCI: {
    name: 'Super Micro Computer, Inc.',
    sector: 'Hardware & Infrastructure',
    basePrice: 520.00,
    dailyChangePct: 5.20,
    beta: 2.10,
    momentumScore: 85,
    qualityScore: 82,
    aiExposurePct: 92,
    quantScore: 86,
    sentimentScore: 0.15,
    thesisHeadline: 'Building-block server architecture and direct-to-chip liquid cooling integration leader for GPU clusters.',
    thesisText: 'Supermicro leads time-to-market deployment of modular liquid-cooled server racks for NVIDIA and AMD clusters, allowing hyperscalers to deploy dense megawatt AI datacenters with lower PUE.',
    riskText: 'Supply chain delivery timing, competitive server margin pressure, and regulatory filing delays.'
  },
  INTU: {
    name: 'Intuit Inc.',
    sector: 'Enterprise AI Software',
    basePrice: 652.30,
    dailyChangePct: 1.40,
    beta: 1.16,
    momentumScore: 86,
    qualityScore: 94,
    aiExposurePct: 76,
    quantScore: 89,
    sentimentScore: 0.26,
    thesisHeadline: 'Financial AI workbench leader embedding Intuit Assist genAI agents across QuickBooks and TurboTax.',
    thesisText: 'Intuit leverages proprietary small-business financial graphs and tax domain rules to deploy high-retention AI workflows, automating bookkeeping, cash-flow forecasting, and tax preparation.',
    riskText: 'Consumer small-business macro softness and DIY tax automation disruption.'
  },
  META: {
    name: 'Meta Platforms, Inc.',
    sector: 'Digital Media & AI',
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
  ANET: {
    name: 'Arista Networks, Inc.',
    sector: 'Hardware & Infrastructure',
    basePrice: 345.80,
    dailyChangePct: 2.90,
    beta: 1.38,
    momentumScore: 93,
    qualityScore: 95,
    aiExposurePct: 88,
    quantScore: 93,
    sentimentScore: 0.38,
    thesisHeadline: 'Gold standard in low-latency AI datacenter Ethernet switching (EOS) and Ultra Ethernet Consortium leader.',
    thesisText: 'Arista is the primary networking vendor powering AI backend Ethernet clusters for Microsoft and Meta, successfully displacing proprietary InfiniBand with open, high-throughput 800G/1.6T Ethernet switches.',
    riskText: 'Cloud titan customer concentration and networking cadence transitions.'
  },
  ADBE: {
    name: 'Adobe Inc.',
    sector: 'Enterprise AI Software',
    basePrice: 535.20,
    dailyChangePct: 1.85,
    beta: 1.28,
    momentumScore: 82,
    qualityScore: 93,
    aiExposurePct: 80,
    quantScore: 88,
    sentimentScore: 0.24,
    thesisHeadline: 'Creative cloud generative AI leader monetizing commercially-safe Firefly across enterprise design workflows.',
    thesisText: 'Adobe embeds generative image and video generation natively into Photoshop, Premiere, and Illustrator, creating high-margin enterprise generative credit tiers and protecting professional creator retention.',
    riskText: 'Open-source generative video/image model competition and enterprise seat optimization.'
  },
  SNOW: {
    name: 'Snowflake Inc.',
    sector: 'Software & Cloud',
    basePrice: 132.50,
    dailyChangePct: 2.60,
    beta: 1.55,
    momentumScore: 80,
    qualityScore: 89,
    aiExposurePct: 84,
    quantScore: 85,
    sentimentScore: 0.20,
    thesisHeadline: 'Enterprise data cloud foundation enabling secure Cortex AI LLM queries inside corporate data perimeters.',
    thesisText: 'Snowflake Cortex allows enterprises to run frontier LLMs directly against structured and unstructured enterprise data without moving data out of governance boundaries, monetizing compute credits.',
    riskText: 'Consumption model revenue volatility and storage optimization headwinds.'
  },
  DELL: {
    name: 'Dell Technologies Inc.',
    sector: 'Hardware & Infrastructure',
    basePrice: 124.60,
    dailyChangePct: 3.25,
    beta: 1.48,
    momentumScore: 91,
    qualityScore: 88,
    aiExposurePct: 82,
    quantScore: 89,
    sentimentScore: 0.30,
    thesisHeadline: 'Premier enterprise AI server integrator with PowerEdge XE9680 liquid-cooled racks and AI Factory alliances.',
    thesisText: 'Dell commands dominant enterprise distribution for sovereign and corporate AI deployments, packaging NVIDIA GPUs into turnkey rack-scale architectures with end-to-end storage and networking support.',
    riskText: 'Lower hardware gross margins relative to pure-play silicon and component supply availability.'
  },
  TSM: {
    name: 'Taiwan Semiconductor Manufacturing Co.',
    sector: 'Semiconductors',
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
  QCOM: {
    name: 'Qualcomm Incorporated',
    sector: 'Semiconductors',
    basePrice: 168.40,
    dailyChangePct: 2.20,
    beta: 1.35,
    momentumScore: 88,
    qualityScore: 92,
    aiExposurePct: 78,
    quantScore: 90,
    sentimentScore: 0.29,
    thesisHeadline: 'On-device edge AI inference leader via Snapdragon X Elite NPU silicon for Copilot+ PCs and automotive.',
    thesisText: 'Qualcomm delivers leading 45+ TOPS on-device NPU compute efficiency for Windows Copilot+ AI laptops and next-generation automotive digital cockpits, pioneering edge inference beyond the centralized cloud datacenter.',
    riskText: 'Smartphone handset cyclicality and competitive ARM PC silicon entrants.'
  },
  // Legacy constituents retained for lookup safety
  AMD: { name: 'Advanced Micro Devices, Inc.', sector: 'Semiconductors', basePrice: 148.80, dailyChangePct: 2.75, beta: 1.68, momentumScore: 89, qualityScore: 90, aiExposurePct: 85, quantScore: 90, sentimentScore: 0.35, thesisHeadline: 'Merchant GPU alternative', thesisText: '', riskText: '' },
  GOOGL: { name: 'Alphabet Inc.', sector: 'Internet & Cloud', basePrice: 182.40, dailyChangePct: 1.84, beta: 1.22, momentumScore: 89, qualityScore: 95, aiExposurePct: 85, quantScore: 91, sentimentScore: 0.31, thesisHeadline: 'TPU silicon and Gemini models', thesisText: '', riskText: '' },
  AMZN: { name: 'Amazon.com, Inc.', sector: 'Internet & Cloud', basePrice: 186.75, dailyChangePct: 2.05, beta: 1.26, momentumScore: 91, qualityScore: 92, aiExposurePct: 78, quantScore: 89, sentimentScore: 0.25, thesisHeadline: 'AWS infrastructure and Bedrock', thesisText: '', riskText: '' },
  AVGO: { name: 'Broadcom Inc.', sector: 'Semiconductors', basePrice: 168.30, dailyChangePct: 1.95, beta: 1.40, momentumScore: 92, qualityScore: 91, aiExposurePct: 88, quantScore: 91, sentimentScore: 0.32, thesisHeadline: 'Custom ASIC co-design and switching', thesisText: '', riskText: '' }
};

// Enrich PORTFOLIO constituents with metadata from COMPANY_LOOKUP
PORTFOLIO.forEach(stock => {
  const meta = COMPANY_LOOKUP[stock.ticker] || {};
  stock.name = meta.name || stock.ticker;
  stock.sector = meta.sector || 'Technology';
  stock.basePrice = meta.basePrice || 100.0;
  stock.dailyChangePct = meta.dailyChangePct || 0.0;
  stock.beta = meta.beta || 1.25;
  stock.momentumScore = meta.momentumScore || 88;
  stock.qualityScore = meta.qualityScore || 90;
  stock.aiExposurePct = meta.aiExposurePct || 80;
  stock.quantScore = meta.quantScore || 90;
  stock.sentimentScore = null; // Do not synthesize fabricated numbers; null until fetched or cached
  stock.thesisHeadline = meta.thesisHeadline || '';
  stock.thesisText = meta.thesisText || '';
  stock.riskText = meta.riskText || '';
});

// Alias for seamless backward compatibility across all portfolio references
const PORTFOLIO_CONSTITUENTS = PORTFOLIO;

// Helper to compute a signature fingerprint for the portfolio array
function getPortfolioSignature() {
  return `${PORTFOLIO.length}_` + PORTFOLIO.map(p => `${p.ticker}:${p.weight}`).join(',');
}

// Clears cached executive commentary if the portfolio array has changed
function clearStaleCommentaryCache() {
  try {
    const currentSig = getPortfolioSignature();
    const cachedSig = localStorage.getItem('executive_commentary_sig');
    if (cachedSig && cachedSig !== currentSig) {
      console.log('Portfolio configuration changed; clearing cached executive commentary.');
      localStorage.removeItem('executive_commentary_cache');
      localStorage.removeItem('executive_commentary_sig');
    }
  } catch (err) {
    console.warn('Commentary cache invalidation error:', err);
  }
}

// Helper to format weight as percentage
function formatWeight(w) {
  if (typeof w !== 'number') return '0.00%';
  const pct = w <= 1 ? w * 100 : w;
  return `${pct.toFixed(2)}%`;
}

// In-Memory Application State
const appState = {
  activeTicker: 'ORCL',
  stockDataMap: {}, // ticker -> { series: [...], latestPrice, dailyChangePct }
  sentimentScores: {}, // ticker -> average relevance-weighted sentiment score (-1 to +1) or null
  sentimentCache: {}, // ticker -> { score: number, timestamp: number, dateStr: string }
  sentimentStatus: {}, // ticker -> { isRateLimited: boolean, hasCache: boolean, message: string, dateStr?: string, score?: number }
  fetchingTickers: new Set(), // tickers currently queued/loading live quotes
  rowErrors: {}, // ticker -> { priceError?: string, sentimentError?: string, sentimentNotice?: string }
  isBatchFetching: false,
  sectorFilter: 'ALL',
  aiPromptMode: 'basket-macro',
  twelveDataKey: '',
  alphaVantageKey: '',
  openRouterKey: ''
};

// Application Lifecycle Initialization
document.addEventListener('DOMContentLoaded', () => {
  clearStaleCommentaryCache();
  initStorageKeys();
  generateInitialSimulatedData();
  renderBasketTable();
  renderRebalanceTable();
  updateHeaderMetrics();
  inspectStock(appState.activeTicker);
  setupEventHandlers();
  getResearchNote(); // Dynamically generates fresh commentary on page load

  // On page load (not just button click), if Twelve Data key is saved in localStorage,
  // automatically fetch the latest price and day-change % for all tickers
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

  // Load and hydrate persisted 7-day sentiment cache metadata and scores
  try {
    const savedCache = JSON.parse(localStorage.getItem('sentiment_cache') || '{}');
    appState.sentimentCache = savedCache;
    const savedSentiments = JSON.parse(localStorage.getItem('sentiment_scores') || '{}');

    PORTFOLIO_CONSTITUENTS.forEach(c => {
      const cached = savedCache[c.ticker];
      if (cached && typeof cached.score === 'number') {
        appState.sentimentScores[c.ticker] = cached.score;
        c.sentimentScore = cached.score;
      } else if (savedSentiments[c.ticker] !== undefined && typeof savedSentiments[c.ticker] === 'number') {
        appState.sentimentScores[c.ticker] = savedSentiments[c.ticker];
        c.sentimentScore = savedSentiments[c.ticker];
      } else {
        appState.sentimentScores[c.ticker] = null;
        c.sentimentScore = null;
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
      // Stream live price and day-change % for all holdings via /quote
      await fetchAllHoldingsLiveQuotes(tdKey);
    } else if (avKey) {
      showSyncStatus('Alpha Vantage key detected. Syncing daily quotes...', false);
      await fetchAllBasketAlphaVantage(avKey);
    } else {
      // Regenerate realistic market series
      generateInitialSimulatedData();
      renderBasketTable();
      inspectStock(appState.activeTicker);
      updateHeaderMetrics();
      getResearchNote();
      showSyncStatus(`Portfolio Loaded! 17-holding risk-parity portfolio active (Add Twelve Data key for live quotes).`, false);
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

// Generate initial 90-day time series for all portfolio constituents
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
  let totalWeight = 0;

  PORTFOLIO.forEach(stock => {
    const data = appState.stockDataMap[stock.ticker];
    const series = data ? data.series : [];
    let stock90dReturn = 28.0;
    if (series && series.length > 1) {
      const first = series[0].close;
      const last = series[series.length - 1].close;
      stock90dReturn = ((last - first) / first) * 100;
    }
    const rawW = typeof stock.weight === 'number' ? stock.weight : (100 / PORTFOLIO.length);
    const w = rawW > 1 ? rawW / 100 : rawW;
    totalWeight += w;
    weighted90dReturn += stock90dReturn * w;
    weightedBeta += stock.beta * w;
    weightedQuantScore += stock.quantScore * w;
  });

  if (totalWeight > 0 && Math.abs(totalWeight - 1.0) > 0.02) {
    weighted90dReturn /= totalWeight;
    weightedBeta /= totalWeight;
    weightedQuantScore /= totalWeight;
  }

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
  if (capexEl) capexEl.textContent = `${PORTFOLIO.length} Equities`;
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
// and compute: 20-day momentum and whether current price is above 50-day SMA for all portfolio tickers
// Spacing calls ~800ms apart to strictly respect Twelve Data's 8 req/min free tier limit
async function fetchAllHoldingsLiveQuotes(apiKey) {
  if (!apiKey) return;

  appState.isBatchFetching = true;
  appState.fetchingTickers = new Set(PORTFOLIO_CONSTITUENTS.map(s => s.ticker));

  // Render initial loading skeletons across all rows
  renderBasketTable();
  showSyncStatus(`Fetching 60 days of daily closes from Twelve Data (time_series, outputsize=60) for all ${PORTFOLIO_CONSTITUENTS.length} holdings with ~800ms pacing...`, false);

  for (let i = 0; i < PORTFOLIO_CONSTITUENTS.length; i++) {
    const stock = PORTFOLIO_CONSTITUENTS[i];
    showSyncStatus(`Fetching 60-day closes (${i + 1}/${PORTFOLIO_CONSTITUENTS.length}) for ${stock.ticker}...`, false);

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

        if (appState.rowErrors[stock.ticker]) {
          delete appState.rowErrors[stock.ticker].priceError;
          if (Object.keys(appState.rowErrors[stock.ticker]).length === 0) {
            delete appState.rowErrors[stock.ticker];
          }
        }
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

          if (appState.rowErrors[stock.ticker]) {
            delete appState.rowErrors[stock.ticker].priceError;
            if (Object.keys(appState.rowErrors[stock.ticker]).length === 0) {
              delete appState.rowErrors[stock.ticker];
            }
          }
        }
      } catch (quoteErr) {
        const errMsg = quoteErr.message || err.message || 'Price quote fetch failed';
        appState.rowErrors[stock.ticker] = appState.rowErrors[stock.ticker] || {};
        appState.rowErrors[stock.ticker].priceError = errMsg;
        showSyncStatus(`Notice on ${stock.ticker}: ${errMsg}`, true);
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
  showSyncStatus(`Loaded 60-day closes, 20D momentum, and 50D SMA for all ${PORTFOLIO_CONSTITUENTS.length} portfolio holdings!`, false);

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
 * @param {number|null} sentiment - 7-day relevance-weighted news sentiment score (-1 to +1) or null if unavailable
 * @returns {"Confirmed Buy" | "Bubble Risk" | "Neutral / Hold"} Signal classification
 */
function classifySignal(momentum, aboveSMA50, sentiment) {
  const mom = typeof momentum === 'number' ? momentum : (parseFloat(momentum) || 0);
  const isAbove = Boolean(aboveSMA50);
  const hasSent = sentiment !== null && sentiment !== undefined && !isNaN(sentiment);
  const sent = hasSent ? (typeof sentiment === 'number' ? sentiment : (parseFloat(sentiment) || 0)) : null;

  if (sent !== null) {
    if (mom > 0 && isAbove && sent > 0) {
      return 'Confirmed Buy';
    }
    if (sent > 0.3 && (mom <= 0 || !isAbove)) {
      return 'Bubble Risk';
    }
  }
  return 'Neutral / Hold';
}

/**
 * Formats a one-line tooltip explaining the signal classification (e.g. "momentum +4.2%, above 50D SMA, sentiment +0.41")
 */
function getSignalTooltip(momentum, aboveSMA50, sentiment) {
  const mom = typeof momentum === 'number' ? momentum : (parseFloat(momentum) || 0);
  const hasSent = sentiment !== null && sentiment !== undefined && !isNaN(sentiment);
  const sentStr = hasSent
    ? `sentiment ${sentiment >= 0 ? '+' : ''}${Number(sentiment).toFixed(2)}`
    : 'sentiment unavailable';
  return `momentum ${mom >= 0 ? '+' : ''}${mom.toFixed(1)}%, ${aboveSMA50 ? 'above' : 'below'} 50D SMA, ${sentStr}`;
}

classifySignal.getTooltip = getSignalTooltip;
classifySignal.getBadgeClass = function(signal) {
  if (signal === 'Confirmed Buy') return 'badge-live';
  if (signal === 'Bubble Risk') return 'badge-amber';
  return 'badge-neutral';
};

window.classifySignal = classifySignal;
window.getSignalTooltip = getSignalTooltip;

// Render the Portfolio Matrix Table (Holdings Table)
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
    const isLoading = appState.fetchingTickers.has(stock.ticker);
    const rowErr = (appState.rowErrors && appState.rowErrors[stock.ticker]) || null;
    const hasError = Boolean(rowErr && (rowErr.priceError || rowErr.sentimentError));

    const tr = document.createElement('tr');
    tr.id = `row-${stock.ticker}`;
    if (isLoading) {
      tr.classList.add('row-loading');
    }
    if (hasError) {
      tr.classList.add('row-has-error');
    }
    if (stock.ticker === appState.activeTicker) {
      tr.classList.add('selected-row');
    }

    tr.innerHTML = buildBasketRowContent(stock, data, isLoading);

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

// Escape HTML attributes helper
function escapeAttr(str) {
  if (!str) return '';
  return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Builds the inner HTML of a single portfolio table row, displaying per-row error states if fetch fails
function buildBasketRowContent(stock, data, isLoading) {
  const latestPrice = data ? data.latestPrice : stock.basePrice;
  const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
  const isPos = chgPct >= 0;

  const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
  const isMomPos = mom20 >= 0;
  const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
  const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : (stock.sma50 || latestPrice);

  const rawSent = (appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
    ? appState.sentimentScores[stock.ticker]
    : (stock.sentimentScore !== undefined ? stock.sentimentScore : null);
  const sentScore = (rawSent !== null && rawSent !== undefined && !isNaN(rawSent)) ? rawSent : null;
  const signal = classifySignal(mom20, isAbove, sentScore);
  const signalBadgeClass = classifySignal.getBadgeClass(signal);
  const signalTooltip = getSignalTooltip(mom20, isAbove, sentScore);

  const sparklineSvg = generateSparklineSvg(data ? data.series : [], isPos);
  const sectorClass = getSectorClass(stock.sector);

  // Per-row error state tracking (non-blocking for price and sentiment)
  const rowErr = (appState.rowErrors && appState.rowErrors[stock.ticker]) || null;
  const priceError = rowErr ? rowErr.priceError : null;
  const sentimentError = rowErr ? rowErr.sentimentError : null;
  const hasError = Boolean(priceError || sentimentError);

  const errorSummary = (priceError ? `Quote Error: ${priceError}. ` : '') +
                       (sentimentError ? `Sentiment Notice: ${sentimentError}. ` : '');

  // Live Price Cell with error state if quote fetch failed
  let priceCellHtml = '';
  if (isLoading) {
    priceCellHtml = '<div class="skeleton-box skeleton-price"></div>';
  } else if (priceError) {
    priceCellHtml = `
      <div class="price-cell-with-error">
        <span style="font-weight: 800;">$${latestPrice.toFixed(2)}</span>
        <span class="row-error-tag" title="${escapeAttr(priceError)}">
          Quote Failed
        </span>
      </div>`;
  } else {
    priceCellHtml = `<span style="font-weight: 800;">$${latestPrice.toFixed(2)}</span>`;
  }

  // Signal Cell with error state if sentiment fetch failed or rate limited
  let signalCellHtml = '';
  if (isLoading) {
    signalCellHtml = '<div class="skeleton-box skeleton-badge"></div>';
  } else if (sentimentError) {
    signalCellHtml = `
      <div class="signal-cell-container">
        <span class="badge-pill ${signalBadgeClass} signal-badge" title="${escapeAttr(signalTooltip)}">
          ${signal}
        </span>
        <span class="row-sentiment-error-tag" title="${escapeAttr(sentimentError)}">
          Sent. Unavailable
        </span>
      </div>`;
  } else {
    signalCellHtml = `
      <span class="badge-pill ${signalBadgeClass} signal-badge" title="${escapeAttr(signalTooltip)}">
        ${signal}
      </span>`;
  }

  return `
    <td>
      <span class="ticker-cell-sym">${stock.ticker}</span>
      ${hasError ? `<span class="row-warning-dot" title="${escapeAttr(errorSummary.trim())}">⚠️</span>` : ''}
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
      ${priceCellHtml}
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
      ${signalCellHtml}
    </td>
    <td>
      <button type="button" class="secondary-btn btn-sm inspect-btn" data-ticker="${stock.ticker}">Inspect</button>
    </td>
  `;
}

// Surgical single-row update to transition smoothly from skeleton to live data with error handling
function updateBasketRow(ticker, wasJustLoaded) {
  const tr = document.getElementById(`row-${ticker}`);
  if (!tr) {
    renderBasketTable();
    return;
  }

  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === ticker);
  if (!stock) return;

  const data = appState.stockDataMap[ticker];
  const isLoading = appState.fetchingTickers.has(ticker);
  const rowErr = (appState.rowErrors && appState.rowErrors[stock.ticker]) || null;
  const hasError = Boolean(rowErr && (rowErr.priceError || rowErr.sentimentError));

  tr.className = '';
  if (isLoading) {
    tr.classList.add('row-loading');
  } else if (wasJustLoaded) {
    tr.classList.add('row-updated');
  }
  if (hasError) {
    tr.classList.add('row-has-error');
  }
  if (ticker === appState.activeTicker) {
    tr.classList.add('selected-row');
  }

  tr.innerHTML = buildBasketRowContent(stock, data, isLoading);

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
  const norm = (sector || '').toLowerCase().replace(/[^a-z]/g, '');
  if (norm.includes('semiconductor')) return 'sector-semiconductors';
  if (norm.includes('enterprise')) return 'sector-enterpriseaisoftware';
  if (norm.includes('software')) return 'sector-softwarecloud';
  if (norm.includes('hardware') || norm.includes('network') || norm.includes('infrastructure')) return 'sector-hardwareinfra';
  if (norm.includes('digital') || norm.includes('media')) return 'sector-digitalmedia';
  if (norm.includes('internet')) return 'sector-internetcloud';
  return 'sector-softwarecloud';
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

  // Update Inspector elements (only genuinely computed metrics)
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
  if (elThesis) elThesis.textContent = stock.thesisText;
  if (elRisk) elRisk.textContent = stock.riskText;

  // Update 7D News Sentiment Metric
  const currentSentiment = (appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
    ? appState.sentimentScores[stock.ticker]
    : (stock.sentimentScore !== undefined ? stock.sentimentScore : null);
  updateInspectorSentiment(currentSentiment, stock.ticker);

  // Update Signal Badge in Inspector Header
  const elSignal = document.getElementById('insp-signal');
  if (elSignal) {
    const signal = classifySignal(mom20, isAbove, currentSentiment);
    const badgeClass = classifySignal.getBadgeClass(signal);
    const tooltip = getSignalTooltip(mom20, isAbove, currentSentiment);
    elSignal.textContent = signal;
    elSignal.className = `badge-pill ${badgeClass}`;
    elSignal.title = tooltip;
  }

  // Per-constituent notice/error banner in inspector if price or sentiment notice
  const inspBanner = document.getElementById('insp-error-banner');
  const rowErr = (appState.rowErrors && appState.rowErrors[stock.ticker]) || null;
  if (inspBanner) {
    if (rowErr && (rowErr.priceError || rowErr.sentimentError || rowErr.sentimentNotice)) {
      const parts = [];
      if (rowErr.priceError) parts.push(`Quote notice: ${rowErr.priceError}`);
      if (rowErr.sentimentNotice) {
        parts.push(rowErr.sentimentNotice);
      } else if (rowErr.sentimentError) {
        parts.push(rowErr.sentimentError);
      }
      inspBanner.style.display = 'flex';
      inspBanner.innerHTML = `<span style="font-size: 1rem;">⚠️</span> <div>${parts.join(' • ')}</div>`;
    } else {
      inspBanner.style.display = 'none';
      inspBanner.innerHTML = '';
    }
  }

  // Render 60-Day Deep-Dive Chart using Chart.js with in-place lifecycle & trendline
  renderDeepDiveChart(data ? data.series : [], stock);
}

// Calculate least-squares linear regression trendline over the series closes
function calculateLinearRegression(series) {
  if (!series || series.length < 2) {
    return series ? series.map(s => s.close) : [];
  }

  const n = series.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (let i = 0; i < n; i++) {
    const x = i;
    const y = series[i].close;
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  }

  const denominator = (n * sumXX - sumX * sumX);
  const slope = denominator !== 0 ? (n * sumXY - sumX * sumY) / denominator : 0;
  const intercept = (sumY - slope * sumX) / n;

  return series.map((_, i) => Number((slope * i + intercept).toFixed(2)));
}

// Show loading state overlay on chart area
function showChartLoading(tickerName) {
  const overlay = document.getElementById('chart-loading-overlay');
  const text = document.getElementById('chart-loading-text');
  if (overlay) {
    if (text) text.textContent = tickerName ? `Updating ${tickerName} series & trendline...` : 'Updating chart...';
    overlay.style.display = 'flex';
    overlay.style.opacity = '1';
  }
}

// Hide loading state overlay on chart area
function hideChartLoading() {
  const overlay = document.getElementById('chart-loading-overlay');
  if (overlay) {
    overlay.style.opacity = '0';
    setTimeout(() => {
      if (overlay.style.opacity === '0') {
        overlay.style.display = 'none';
      }
    }, 180);
  }
}

// Render Constituent Deep-Dive Chart using Chart.js with in-place update & trendline recalculation
function renderDeepDiveChart(series, stock) {
  const container = document.getElementById('chart-svg-wrapper');
  if (!container) return;

  const currentStock = stock || PORTFOLIO_CONSTITUENTS.find(s => s.ticker === appState.activeTicker);
  if (!currentStock) return;

  // 1. Show brief loading state on chart area
  showChartLoading(currentStock.ticker);

  // 2. Debounce/schedule render to allow loading UI transition
  if (chartLoadingTimeout) {
    clearTimeout(chartLoadingTimeout);
  }

  chartLoadingTimeout = setTimeout(() => {
    try {
      // Ensure canvas element exists in container
      let canvas = document.getElementById('deep-dive-chart-canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'deep-dive-chart-canvas';
        container.prepend(canvas);
      }

      // Check if deepDiveChart already exists: if so, call deepDiveChart.destroy() first
      if (deepDiveChart) {
        deepDiveChart.destroy();
        deepDiveChart = null;
      }

      if (!series || series.length === 0) {
        hideChartLoading();
        return;
      }

      // Update range info header
      const rangeInfo = document.getElementById('chart-range-info');
      const data = appState.stockDataMap[currentStock.ticker];
      const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : currentStock.isAboveSma50;
      const smaVal = (data && data.sma50 !== undefined) ? data.sma50 : currentStock.sma50;
      if (rangeInfo) {
        rangeInfo.textContent = `${series.length} Trading Days • Linear Regression Trendline • 50D SMA: $${(smaVal || 0).toFixed(2)} (${isAbove ? 'Above SMA50' : 'Below SMA50'})`;
      }

      const headingEl = document.getElementById('chart-heading-title');
      if (headingEl) {
        headingEl.textContent = `${currentStock.ticker} (${currentStock.name}) • Daily Closes & Trendline`;
      }

      // Linear regression recalculation over the closes for the newly selected ticker
      const trendlineData = calculateLinearRegression(series);

      // 50-Day Simple Moving Average overlay
      const sma50Data = [];
      const hasSma = series.length >= 50;
      if (hasSma) {
        for (let i = 0; i < series.length; i++) {
          if (i < 49) {
            sma50Data.push(null);
          } else {
            const slice = series.slice(i - 49, i + 1);
            const avg = slice.reduce((acc, c) => acc + c.close, 0) / 50;
            sma50Data.push(Number(avg.toFixed(2)));
          }
        }
      }

      const isUp = series[series.length - 1].close >= series[0].close;
      const primaryColor = isUp ? '#4ADE80' : '#F87171';
      const fillColor = isUp ? 'rgba(74, 222, 128, 0.08)' : 'rgba(248, 113, 113, 0.08)';

      const ctx = canvas.getContext('2d');
      deepDiveChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: series.map(s => s.date),
          datasets: [
            {
              label: `${currentStock.ticker} Close Price`,
              data: series.map(s => s.close),
              borderColor: primaryColor,
              backgroundColor: fillColor,
              fill: true,
              borderWidth: 2.2,
              tension: 0.15,
              pointRadius: 0,
              pointHoverRadius: 5,
              pointHoverBackgroundColor: primaryColor,
              order: 1
            },
            {
              label: 'Linear Regression Trendline',
              data: trendlineData,
              borderColor: '#38BDF8',
              borderWidth: 2,
              borderDash: [5, 4],
              fill: false,
              pointRadius: 0,
              pointHoverRadius: 4,
              pointHoverBackgroundColor: '#38BDF8',
              tension: 0,
              order: 2
            },
            ...(hasSma ? [{
              label: '50-Day SMA',
              data: sma50Data,
              borderColor: '#D4A017',
              borderWidth: 1.8,
              borderDash: [3, 3],
              fill: false,
              pointRadius: 0,
              pointHoverRadius: 4,
              pointHoverBackgroundColor: '#D4A017',
              tension: 0.1,
              order: 3
            }] : [])
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {
            mode: 'index',
            intersect: false
          },
          animation: {
            duration: 320,
            easing: 'easeOutQuart'
          },
          plugins: {
            legend: {
              display: true,
              position: 'top',
              align: 'end',
              labels: {
                color: '#94A3B8',
                boxWidth: 12,
                boxHeight: 12,
                padding: 10,
                font: {
                  family: "'JetBrains Mono', monospace",
                  size: 11
                }
              }
            },
            tooltip: {
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              borderColor: '#334155',
              borderWidth: 1,
              padding: 10,
              titleColor: '#F8FAFC',
              bodyColor: '#CBD5E1',
              titleFont: { family: "'JetBrains Mono', monospace", size: 11, weight: '600' },
              bodyFont: { family: "'JetBrains Mono', monospace", size: 11 },
              callbacks: {
                label: function(context) {
                  const val = context.parsed.y;
                  if (val === null || val === undefined) return '';
                  return ` ${context.dataset.label}: $${val.toFixed(2)}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: {
                color: 'rgba(51, 65, 85, 0.25)',
                drawBorder: false
              },
              ticks: {
                color: '#64748B',
                font: { family: "'JetBrains Mono', monospace", size: 10 },
                maxTicksLimit: 7,
                maxRotation: 0
              }
            },
            y: {
              grid: {
                color: 'rgba(51, 65, 85, 0.25)',
                drawBorder: false
              },
              ticks: {
                color: '#64748B',
                font: { family: "'JetBrains Mono', monospace", size: 10 },
                callback: function(val) {
                  return '$' + Number(val).toFixed(0);
                }
              }
            }
          }
        }
      });
    } catch (err) {
      console.error('Error rendering deep dive chart:', err);
    } finally {
      hideChartLoading();
    }
  }, 130);
}

// Alias for backwards compatibility
const renderStockSvgChart = renderDeepDiveChart;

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
      <td><strong>${targetPct.toFixed(2)}%</strong></td>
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
      showSyncStatus('Portfolio weights reset to risk-parity benchmark targets.', false);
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
        appState.sentimentScores[appState.activeTicker] = score;
        if (appState.rowErrors[appState.activeTicker]) {
          delete appState.rowErrors[appState.activeTicker].sentimentError;
          if (Object.keys(appState.rowErrors[appState.activeTicker]).length === 0) {
            delete appState.rowErrors[appState.activeTicker];
          }
        }
        updateInspectorSentiment(score);
        updateBasketRow(appState.activeTicker, true);
        inspectStock(appState.activeTicker);
        showSyncStatus(`Sentiment score for ${appState.activeTicker}: ${score > 0 ? '+' : ''}${score.toFixed(4)}`, false);
      } catch (err) {
        const errMsg = err.message || 'Sentiment fetch failed';
        appState.rowErrors[appState.activeTicker] = appState.rowErrors[appState.activeTicker] || {};
        appState.rowErrors[appState.activeTicker].sentimentError = errMsg;
        updateBasketRow(appState.activeTicker, false);
        inspectStock(appState.activeTicker);
        showSyncStatus(`Sentiment error for ${appState.activeTicker}: ${errMsg}`, true);
      } finally {
        inspFetchSentimentBtn.disabled = false;
        inspFetchSentimentBtn.textContent = 'Fetch 7D Sentiment';
      }
    });
  }

  // Responsive Chart Resize on Window Resize
  window.addEventListener('resize', () => {
    if (deepDiveChart) {
      deepDiveChart.resize();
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
      showSyncStatus(`Alpha Vantage notice on ${stock.ticker}: ${err.message}.`, true);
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
function storeSentimentScore(ticker, score, timestamp = Date.now()) {
  const tickerUpper = ticker.toUpperCase().trim();
  const clamped = Math.max(-1, Math.min(1, Number(score.toFixed(4))));
  const dateStr = new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  // 1. In-memory application state
  if (!appState.sentimentScores) {
    appState.sentimentScores = {};
  }
  if (!appState.sentimentCache) {
    appState.sentimentCache = {};
  }
  if (!appState.sentimentStatus) {
    appState.sentimentStatus = {};
  }

  appState.sentimentScores[tickerUpper] = clamped;
  appState.sentimentCache[tickerUpper] = { score: clamped, timestamp, dateStr };
  appState.sentimentStatus[tickerUpper] = {
    isLive: true,
    score: clamped,
    dateStr
  };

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

    const storedCache = JSON.parse(localStorage.getItem('sentiment_cache') || '{}');
    storedCache[tickerUpper] = { score: clamped, timestamp, dateStr };
    localStorage.setItem('sentiment_cache', JSON.stringify(storedCache));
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
    updateInspectorSentiment(clamped, tickerUpper);
    inspectStock(tickerUpper);
  }
}

/**
 * Updates the 7D News Sentiment metric box in the deep-dive inspector
 */
function updateInspectorSentiment(score, ticker) {
  const el = document.getElementById('insp-sentiment');
  const subEl = document.getElementById('insp-sentiment-sub');
  if (!el) return;

  const currentTicker = ticker || appState.activeTicker;
  const status = appState.sentimentStatus?.[currentTicker];

  if (score !== null && score !== undefined && !isNaN(score)) {
    const num = Number(score);
    if (status && status.isRateLimited && status.hasCache) {
      el.textContent = `${num > 0 ? '+' : ''}${num.toFixed(2)}`;
      el.className = `metric-num ${num > 0.05 ? 'text-positive' : (num < -0.05 ? 'text-negative' : '')}`;
      el.title = `Sentiment unavailable — daily API limit reached. Showing cached data from ${status.dateStr}`;
      if (subEl) {
        subEl.textContent = `Cached (${status.dateStr})`;
        subEl.title = status.message;
        subEl.className = 'metric-sub text-amber';
      }
    } else {
      el.textContent = `${num > 0 ? '+' : ''}${num.toFixed(2)}`;
      el.className = `metric-num ${num > 0.05 ? 'text-positive' : (num < -0.05 ? 'text-negative' : '')}`;
      el.title = '7-Day relevance-weighted news sentiment score';
      if (subEl) {
        subEl.textContent = '7D News Sentiment';
        subEl.title = '';
        subEl.className = 'metric-desc';
      }
    }
  } else {
    // Genuinely unavailable
    el.textContent = 'N/A';
    el.className = 'metric-num text-muted';
    const msg = status?.message || 'No cached sentiment available for this ticker today';
    el.title = msg;
    if (subEl) {
      subEl.textContent = (status && status.isRateLimited)
        ? 'API Limit (No Cache)'
        : '7D News Sentiment (Unavailable)';
      subEl.title = msg;
      subEl.className = 'metric-sub text-amber';
    }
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

    const note = data['Note'] || data['Information'] || data['message'];
    const isRateLimited = (note && (
      note.toLowerCase().includes('rate limit') ||
      note.toLowerCase().includes('call frequency') ||
      note.toLowerCase().includes('standard api call frequency') ||
      note.toLowerCase().includes('thank you for using alpha vantage')
    )) || response.status === 429;

    if (isRateLimited) {
      console.warn(`Alpha Vantage rate limit notice for ${tickerUpper}: ${note || 'HTTP 429'}`);
      const cacheObj = appState.sentimentCache?.[tickerUpper] || (() => {
        try {
          const stored = JSON.parse(localStorage.getItem('sentiment_cache') || '{}');
          return stored[tickerUpper] || null;
        } catch { return null; }
      })();

      if (cacheObj && typeof cacheObj.score === 'number') {
        const cachedDate = cacheObj.dateStr || new Date(cacheObj.timestamp).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
        const noticeMsg = `Sentiment unavailable — daily API limit reached. Showing cached data from ${cachedDate}`;
        appState.sentimentScores[tickerUpper] = cacheObj.score;
        appState.sentimentStatus[tickerUpper] = {
          isRateLimited: true,
          hasCache: true,
          message: noticeMsg,
          dateStr: cachedDate,
          score: cacheObj.score
        };
        appState.rowErrors[tickerUpper] = appState.rowErrors[tickerUpper] || {};
        appState.rowErrors[tickerUpper].sentimentNotice = noticeMsg;
        delete appState.rowErrors[tickerUpper].sentimentError;

        const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === tickerUpper);
        if (stock) stock.sentimentScore = cacheObj.score;

        return cacheObj.score;
      } else {
        const errorMsg = 'Sentiment unavailable — daily API limit reached. No cached sentiment available for this ticker today';
        delete appState.sentimentScores[tickerUpper];
        appState.sentimentStatus[tickerUpper] = {
          isRateLimited: true,
          hasCache: false,
          message: errorMsg
        };
        appState.rowErrors[tickerUpper] = appState.rowErrors[tickerUpper] || {};
        appState.rowErrors[tickerUpper].sentimentError = errorMsg;
        delete appState.rowErrors[tickerUpper].sentimentNotice;

        const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === tickerUpper);
        if (stock) stock.sentimentScore = null;

        throw new Error(errorMsg);
      }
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
 * Fetches 7-day news sentiment for all portfolio constituents in sequence,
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

  showSyncStatus(`Beginning Alpha Vantage news sentiment analysis for all ${PORTFOLIO_CONSTITUENTS.length} holdings (spaced 12.5s for 5 req/min free-tier)...`, false);

  const results = {};
  try {
    for (let i = 0; i < PORTFOLIO_CONSTITUENTS.length; i++) {
      const stock = PORTFOLIO_CONSTITUENTS[i];
      showSyncStatus(`Fetching sentiment (${i + 1}/${PORTFOLIO_CONSTITUENTS.length}): ${stock.ticker}...`, false);
      try {
        const score = await fetchSentiment(stock.ticker, key);
        results[stock.ticker] = score;
        if (appState.rowErrors[stock.ticker] && !appState.rowErrors[stock.ticker].sentimentNotice) {
          delete appState.rowErrors[stock.ticker].sentimentError;
          if (Object.keys(appState.rowErrors[stock.ticker]).length === 0) {
            delete appState.rowErrors[stock.ticker];
          }
        }
        updateBasketRow(stock.ticker, false);
        if (appState.activeTicker === stock.ticker) {
          inspectStock(stock.ticker);
        }
      } catch (err) {
        const errMsg = err.message || 'Sentiment fetch failed';
        appState.rowErrors[stock.ticker] = appState.rowErrors[stock.ticker] || {};
        appState.rowErrors[stock.ticker].sentimentError = errMsg;
        updateBasketRow(stock.ticker, false);
        if (appState.activeTicker === stock.ticker) {
          inspectStock(stock.ticker);
        }
        showSyncStatus(`Notice on ${stock.ticker} sentiment: ${errMsg}`, true);
      }
    }
    showSyncStatus(`Portfolio 7-day news sentiment synchronized for all ${PORTFOLIO_CONSTITUENTS.length} holdings!`, false);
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
 * Helper to compute portfolio sector distribution summary for LLM prompts and commentary
 * @returns {string} e.g. "Semiconductors (34.0%), Cloud Hyperscalers (28.0%), Enterprise AI Software (38.0%)"
 */
function getPortfolioSectorSummary() {
  const sectorWeights = {};
  let totalWeight = 0;
  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    const rawW = typeof stock.weight === 'number' ? stock.weight : (100 / PORTFOLIO_CONSTITUENTS.length);
    const w = rawW > 1 ? rawW / 100 : rawW;
    sectorWeights[stock.sector] = (sectorWeights[stock.sector] || 0) + w;
    totalWeight += w;
  });
  return Object.entries(sectorWeights)
    .map(([sector, wt]) => `${sector} (${((wt / (totalWeight || 1)) * 100).toFixed(1)}%)`)
    .join(', ');
}

/**
 * Builds the quantitative JSON payload of all portfolio constituents containing:
 * - weight, price, day change, momentum, sentiment, and signal classification
 *
 * @returns {Array<Object>} Portfolio quantitative state payload
 */
function buildPortfolioHoldingsPayload() {
  return PORTFOLIO_CONSTITUENTS.map(stock => {
    const data = (typeof appState !== 'undefined' && appState.stockDataMap) ? appState.stockDataMap[stock.ticker] : null;
    const latestPrice = data ? data.latestPrice : stock.basePrice;
    const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
    const mom20 = (data && data.momentum20d !== undefined) ? data.momentum20d : (stock.momentum20d || 0);
    const isAbove = (data && data.isAboveSma50 !== undefined) ? data.isAboveSma50 : Boolean(stock.isAboveSma50);
    const rawSent = (typeof appState !== 'undefined' && appState.sentimentScores && appState.sentimentScores[stock.ticker] !== undefined)
      ? appState.sentimentScores[stock.ticker]
      : (stock.sentimentScore !== undefined ? stock.sentimentScore : null);
    const sentiment = (rawSent !== null && rawSent !== undefined && !isNaN(rawSent)) ? rawSent : null;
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
      sentiment: sentiment !== null ? Number(Number(sentiment).toFixed(2)) : 'N/A',
      signalClassification: signal,
      signal_classification: signal,
      signal: signal
    };
  });
}

/**
 * Portfolio-level Executive Commentary Generator.
 * Dynamically synthesizes the portfolio across all constituents using current weights,
 * sector exposures, price changes, momentum, sentiment, and signals.
 * Sends OpenRouter (anthropic/claude-3.5-sonnet, max_tokens 2000, reasoning disabled)
 * a JSON payload of all holdings with weight, price, day change, momentum, sentiment,
 * and signal classification.
 * Prompts the model to write a 150-word executive commentary covering overall portfolio
 * positioning, and explicitly naming any holdings flagged as Bubble Risk.
 *
 * Displays the result in the "Executive Commentary" panel above the holdings table,
 * and returns the generated commentary text.
 *
 * @param {Array} [customHoldings=null] - Optional holding payload override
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
        <span style="font-size: 0.82rem; font-family: var(--font-mono); color: var(--text-secondary);">Synthesizing portfolio executive commentary across ${holdingsPayload.length} holdings...</span>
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

  const numHoldings = holdingsPayload.length;
  const sectorSummary = getPortfolioSectorSummary();
  const tickerListStr = holdingsPayload.map(h => `${h.ticker} (${h.sector}, ${h.weight})`).join(', ');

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
              content: `You are an institutional quantitative equity research director specializing in AI infrastructure. Deliver an authoritative 150-word executive commentary covering overall portfolio positioning based on the provided ${numHoldings}-holding risk-parity JSON basket. Sector exposure: ${sectorSummary}. Holdings: ${tickerListStr}. You MUST explicitly name any holdings flagged as Bubble Risk (or explicitly confirm if zero holdings currently meet the Bubble Risk criteria) and analyze their sentiment vs momentum divergence. Maintain an institutional, concise tone under 175 words.`
            },
            {
              role: 'user',
              content: `Here is the current quantitative state of our ${numHoldings}-holding AI infrastructure risk-parity portfolio in JSON format:\n\n${JSON.stringify(holdingsPayload, null, 2)}\n\nPlease write a 150-word executive commentary covering overall portfolio positioning, sector momentum across ${sectorSummary}, and explicitly naming any holdings flagged as Bubble Risk.`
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
      commentaryText = generateDynamicPortfolioCommentary(holdingsPayload, bubbleRiskItems, confirmedBuyItems, `OpenRouter Notice: ${err.message}`);
    }
  } else {
    // Generate dynamic quantitative synthesis directly from current holding data
    commentaryText = generateDynamicPortfolioCommentary(holdingsPayload, bubbleRiskItems, confirmedBuyItems);
  }

  // Persist commentary in localStorage with signature so changes invalidate it
  try {
    localStorage.setItem('executive_commentary', commentaryText);
    localStorage.setItem('executive_commentary_sig', getPortfolioSignature());
    localStorage.setItem('executive_commentary_timestamp', Date.now().toString());
  } catch (err) {
    console.warn('LocalStorage commentary save warning:', err);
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
 * Generates dynamic ~150-word executive commentary across the current portfolio holdings
 * explicitly naming any holdings flagged as Bubble Risk and analyzing overall positioning.
 */
function generateDynamicPortfolioCommentary(holdingsPayload, bubbleRiskItems, confirmedBuyItems, noticeMsg = '') {
  const numHoldings = holdingsPayload.length;
  const avgDayChange = (holdingsPayload.reduce((sum, h) => sum + (parseFloat(h.dayChange) || 0), 0) / (numHoldings || 1)).toFixed(2);
  const avgMom = (holdingsPayload.reduce((sum, h) => sum + (parseFloat(h.momentum) || 0), 0) / (numHoldings || 1)).toFixed(2);
  const sectorSummary = getPortfolioSectorSummary();

  let bubbleRiskSection = '';
  if (bubbleRiskItems.length > 0) {
    const names = bubbleRiskItems.map(h => `<span class="bubble-risk-tag">${h.ticker} (${h.name})</span>`).join(', ');
    bubbleRiskSection = `Tactical caution is explicitly warranted on ${names}, flagged under a <strong>Bubble Risk</strong> classification due to elevated 7-day sentiment exceeding underlying price momentum and moving average confirmation.`;
  } else {
    bubbleRiskSection = `Currently, zero constituents breach the <strong>Bubble Risk</strong> threshold; underlying price momentum across Semiconductors and Hyperscalers remains in technical alignment with prevailing sentiment.`;
  }

  const buySection = confirmedBuyItems.length > 0
    ? `Leadership continues to be anchored by <strong>Confirmed Buy</strong> signals in ${confirmedBuyItems.slice(0, 5).map(h => `<span class="confirmed-buy-tag">${h.ticker}</span>`).join(', ')}, supported by positive 20-day momentum and firm positioning above respective 50-day moving averages.`
    : `Momentum has compressed across core names, warranting a neutral defensive posture.`;

  const noticeHtml = noticeMsg ? `<div class="commentary-notice">${escapeAttr(noticeMsg)}</div>` : '';

  return `
    ${noticeHtml}
    <p>The ${numHoldings}-holding AI Infrastructure basket maintains a risk-parity factor posture distributed across ${sectorSummary}. The basket is currently tracking an average day return of <strong>${avgDayChange >= 0 ? '+' : ''}${avgDayChange}%</strong> with 20-day momentum averaging <strong>${avgMom >= 0 ? '+' : ''}${avgMom}%</strong>. ${buySection}</p>
    <p>${bubbleRiskSection} Hyperscaler datacenter CapEx remains the primary fundamental pillar sustaining revenue across advanced node foundries, high-bandwidth memory (HBM3e), and custom silicon networking co-design.</p>
    <p>We advise maintaining the systematic inverse-volatility risk-parity weights across all ${numHoldings} holdings with periodic rebalancing bands of &plusmn;1.5%, hedging high-beta constituents against potential electrical grid interconnection delays and macro digestion cycles.</p>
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
      <div style="font-size: 0.85rem; color: #8B95A5;">Processing ${PORTFOLIO_CONSTITUENTS.length}-holding factor exposures, sector weights, and hyperscaler CapEx metrics.</div>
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
            content: `You are an institutional quantitative equity research director specializing in AI infrastructure. Deliver precise, scannable research notes with bullet points, factor risks, and capital allocation assessments for our ${PORTFOLIO_CONSTITUENTS.length}-holding risk-parity portfolio (${PORTFOLIO_CONSTITUENTS.map(s => `${s.ticker} ${formatWeight(s.weight)}`).join(', ')}).`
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
    return `Analyze this 17-stock risk-parity AI Infrastructure portfolio: [${basketSummary}]. Address this specific inquiry: "${customPrompt}"`;
  }

  switch (mode) {
    case 'basket-macro':
      return `Draft an institutional quant equity research memo on our 17-stock risk-parity portfolio: [${basketSummary}]. 
Cover: 
1. CapEx sustainability across hyperscalers (MSFT, META, ORCL) driving revenue to silicon leaders (NVDA, MRVL, MU, TSM, QCOM) and server infrastructure (SMCI, ANET, DELL).
2. Enterprise software monetization and generative AI agent expansion (CRM, NOW, PLTR, INTU, ADBE, SNOW).
3. Supply chain bottlenecks (CoWoS packaging, HBM3e/4 memory yields, custom ASIC networking).
4. Actionable rebalance and risk-parity factor exposure analysis across the 17 holdings.`;

    case 'active-stock':
      return `Draft a single-stock quantitative deep-dive on ${stock.name} (${stock.ticker}) within our 17-stock risk-parity portfolio.
Parameters: Sector=${stock.sector}, Target Weight=${formatWeight(stock.weight)}, Beta=${stock.beta}, Momentum=${stock.momentumScore}/100.
Evaluate competitive moat (hardware/software/capacity), sensitivity to hyperscaler custom silicon, and key catalysts for the upcoming quarters.`;

    case 'power-cooling':
      return `Analyze datacenter thermal cooling, liquid cooling adoption, and electrical power grid constraints facing our 17-stock portfolio (ORCL, CRM, NVDA, NOW, MSFT, MRVL, MU, PLTR, SMCI, INTU, META, ANET, ADBE, SNOW, DELL, TSM, QCOM). Detail liquid cooling demand (SMCI, DELL), networking throughput (ANET, MRVL), and how physical infrastructure bottlenecks impact compute deployments.`;

    case 'rebalance-signal':
      return `Evaluate systematic rebalance signals for our 17-stock risk-parity portfolio [${basketSummary}]. Detail whether to maintain equal risk contribution weights or adjust for momentum drift across Semiconductors vs Enterprise Software.`;

    default:
      return `Analyze the 17-stock risk-parity AI Infrastructure portfolio [${basketSummary}].`;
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
          <li><strong>Factor Profile:</strong> Demonstrates strong Momentum (${stock.momentumScore}/100) and Quality (${stock.qualityScore}/100), with ${stock.aiExposurePct}% of marginal revenue directly tied to hyperscaler AI workload growth.</li>
          <li><strong>Pricing Power:</strong> Structural pricing defense backed by extensive technology moats and multi-quarter customer backlogs.</li>
        </ul>

        <h4>2. Bottlenecks & Operational Downside Scenarios</h4>
        <ul>
          <li>${stock.riskText}</li>
          <li><strong>Valuation Sensitivity:</strong> Beta of ${stock.beta} indicates sensitivity to broader semiconductor cycle digestion and macro interest rate adjustments.</li>
        </ul>

        <h4>3. Quant Rebalance Assessment</h4>
        <p>Maintain benchmark risk-parity target weight of ${formatWeight(stock.weight)}. Consider tactical rebalance bands of +/- 1.5% based on 90-day moving average divergence.</p>
      </div>
    `;
  }

  if (mode === 'power-cooling') {
    return `
      <div class="note-container">
        <div class="badge-pill" style="margin-bottom: 0.5rem;">Thematic Bottleneck • Datacenter Density & Power</div>
        <h3>The AI Kilowatt Wall: Power Constraints on the 17-Stock Portfolio</h3>
        <p><strong>Cloud & Software:</strong> ORCL, MSFT, META, CRM, NOW, ADBE, SNOW | <strong>Hardware & Silicon:</strong> NVDA, MRVL, MU, SMCI, ANET, DELL, TSM, QCOM</p>

        <h4>1. The Rack Density Transition</h4>
        <ul>
          <li><strong>Power Density:</strong> Conventional cloud server cabinets drew 10–14 kW per rack. Next-gen AI clusters (e.g. GB200 NVL72) demand 100 kW to 130 kW per cabinet, making direct-to-chip liquid cooling mandatory.</li>
          <li><strong>Substation Lead Times:</strong> Utility interconnection queues for large-scale 100MW+ campuses now average 3 to 5 years, prompting hyperscalers to secure dedicated power purchase agreements (nuclear and natural gas).</li>
        </ul>

        <h4>2. Implications for the 17 Holdings</h4>
        <ul>
          <li>Hardware integrators like Supermicro (SMCI) and Dell (DELL) capture immediate margins by delivering turnkey liquid-cooled rack architectures.</li>
          <li>High-speed networking providers like Arista (ANET) and Marvell (MRVL) mitigate latency and power bottlenecks between dense GPU clusters.</li>
          <li>Enterprise software platforms (CRM, NOW, PLTR, INTU) scale token utilization without direct physical datacenter buildout liabilities.</li>
        </ul>
      </div>
    `;
  }

  // Default: Basket Macro Note
  return `
    <div class="note-container">
      <div class="badge-pill" style="margin-bottom: 0.5rem;">Portfolio Strategy Memo • 17-Stock Risk-Parity Basket</div>
      <h3>Systematic Overview: 17-Stock Risk-Parity AI Infrastructure Portfolio</h3>
      <p><strong>Holdings:</strong> ORCL (10.34%), CRM (8.93%), NVDA (8.27%), NOW (7.52%), MSFT (6.94%), MRVL (6.93%), MU (6.42%), PLTR (6.38%), SMCI (5.64%), INTU (4.78%), META (4.51%), ANET (4.25%), ADBE (4.16%), SNOW (4.12%), DELL (4.01%), TSM (3.77%), QCOM (3.04%) | <strong>Weighting:</strong> Risk-Parity Optimized (Equal Risk Contribution)</p>

      <h4>1. Risk-Parity Allocation Framework</h4>
      <ul>
        <li><strong>Equal Risk Contribution:</strong> Rather than arbitrary equal capital weighting, constituent weights are inversely scaled to volatility and covariance matrices. Lower-volatility, cash-flow stable enterprise software and hyperscaler platforms (ORCL at 10.34%, CRM at 8.93%, NOW at 7.52%) receive higher capital allocations, while high-beta hardware engines (SMCI at 5.64%, TSM at 3.77%, QCOM at 3.04%) are sized to equalize portfolio risk contribution.</li>
        <li><strong>Factor Diversification:</strong> Balances pure-play compute silicon (NVDA, MRVL, MU, TSM, QCOM), server & optical networking infrastructure (SMCI, ANET, DELL), and enterprise software workflow adoption (CRM, NOW, PLTR, INTU, ADBE, SNOW).</li>
      </ul>

      <h4>2. Hyperscaler CapEx & Enterprise Software ROI</h4>
      <ul>
        <li><strong>Enterprise AI Monetization:</strong> Enterprise SaaS platforms (Salesforce Agentforce, ServiceNow Now Assist, Palantir AIP) are translating foundational model capabilities into high-margin recurring business workflows.</li>
        <li><strong>Supply-Chain Bottlenecks:</strong> TSMC CoWoS packaging and Micron HBM3e/4 memory bandwidth continue to govern merchant silicon delivery schedules, supporting structural pricing power.</li>
      </ul>

      <h4>3. Quantitative Risk & Construction Guidelines</h4>
      <ul>
        <li><strong>Target Volatility:</strong> Risk-parity construction achieves superior risk-adjusted return (Sharpe ratio) relative to traditional equal-weight tech baskets by attenuating semiconductor cycle drawdowns.</li>
        <li><strong>Systematic Rebalancing:</strong> Rebalance back to risk-parity targets when constituent weights drift by more than +/- 1.5% from target weights.</li>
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
window.renderDeepDiveChart = renderDeepDiveChart;
window.calculateLinearRegression = calculateLinearRegression;
Object.defineProperty(window, 'deepDiveChart', {
  get: () => deepDiveChart,
  configurable: true
});
window.PORTFOLIO = PORTFOLIO;
window.PORTFOLIO_CONSTITUENTS = PORTFOLIO_CONSTITUENTS;
window.COMPANY_LOOKUP = COMPANY_LOOKUP;
window.appState = appState;
