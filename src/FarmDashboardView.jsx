import { useState } from "react";
import {
  ArrowRight, BellRing, Bird, ClipboardList, Egg, FileBarChart2,
  HandCoins, PackageCheck, Plus, Stethoscope, Wheat,
} from "lucide-react";

const production = [
  { day: "21 Jan", eggs: 81, feed: 67 },
  { day: "22 Jan", eggs: 87, feed: 71 },
  { day: "23 Jan", eggs: 76, feed: 68 },
  { day: "24 Jan", eggs: 91, feed: 74 },
  { day: "25 Jan", eggs: 83, feed: 66 },
  { day: "26 Jan", eggs: 95, feed: 79 },
  { day: "27 Jan", eggs: 89, feed: 73 },
];

const alerts = [
  { label: "Grower feed", value: "360 kg left", tone: "warning" },
  { label: "ND vaccine", value: "Due in 2 days", tone: "urgent" },
  { label: "Water line · House 3", value: "Inspection due", tone: "neutral" },
];

function Metric({ icon: Icon, label, value, note, variant }) {
  return <article className={`metric-card ${variant || ""}`}>
    <div className="metric-icon"><Icon size={19} /></div>
    <div className="metric-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
  </article>;
}

function Shortcut({ icon: Icon, label, onClick }) {
  return <button className="farm-shortcut" onClick={onClick}><span><Icon size={17} /></span>{label}<ArrowRight size={14} /></button>;
}

export default function FarmDashboardView({ onOpenModule }) {
  const [period, setPeriod] = useState("7 days");
  return <>
    <section className="welcome-row page-heading farm-dashboard-heading">
      <div><div className="eyebrow"><span className="eyebrow-dot" /> FARM OVERVIEW · MONDAY, 27 JANUARY 2025</div><h1>Farm dashboard</h1><p>A live view of flock health, production, stock and farm operations.</p></div>
      <div className="welcome-actions">
        <button className="button button-outline" onClick={() => onOpenModule("Reports & Analytics")}><FileBarChart2 size={15} /> Reports</button>
        <button className="button button-primary" onClick={() => onOpenModule("Daily Farm Entry")}><Plus size={16} /> Daily farm entry</button>
      </div>
    </section>

    <section className="metric-grid module-metrics farm-dashboard-metrics">
      <Metric icon={Bird} label="Live birds" value="48,650" note="Across 12 active flocks" />
      <Metric icon={Egg} label="Eggs collected today" value="45,280" note="↑ 2.6% vs yesterday" variant="metric-sage" />
      <Metric icon={Wheat} label="Feed consumed" value="6,820 kg" note="Across active flocks" variant="metric-cream" />
      <Metric icon={HandCoins} label="Customer outstanding" value="₹8,42,500" note="Across 126 customers" variant="metric-lilac" />
      <Metric icon={Stethoscope} label="Birds under observation" value="620" note="Follow-up across 2 flocks" />
      <Metric icon={PackageCheck} label="Low stock alerts" value="8 items" note="3 items need attention" variant="metric-sage" />
      <Metric icon={ClipboardList} label="Vaccinations due" value="5" note="Within the next 7 days" variant="metric-cream" />
      <Metric icon={Egg} label="Saleable eggs" value="44,920" note="99.2% of daily production" variant="metric-lilac" />
    </section>

    <section className="farm-dashboard-grid">
      <article className="panel farm-chart-panel">
        <div className="panel-heading">
          <div><div className="section-title"><span className="title-icon"><Egg size={16} /></span><h2>Production & feed trend</h2></div><p>Daily egg production and feed usage</p></div>
          <select aria-label="Production chart range" value={period} onChange={(event) => setPeriod(event.target.value)}><option>7 days</option><option>30 days</option></select>
        </div>
        <div className="farm-chart-legend"><span><i className="farm-legend-eggs" />Eggs collected</span><span><i className="farm-legend-feed" />Feed consumed</span></div>
        <div className="farm-chart">
          {production.map((item, index) => <div className="farm-chart-column" key={item.day}>
            <div className="farm-chart-bars"><i className="farm-bar-eggs" style={{ height: `${period === "7 days" ? item.eggs : 56 + ((index * 17) % 38)}%` }} /><i className="farm-bar-feed" style={{ height: `${period === "7 days" ? item.feed : 48 + ((index * 13) % 36)}%` }} /></div>
            <span>{period === "7 days" ? item.day : `${index * 4 + 1} Jan`}</span>
          </div>)}
        </div>
      </article>
      <article className="panel farm-closing-panel">
        <div className="panel-heading">
          <div><div className="section-title"><span className="title-icon title-icon-lime"><ClipboardList size={16} /></span><h2>Today’s closing</h2></div><p>27 January 2025 · Farm total</p></div>
          <button className="subtle-more" aria-label="Open farm entry" onClick={() => onOpenModule("Daily Farm Entry")}><ArrowRight size={16} /></button>
        </div>
        <div className="farm-closing-list">
          <div><span>Opening birds</span><b>48,690</b></div>
          <div><span>Mortality / removed</span><b>40</b></div>
          <div><span>Closing live birds</span><b>48,650</b></div>
          <div><span>Feed used</span><b>6,820 kg</b></div>
          <div><span>Eggs collected</span><b>45,280</b></div>
        </div>
        <button className="button button-primary farm-closing-button" onClick={() => onOpenModule("Daily Farm Entry")}>Review daily entry <ArrowRight size={14} /></button>
      </article>
    </section>

    <section className="farm-dashboard-grid farm-dashboard-lower">
      <article className="panel farm-alert-panel">
        <div className="panel-heading"><div><div className="section-title"><span className="title-icon title-icon-lime"><BellRing size={16} /></span><h2>Alerts & reminders</h2></div><p>Items that may need your attention</p></div><span className="count-badge">3</span></div>
        <div className="farm-alert-list">{alerts.map((alert) => <div className={`farm-dashboard-alert ${alert.tone}`} key={alert.label}><span className="alert-dot" /><div><b>{alert.label}</b><small>{alert.value}</small></div><ArrowRight size={14} /></div>)}</div>
        <button className="farm-text-link" onClick={() => onOpenModule("Inventory & Stock")}>View all alerts <ArrowRight size={13} /></button>
      </article>
      <article className="panel farm-shortcuts-panel">
        <div className="panel-heading"><div><div className="section-title"><span className="title-icon"><Plus size={16} /></span><h2>Quick actions</h2></div><p>Jump into your daily workflows</p></div></div>
        <div className="farm-shortcuts">
          <Shortcut icon={Egg} label="Record egg production" onClick={() => onOpenModule("Egg Production")} />
          <Shortcut icon={Wheat} label="Update feed & water" onClick={() => onOpenModule("Feed Management")} />
          <Shortcut icon={Stethoscope} label="Add health record" onClick={() => onOpenModule("Flock Health & Weight")} />
          <Shortcut icon={HandCoins} label="Record sale or payment" onClick={() => onOpenModule("Sales & Customers")} />
        </div>
      </article>
    </section>

    <section className="panel farm-entry-summary">
      <div className="panel-heading"><div><div className="section-title"><span className="title-icon"><ClipboardList size={16} /></span><h2>Recent farm entries</h2></div><p>Daily activity saved for your active flocks</p></div><button className="button button-small button-outline" onClick={() => onOpenModule("Daily Farm Entry")}>Open daily entry <ArrowRight size={14} /></button></div>
      <div className="table-scroll"><table><thead><tr><th>Date</th><th>Flock</th><th>Opening birds</th><th>Mortality</th><th>Closing birds</th><th>Feed used</th><th>Eggs collected</th><th>Status</th></tr></thead><tbody>
        <tr><td>27 Jan 2025</td><td>Layer F-03</td><td>10,000</td><td>5</td><td>9,995</td><td>1,100 kg</td><td>9,200</td><td><span className="status-pill status-completed"><i />Submitted</span></td></tr>
        <tr><td>27 Jan 2025</td><td>Layer F-02</td><td>12,500</td><td>12</td><td>12,488</td><td>1,760 kg</td><td>11,620</td><td><span className="status-pill status-completed"><i />Submitted</span></td></tr>
        <tr><td>27 Jan 2025</td><td>Layer F-01</td><td>8,840</td><td>8</td><td>8,832</td><td>1,520 kg</td><td>8,310</td><td><span className="status-pill status-pending"><i />Needs review</span></td></tr>
      </tbody></table></div>
    </section>

    <footer className="page-footer"><span>© 2025 Sri Krishna Poultry Farm</span><span><span className="live-dot" /> Farm records updated today</span><span>Need help? <b>Talk to support</b></span></footer>
  </>;
}
