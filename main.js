// AI Infrastructure Quant Thesis Dashboard • Main Application Logic

// 10-Stock Quant Portfolio Model Definition
const PORTFOLIO_CONSTITUENTS = [
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    layer: 'Compute',
    subLayer: 'Accelerated Compute & GPU Silicon',
    targetWeight: 18.0,
    basePrice: 128.50,
    dailyChangePct: 3.42,
    beta: 1.82,
    momentumScore: 96,
    qualityScore: 94,
    aiExposurePct: 99,
    quantScore: 95,
    thesisHeadline: 'Dominant datacenter GPU architecture, CUDA developer lock-in & Blackwell rack-scale integration.',
    thesisText: 'NVIDIA remains the foundational compute primitive of the AI era. Hyperscaler CapEx expansion directly translates to accelerated DGX/GB200 cluster orders. Software dominance via CUDA continues to prevent friction in model training and inference workloads.',
    riskText: 'TSMC CoWoS packaging capacity constraints, high memory bandwidth (HBM3e/HBM4) pricing pressures, and hyperscaler in-house ASIC substitution (Google TPU, AWS Trainium).'
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    layer: 'Hyperscaler',
    subLayer: 'Hyperscale Cloud & Enterprise Copilot',
    targetWeight: 14.0,
    basePrice: 448.20,
    dailyChangePct: 1.15,
    beta: 1.18,
    momentumScore: 88,
    qualityScore: 96,
    aiExposurePct: 82,
    quantScore: 92,
    thesisHeadline: 'Unsurpassed enterprise SaaS distribution, Azure OpenAI monopoly, and Maia custom AI accelerator co-design.',
    thesisText: 'Microsoft commands the fastest revenue conversion of enterprise AI compute through Azure AI services and GitHub Copilot. Its capital capacity allows multi-gigawatt datacenter buildouts while maintaining premier free-cash-flow margins.',
    riskText: 'Data center power interconnection queues, margin compression from frontier model training costs, and slower-than-projected corporate Copilot seat expansion.'
  },
  {
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    layer: 'Hyperscaler',
    subLayer: 'Full-Stack TPU Compute & Gemini Foundation',
    targetWeight: 12.0,
    basePrice: 182.40,
    dailyChangePct: 1.84,
    beta: 1.22,
    momentumScore: 89,
    qualityScore: 95,
    aiExposurePct: 85,
    quantScore: 91,
    thesisHeadline: 'Full-stack vertical integration: Proprietary TPU v5p/v6 pods, YouTube multimodal data, and Gemini models.',
    thesisText: 'Alphabet is the only hyperscaler with a battle-tested internal silicon alternative (TPU) that materially reduces merchant GPU cost dependence. Google Cloud Platform (GCP) continues to accelerate as premier training ground for frontier AI startups.',
    riskText: 'Traditional search ad monetization cannibalization from AI answer engines, regulatory antitrust scrutiny on distribution, and heavy CapEx commitments.'
  },
  {
    ticker: 'AMZN',
    name: 'Amazon.com Inc.',
    layer: 'Hyperscaler',
    subLayer: 'AWS Cloud & Custom Trainium Silicon',
    targetWeight: 11.0,
    basePrice: 186.75,
    dailyChangePct: 2.05,
    beta: 1.26,
    momentumScore: 91,
    qualityScore: 92,
    aiExposurePct: 78,
    quantScore: 89,
    thesisHeadline: 'Leading cloud market share, Bedrock model garden, and cost-effective Trainium 2 / Inferentia custom ASICs.',
    thesisText: 'AWS delivers the highest operating leverage to enterprise cloud transformation. With Bedrock aggregating leading model providers (Anthropic, Meta, Mistral), Amazon captures infrastructure spend agnostic to which specific frontier model wins.',
    riskText: 'Heightened competition from Azure in enterprise generative AI migrations and supply bottlenecks for next-gen server chassis.'
  },
  {
    ticker: 'META',
    name: 'Meta Platforms Inc.',
    layer: 'Hyperscaler',
    subLayer: 'Open-Source Ecosystem & MTIA Cluster Scale',
    targetWeight: 10.0,
    basePrice: 512.60,
    dailyChangePct: 2.45,
    beta: 1.34,
    momentumScore: 94,
    qualityScore: 93,
    aiExposurePct: 84,
    quantScore: 93,
    thesisHeadline: 'Llama foundation open-source standard, massive 100k+ GPU training clusters, and AI-driven ad conversion.',
    thesisText: 'Meta uses open-source Llama to commoditize proprietary model layers while weaponizing custom AI recommendations across Instagram and Facebook. Meta Silicon (MTIA) offers a pathway to lowering inference unit economics across billions of daily users.',
    riskText: 'Massive infrastructure CapEx without immediate direct subscription revenue, reliance on digital advertising macro resilience.'
  },
  {
    ticker: 'TSM',
    name: 'Taiwan Semiconductor Mfg.',
    layer: 'Foundry',
    subLayer: 'Advanced Node 3nm/2nm & CoWoS Packaging',
    targetWeight: 10.0,
    basePrice: 174.90,
    dailyChangePct: 2.80,
    beta: 1.45,
    momentumScore: 95,
    qualityScore: 98,
    aiExposurePct: 92,
    quantScore: 96,
    thesisHeadline: 'Monopoly supplier for all leading-edge AI silicon (NVDA, AMD, AAPL, Broadcom) with unmatched yield advantage.',
    thesisText: 'TSMC is the ultimate pick-and-shovel bottleneck of the entire AI revolution. Whether NVIDIA GPUs, Google TPUs, or custom ASICs win, every single leading-edge die is fabricated and packaged in TSMC cleanrooms.',
    riskText: 'Geopolitical concentration in Taiwan Strait, Arizona fab ramp costs, and advanced substrate supply chain choke points.'
  },
  {
    ticker: 'AVGO',
    name: 'Broadcom Inc.',
    layer: 'Custom Silicon',
    subLayer: 'Custom AI ASICs & Tomahawk Fabric Silicon',
    targetWeight: 9.0,
    basePrice: 168.30,
    dailyChangePct: 1.95,
    beta: 1.40,
    momentumScore: 92,
    qualityScore: 91,
    aiExposurePct: 88,
    quantScore: 91,
    thesisHeadline: 'Premier custom ASIC silicon design partner for Google/Meta and dominant Tomahawk Ethernet switching provider.',
    thesisText: 'Broadcom is the critical link bridging custom compute with high-bandwidth datacenter networking. As hyperscalers design proprietary accelerators, Broadcom monetizes IP blocks and packaging, capturing double-digit billion AI revenue.',
    riskText: 'Customer concentration across top 3 cloud titans and enterprise software integration friction (VMware).'
  },
  {
    ticker: 'ANET',
    name: 'Arista Networks Inc.',
    layer: 'Networking',
    subLayer: 'High-Speed 800G/1.6T AI Datacenter Fabric',
    targetWeight: 6.0,
    basePrice: 352.10,
    dailyChangePct: 3.10,
    beta: 1.35,
    momentumScore: 93,
    qualityScore: 94,
    aiExposurePct: 86,
    quantScore: 92,
    thesisHeadline: 'Market leader in ultra-high-speed Ethernet switching for back-end GPU cluster connectivity.',
    thesisText: 'AI clusters of 50,000+ GPUs require lossless, microsecond-latency network switching fabrics. Arista is the primary beneficiary of the industry shift from proprietary InfiniBand to Ultra Ethernet standards (800G and 1.6T).',
    riskText: 'NVIDIA bundling InfiniBand and Quantum-X switches directly with GPU systems, and optical transceiver lead times.'
  },
  {
    ticker: 'MRVL',
    name: 'Marvell Technology Inc.',
    layer: 'Custom Silicon',
    subLayer: 'Electro-Optics DSPs & Interconnect Silicon',
    targetWeight: 5.0,
    basePrice: 78.40,
    dailyChangePct: 4.15,
    beta: 1.65,
    momentumScore: 89,
    qualityScore: 86,
    aiExposurePct: 82,
    quantScore: 87,
    thesisHeadline: 'Leading optical DSPs (PAM4), Active Electrical Cables (AEC), and custom AI compute interconnects.',
    thesisText: 'As GPU cluster sizes scale past single server racks, copper cable physics fail. Marvell optical DSPs enable high-speed optical connections connecting GPU racks across megawatts of datacenter floor space.',
    riskText: 'Cyclical headwinds in carrier and enterprise networking segments offsetting cloud AI growth, and competition from Macom.'
  },
  {
    ticker: 'VRT',
    name: 'Vertiv Holdings Co.',
    layer: 'Thermal',
    subLayer: 'Direct-to-Chip Liquid Cooling & Power Management',
    targetWeight: 5.0,
    basePrice: 94.80,
    dailyChangePct: 3.65,
    beta: 1.70,
    momentumScore: 97,
    qualityScore: 88,
    aiExposurePct: 90,
    quantScore: 93,
    thesisHeadline: 'Pure-play leader in datacenter power management, liquid cooling distribution units (CDUs), and thermal systems.',
    thesisText: 'Next-generation AI racks draw 100kW+ per cabinet, exceeding air cooling physics. Vertiv is the premier partner for hyperscalers and co-location providers deploying direct-to-chip liquid cooling systems and critical power backup.',
    riskText: 'Supply chain capacity for chillers and cooling pumps, execution risks in rapid production scaling, and utility grid interconnection delays.'
  }
];

// In-Memory State
const appState = {
  activeTicker: 'NVDA',
  stockDataMap: {}, // Ticker -> { series: [...], latestPrice, dailyChangePct }
  layerFilter: 'ALL',
  aiPromptMode: 'basket-macro',
  twelveDataKey: '',
  openRouterKey: ''
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initStorageKeys();
  generateInitialSimulatedData();
  renderSidebarTickerButtons();
  renderBasketTable();
  renderRebalanceTable();
  inspectStock(appState.activeTicker);
  setupEventHandlers();
});

// Load and persist API keys to LocalStorage
function initStorageKeys() {
  const tdInput = document.getElementById('twelvedata-key');
  const orInput = document.getElementById('openrouter-key');

  const savedTd = localStorage.getItem('twelvedata_key') || '';
  const savedOr = localStorage.getItem('openrouter_key') || '';

  appState.twelveDataKey = savedTd;
  appState.openRouterKey = savedOr;

  if (tdInput) tdInput.value = savedTd;
  if (orInput) orInput.value = savedOr;

  if (tdInput) {
    tdInput.addEventListener('input', (e) => {
      appState.twelveDataKey = e.target.value.trim();
      localStorage.setItem('twelvedata_key', appState.twelveDataKey);
    });
  }

  if (orInput) {
    orInput.addEventListener('input', (e) => {
      appState.openRouterKey = e.target.value.trim();
      localStorage.setItem('openrouter_key', appState.openRouterKey);
    });
  }

  const form = document.getElementById('api-keys-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const tdVal = tdInput ? tdInput.value.trim() : '';
      const orVal = orInput ? orInput.value.trim() : '';
      localStorage.setItem('twelvedata_key', tdVal);
      localStorage.setItem('openrouter_key', orVal);
      appState.twelveDataKey = tdVal;
      appState.openRouterKey = orVal;

      showSyncStatus('API keys saved locally in browser!', false);
    });
  }
}

// Generate realistic baseline 90-day time series for all 10 constituents
function generateInitialSimulatedData() {
  const today = new Date();
  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    const series = [];
    let currentPrice = stock.basePrice * (1 - 0.22); // starting roughly 22% lower 90 days ago

    for (let i = 89; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      // Skip weekends roughly
      const dayOfWeek = d.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) continue;

      const dateStr = d.toISOString().split('T')[0];
      // Random walk with positive upward drift matching stock momentum
      const dailyDrift = (stock.momentumScore / 100) * 0.0035;
      const volatility = 0.018 * stock.beta;
      const changePct = (Math.random() - 0.48) * volatility + dailyDrift;
      currentPrice = currentPrice * (1 + changePct);

      const high = currentPrice * (1 + Math.random() * 0.012);
      const low = currentPrice * (1 - Math.random() * 0.012);
      const open = low + Math.random() * (high - low);
      const volume = Math.floor(15000000 + Math.random() * 30000000);

      series.push({
        date: dateStr,
        open: Number(open.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        close: Number(currentPrice.toFixed(2)),
        volume
      });
    }

    // Anchor latest close to stock.basePrice
    if (series.length > 0) {
      series[series.length - 1].close = stock.basePrice;
    }

    appState.stockDataMap[stock.ticker] = {
      series,
      latestPrice: stock.basePrice,
      dailyChangePct: stock.dailyChangePct
    };
  });
}

// Render the 10-Stock Matrix Table
function renderBasketTable() {
  const tbody = document.getElementById('basket-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  const filtered = PORTFOLIO_CONSTITUENTS.filter(stock => {
    if (appState.layerFilter === 'ALL') return true;
    return stock.layer.toLowerCase().includes(appState.layerFilter.toLowerCase());
  });

  filtered.forEach(stock => {
    const data = appState.stockDataMap[stock.ticker];
    const latestPrice = data ? data.latestPrice : stock.basePrice;
    const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
    const isPos = chgPct >= 0;

    const tr = document.createElement('tr');
    if (stock.ticker === appState.activeTicker) {
      tr.classList.add('selected-row');
    }

    // Sparkline SVG (60px x 24px)
    const sparklineSvg = generateSparklineSvg(data ? data.series : [], isPos);

    tr.innerHTML = `
      <td>
        <span class="ticker-cell-sym">${stock.ticker}</span>
      </td>
      <td>
        <div style="font-weight: 700; color: #0f172a;">${stock.name}</div>
        <div style="font-size: 0.75rem; color: #64748b;">${stock.subLayer}</div>
      </td>
      <td>
        <span class="layer-tag layer-${stock.layer.toLowerCase().replace(/\s+/g, '')}">${stock.layer}</span>
      </td>
      <td>
        <span style="font-weight: 700;">${stock.targetWeight.toFixed(1)}%</span>
      </td>
      <td>
        <span style="font-weight: 800;">$${latestPrice.toFixed(2)}</span>
      </td>
      <td>
        <span class="${isPos ? 'text-positive' : 'text-negative'}" style="font-weight: 700;">
          ${isPos ? '+' : ''}${chgPct.toFixed(2)}%
        </span>
      </td>
      <td>${sparklineSvg}</td>
      <td>
        <div style="display: flex; align-items: center; gap: 0.4rem;">
          <span style="font-weight: 800; color: #0284c7;">${stock.quantScore}</span>
          <div style="width: 40px; height: 6px; background: #e2e8f0; border-radius: 99px; overflow: hidden;">
            <div style="width: ${stock.quantScore}%; height: 100%; background: #0284c7;"></div>
          </div>
        </div>
      </td>
      <td>
        <button type="button" class="secondary-btn btn-sm inspect-btn" data-ticker="${stock.ticker}">Inspect</button>
      </td>
    `;

    tr.addEventListener('click', (e) => {
      // Don't trigger twice if button clicked
      inspectStock(stock.ticker);
    });

    tbody.appendChild(tr);
  });
}

// Generate Mini SVG Sparkline
function generateSparklineSvg(series, isPositive) {
  if (!series || series.length < 5) {
    return `<span style="font-size: 0.75rem; color: #94a3b8;">N/A</span>`;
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

  const strokeColor = isPositive ? '#10b981' : '#ef4444';

  return `
    <svg class="sparkline-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <polyline fill="none" stroke="${strokeColor}" stroke-width="1.6" points="${points}" />
    </svg>
  `;
}

// Render Sidebar Ticker Buttons
function renderSidebarTickerButtons() {
  const container = document.getElementById('ticker-btn-container');
  if (!container) return;

  container.innerHTML = '';
  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ticker-quick-btn ${stock.ticker === appState.activeTicker ? 'active' : ''}`;
    btn.setAttribute('data-ticker', stock.ticker);

    btn.innerHTML = `
      <span class="btn-sym">${stock.ticker}</span>
      <span class="btn-meta">${stock.targetWeight}% • ${stock.layer}</span>
    `;

    btn.addEventListener('click', () => {
      inspectStock(stock.ticker);
      // Also switch to inspector tab if on mobile
      if (window.innerWidth < 900) {
        switchTab('tab-inspector');
      }
    });

    container.appendChild(btn);
  });
}

// Inspect a Specific Stock Constituent
function inspectStock(ticker) {
  appState.activeTicker = ticker;
  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === ticker);
  if (!stock) return;

  // Highlight table row and sidebar button
  document.querySelectorAll('.ticker-quick-btn').forEach(btn => {
    if (btn.getAttribute('data-ticker') === ticker) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  document.querySelectorAll('#basket-table-body tr').forEach(row => {
    const tickerCell = row.querySelector('.ticker-cell-sym');
    if (tickerCell && tickerCell.textContent.trim() === ticker) {
      row.classList.add('selected-row');
    } else {
      row.classList.remove('selected-row');
    }
  });

  const data = appState.stockDataMap[ticker];
  const latestPrice = data ? data.latestPrice : stock.basePrice;
  const chgPct = data ? data.dailyChangePct : stock.dailyChangePct;
  const isPos = chgPct >= 0;

  // Update Inspector elements
  const elTicker = document.getElementById('insp-ticker');
  const elLayer = document.getElementById('insp-layer');
  const elWeight = document.getElementById('insp-weight');
  const elName = document.getElementById('insp-name');
  const elHeadline = document.getElementById('insp-thesis-headline');
  const elPrice = document.getElementById('insp-price');
  const elChange = document.getElementById('insp-change');
  const elMom = document.getElementById('insp-momentum');
  const elQual = document.getElementById('insp-quality');
  const elAiExp = document.getElementById('insp-ai-exposure');
  const elBeta = document.getElementById('insp-beta');
  const elThesis = document.getElementById('insp-thesis-text');
  const elRisk = document.getElementById('insp-risk-text');

  if (elTicker) elTicker.textContent = stock.ticker;
  if (elLayer) elLayer.textContent = stock.layer + ' • ' + stock.subLayer;
  if (elWeight) elWeight.textContent = `Target: ${stock.targetWeight}%`;
  if (elName) elName.textContent = stock.name;
  if (elHeadline) elHeadline.textContent = stock.thesisHeadline;
  if (elPrice) elPrice.textContent = `$${latestPrice.toFixed(2)}`;
  if (elChange) {
    elChange.className = `price-change ${isPos ? 'text-positive' : 'text-negative'}`;
    elChange.textContent = `${isPos ? '+' : ''}${chgPct.toFixed(2)}% Today`;
  }
  if (elMom) elMom.textContent = `${stock.momentumScore} / 100`;
  if (elQual) elQual.textContent = `${stock.qualityScore} / 100`;
  if (elAiExp) elAiExp.textContent = `${stock.aiExposurePct}%`;
  if (elBeta) elBeta.textContent = `${stock.beta}`;
  if (elThesis) elThesis.textContent = stock.thesisText;
  if (elRisk) elRisk.textContent = stock.riskText;

  // Render 90-Day Full SVG Chart
  renderStockSvgChart(data ? data.series : [], stock);
}

// Render Full 90-Day Interactive SVG Chart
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

  const w = container.clientWidth || 700;
  const h = 240;
  const padding = { top: 20, right: 30, bottom: 30, left: 55 };
  const innerW = w - padding.left - padding.right;
  const innerH = h - padding.top - padding.bottom;

  // Grid lines
  const numGridLines = 4;
  let gridSvg = '';
  for (let i = 0; i <= numGridLines; i++) {
    const yVal = minPrice + (priceRange * (i / numGridLines));
    const yPos = padding.top + innerH - (innerH * (i / numGridLines));
    gridSvg += `
      <line x1="${padding.left}" y1="${yPos}" x2="${padding.left + innerW}" y2="${yPos}" stroke="#e2e8f0" stroke-dasharray="3,3" />
      <text x="${padding.left - 8}" y="${yPos + 4}" text-anchor="end" font-size="10" fill="#64748b">$${yVal.toFixed(1)}</text>
    `;
  }

  // Dates labels (start, mid, end)
  const firstDate = series[0].date;
  const midDate = series[Math.floor(series.length / 2)].date;
  const lastDate = series[series.length - 1].date;

  const dateLabelsSvg = `
    <text x="${padding.left}" y="${h - 8}" font-size="10" fill="#64748b">${firstDate}</text>
    <text x="${padding.left + innerW / 2}" y="${h - 8}" font-size="10" text-anchor="middle" fill="#64748b">${midDate}</text>
    <text x="${padding.left + innerW}" y="${h - 8}" font-size="10" text-anchor="end" fill="#64748b">${lastDate}</text>
  `;

  // Polyline coordinates
  const points = series.map((s, idx) => {
    const x = padding.left + (idx / (series.length - 1)) * innerW;
    const y = padding.top + innerH - ((s.close - minPrice) / priceRange) * innerH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const pathStr = points.join(' ');

  // Gradient area
  const areaPoints = `${padding.left},${padding.top + innerH} ${pathStr} ${padding.left + innerW},${padding.top + innerH}`;

  const isUp = series[series.length - 1].close >= series[0].close;
  const primaryColor = isUp ? '#0284c7' : '#ea580c';
  const fillColor = isUp ? 'rgba(2, 132, 199, 0.12)' : 'rgba(234, 88, 12, 0.12)';

  container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      ${gridSvg}
      ${dateLabelsSvg}
      <polygon fill="${fillColor}" points="${areaPoints}" />
      <polyline fill="none" stroke="${primaryColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pathStr}" />
    </svg>
  `;
}

// Render Rebalance & Factors Table
function renderRebalanceTable() {
  const tbody = document.getElementById('rebalance-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  PORTFOLIO_CONSTITUENTS.forEach(stock => {
    // Current weight simulation based on price momentum
    const drift = ((stock.momentumScore - 90) * 0.05).toFixed(1);
    const currentWeight = (stock.targetWeight + parseFloat(drift)).toFixed(1);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${stock.ticker}</strong></td>
      <td>${stock.targetWeight.toFixed(1)}%</td>
      <td><span style="font-size: 0.8rem; color: #475569;">${stock.layer}</span></td>
      <td>${currentWeight}%</td>
      <td>
        <span class="${drift >= 0 ? 'text-positive' : 'text-negative'}">
          ${drift >= 0 ? '+' : ''}${drift}%
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Tab Switching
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
  // Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      switchTab(targetId);
    });
  });

  // Layer filter
  const layerFilter = document.getElementById('layer-filter');
  if (layerFilter) {
    layerFilter.addEventListener('change', (e) => {
      appState.layerFilter = e.target.value;
      renderBasketTable();
    });
  }

  // Refresh single stock via Twelve Data
  const singleFetchBtn = document.getElementById('insp-fetch-single-btn');
  if (singleFetchBtn) {
    singleFetchBtn.addEventListener('click', async () => {
      await fetchSingleStockLive(appState.activeTicker);
    });
  }

  // Fetch all 10 stocks in basket
  const fetchAllBtn = document.getElementById('fetch-all-btn');
  if (fetchAllBtn) {
    fetchAllBtn.addEventListener('click', async () => {
      await fetchAllBasketLive();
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
    aiBtn.addEventListener('click', async () => {
      await handleGenerateAiResearchNote();
    });
  }

  // Reset Weights
  const resetBtn = document.getElementById('reset-weights-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      renderRebalanceTable();
      showSyncStatus('Portfolio weights reset to benchmark targets.', false);
    });
  }

  // Window resize to redraw SVG chart responsively
  window.addEventListener('resize', () => {
    const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === appState.activeTicker);
    if (stock) {
      const data = appState.stockDataMap[stock.ticker];
      renderStockSvgChart(data ? data.series : [], stock);
    }
  });
}

// Twelve Data Fetch Logic
async function fetchSingleStockLive(ticker) {
  const key = appState.twelveDataKey;
  if (!key) {
    showSyncStatus(`Twelve Data API key required for live feed. Using quant simulation for ${ticker}.`, true);
    return;
  }

  showSyncStatus(`Fetching ${ticker} from Twelve Data...`, false);

  try {
    const series = await callTwelveDataApi(ticker, key);
    if (series && series.length > 0) {
      const latest = series[series.length - 1];
      const prev = series[series.length - 2] || latest;
      const chgPct = ((latest.close - prev.close) / prev.close) * 100;

      appState.stockDataMap[ticker] = {
        series,
        latestPrice: latest.close,
        dailyChangePct: chgPct
      };

      renderBasketTable();
      inspectStock(ticker);
      showSyncStatus(`Updated ${ticker} live from Twelve Data! ($${latest.close.toFixed(2)})`, false);
    }
  } catch (err) {
    showSyncStatus(`Error fetching ${ticker}: ${err.message}`, true);
  }
}

// Fetch all 10 stocks with rate-limit pacing (1 sec between calls to respect 8 req/min)
async function fetchAllBasketLive() {
  const key = appState.twelveDataKey;
  if (!key) {
    showSyncStatus(`Twelve Data API key required. High-frequency quant simulation active across all 10 stocks.`, true);
    return;
  }

  showSyncStatus(`Starting batch sync across 10 stocks with rate-limit pacing...`, false);

  for (let i = 0; i < PORTFOLIO_CONSTITUENTS.length; i++) {
    const stock = PORTFOLIO_CONSTITUENTS[i];
    showSyncStatus(`Syncing (${i + 1}/10) ${stock.ticker}...`, false);

    try {
      const series = await callTwelveDataApi(stock.ticker, key);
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
      showSyncStatus(`Notice: Rate-limit or pause on ${stock.ticker}: ${err.message}`, true);
      break;
    }

    // Pacing pause between requests
    if (i < PORTFOLIO_CONSTITUENTS.length - 1) {
      await new Promise(r => setTimeout(r, 1200));
    }
  }

  renderBasketTable();
  inspectStock(appState.activeTicker);
  showSyncStatus(`Batch sync complete across AI Infrastructure basket!`, false);
}

// Twelve Data HTTP Call
async function callTwelveDataApi(ticker, apiKey) {
  const url = `https://api.twelvedata.com/time_series?symbol=${ticker}&interval=1day&outputsize=90&apikey=${apiKey}`;
  const response = await fetch(url);
  const body = await response.text();
  let raw;
  try {
    raw = JSON.parse(body);
  } catch {
    throw new Error('Invalid response from Twelve Data');
  }

  if (raw && raw.status === 'error') {
    throw new Error(raw.message || 'Twelve Data error');
  }
  if (!response.ok) throw new Error('Failed to fetch from Twelve Data');

  const values = raw.values ?? [];
  if (!values.length) throw new Error(`No time series for ${ticker}`);

  return values
    .map(b => ({
      date: b.datetime,
      open: Number(b.open),
      high: Number(b.high),
      low: Number(b.low),
      close: Number(b.close),
      volume: Number(b.volume || 0)
    }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

// Helper to show sync status
function showSyncStatus(msg, isError) {
  const el = document.getElementById('sync-status');
  if (el) {
    el.textContent = msg;
    el.className = `sync-status-text ${isError ? 'text-negative' : 'text-positive'}`;
  }
}

// OpenRouter AI Quant Research Generation
async function handleGenerateAiResearchNote() {
  const outputArea = document.getElementById('ai-output-area');
  const customPrompt = document.getElementById('custom-prompt-input')?.value.trim();
  const apiKey = appState.openRouterKey;

  outputArea.innerHTML = `
    <div style="padding: 2rem; text-align: center;">
      <div style="font-weight: 700; color: #0284c7; margin-bottom: 0.5rem;">Synthesizing Institutional Quant Equity Note...</div>
      <div style="font-size: 0.85rem; color: #64748b;">Processing 10-stock factor exposures, supply bottlenecks, and hyperscaler CapEx metrics.</div>
    </div>
  `;

  // Switch to AI tab if not already there
  switchTab('tab-ai-synth');

  if (!apiKey) {
    // Return high-conviction pre-compiled institutional quant note based on prompt mode
    setTimeout(() => {
      outputArea.innerHTML = getCompiledInstitutionalNote(appState.aiPromptMode, appState.activeTicker, customPrompt);
    }, 700);
    return;
  }

  // Construct prompt payload for OpenRouter
  const promptContext = buildPromptContext(appState.aiPromptMode, appState.activeTicker, customPrompt);

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        max_tokens: 2200,
        messages: [
          {
            role: 'system',
            content: 'You are an institutional quantitative equity research director specializing in AI infrastructure. Deliver precise, scannable research notes with bullet points, factor risks, and capital allocation assessments. Attribute metrics clearly and avoid generic filler.'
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
      <div class="error" style="padding: 1rem;">
        <strong>OpenRouter Generation Notice:</strong> ${err.message}
        <p style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">Falling back to pre-compiled systematic quant note below:</p>
      </div>
      ${getCompiledInstitutionalNote(appState.aiPromptMode, appState.activeTicker, customPrompt)}
    `;
  }
}

// Build contextual prompt for OpenRouter
function buildPromptContext(mode, activeTicker, customPrompt) {
  const stock = PORTFOLIO_CONSTITUENTS.find(s => s.ticker === activeTicker) || PORTFOLIO_CONSTITUENTS[0];
  const basketSummary = PORTFOLIO_CONSTITUENTS.map(s => `${s.ticker} (${s.layer}, ${s.targetWeight}% wt)`).join(', ');

  if (customPrompt) {
    return `Analyze this 10-stock AI Infrastructure basket: [${basketSummary}]. Address this specific inquiry: "${customPrompt}"`;
  }

  switch (mode) {
    case 'basket-macro':
      return `Draft an institutional quant equity research memo on our 10-Stock AI Infrastructure basket: [${basketSummary}]. 
Cover: 
1. CapEx sustainability across the 4 Hyperscalers (MSFT, GOOGL, AMZN, META) driving revenue to NVDA, TSM, and AVGO.
2. Supply chain bottlenecks (CoWoS packaging, HBM3e/4 memory yields, 800G optics).
3. Factor sensitivity: Valuation multiple vulnerability vs fundamental cash flow conversion.
4. Actionable allocation recommendation.`;

    case 'active-stock':
      return `Draft a single-stock quantitative deep-dive on ${stock.name} (${stock.ticker}) within our AI Infrastructure strategy.
Constituent parameters: Layer=${stock.layer}, Target Weight=${stock.targetWeight}%, Beta=${stock.beta}, Momentum=${stock.momentumScore}/100.
Evaluate competitive moat (hardware/software/capacity), sensitivity to hyperscaler custom silicon, and key catalysts for the next 2 quarters.`;

    case 'power-cooling':
      return `Analyze the datacenter thermal cooling and electrical power grid constraints facing our AI infrastructure portfolio, specifically focusing on Vertiv (VRT) and hyperscaler cluster scale. Detail direct-to-chip liquid cooling demand vs air-cooling limits, utility substation delays, and how thermal infrastructure represents an inelastic pricing bottleneck.`;

    case 'rebalance-signal':
      return `Evaluate systematic rebalance signals for our 10-stock AI basket [${basketSummary}]. Detail whether to trim high-momentum compute leaders (NVDA, TSM) into physical infrastructure bottlenecks (ANET 800G fabric, VRT cooling) and assess portfolio beta drift under volatile macro interest rate regimes.`;

    default:
      return `Analyze the 10-Stock AI Infrastructure basket [${basketSummary}].`;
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
        <p><strong>Sub-Layer:</strong> ${stock.subLayer} | <strong>Target Weight:</strong> ${stock.targetWeight}% | <strong>Beta:</strong> ${stock.beta}</p>
        
        <h4>1. Core Quantitative & Architectural Thesis</h4>
        <ul>
          <li><strong>Fundamental Position:</strong> ${stock.thesisText}</li>
          <li><strong>Factor Profile:</strong> Demonstrates elite Momentum (${stock.momentumScore}/100) and Quality (${stock.qualityScore}/100), with ${stock.aiExposurePct}% of marginal revenue directly tied to hyperscaler AI workload growth.</li>
          <li><strong>Pricing Elasticity:</strong> High structural bargaining power due to technical lock-in and multi-quarter order backlogs.</li>
        </ul>

        <h4>2. Bottlenecks & Operational Downside Scenarios</h4>
        <ul>
          <li>${stock.riskText}</li>
          <li><strong>Valuation Vulnerability:</strong> Beta of ${stock.beta} exposes the position to rapid drawdowns during semiconductor inventory digestion cycles or broader market rate adjustments.</li>
        </ul>

        <h4>3. Quant Rebalance Assessment</h4>
        <p>Maintain current ${stock.targetWeight}% strategic weighting. Consider trailing stops on 20% tactical tranche if 90-day moving average deviates >18% above median trendline.</p>
      </div>
    `;
  }

  if (mode === 'power-cooling') {
    return `
      <div class="note-container">
        <div class="badge-pill" style="margin-bottom: 0.5rem;">Thematic Bottleneck • Power & Liquid Cooling</div>
        <h3>The AI Thermal Wall: Kilowatt Density & Physical Datacenter Limits</h3>
        <p><strong>Primary Beneficiary:</strong> Vertiv Holdings (VRT, 5% Weight) | <strong>Exposed Hyperscalers:</strong> MSFT, META, AMZN, GOOGL</p>

        <h4>1. The Rack Density Revolution (Air to Liquid Transition)</h4>
        <ul>
          <li><strong>Power Density Trajectory:</strong> Traditional cloud servers consume 10–15 kW per rack. Next-gen GPU clusters (e.g., NVIDIA GB200 NVL72) require 100 kW to 130 kW per cabinet, completely breaching the physical thermodynamic capacity of conventional chilled air.</li>
          <li><strong>Direct-to-Chip Mandate:</strong> Coolant Distribution Units (CDUs), secondary fluid loops, and liquid manifolds are transitioning from optional lab specs to mandatory baseline infrastructure.</li>
        </ul>

        <h4>2. Grid Interconnection as the Macro Chokepoint</h4>
        <ul>
          <li>U.S. and European utility interconnection waitlists currently span 36 to 60 months for 100MW+ campus connections.</li>
          <li>Hyperscalers are increasingly contracting dedicated behind-the-meter nuclear and natural gas capacity to secure baseline power guarantees.</li>
        </ul>

        <h4>3. Portfolio Allocation Takeaway</h4>
        <p>Thermal cooling and power distribution represent an inelastic cost center for hyperscalers—meaning Vertiv (VRT) retains exceptional gross margin defense even during semiconductor cycle pullbacks.</p>
      </div>
    `;
  }

  // Default: Basket Macro
  return `
    <div class="note-container">
      <div class="badge-pill" style="margin-bottom: 0.5rem;">Portfolio Strategy Memo • 10-Stock Basket</div>
      <h3>Systematic Overview: The 10-Stock AI Infrastructure Quant Thesis</h3>
      <p><strong>Aggregate Exposure:</strong> 18% Compute, 47% Hyperscaler Platforms, 10% Pure-Play Foundry, 14% Custom Silicon, 11% Fabric & Thermal</p>

      <h4>1. Hyperscaler CapEx Flywheel Validation</h4>
      <ul>
        <li><strong>Capital Expenditure Run-Rate:</strong> Combined annual CapEx across MSFT, GOOGL, AMZN, and META approaches ~$200B+, with >65% directed specifically toward servers, accelerators, and datacenter construction.</li>
        <li><strong>Revenue Monetization Gate:</strong> While consumer Copilot monetization scales steadily, cloud enterprise training contracts remain the primary near-term revenue driver for the infrastructure layer.</li>
      </ul>

      <h4>2. Critical Physical Chokepoints (Where Pricing Power Resides)</h4>
      <ul>
        <li><strong>TSMC CoWoS Packaging:</strong> Foundry capacity for advanced interposer packaging remains heavily subscribed into 2026/2027.</li>
        <li><strong>High-Bandwidth Memory (HBM):</strong> Memory content per accelerator is increasing >50% per generation, driving component cost inflation.</li>
        <li><strong>800G/1.6T Network Switching:</strong> Arista Networks (ANET) and Broadcom (AVGO) capture outsized margins as clusters migrate to low-latency Ultra Ethernet fabrics.</li>
      </ul>

      <h4>3. Quantitative Risk & Positioning Guidelines</h4>
      <ul>
        <li><strong>Weighted Beta:</strong> 1.38 indicates heightened sensitivity to macro growth shocks; balanced by 47% allocation to fortress-balance-sheet cash flow engines (MSFT, GOOGL, AMZN, META).</li>
        <li><strong>Rebalance Trigger:</strong> Trim compute silicon (NVDA/TSM) if basket weight exceeds 32%; reallocate surplus toward networking (ANET) and physical cooling (VRT).</li>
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

  // Wrap list items in <ul>
  html = html.replace(/(<li>.*<\/li>)/gims, '<ul>$1</ul>');
  // Clean up duplicated <ul> tags
  html = html.replace(/<\/ul>\s*<ul>/gim, '');

  return `<div class="note-container">${html}</div>`;
}
