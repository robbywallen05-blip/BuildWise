// ============================================================
//  BuildWise — App Logic
// ============================================================

// ── LAND DATA ────────────────────────────────────────────────
const LAND_DATA = [
  { id:1,  city:"Austin",         state:"TX", acreage:2.5,   price_acre:85000,  zoning:"Residential",  status:"Available", description:"Prime residential lot in a rapidly growing suburb. Utilities at street. Survey complete.", utilities:true,  road_access:true,  flood_zone:false },
  { id:2,  city:"Phoenix",        state:"AZ", acreage:10.0,  price_acre:22000,  zoning:"Commercial",   status:"Available", description:"High-traffic commercial corridor. Zoned C-2. Ideal for retail or mixed-use development.", utilities:true,  road_access:true,  flood_zone:false },
  { id:3,  city:"Nashville",      state:"TN", acreage:1.2,   price_acre:120000, zoning:"Residential",  status:"Pending",   description:"Infill lot in established neighborhood. Walking distance to schools and parks.", utilities:true,  road_access:true,  flood_zone:false },
  { id:4,  city:"Boise",          state:"ID", acreage:40.0,  price_acre:8500,   zoning:"Agricultural", status:"Available", description:"Productive farmland with irrigation rights. Fenced perimeter. Strong soil quality.", utilities:false, road_access:true,  flood_zone:false },
  { id:5,  city:"Charlotte",      state:"NC", acreage:5.0,   price_acre:45000,  zoning:"Industrial",   status:"Available", description:"Flat industrial parcel near I-85 interchange. Rail spur access available.", utilities:true,  road_access:true,  flood_zone:false },
  { id:6,  city:"Denver",         state:"CO", acreage:3.8,   price_acre:95000,  zoning:"Mixed-Use",    status:"Available", description:"TOD-eligible parcel near light rail. City supports upzoning for mixed-use.", utilities:true,  road_access:true,  flood_zone:false },
  { id:7,  city:"Tampa",          state:"FL", acreage:0.75,  price_acre:210000, zoning:"Commercial",   status:"Available", description:"Corner lot on busy arterial. High visibility, traffic count 35k/day.", utilities:true,  road_access:true,  flood_zone:false },
  { id:8,  city:"Raleigh",        state:"NC", acreage:7.2,   price_acre:38000,  zoning:"Residential",  status:"Available", description:"Gentle rolling terrain. Perc test passed. County approves 12-lot subdivision.", utilities:false, road_access:true,  flood_zone:false },
  { id:9,  city:"Las Vegas",      state:"NV", acreage:2.0,   price_acre:180000, zoning:"Commercial",   status:"Pending",   description:"Strip-adjacent commercial land. Surrounded by hotels and entertainment venues.", utilities:true,  road_access:true,  flood_zone:false },
  { id:10, city:"Columbus",       state:"OH", acreage:15.0,  price_acre:12000,  zoning:"Industrial",   status:"Available", description:"Former light-industrial use. Phase I ESA clean. Great logistics location.", utilities:true,  road_access:true,  flood_zone:false },
  { id:11, city:"Atlanta",        state:"GA", acreage:4.5,   price_acre:62000,  zoning:"Mixed-Use",    status:"Available", description:"Opportunity Zone parcel near BeltLine trail. Strong development incentives.", utilities:true,  road_access:true,  flood_zone:false },
  { id:12, city:"Portland",       state:"OR", acreage:1.0,   price_acre:295000, zoning:"Residential",  status:"Sold",      description:"Infill lot in desirable NE Portland. Approved plans for 4-plex included.", utilities:true,  road_access:true,  flood_zone:false },
  { id:13, city:"San Antonio",    state:"TX", acreage:20.0,  price_acre:18000,  zoning:"Agricultural", status:"Available", description:"Ranch land with live creek. Deer and turkey habitat. Hunting and grazing use.", utilities:false, road_access:true,  flood_zone:true  },
  { id:14, city:"Minneapolis",    state:"MN", acreage:3.3,   price_acre:55000,  zoning:"Residential",  status:"Available", description:"Lakefront residential land. Private dock rights included. No wetland restrictions.", utilities:true,  road_access:true,  flood_zone:false },
  { id:15, city:"Salt Lake City", state:"UT", acreage:6.0,   price_acre:72000,  zoning:"Commercial",   status:"Available", description:"Growing commercial node near tech corridor. High-growth submarket.", utilities:true,  road_access:true,  flood_zone:false },
  { id:16, city:"Kansas City",    state:"MO", acreage:8.5,   price_acre:14000,  zoning:"Industrial",   status:"Available", description:"Flat warehouse-ready site. I-70 frontage. No environmental issues.", utilities:true,  road_access:true,  flood_zone:false },
  { id:17, city:"Richmond",       state:"VA", acreage:2.8,   price_acre:48000,  zoning:"Residential",  status:"Available", description:"Wooded residential lot. City water/sewer available. Quiet cul-de-sac.", utilities:true,  road_access:true,  flood_zone:false },
  { id:18, city:"Tucson",         state:"AZ", acreage:50.0,  price_acre:5500,   zoning:"Agricultural", status:"Available", description:"Desert ranch land. Mountain views. Some grazing rights. Off-grid solar potential.", utilities:false, road_access:false, flood_zone:false },
  { id:19, city:"Jacksonville",   state:"FL", acreage:12.0,  price_acre:28000,  zoning:"Residential",  status:"Pending",   description:"Master-planned community entitled for 45 single-family lots.", utilities:true,  road_access:true,  flood_zone:false },
  { id:20, city:"Indianapolis",   state:"IN", acreage:4.0,   price_acre:32000,  zoning:"Commercial",   status:"Available", description:"Pad-ready commercial lot. All permits in place for 15,000 sq ft retail.", utilities:true,  road_access:true,  flood_zone:false },
  { id:21, city:"Oklahoma City",  state:"OK", acreage:25.0,  price_acre:9000,   zoning:"Agricultural", status:"Available", description:"Wheat and cattle land. Mineral rights negotiable. Paved county road access.", utilities:false, road_access:true,  flood_zone:false },
  { id:22, city:"Memphis",        state:"TN", acreage:9.0,   price_acre:21000,  zoning:"Industrial",   status:"Available", description:"Near FedEx World Hub. Ideal for logistics/distribution. Rail-served.", utilities:true,  road_access:true,  flood_zone:false },
  { id:23, city:"Albuquerque",    state:"NM", acreage:3.5,   price_acre:40000,  zoning:"Residential",  status:"Available", description:"Rio Grande Valley views. Close to Sandia Mountain trails. Utilities nearby.", utilities:false, road_access:true,  flood_zone:false },
  { id:24, city:"Louisville",     state:"KY", acreage:6.8,   price_acre:27000,  zoning:"Mixed-Use",    status:"Available", description:"Redevelopment site near downtown. TIF district eligible. Strong foot traffic.", utilities:true,  road_access:true,  flood_zone:false },
  { id:25, city:"Seattle",        state:"WA", acreage:1.5,   price_acre:420000, zoning:"Commercial",   status:"Sold",      description:"Eastside tech-corridor infill. Surrounded by major employers.", utilities:true,  road_access:true,  flood_zone:false },
];

// ── PROFESSIONALS DATA ───────────────────────────────────────
const HIRE_DATA = [
  { id:1,  name:"Marcus Thorne",     company:"Thorne Construction Group",    category:"General Contractor", location:"Austin, TX",      experience:18, rating:4.9, specialty:"Custom Homes & Commercial Builds",      phone:"(512) 555-0142", email:"mthorne@thornecg.com" },
  { id:2,  name:"Sandra Okafor",     company:"Okafor Realty Partners",       category:"Realtor",            location:"Atlanta, GA",      experience:12, rating:4.8, specialty:"Commercial Land & Investment Properties",phone:"(404) 555-0271", email:"sokafor@okaforpartners.com" },
  { id:3,  name:"James Whitfield",   company:"Whitfield Builders LLC",       category:"Builder",            location:"Nashville, TN",    experience:22, rating:4.7, specialty:"Residential & Multi-Family",             phone:"(615) 555-0389", email:"jwhitfield@wbllc.com" },
  { id:4,  name:"Priya Nair",        company:"Nair Architecture Studio",     category:"Architect",          location:"Denver, CO",       experience:15, rating:5.0, specialty:"Sustainable & LEED-Certified Design",    phone:"(720) 555-0416", email:"pnair@nairstudio.com" },
  { id:5,  name:"Derek Sandoval",    company:"Sandoval Electrical Services", category:"Subcontractor",      location:"Phoenix, AZ",      experience:9,  rating:4.6, specialty:"Commercial & Residential Electrical",    phone:"(602) 555-0557", email:"dsandoval@sandes.com" },
  { id:6,  name:"Tanya Mercer",      company:"Mercer Property Group",        category:"Developer",          location:"Charlotte, NC",    experience:20, rating:4.8, specialty:"Mixed-Use & Urban Infill",               phone:"(704) 555-0618", email:"tmercer@mercerpg.com" },
  { id:7,  name:"Kevin Zhao",        company:"Zhao Home Inspections",        category:"Inspector",          location:"Seattle, WA",      experience:11, rating:4.9, specialty:"Residential & Commercial Inspections",   phone:"(206) 555-0733", email:"kzhao@zhaoinspect.com" },
  { id:8,  name:"Brittany Hollis",   company:"Hollis & Sons Contracting",    category:"General Contractor", location:"Tampa, FL",        experience:14, rating:4.7, specialty:"Renovations & Custom Additions",         phone:"(813) 555-0844", email:"bhollis@hollisandsons.com" },
  { id:9,  name:"Raymond Cruz",      company:"Cruz Land Realty",             category:"Realtor",            location:"San Antonio, TX",  experience:8,  rating:4.5, specialty:"Agricultural & Ranch Land",              phone:"(210) 555-0955", email:"rcruz@cruzlandrealty.com" },
  { id:10, name:"Diane Bauer",       company:"Bauer Build Corp",             category:"Builder",            location:"Minneapolis, MN",  experience:17, rating:4.8, specialty:"Custom Luxury Homes",                    phone:"(612) 555-1062", email:"dbauer@bauerbuild.com" },
  { id:11, name:"Carlos Rivera",     company:"Rivera Plumbing & HVAC",       category:"Subcontractor",      location:"Las Vegas, NV",    experience:13, rating:4.6, specialty:"Plumbing, HVAC, & Mechanical",           phone:"(702) 555-1173", email:"crivera@riveramech.com" },
  { id:12, name:"Olivia Stanton",    company:"Stanton Urban Development",    category:"Developer",          location:"Portland, OR",     experience:16, rating:4.9, specialty:"TOD & Opportunity Zone Projects",        phone:"(503) 555-1284", email:"ostanton@stantonud.com" },
  { id:13, name:"Nathan Prescott",   company:"Prescott Structural Design",   category:"Architect",          location:"Raleigh, NC",      experience:19, rating:4.7, specialty:"Industrial & Warehouse Design",          phone:"(919) 555-1395", email:"nprescott@prescottsd.com" },
  { id:14, name:"Angela Kim",        company:"Kim Property Inspectors",      category:"Inspector",          location:"Columbus, OH",     experience:7,  rating:4.8, specialty:"Pre-Purchase & New Construction",        phone:"(614) 555-1406", email:"akim@kimpropertyinspect.com" },
  { id:15, name:"Todd Bergstrom",    company:"Bergstrom Concrete & Masonry", category:"Subcontractor",      location:"Salt Lake City, UT",experience:21, rating:4.9, specialty:"Foundations, Flatwork & Masonry",        phone:"(801) 555-1517", email:"tbergstrom@bergstromcm.com" },
  { id:16, name:"Simone Dupont",     company:"Dupont Realty Group",          category:"Realtor",            location:"Richmond, VA",     experience:10, rating:4.6, specialty:"Residential Sales & Investment",         phone:"(804) 555-1628", email:"sdupont@dupontrealty.com" },
  { id:17, name:"Michael Easton",    company:"Easton General Contracting",   category:"General Contractor", location:"Indianapolis, IN",  experience:25, rating:5.0, specialty:"Large-Scale Commercial & Industrial",    phone:"(317) 555-1739", email:"measton@eastongc.com" },
  { id:18, name:"Fatima Al-Hassan",  company:"Al-Hassan Architecture",       category:"Architect",          location:"Chicago, IL",      experience:14, rating:4.8, specialty:"High-Rise & Mixed-Use",                  phone:"(312) 555-1840", email:"falhassan@alhassan-arch.com" },
  { id:19, name:"Greg Nakamura",     company:"Nakamura Development LLC",     category:"Developer",          location:"Boise, ID",        experience:11, rating:4.7, specialty:"Residential Subdivisions",               phone:"(208) 555-1951", email:"gnakamura@nakamurallc.com" },
  { id:20, name:"Cassandra Webb",    company:"Webb Custom Builders",         category:"Builder",            location:"Jacksonville, FL", experience:16, rating:4.8, specialty:"Coastal & Waterfront Homes",             phone:"(904) 555-2062", email:"cwebb@webbbuilders.com" },
  { id:21, name:"Victor Parrish",    company:"Parrish Roofing & Exteriors",  category:"Subcontractor",      location:"Memphis, TN",      experience:12, rating:4.5, specialty:"Roofing, Siding & Exterior Finishes",    phone:"(901) 555-2173", email:"vparrish@parrishroofing.com" },
  { id:22, name:"Lauren Fitzgerald", company:"Fitzgerald Land Services",     category:"Realtor",            location:"Kansas City, MO",  experience:9,  rating:4.7, specialty:"Commercial & Industrial Land",           phone:"(816) 555-2284", email:"lfitzgerald@fitzlandsvcs.com" },
];

// ── HELPERS ──────────────────────────────────────────────────
const fmt = (n) => '$' + Math.round(n).toLocaleString();
const fmtAcre = (n) => n % 1 === 0 ? n.toFixed(0) : n.toFixed(2);

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '<i class="bi bi-star-fill text-gold"></i>';
  if (half) s += '<i class="bi bi-star-half text-gold"></i>';
  for (let i = full + half; i < 5; i++) s += '<i class="bi bi-star text-muted-light"></i>';
  return s;
}

function statusBadge(status) {
  const map = { Available: 'badge-available', Pending: 'badge-pending', Sold: 'badge-sold' };
  return `<span class="bw-badge ${map[status] || ''}">${status}</span>`;
}

function zoningBadge(z) {
  const map = { Residential:'badge-res', Commercial:'badge-com', Industrial:'badge-ind', Agricultural:'badge-agr', 'Mixed-Use':'badge-mix' };
  return `<span class="bw-badge ${map[z] || ''}">${z}</span>`;
}

// ── LAND DB ──────────────────────────────────────────────────
let landPage = 1;
const PAGE_SIZE = 10;
let sortDir = 1; // 1 = asc, -1 = desc

function getFilteredLand() {
  const q     = (document.getElementById('landSearch')?.value || '').toLowerCase();
  const state = document.getElementById('filterState')?.value || '';
  const zone  = document.getElementById('filterZoning')?.value || '';
  const stat  = document.getElementById('filterStatus')?.value || '';
  const maxP  = parseFloat(document.getElementById('filterPrice')?.value) || Infinity;
  const sort  = document.getElementById('landSort')?.value || 'city';

  return LAND_DATA
    .filter(l => {
      if (q && !`${l.city} ${l.state} ${l.zoning} ${l.description}`.toLowerCase().includes(q)) return false;
      if (state && l.state !== state) return false;
      if (zone && l.zoning !== zone) return false;
      if (stat && l.status !== stat) return false;
      if (l.price_acre > maxP) return false;
      return true;
    })
    .sort((a, b) => {
      let av = a[sort], bv = b[sort];
      if (typeof av === 'string') av = av.toLowerCase(), bv = bv.toLowerCase();
      return av < bv ? -sortDir : av > bv ? sortDir : 0;
    });
}

function renderLand() {
  const data = getFilteredLand();
  const total = data.length;
  const pageData = data.slice((landPage - 1) * PAGE_SIZE, landPage * PAGE_SIZE);

  document.getElementById('landCount').textContent = `Showing ${pageData.length} of ${total} listings`;

  const tbody = document.getElementById('landTableBody');
  if (!pageData.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted-light py-4">No listings match your filters.</td></tr>`;
  } else {
    tbody.innerHTML = pageData.map(l => `
      <tr>
        <td><strong>${l.city}</strong>, ${l.state}</td>
        <td>${fmtAcre(l.acreage)} ac</td>
        <td>${fmt(l.price_acre)}</td>
        <td class="text-gold fw-bold">${fmt(l.price_acre * l.acreage)}</td>
        <td>${zoningBadge(l.zoning)}</td>
        <td>${statusBadge(l.status)}</td>
        <td><button class="btn btn-sm btn-outline-gold" onclick="showLandDetail(${l.id})"><i class="bi bi-eye me-1"></i>Details</button></td>
      </tr>
    `).join('');
  }

  renderLandPagination(total);
}

function renderLandPagination(total) {
  const pages = Math.ceil(total / PAGE_SIZE);
  const ul = document.getElementById('landPagination');
  if (pages <= 1) { ul.innerHTML = ''; return; }
  let html = `<li class="page-item ${landPage===1?'disabled':''}"><a class="page-link" href="#" onclick="goLandPage(${landPage-1});return false;">&#8249;</a></li>`;
  for (let i = 1; i <= pages; i++) {
    html += `<li class="page-item ${i===landPage?'active':''}"><a class="page-link" href="#" onclick="goLandPage(${i});return false;">${i}</a></li>`;
  }
  html += `<li class="page-item ${landPage===pages?'disabled':''}"><a class="page-link" href="#" onclick="goLandPage(${landPage+1});return false;">&#8250;</a></li>`;
  ul.innerHTML = html;
}

function goLandPage(p) {
  const total = getFilteredLand().length;
  const pages = Math.ceil(total / PAGE_SIZE);
  if (p < 1 || p > pages) return;
  landPage = p;
  renderLand();
}

function toggleSortDir() {
  sortDir *= -1;
  const btn = document.getElementById('sortDirBtn');
  btn.innerHTML = sortDir === 1 ? '<i class="bi bi-sort-up"></i>' : '<i class="bi bi-sort-down"></i>';
  landPage = 1;
  renderLand();
}

function resetLandFilters() {
  document.getElementById('landSearch').value = '';
  document.getElementById('filterState').value = '';
  document.getElementById('filterZoning').value = '';
  document.getElementById('filterStatus').value = '';
  document.getElementById('filterPrice').value = '';
  landPage = 1;
  renderLand();
}

function showLandDetail(id) {
  const l = LAND_DATA.find(x => x.id === id);
  if (!l) return;
  document.getElementById('landModalTitle').textContent = `${l.city}, ${l.state} — ${fmtAcre(l.acreage)} Acres`;
  document.getElementById('landModalBody').innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <div class="detail-item"><span class="detail-label">Total Price</span><span class="detail-val text-gold">${fmt(l.price_acre * l.acreage)}</span></div>
        <div class="detail-item"><span class="detail-label">Price per Acre</span><span class="detail-val">${fmt(l.price_acre)}</span></div>
        <div class="detail-item"><span class="detail-label">Acreage</span><span class="detail-val">${fmtAcre(l.acreage)} acres</span></div>
        <div class="detail-item"><span class="detail-label">Zoning</span><span class="detail-val">${zoningBadge(l.zoning)}</span></div>
        <div class="detail-item"><span class="detail-label">Status</span><span class="detail-val">${statusBadge(l.status)}</span></div>
      </div>
      <div class="col-md-6">
        <div class="detail-item"><span class="detail-label">Utilities</span><span class="detail-val">${l.utilities ? '<i class="bi bi-check-circle-fill text-gold"></i> Available' : '<i class="bi bi-x-circle text-muted-light"></i> Not Available'}</span></div>
        <div class="detail-item"><span class="detail-label">Road Access</span><span class="detail-val">${l.road_access ? '<i class="bi bi-check-circle-fill text-gold"></i> Yes' : '<i class="bi bi-x-circle text-muted-light"></i> No'}</span></div>
        <div class="detail-item"><span class="detail-label">Flood Zone</span><span class="detail-val">${l.flood_zone ? '<i class="bi bi-exclamation-triangle-fill text-warning"></i> Yes' : '<i class="bi bi-check-circle-fill text-gold"></i> No'}</span></div>
      </div>
      <div class="col-12">
        <div class="detail-item"><span class="detail-label">Description</span><p class="text-muted-light mt-1">${l.description}</p></div>
      </div>
    </div>
  `;
  new bootstrap.Modal(document.getElementById('landModal')).show();
}

// Populate state filter
function populateStateFilter() {
  const states = [...new Set(LAND_DATA.map(l => l.state))].sort();
  const sel = document.getElementById('filterState');
  states.forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = s; sel.appendChild(o); });
}

// ── ESTIMATOR ────────────────────────────────────────────────
let quality = 'standard';

const BASE_COST = {
  residential: 175,
  commercial:  220,
  renovation:  95,
  land_dev:    55,
  multifamily: 200,
};

const QUALITY_MULT = { standard: 1.0, premium: 1.35, luxury: 1.85 };

const FLOOR_MULT = { '1': 1.0, '2': 1.12, '3': 1.22, '4': 1.35 };

const EXTRAS = {
  featPool:      65000,
  featGarage:    35000,
  featBasement:  45000,
  featSolar:     25000,
  featElevator:  75000,
  featLandscape: 20000,
};

const EXTRA_LABELS = {
  featPool:      'Swimming Pool',
  featGarage:    'Garage (2-car)',
  featBasement:  'Basement',
  featSolar:     'Solar Panels',
  featElevator:  'Elevator',
  featLandscape: 'Landscaping',
};

function setQuality(q, btn) {
  quality = q;
  document.querySelectorAll('.bw-quality-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  calcEstimate();
}

function calcEstimate() {
  const sqft    = parseInt(document.getElementById('sqft').value) || 2000;
  const type    = document.getElementById('projType').value;
  const floors  = document.getElementById('floors').value;
  const region  = parseFloat(document.getElementById('region').value);
  const qm      = QUALITY_MULT[quality];
  const fm      = FLOOR_MULT[floors] || 1.0;
  const base    = BASE_COST[type] || 175;

  const costPerSqft = base * qm * fm * region;
  const materials   = sqft * costPerSqft * 0.45;
  const labor       = sqft * costPerSqft * 0.35;
  const permits     = sqft * costPerSqft * 0.05;
  const contingency = sqft * costPerSqft * 0.10;
  const overhead    = sqft * costPerSqft * 0.05;

  let extrasTotal = 0;
  const extraLines = [];
  Object.entries(EXTRAS).forEach(([id, cost]) => {
    if (document.getElementById(id)?.checked) {
      extrasTotal += cost * region;
      extraLines.push({ label: EXTRA_LABELS[id], cost: cost * region });
    }
  });

  const subtotal = sqft * costPerSqft;
  const total    = subtotal + extrasTotal;

  const rows = [
    { label: 'Materials',    pct: '45%', amt: materials },
    { label: 'Labor',        pct: '35%', amt: labor },
    { label: 'Permits & Fees', pct: '5%', amt: permits },
    { label: 'Contingency',  pct: '10%', amt: contingency },
    { label: 'Overhead & Profit', pct: '5%', amt: overhead },
  ];

  let html = rows.map(r => `
    <div class="estimate-row">
      <div class="d-flex justify-content-between align-items-center mb-1">
        <span>${r.label} <small class="text-muted-light">(${r.pct})</small></span>
        <span class="fw-bold">${fmt(r.amt)}</span>
      </div>
      <div class="progress bw-progress" style="height:4px">
        <div class="progress-bar bg-gold" style="width:${r.pct}"></div>
      </div>
    </div>
  `).join('');

  if (extraLines.length) {
    html += `<div class="estimate-extras mt-3"><div class="text-muted-light small mb-2 fw-bold">Special Features</div>`;
    html += extraLines.map(e => `
      <div class="d-flex justify-content-between small mb-1">
        <span><i class="bi bi-plus-circle text-gold me-1"></i>${e.label}</span>
        <span>${fmt(e.cost)}</span>
      </div>
    `).join('');
    html += `</div>`;
  }

  document.getElementById('estimateBreakdown').innerHTML = html;
  document.getElementById('totalEstimate').textContent = fmt(total);
  document.getElementById('costPerSqft').textContent = `${fmt(costPerSqft)} / sq ft`;
}

function saveEstimate() {
  const sqft  = document.getElementById('sqft').value;
  const type  = document.getElementById('projType').options[document.getElementById('projType').selectedIndex].text;
  const total = document.getElementById('totalEstimate').textContent;
  const perSF = document.getElementById('costPerSqft').textContent;
  const blob  = new Blob([`BuildWise Project Estimate\n${'='.repeat(40)}\nType: ${type}\nSq Ft: ${Number(sqft).toLocaleString()}\nQuality: ${quality}\n${'-'.repeat(40)}\nCost/Sq Ft: ${perSF}\nTotal: ${total}\n\nGenerated by BuildWise — buildwise.io\n`], {type:'text/plain'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'buildwise-estimate.txt';
  a.click();
}

// ── HIRE DIRECTORY ───────────────────────────────────────────
function getFilteredHire() {
  const q    = (document.getElementById('hireSearch')?.value || '').toLowerCase();
  const cat  = document.getElementById('hireCategory')?.value || '';
  const loc  = document.getElementById('hireLocation')?.value || '';

  return HIRE_DATA.filter(p => {
    if (q && !`${p.name} ${p.company} ${p.specialty}`.toLowerCase().includes(q)) return false;
    if (cat && p.category !== cat) return false;
    if (loc && p.location !== loc) return false;
    return true;
  });
}

function renderHire() {
  const data = getFilteredHire();
  document.getElementById('hireCount').textContent = `Showing ${data.length} of ${HIRE_DATA.length} professionals`;

  const grid = document.getElementById('hireGrid');
  if (!data.length) {
    grid.innerHTML = `<div class="col-12 text-center text-muted-light py-4">No professionals match your search.</div>`;
    return;
  }

  grid.innerHTML = data.map(p => `
    <div class="col-md-6 col-lg-4">
      <div class="bw-pro-card">
        <div class="pro-avatar">${p.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
        <div class="pro-info">
          <h6 class="fw-bold mb-0">${p.name}</h6>
          <div class="text-muted-light small">${p.company}</div>
          <div class="pro-category">${p.category}</div>
        </div>
        <div class="pro-details mt-3">
          <div class="pro-detail-row"><i class="bi bi-tools me-2 text-gold"></i>${p.specialty}</div>
          <div class="pro-detail-row"><i class="bi bi-geo-alt me-2 text-gold"></i>${p.location}</div>
          <div class="pro-detail-row"><i class="bi bi-briefcase me-2 text-gold"></i>${p.experience} years experience</div>
          <div class="pro-detail-row">${stars(p.rating)} <span class="ms-1 small text-gold">${p.rating}</span></div>
        </div>
        <button class="btn btn-gold w-100 mt-3 btn-sm" onclick="showContact(${p.id})">
          <i class="bi bi-envelope me-1"></i>Contact
        </button>
      </div>
    </div>
  `).join('');
}

function showContact(id) {
  const p = HIRE_DATA.find(x => x.id === id);
  if (!p) return;
  document.getElementById('contactModalTitle').textContent = `Contact ${p.name}`;
  document.getElementById('contactModalBody').innerHTML = `
    <div class="mb-3">
      <strong>${p.name}</strong> — ${p.company}<br/>
      <span class="text-muted-light small">${p.category} · ${p.location}</span>
    </div>
    <div class="mb-3">
      <div><i class="bi bi-telephone me-2 text-gold"></i>${p.phone}</div>
      <div><i class="bi bi-envelope me-2 text-gold"></i>${p.email}</div>
    </div>
    <hr class="border-gold">
    <div class="mb-3">
      <label class="form-label">Your Name</label>
      <input type="text" class="form-control bw-input" placeholder="Enter your name" />
    </div>
    <div class="mb-3">
      <label class="form-label">Your Email</label>
      <input type="email" class="form-control bw-input" placeholder="Enter your email" />
    </div>
    <div class="mb-3">
      <label class="form-label">Project Details</label>
      <textarea class="form-control bw-input" rows="3" placeholder="Describe your project…"></textarea>
    </div>
  `;
  new bootstrap.Modal(document.getElementById('contactModal')).show();
}

function resetHireFilters() {
  document.getElementById('hireSearch').value = '';
  document.getElementById('hireCategory').value = '';
  document.getElementById('hireLocation').value = '';
  renderHire();
}

function populateHireLocation() {
  const locs = [...new Set(HIRE_DATA.map(p => p.location))].sort();
  const sel = document.getElementById('hireLocation');
  locs.forEach(l => { const o = document.createElement('option'); o.value = l; o.textContent = l; sel.appendChild(o); });
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  populateStateFilter();
  populateHireLocation();
  renderLand();
  calcEstimate();
  renderHire();
});
