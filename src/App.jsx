import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownToLine, ArrowRight, Bell, CalendarDays, Check, ChevronDown,
  ChevronRight, CircleHelp, ClipboardList, CreditCard, Egg, FileBarChart2,
  FileSpreadsheet, FileText, HandCoins, LayoutDashboard, Menu,
  MoreHorizontal, PackageCheck, Plus, Search, Settings, ShoppingBasket, Truck,
  Users, Wallet, X, ChartNoAxesCombined, CircleDollarSign, Stethoscope,
} from "lucide-react";
import ModuleView from "./ModuleView.jsx";
import FarmEntryView from "./FarmEntryView.jsx";
import FarmDashboardView from "./FarmDashboardView.jsx";
import { makeInitialRecords, navigation } from "./moduleData.js";

const initialCustomers = [
  { id: 1, name: "Kali", business: "Kali Stores", phone: "+91 98422 18041", area: "Palladam", due: 20000, eggBalance: 384, todayQty: 384, todayRate: 6.9, cash: 15000, upi: 5000, status: "Paid" },
  { id: 2, name: "Prakash", business: "Prakash Traders", phone: "+91 98422 29710", area: "Tiruppur", due: 25000, eggBalance: 370, todayQty: 370, todayRate: 6.9, cash: 15000, upi: 10000, status: "Paid" },
  { id: 3, name: "Samuel", business: "Samuel & Sons", phone: "+91 98422 36125", area: "Avinashi", due: 41000, eggBalance: 895, todayQty: 895, todayRate: 6.9, cash: 40000, upi: 20000, status: "Partial" },
  { id: 4, name: "Karthi", business: "Karthi Agency", phone: "+91 94432 78654", area: "Palladam", due: 34500, eggBalance: 2372, todayQty: 2372, todayRate: 6.9, cash: 100000, upi: 65000, status: "Paid" },
  { id: 5, name: "Mari", business: "Mari Egg Centre", phone: "+91 98422 50772", area: "Udumalpet", due: 72010, eggBalance: 200, todayQty: 200, todayRate: 6.9, cash: 10000, upi: 5000, status: "Pending" },
  { id: 6, name: "Pap", business: "Pap Foods", phone: "+91 98422 63608", area: "Pollachi", due: 12000, eggBalance: 600, todayQty: 600, todayRate: 6.9, cash: 30000, upi: 10000, status: "Paid" },
  { id: 7, name: "Magendran", business: "Magendran Stores", phone: "+91 98422 79531", area: "Coimbatore", due: 18500, eggBalance: 420, todayQty: 420, todayRate: 6.9, cash: 20000, upi: 10000, status: "Partial" },
];

const initialSales = [
  { id: "BEM-00842", date: "24 Dec 2026", name: "Sri Venkatesa Stores", qty: 900, amount: 31500, payment: "Paid", delivery: "Delivered" },
  { id: "BEM-00841", date: "24 Dec 2026", name: "Anand Mess", qty: 600, amount: 21000, payment: "Paid", delivery: "Delivered" },
  { id: "BEM-00840", date: "24 Dec 2026", name: "City Hotel", qty: 1200, amount: 42000, payment: "Partial", delivery: "Partially delivered" },
  { id: "BEM-00839", date: "24 Dec 2026", name: "Siva Bakery", qty: 360, amount: 12600, payment: "Paid", delivery: "Delivered" },
  { id: "BEM-00838", date: "24 Dec 2026", name: "Raja Catering", qty: 840, amount: 29400, payment: "Pending", delivery: "Out for delivery" },
  { id: "BEM-00837", date: "24 Dec 2026", name: "Amma Foods", qty: 480, amount: 16800, payment: "Paid", delivery: "Delivered" },
];

const navIcons = {
  Dashboard: LayoutDashboard, "Farm dashboard": LayoutDashboard, Customers: Users,
  "Customer profile": ClipboardList, "Daily sales": ShoppingBasket, Deliveries: Truck,
  Collections: HandCoins, "Egg inventory": Egg, "Day closing": CalendarDays,
  Invoices: FileText, "WhatsApp & email": FileSpreadsheet, "Notification logs": Bell,
  Reports: FileBarChart2, "Excel import": FileSpreadsheet, Settings,
  "Flock & Birds": Egg, "Egg Production": Egg, "Daily Farm Entry": ClipboardList,
  "Feed Management": PackageCheck, "Health & Vaccination": CircleHelp,
  "Inventory & Stock": PackageCheck, "Sales & Customers": ShoppingBasket,
  "Purchases & Suppliers": Truck, "Accounts & Finance": Wallet,
  "Reports & Analytics": FileBarChart2, "Master Data": Users,
  "Flock Health & Weight": Stethoscope, "Vaccination Management": Bell,
  "Medicine & Treatment": CircleHelp, "Lab Management": FileBarChart2,
  "Tray & Returnable Management": PackageCheck, "Broker & Commission Management": HandCoins,
  "Supplier Master": Truck, "Vehicles & Assets": Truck, "Attendance & Salary": Users,
  "Payments & Customer Ledger": Wallet, "Income & Expense": CircleDollarSign,
  "Daily Market Rates": ChartNoAxesCombined, "Farm Production Reports": FileBarChart2,
  "Sales & Payment Reports": FileBarChart2, "Purchase & Inventory Reports": FileBarChart2,
  "Profit & Loss Reports": FileBarChart2, "Customer Master": Users, "Employee Management": Users,
  "Daily Sales Grid": ShoppingBasket, "Record Customer Payment": HandCoins,
  "Invoice Preview": FileText, "Bulk WhatsApp & Email Billing": FileSpreadsheet,
};

const formatCurrency = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
const trend = [
  { day: "18", sales: 55, collect: 26 },
  { day: "19", sales: 71, collect: 34 },
  { day: "20", sales: 37, collect: 22 },
  { day: "21", sales: 28, collect: 18 },
  { day: "22", sales: 49, collect: 29 },
  { day: "23", sales: 43, collect: 25 },
  { day: "24", sales: 78, collect: 48 },
];

function EggMark() {
  return <div className="brand-mark"><span className="egg-shape egg-one" /><span className="egg-shape egg-two" /><span className="egg-shape egg-three" /></div>;
}

function Sidebar({ active, setActive, open, onClose, workspace }) {
  return (
    <>
      {open && <button className="mobile-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo"><EggMark /><span className="brand-name">{workspace === "farm" ? <>sri krishna<br />poultry farm</> : <>blessing<br />egg mart</>}</span></div>
          <span className="brand-caption">{workspace === "farm" ? "FARM MANAGEMENT" : "WHOLESALE MANAGEMENT"}</span>
          <span className="brand-admin">ADMIN PORTAL</span>
        </div>
        <nav className="side-nav">
          {navigation[workspace].map((group) => (
            <div className="nav-group" key={group.heading}>
              <span className="nav-heading">{group.heading}</span>
              {group.items.map((label) => {
                const Icon = navIcons[label] || ClipboardList;
                return <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => { setActive(label); onClose(); }}>
                  <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
                  {label === "Deliveries" && <span className="nav-count">3</span>}
                </button>
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><CircleHelp size={17} /><div><b>Need a hand?</b><span>Visit our help center</span></div><ArrowRight size={14} /></div>
          <div className="sidebar-user"><div className="avatar avatar-sidebar">{workspace==="farm"?"KR":"RM"}</div><div><b>{workspace==="farm"?"R. Krishna Rao":"R. Moorthy"}</b><span>{workspace==="farm"?"Farm Manager":"Administrator"}</span></div><MoreHorizontal size={18} /></div>
          <div className="powered">Made with care for your business <span>✦</span></div>
        </div>
      </aside>
    </>
  );
}

function Header({ onMenu, onSearch, onNotifications, showSearch, workspace, onWorkspaceChange }) {
  return (
    <header className="topbar">
      <div className="topbar-left"><button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><b>{workspace==="farm"?"Sri Krishna Poultry Farm":"Blessing Egg Mart"}</b></div></div>
      <div className="topbar-actions">
        {showSearch && <button className="icon-button search-trigger" aria-label="Search" onClick={onSearch}><Search size={18} /></button>}
        <label className="workspace-select"><span>Workspace</span><select aria-label="Select workspace" value={workspace} onChange={(event) => onWorkspaceChange(event.target.value)}><option value="mart">Egg Mart</option><option value="farm">Poultry farm</option></select><ChevronDown size={13}/></label>
        <div className="top-date"><CalendarDays size={15} /> {workspace==="farm"?"Mon, 27 Jan 2025":"Thu, 24 Dec 2026"}</div>
        <button className="icon-button notification-button" aria-label="Notifications" onClick={onNotifications}><Bell size={18} /><i /></button>
        <div className="top-profile"><div className="avatar">{workspace==="farm"?"KR":"RM"}</div><div className="profile-label"><b>{workspace==="farm"?"R. Krishna Rao":"R. Moorthy"}</b><span>{workspace==="farm"?"Farm Manager":"Administrator"}</span></div><ChevronDown size={15} /></div>
      </div>
    </header>
  );
}

function MetricCard({ icon: Icon, label, value, note, variant, change }) {
  return (
    <article className={`metric-card ${variant || ""}`}>
      <div className="metric-icon"><Icon size={20} strokeWidth={1.8} /></div>
      <div className="metric-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
      {change && <span className="metric-change"><span>↗</span> {change}</span>}
    </article>
  );
}

function SalesChart({ period }) {
  const bars = trend.map((entry, index) => {
    const heightFactor = period === "30 days" ? [0.48, 0.64, 0.56, 0.36, 0.7, 0.55, 0.83][index] : entry.sales / 85;
    return { ...entry, salesHeight: Math.round(heightFactor * 160), collectHeight: Math.round((period === "30 days" ? heightFactor * 0.52 : entry.collect / 85) * 160) };
  });
  return (
    <div className="chart-area">
      <div className="chart-y-labels"><span>₹3,00,000</span><span>₹2,00,000</span><span>₹1,00,000</span><span>₹0</span></div>
      <div className="chart-plot">
        <div className="grid-line line-1" /><div className="grid-line line-2" /><div className="grid-line line-3" /><div className="grid-line line-4" />
        <div className="bar-groups">{bars.map((bar) => <div className="bar-group" key={bar.day} title={`${bar.day} Dec · Sales ${bar.sales * 3500} · Collection ${bar.collect * 3500}`}>
          <div className="bars"><span className="bar sales-bar" style={{ height: `${bar.salesHeight}px` }} /><span className="bar collection-bar" style={{ height: `${bar.collectHeight}px` }} /></div><small>{bar.day} Dec</small>
        </div>)}</div>
      </div>
    </div>
  );
}

function CollectionDonut() {
  return (
    <div className="donut-wrap"><div className="donut"><div className="donut-center"><small>Collected today</small><b>₹1,07,050</b></div></div>
      <div className="donut-key"><span><i className="key-cash" />Cash <b>₹60,650 <small>56.7%</small></b></span><span><i className="key-upi" />UPI <b>₹46,400 <small>43.3%</small></b></span></div>
    </div>
  );
}

function Dashboard({ customers, onViewCustomers, setActive, period, setPeriod, onNewSale, onExport, onFarmEntry }) {
  const totalDue = customers.reduce((sum, customer) => sum + Number(customer.due), 0);
  return (
    <>
      <section className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> YOUR BUSINESS AT A GLANCE</div><h1>Good morning, Moorthy <span className="wave">✦</span></h1><p>Here’s what’s happening with your egg mart today.</p></div>
        <div className="welcome-actions"><button className="button button-outline" onClick={onExport}><ArrowDownToLine size={16} /> Export summary</button><button className="button button-outline" onClick={onFarmEntry}><ClipboardList size={16} /> Daily farm entry</button><button className="button button-primary" onClick={onNewSale}><Plus size={17} /> New daily entry</button></div>
      </section>
      <section className="metric-grid">
        <MetricCard icon={Wallet} label="Total receivables" value={formatCurrency(totalDue + 423664)} note="Across all active customers" change="8.2%" />
        <MetricCard icon={Egg} label="Daily egg sales" value="₹2,64,000" note="1,250 trays · 7,680 eggs" variant="metric-sage" />
        <MetricCard icon={HandCoins} label="Daily collections" value="₹1,07,050" note="Cash & UPI received" variant="metric-cream" />
        <MetricCard icon={PackageCheck} label="Pending egg balance" value="31,348" note="Eggs with customers" variant="metric-lilac" />
      </section>
      <section className="insights-grid">
        <article className="panel trend-panel">
          <div className="panel-heading"><div><div className="section-title"><span className="title-icon"><ChartNoAxesCombined size={17} /></span><h2>Sales & collection trend</h2></div><p>Daily performance, last {period.toLowerCase()}</p></div>
            <div className="chart-controls"><div className="legend"><span><i className="legend-sales" />Sales</span><span><i className="legend-collection" />Collections</span></div><select aria-label="Chart range" value={period} onChange={(e) => setPeriod(e.target.value)}><option>7 days</option><option>30 days</option></select></div>
          </div>
          <SalesChart period={period} />
        </article>
        <article className="panel collection-panel">
          <div className="panel-heading"><div><div className="section-title"><span className="title-icon title-icon-lime"><CircleDollarSign size={17} /></span><h2>Collection mix</h2></div><p>Today · 24 December</p></div><button className="subtle-more" aria-label="More collection options"><MoreHorizontal size={18} /></button></div>
          <CollectionDonut />
        </article>
      </section>
      <section className="panel outstanding-panel">
        <div className="panel-heading outstanding-heading"><div><div className="section-title"><span className="title-icon title-icon-lime"><Users size={17} /></span><h2>Customer outstanding</h2><span className="heading-tag">Needs a little attention</span></div><p>Customers with open balances and pending egg quantities</p></div><button className="button button-small button-outline" onClick={onViewCustomers}>View all customers <ArrowRight size={15} /></button></div>
        <div className="table-scroll"><table><thead><tr><th>Customer</th><th>Area</th><th>Closing due</th><th>Egg balance</th><th>Last payment</th><th></th></tr></thead><tbody>
          {customers.slice(0, 5).map((customer, i) => <tr key={customer.id}><td><div className="customer-cell"><div className={`mini-avatar avatar-tone-${i % 4}`}>{customer.name.slice(0, 1)}</div><div><b>{customer.name}</b><small>{customer.business}</small></div></div></td><td className="muted-cell">{customer.area}</td><td><b>{formatCurrency(customer.due)}</b></td><td>{Number(customer.eggBalance).toLocaleString("en-IN")} eggs</td><td><span className={`status-pill status-${customer.status.toLowerCase()}`}><i />{customer.status}</span></td><td><button className="view-link" onClick={() => { setActive("Customer profile"); }} aria-label={`View ${customer.name}`}><ArrowRight size={16} /></button></td></tr>)}
        </tbody></table></div>
        <button className="mobile-view-all" onClick={onViewCustomers}>View all customers <ArrowRight size={15} /></button>
      </section>
      <footer className="page-footer"><span>© 2026 Blessing Egg Mart</span><span><span className="live-dot" /> All data is up to date</span><span>Need help? <b>Talk to support</b></span></footer>
    </>
  );
}

function CustomersView({ customers, search, setSearch, onAdd }) {
  const filtered = customers.filter((c) => `${c.name} ${c.business} ${c.area}`.toLowerCase().includes(search.toLowerCase()));
  return <><PageHeading eyebrow="CUSTOMER DIRECTORY" title="Your customers" subtitle="Keep every relationship, balance and delivery in one place." action={<button className="button button-primary" onClick={onAdd}><Plus size={17} /> Add customer</button>} />
    <section className="metric-grid compact-grid"><MetricCard icon={Users} label="Active customers" value={customers.length.toString().padStart(2, "0")} note="Across 8 delivery areas" /><MetricCard icon={Wallet} label="Total outstanding" value={formatCurrency(customers.reduce((sum,c)=>sum+Number(c.due),0))} note="Across all customers" variant="metric-sage" /><MetricCard icon={Egg} label="Eggs with customers" value={customers.reduce((sum,c)=>sum+Number(c.eggBalance),0).toLocaleString("en-IN")} note="Pending quantity balance" variant="metric-cream" /></section>
    <section className="panel data-panel"><div className="data-toolbar"><div><h2>All customers <span className="count-badge">{filtered.length}</span></h2><p>A little context goes a long way.</p></div><label className="table-search"><Search size={16} /><input placeholder="Search customers..." value={search} onChange={(e)=>setSearch(e.target.value)} /></label></div><div className="table-scroll"><table><thead><tr><th>Customer</th><th>Contact</th><th>Area</th><th>Outstanding</th><th>Egg balance</th><th>Status</th></tr></thead><tbody>{filtered.map((c,i)=><tr key={c.id}><td><div className="customer-cell"><div className={`mini-avatar avatar-tone-${i%4}`}>{c.name[0]}</div><div><b>{c.name}</b><small>{c.business}</small></div></div></td><td>{c.phone}</td><td>{c.area}</td><td><b>{formatCurrency(c.due)}</b></td><td>{Number(c.eggBalance).toLocaleString("en-IN")} eggs</td><td><span className={`status-pill status-${c.status.toLowerCase()}`}><i />{c.status}</span></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state"><Search size={24}/><b>No customers found</b><span>Try a different name or area.</span></div>}</div></section>
  </>;
}

function SalesView({ sales, onNewSale }) {
  return <><PageHeading eyebrow="DAILY OPERATIONS" title="Daily sales" subtitle="A clear view of today’s orders, payments and deliveries." action={<button className="button button-primary" onClick={onNewSale}><Plus size={17}/> New sale</button>} />
    <section className="metric-grid compact-grid"><MetricCard icon={ShoppingBasket} label="Today’s orders" value={sales.length.toString().padStart(2,"0")} note="Across all customers" /><MetricCard icon={CircleDollarSign} label="Sales value" value="₹1,53,300" note="For 4,380 eggs" variant="metric-sage"/><MetricCard icon={HandCoins} label="Collected" value="₹1,07,050" note="Cash & UPI received" variant="metric-cream"/></section>
    <section className="panel data-panel"><div className="data-toolbar"><div><h2>Recent sales <span className="count-badge">{sales.length}</span></h2><p>Showing orders for Thursday, 24 December 2026</p></div><button className="button button-outline button-small"><CalendarDays size={15}/> Today <ChevronDown size={14}/></button></div><div className="table-scroll"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Eggs</th><th>Amount</th><th>Payment</th><th>Delivery</th></tr></thead><tbody>{sales.map((s)=><tr key={s.id}><td><b className="invoice-code">{s.id}</b><small className="table-sub">{s.date}</small></td><td><b>{s.name}</b></td><td>{Number(s.qty).toLocaleString("en-IN")}</td><td><b>{formatCurrency(s.amount)}</b></td><td><span className={`status-pill status-${s.payment.toLowerCase()}`}><i/>{s.payment}</span></td><td><span className={`delivery-label ${s.delivery.toLowerCase().includes("out")?"delivery-out":""}`}><span/>{s.delivery}</span></td></tr>)}</tbody></table></div></section>
  </>;
}

function SimpleView({ active, setActive }) {
  const titles = {
    "Customer profile": ["Customer profile", "A closer look at each customer’s account, history and egg balance.", Users],
    Deliveries: ["Deliveries & collections", "Every delivery, payment and handoff — all in one place.", Truck],
    Collections: ["Payments & collections", "Track cash, UPI and pending collections at a glance.", HandCoins],
    "Egg inventory": ["Egg inventory", "Keep a real-time pulse on your daily stock movement.", Egg],
    "Day closing": ["Day closing", "Review the day’s books before you call it a day.", CalendarDays],
    Invoices: ["Invoices & statements", "Your billing, neatly sorted and ready to share.", FileText],
    "WhatsApp & email": ["WhatsApp & email", "Send thoughtful, timely updates to your customers.", FileSpreadsheet],
    Reports: ["Reports & insights", "A little perspective for the decisions ahead.", FileBarChart2],
    Settings: ["Business settings", "Make your workspace feel just right.", Settings],
  };
  const [title, subtitle, Icon] = titles[active] || titles.Reports;
  return <><PageHeading eyebrow="BLOSSOMING BUSINESS" title={title} subtitle={subtitle} action={<button className="button button-outline"><CalendarDays size={15}/> This month <ChevronDown size={14}/></button>} />
    <section className="panel coming-panel"><div className="coming-icon"><Icon size={26}/></div><span className="eyebrow"><span className="eyebrow-dot"/> YOUR WORKSPACE</span><h2>Everything in its own place.</h2><p>This section is ready for your team’s day-to-day workflow. Start from the dashboard or add a new sale to keep your business moving.</p><button className="button button-primary" onClick={()=>setActive("Dashboard")}>Back to dashboard <ArrowRight size={16}/></button><div className="coming-decoration"><EggMark/></div></section>
  </>;
}

function PageHeading({ eyebrow, title, subtitle, action }) {
  return <section className="welcome-row page-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/>{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div><div className="welcome-actions">{action}</div></section>;
}

function SaleModal({ customers, onClose, onSave }) {
  const [customer, setCustomer] = useState(customers[0]?.business || "");
  const [trays, setTrays] = useState("");
  const [eggsPerTray, setEggsPerTray] = useState("30");
  const [rate, setRate] = useState("6.90");
  const [loadQty, setLoadQty] = useState("");
  const [receivedQty, setReceivedQty] = useState("");
  const [cash, setCash] = useState("");
  const [upi, setUpi] = useState("");
  const [payment, setPayment] = useState("Cash + UPI");
  const [error, setError] = useState("");
  const selectedCustomer = customers.find((item) => item.business === customer);
  const qty = Number(trays) * Number(eggsPerTray);
  const amount = (qty * Number(rate)).toFixed(2);
  const collected = Number(cash || 0) + Number(upi || 0);
  const closingDue = Number(selectedCustomer?.due || 0) + Number(amount) - collected;
  const closingQty = Number(selectedCustomer?.eggBalance || 0) + (Number(loadQty || 0) - Number(receivedQty || 0)) * Number(eggsPerTray);
  const selectPayment = (value) => {
    setPayment(value);
    if (value === "Cash") { setCash(amount); setUpi("0"); }
    else if (value === "UPI") { setCash("0"); setUpi(amount); }
    else if (value === "Credit") { setCash("0"); setUpi("0"); }
    else { setCash(""); setUpi(""); }
  };
  const submit = (event) => {
    event.preventDefault();
    if (!customer || qty <= 0 || Number(rate) <= 0) { setError("Choose a customer and enter a valid quantity and rate."); return; }
    if (collected > Number(amount)) { setError("Cash and UPI cannot be more than the sale total."); return; }
    onSave({ customer, qty, trays: Number(trays), eggsPerTray: Number(eggsPerTray), rate: Number(rate), amount: Number(amount), loadQty: Number(loadQty || 0), receivedQty: Number(receivedQty || 0), cash: Number(cash || 0), upi: Number(upi || 0), payment });
  };
  return <Modal title="New sales entry" subtitle="Record today’s sale, payment and egg movement." onClose={onClose}><form onSubmit={submit} className="modal-form sales-entry-form">
    <div className="sales-preview-grid"><div><span>Opening due</span><b>{formatCurrency(selectedCustomer?.due || 0)}</b></div><div><span>Previous egg balance</span><b>{Number(selectedCustomer?.eggBalance || 0).toLocaleString("en-IN")} eggs</b></div><div><span>Closing due preview</span><b>{formatCurrency(closingDue)}</b></div><div><span>Closing qty preview</span><b>{closingQty.toLocaleString("en-IN")} eggs</b></div></div>
    <div className="form-section-label"><ShoppingBasket size={15}/> Sales transaction details</div>
    <div className="form-row"><label>Date<input type="date" defaultValue="2026-12-24"/></label><label>Customer<select value={customer} onChange={(e)=>setCustomer(e.target.value)}>{customers.map(c=><option key={c.id} value={c.business}>{c.name.toUpperCase()}</option>)}</select></label></div>
    <div className="form-row three-form-fields"><label>Sales qty (trays)<input type="number" min="1" value={trays} onChange={(e)=>setTrays(e.target.value)} placeholder="e.g. 12"/></label><label>Eggs per tray<input type="number" min="1" value={eggsPerTray} onChange={(e)=>setEggsPerTray(e.target.value)}/></label><label>Rate per egg (₹)<input type="number" min="0.01" step="0.01" value={rate} onChange={(e)=>setRate(e.target.value)}/></label></div>
    <div className="form-row"><label>Load qty (trays)<input type="number" min="0" value={loadQty} onChange={(e)=>setLoadQty(e.target.value)} placeholder="0"/></label><label>Received qty (trays)<input type="number" min="0" value={receivedQty} onChange={(e)=>setReceivedQty(e.target.value)} placeholder="0"/></label><label>Auto amount<input readOnly value={formatCurrency(amount)}/></label></div>
    <div className="form-row"><label>Collection mode<select value={payment} onChange={(e)=>selectPayment(e.target.value)}><option>Cash</option><option>UPI</option><option>Cash + UPI</option><option>Credit</option></select></label><label>Cash amount (₹)<input type="number" min="0" step="0.01" value={cash} onChange={(e)=>setCash(e.target.value)}/></label><label>UPI amount (₹)<input type="number" min="0" step="0.01" value={upi} onChange={(e)=>setUpi(e.target.value)}/></label></div>
    <label>Notes<textarea rows="2" maxLength="200" placeholder="Add any remarks (optional)..."/></label>
    <div className="modal-total"><span>Sale total · {qty.toLocaleString("en-IN")} eggs · {collected ? `${formatCurrency(collected)} collected` : "no payment recorded"}</span><b>{formatCurrency(amount)}</b></div>{error&&<p className="form-error">{error}</p>}
    <div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit"><Check size={16}/> Save sale</button></div>
  </form></Modal>;
}

function CustomerModal({ onClose, onSave }) {
  const [form,setForm]=useState({name:"",code:"",business:"",phone:"",whatsapp:"",email:"",area:"",address:"",openingDue:"0",openingEggBalance:"0",creditLimit:"0",paymentPreference:"Cash + UPI",deliveryRoute:"",status:"Active",notes:""});
  const [error,setError]=useState("");
  const change=(e)=>setForm({...form,[e.target.name]:e.target.value});
  const submit=(e)=>{e.preventDefault();if(!form.name.trim()||!form.business.trim()||!form.phone.trim()||!form.area.trim()){setError("Customer, business, phone and area are required.");return;}onSave({...form,code:form.code.trim()||`CUST-${String(Date.now()).slice(-6)}`});};
  return <Modal title="Add a customer" subtitle="Create a customer profile and set their opening balances." onClose={onClose}><form onSubmit={submit} className="modal-form customer-entry-form">
    <div className="form-section-label"><Users size={15}/> Customer details</div>
    <div className="form-row"><label>Customer name *<input name="name" value={form.name} onChange={change} placeholder="e.g. Arjun Kumar"/></label><label>Customer code<input name="code" value={form.code} onChange={change} placeholder="Auto-generated if blank"/></label></div>
    <div className="form-row"><label>Business name *<input name="business" value={form.business} onChange={change} placeholder="e.g. Arjun Stores"/></label><label>Area *<input name="area" value={form.area} onChange={change} placeholder="e.g. Palladam"/></label></div>
    <div className="form-row"><label>Mobile number *<input name="phone" value={form.phone} onChange={change} placeholder="+91 98765 43210"/></label><label>WhatsApp number<input name="whatsapp" value={form.whatsapp} onChange={change} placeholder="Optional"/></label></div>
    <div className="form-row"><label>Email<input type="email" name="email" value={form.email} onChange={change} placeholder="name@example.com"/></label><label>Delivery route<input name="deliveryRoute" value={form.deliveryRoute} onChange={change} placeholder="Optional route"/></label></div>
    <label>Address<textarea name="address" rows="2" value={form.address} onChange={change} placeholder="Enter delivery address"/></label>
    <div className="form-section-label"><Wallet size={15}/> Financial & account settings</div>
    <div className="form-row three-form-fields"><label>Opening due (₹)<input type="number" min="0" step="0.01" name="openingDue" value={form.openingDue} onChange={change}/></label><label>Opening egg balance<input type="number" min="0" name="openingEggBalance" value={form.openingEggBalance} onChange={change}/></label><label>Credit limit (₹)<input type="number" min="0" step="0.01" name="creditLimit" value={form.creditLimit} onChange={change}/></label></div>
    <div className="form-row"><label>Preferred payment mode<select name="paymentPreference" value={form.paymentPreference} onChange={change}><option>Cash + UPI</option><option>Cash</option><option>UPI</option><option>Bank transfer</option></select></label><label>Customer status<select name="status" value={form.status} onChange={change}><option>Active</option><option>Inactive</option><option>Credit review</option></select></label></div>
    <label>Notes<textarea name="notes" rows="2" maxLength="300" value={form.notes} onChange={change} placeholder="Special instructions or contact details"/></label>
    {error&&<p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit"><Plus size={16}/> Save customer</button></div>
  </form></Modal>;
}

function Modal({ title, subtitle, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose();}}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><span className="eyebrow"><span className="eyebrow-dot"/> BLESSING EGG MART</span><h2 id="modal-title">{title}</h2><p>{subtitle}</p></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={18}/></button></div>{children}</section></div>;
}

function Toast({ message, onClose }) {
  useEffect(()=>{const timer=setTimeout(onClose,3500);return()=>clearTimeout(timer);},[onClose]);
  return <div className="toast"><span className="toast-check"><Check size={15}/></span>{message}<button aria-label="Dismiss notification" onClick={onClose}><X size={15}/></button></div>;
}

export default function App() {
  const [active,setActive]=useState("Dashboard");
  const [workspace,setWorkspace]=useState("mart");
  const [customers,setCustomers]=useState(initialCustomers);
  const [sales,setSales]=useState(initialSales);
  const [period,setPeriod]=useState("7 days");
  const [search,setSearch]=useState("");
  const [globalSearch,setGlobalSearch]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [modal,setModal]=useState("");
  const [toast,setToast]=useState("");
  const [noticeOpen,setNoticeOpen]=useState(false);
  const [apiReady,setApiReady]=useState(false);
  const [records,setRecords]=useState(()=>{
    try { return { ...makeInitialRecords(), ...JSON.parse(localStorage.getItem("blessing-egg-mart-records") || "{}") }; }
    catch { return makeInitialRecords(); }
  });
  const customerSearch=useMemo(()=>search,[search]);

  useEffect(()=>{localStorage.setItem("blessing-egg-mart-records",JSON.stringify(records));},[records]);

  useEffect(()=>{
    let activeRequest=true;
    fetch("/api/health").then(async(response)=>{
      if(!response.ok)throw new Error("MySQL is unavailable; your changes are not connected to the database.");
      const health=await response.json();
      if(health.database!=="connected")return null;
      const [customerResponse,saleResponse]=await Promise.all([fetch("/api/customers"),fetch("/api/sales")]);
      if(!customerResponse.ok||!saleResponse.ok)throw new Error("The MySQL API could not load its records.");
      const [customerData,saleData]=await Promise.all([customerResponse.json(),saleResponse.json()]);
      return {customerData,saleData};
    }).then((data)=>{if(activeRequest&&data){if(data.customerData.length)setCustomers(data.customerData);if(data.saleData.length)setSales(data.saleData);setApiReady(true);}}).catch((error)=>{if(activeRequest)setToast(error.message);});
    return()=>{activeRequest=false;};
  },[]);

  const notify=useCallback((message)=>setToast(message),[]);
  const exportSummary=()=>{
    const rows=[["Customer","Business","Area","Outstanding (INR)","Egg balance"],...customers.map(c=>[c.name,c.business,c.area,c.due,c.eggBalance])];
    const csv=rows.map(row=>row.map((cell)=>`"${String(cell).replaceAll('"','""')}"`).join(",")).join("\r\n");
    const link=document.createElement("a");link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));link.download="blessing-egg-mart-summary.csv";link.click();URL.revokeObjectURL(link.href);notify("Your summary is ready to download.");
  };
  const saveSale=async(data)=>{
    const customerRecord=customers.find(c=>c.business===data.customer);
    const collected=data.cash+data.upi;
    const paymentStatus=collected>=data.amount?"Paid":collected>0?"Partial":"Pending";
    const paymentMethod=data.payment==="Cash + UPI"?"Split":data.payment;
    const sale={id:`BEM-${String(Date.now()).slice(-6)}`,date:"24 Dec 2026",name:customerRecord?.business||data.customer,qty:data.qty,amount:data.amount,payment:paymentStatus,delivery:"Out for delivery"};
    if(apiReady){try {const response=await fetch("/api/sales",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({customer_id:customerRecord?.id,quantity:data.qty,rate:data.rate,payment_method:paymentMethod,cash_amount:data.cash,upi_amount:data.upi})});if(!response.ok)throw new Error("Unable to save sale to the API.");const saved=await response.json();if(saved.id)sale.id=saved.id;}catch(error){notify(error.message);return;}}
    setCustomers((current)=>current.map((item)=>item.business===data.customer?{...item,due:Number(item.due)+data.amount-collected,eggBalance:Number(item.eggBalance)+(data.loadQty-data.receivedQty)*data.eggsPerTray}:item));
    setSales((current)=>[sale,...current]);setModal("");notify("Sale saved. Your daily ledger is up to date.");
  };
  const saveCustomer=async(data)=>{
    const customer={...data,id:Date.now(),due:Number(data.openingDue),eggBalance:Number(data.openingEggBalance),todayQty:0,todayRate:6.9,cash:0,upi:0};
    if(apiReady){try {const response=await fetch("/api/customers",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});if(!response.ok)throw new Error("Unable to save customer to the API.");const saved=await response.json();Object.assign(customer,saved);}catch(error){notify(error.message);return;}}
    setCustomers((current)=>[customer,...current]);setModal("");notify(`${data.name} has been added to your customers.`);
  };
  const showCustomers=()=>{setActive("Customers");setSearch("");};
  const changeWorkspace=(nextWorkspace)=>{setWorkspace(nextWorkspace);setActive("Dashboard");setSearch("");setGlobalSearch(false);};
  const openFarmEntry=()=>{setWorkspace("farm");setActive("Daily Farm Entry");setSearch("");setGlobalSearch(false);};
  const updateModuleRecords=useCallback((key,nextRows)=>setRecords((current)=>({...current,[key]:nextRows})),[]);
  const mainContent=()=>{
    if(workspace==="farm"){
      if(active==="Daily Farm Entry")return <FarmEntryView records={records} onRecordsChange={updateModuleRecords} notify={notify} apiReady={apiReady}/>;
      if(active==="Dashboard")return <FarmDashboardView onOpenModule={setActive}/>;
      return <ModuleView workspace={workspace} active={active} records={records} onRecordsChange={updateModuleRecords} notify={notify} apiReady={apiReady} onOpenFarmEntry={()=>setActive("Daily Farm Entry")} searchTerm={active==="Master Data"?search:undefined} onSearchChange={active==="Master Data"?setSearch:undefined}/>;
    }
    if(active==="Dashboard")return <Dashboard customers={customers} onViewCustomers={showCustomers} setActive={setActive} period={period} setPeriod={setPeriod} onNewSale={()=>setModal("sale")} onExport={exportSummary} onFarmEntry={openFarmEntry}/>;
    if(active==="Customers")return <CustomersView customers={customers} search={customerSearch} setSearch={setSearch} onAdd={()=>setModal("customer")}/>;
    if(active==="Daily sales")return <SalesView sales={sales} onNewSale={()=>setModal("sale")}/>;
    if(active==="Customer profile")return <ModuleView workspace="mart" active={active} records={records} onRecordsChange={updateModuleRecords} notify={notify} apiReady={apiReady}/>;
    return <ModuleView workspace="mart" active={active} records={records} onRecordsChange={updateModuleRecords} notify={notify} apiReady={apiReady}/>;
  };

  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} open={mobileOpen} onClose={()=>setMobileOpen(false)} workspace={workspace}/>
    <main className="main-shell"><Header onMenu={()=>setMobileOpen(true)} onSearch={()=>setGlobalSearch(!globalSearch)} showSearch={!globalSearch} onNotifications={()=>setNoticeOpen(!noticeOpen)} workspace={workspace} onWorkspaceChange={changeWorkspace}/>
      {globalSearch&&<div className="global-search"><Search size={16}/><input autoFocus placeholder={workspace==="farm"?"Search flocks, eggs, feed, stock...":"Search customers, sales, invoices..."} value={search} onChange={(e)=>{setSearch(e.target.value);if(e.target.value)setActive(workspace==="farm"?"Master Data":"Customers");}}/><button className="icon-button" onClick={()=>{setGlobalSearch(false);setSearch("");}} aria-label="Close search"><X size={16}/></button></div>}
      {noticeOpen&&<div className="notification-popover"><div className="notification-pop-head"><b>You’re all caught up</b><span>Today</span></div><div className="notification-item"><span className="notif-icon"><CreditCard size={16}/></span><div><b>Collection reminder</b><p>3 customer payments are still pending.</p><small>Just now</small></div></div><div className="notification-item"><span className="notif-icon notif-icon-gold"><Truck size={16}/></span><div><b>Deliveries on the way</b><p>2 orders are out for delivery today.</p><small>25 minutes ago</small></div></div></div>}
      <div className="page-content">{mainContent()}</div>
    </main>
    {modal==="sale"&&<SaleModal customers={customers} onClose={()=>setModal("")} onSave={saveSale}/>}
    {modal==="customer"&&<CustomerModal onClose={()=>setModal("")} onSave={saveCustomer}/>}
    {toast&&<Toast message={toast} onClose={()=>setToast("")}/>}
    <div className="db-indicator" title={apiReady?"Connected to MySQL API":"Using local demo data"}><span className={apiReady?"db-online":""}/>{apiReady?"Connected":"Demo mode"}</div>
  </div>;
}
