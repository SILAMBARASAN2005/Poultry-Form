import { useEffect, useMemo, useState } from "react";
import { ArrowDownToLine, ArrowRight, Check, ChevronDown, ClipboardList, Plus, Search, Trash2, Upload, X } from "lucide-react";
import { modules } from "./moduleData.js";

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const prettify = (value) => value === undefined || value === null || value === "" ? "—" : String(value);

function RecordModal({ title, fields, record, onClose, onSave }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(([key, _label, type]) => {
    const value = record?.[key] ?? "";
    if (type !== "date" || !value) return [key, value];
    const parsed = new Date(value);
    return [key, Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10)];
  })));
  const [error, setError] = useState("");
  const save = (event) => {
    event.preventDefault();
    const first = fields.find(([key]) => !String(values[key] ?? "").trim());
    if (first) { setError(`${first[1]} is required.`); return; }
    onSave(values);
  };
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="record-title">
      <div className="modal-heading"><div><span className="eyebrow"><span className="eyebrow-dot" /> BUSINESS WORKSPACE</span><h2 id="record-title">{title}</h2><p>Keep this record accurate and up to date.</p></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={18}/></button></div>
      <form className="modal-form" onSubmit={save}>
        {fields.map(([key, label, type]) => <label key={key}>{label}<input type={type || "text"} min={type === "number" ? "0" : undefined} step={type === "number" ? "any" : undefined} value={values[key] ?? ""} onChange={(event) => setValues({ ...values, [key]: event.target.value })} placeholder={`Enter ${label.toLowerCase()}`} /></label>)}
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary"><Check size={16}/>{record ? "Save changes" : "Add record"}</button></div>
      </form>
    </section>
  </div>;
}

function csvEscape(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function parseCsv(text) {
  const records = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"' && quoted && text[index + 1] === '"') { value += '"'; index += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(value.trim()); value = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(value.trim());
      if (row.some(Boolean)) records.push(row);
      row = [];
      value = "";
    } else value += char;
  }
  row.push(value.trim());
  if (row.some(Boolean)) records.push(row);
  return records;
}

export default function ModuleView({ workspace, active, records, onRecordsChange, notify, apiReady, onOpenFarmEntry, searchTerm, onSearchChange }) {
  const key = `${workspace}:${active}`;
  const apiKey = `${workspace}:${active.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const config = modules[workspace]?.[active];
  const rows = records[key] || config?.rows || [];
  const [localSearch, setLocalSearch] = useState("");
  const [filter, setFilter] = useState("All records");
  const [activeTab, setActiveTab] = useState("all");
  const [filterValues, setFilterValues] = useState({});
  const [modal, setModal] = useState(null);
  const [importedCount, setImportedCount] = useState(0);
  const searchColumns = config?.columns || [];
  const search = searchTerm === undefined ? localSearch : searchTerm;
  const setSearch = onSearchChange || setLocalSearch;
  useEffect(() => {
    setLocalSearch("");
    setFilter("All records");
    setActiveTab("all");
    setFilterValues({});
    setModal(null);
  }, [key]);
  useEffect(() => {
    if (!apiReady || !config) return undefined;
    let cancelled = false;
    fetch(`/api/modules/${encodeURIComponent(apiKey)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load records from MySQL.");
        return response.json();
      })
      .then((savedRows) => { if (!cancelled) onRecordsChange(key, savedRows); })
      .catch((error) => { if (!cancelled) notify(error.message); });
    return () => { cancelled = true; };
  }, [apiKey, apiReady, config, key, notify, onRecordsChange]);
  const filtered = useMemo(() => rows.filter((item) => {
    const matchesText = searchColumns.some((column) => String(item[column] ?? "").toLowerCase().includes(search.toLowerCase()));
    const matchesFilter = filter === "All records" || String(item.status || "").toLowerCase().includes(filter.toLowerCase());
    const activeTabConfig = config?.tabs?.find((tab) => tab.value === activeTab);
    const tabHasRows = config?.tabField && activeTab !== "all" && rows.some((row) => String(row[config.tabField] ?? "") === activeTab);
    const matchesTab = !config?.tabField || activeTab === "all" || !tabHasRows || String(item[config.tabField] ?? "") === activeTab;
    const matchesFilters = (config?.filters || []).every((filterConfig, index) => {
      const selectedValue = filterValues[index] ?? filterConfig.allValue;
      return selectedValue === filterConfig.allValue || String(item[filterConfig.field] ?? "") === selectedValue;
    });
    return matchesText && matchesFilter && matchesTab && matchesFilters && Boolean(activeTabConfig || !config?.tabs?.length);
  }), [activeTab, config, filter, filterValues, rows, search, searchColumns]);
  if (!config) return null;

  const persist = (nextRows) => onRecordsChange(key, nextRows);
  const save = async (values) => {
    const record = { ...modal?.record, ...values, status: modal?.record?.status || "Active" };
    if (apiReady) {
      try {
        const response = await fetch(`/api/modules/${encodeURIComponent(apiKey)}`, {
          method: modal?.record ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(modal?.record ? { id: modal.record._id, changes: record } : { record }),
        });
        if (!response.ok) throw new Error("Unable to save this record to MySQL.");
        const saved = await response.json();
        if (modal?.record) persist(rows.map((item) => item._id === modal.record._id ? saved : item));
        else persist([saved, ...rows]);
      } catch (error) {
        notify(error.message);
        return;
      }
    } else if (modal?.record) {
      persist(rows.map((item) => item._id === modal.record._id ? { ...item, ...record } : item));
    } else {
      persist([{ ...record, _id: `${workspace}-${Date.now()}` }, ...rows]);
    }
    setModal(null);
    notify(modal?.record ? "Record updated successfully." : `${active} record added successfully.`);
  };
  const updateStatus = async (item) => {
    const transitions = {
      Deliveries: { Scheduled: "In transit", "In transit": "Delivered", Delivered: "Collected", Collected: "Scheduled" },
      Collections: { Pending: "Verified", Partial: "Verified", Verified: "Pending" },
      "Egg inventory": { Reconciled: "Review", Review: "Reconciled" },
      "Day closing": { Open: "Closed", Closed: "Open" },
      Invoices: { Sent: "Pending", Pending: "Sent" },
      "WhatsApp & email": { Failed: "Queued", Queued: "Sent", Sent: "Delivered" },
      "Notification logs": { Failed: "Queued", Queued: "Sent", Sent: "Delivered" },
    };
    const statusField = active === "Deliveries" ? "delivery" : "status";
    const changes = { ...item, [statusField]: transitions[active]?.[item[statusField]] || "In progress" };
    if (apiReady) {
      try {
        const response = await fetch(`/api/modules/${encodeURIComponent(apiKey)}`, {
          method: "PATCH", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item._id, changes }),
        });
        if (!response.ok) throw new Error("Unable to update this record in MySQL.");
        const saved = await response.json();
        persist(rows.map((record) => record._id === item._id ? saved : record));
      } catch (error) { notify(error.message); return; }
    } else {
      persist(rows.map((record) => record._id === item._id ? changes : record));
    }
    notify(`${active} status updated.`);
  };
  const deleteRecord = async (item) => {
    if (!window.confirm(`Remove this ${active.toLowerCase()} record?`)) return;
    if (apiReady) {
      try {
        const response = await fetch(`/api/modules/${encodeURIComponent(apiKey)}/${encodeURIComponent(item._id)}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Unable to remove this record from MySQL.");
      } catch (error) { notify(error.message); return; }
    }
    persist(rows.filter((record) => record._id !== item._id));
    notify("Record removed.");
  };
  const exportRows = () => {
    const csv = [config.columns.map((column) => config.labels[column] || column), ...filtered.map((item) => config.columns.map((column) => item[column] ?? ""))]
      .map((line) => line.map(csvEscape).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${active.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    notify("Your CSV export is ready.");
  };
  const importFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const [header, ...data] = parseCsv(await file.text());
      if (!header || !data.length) throw new Error("The CSV must include a header row and at least one record.");
      const headerMap = header.map((cell) => cell.toLowerCase().replaceAll(/[^a-z0-9]+/g, ""));
      const imported = data.map((cells, index) => {
        const record = {};
        config.fields.forEach(([field, label], fieldIndex) => {
          const matchingHeader = headerMap.indexOf(label.toLowerCase().replaceAll(/[^a-z0-9]+/g, ""));
          const sourceIndex = matchingHeader >= 0 ? matchingHeader : fieldIndex;
          record[field] = cells[sourceIndex] || "";
        });
        return { ...record, status: "Active", _id: `import-${Date.now()}-${index}` };
      });
      if (apiReady) {
        const response = await fetch(`/api/modules/${encodeURIComponent(apiKey)}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ records: imported }) });
        if (!response.ok) throw new Error("Unable to import records into MySQL.");
        persist([...await response.json(), ...rows]);
      } else {
        persist([...imported, ...rows]);
      }
      setImportedCount((count) => count + imported.length);
      notify(`${imported.length} CSV records imported.`);
    } catch (error) {
      notify(error.message || "Unable to read this CSV file.");
    } finally {
      event.target.value = "";
    }
  };

  return <>
    <section className="welcome-row page-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/>{config.eyebrow}</div><h1>{config.title}</h1><p>{config.subtitle}</p></div><div className="welcome-actions">
      {workspace === "farm" && active === "Dashboard" && <button className="button button-primary" onClick={onOpenFarmEntry}><ClipboardList size={16}/> Daily farm entry</button>}
      {(active === "Excel import" || active === "Master Data") && <label className="button button-outline file-button"><Upload size={15}/> Choose CSV<input type="file" accept=".csv,text/csv" onChange={importFile}/></label>}
      <button className="button button-outline" onClick={exportRows}><ArrowDownToLine size={15}/> Export CSV</button>
      {config.fields.length > 0 && <button className="button button-primary" onClick={() => setModal({ record: null })}><Plus size={16}/>{active === "Day closing" ? "Start review" : active === "Egg inventory" ? "Stock adjustment" : active === "Collections" ? "Record payment" : active === "Egg Production" ? "Record production" : `Add ${active === "Flock & Birds" ? "flock" : "record"}`}</button>}
      {active === "Day closing" && <button className="button button-primary" onClick={() => { const open = rows.some((item) => item.status === "Open"); if (!open) { notify("Verify the closing stock before closing this day."); return; } updateStatus(rows.find((item) => item.status === "Open")); }}>Close day <Check size={15}/></button>}
    </div></section>
    <section className="metric-grid module-metrics">{config.metrics.map(([label, value, note], index) => <article className={`metric-card ${["","metric-sage","metric-cream","metric-lilac"][index]}`} key={label}><div className="metric-icon"><ClipboardList size={19}/></div><div className="metric-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div></article>)}</section>
    <section className="panel data-panel module-data">
      <div className="module-tabs">
        <div className="tab-list">{config.tabs
          ? config.tabs.map((tab) => <button key={tab.value} className={activeTab === tab.value ? "tab-active" : ""} onClick={() => { setActiveTab(tab.value); setFilter("All records"); }}>{tab.label}</button>)
          : ["All records","Active","Pending","Needs attention"].map((item)=><button key={item} className={filter===item?"tab-active":""} onClick={()=>setFilter(item)}>{item}</button>)}
        </div><span className="count-badge">{filtered.length} records</span>
      </div>
      {config.filters?.length > 0 && <div className="module-filter-bar">{config.filters.map((filterConfig, index) => <label key={filterConfig.label}>{filterConfig.label}<select value={filterValues[index] ?? filterConfig.allValue} onChange={(event) => setFilterValues((current) => ({ ...current, [index]: event.target.value }))}><option value={filterConfig.allValue}>{filterConfig.allValue}</option>{filterConfig.options.map((option) => <option value={option} key={option}>{option}</option>)}</select></label>)}</div>}
      <div className="data-toolbar module-toolbar"><div><h2>{active === "Excel import" ? "Import preview" : `${config.title} register`} <span className="count-badge">{filtered.length}</span></h2><p>{(active === "Excel import" || active === "Master Data") ? `${importedCount} rows imported this session · Customer, supplier and opening balance records` : "Search, review and update your business records."}</p></div><label className="table-search"><Search size={16}/><input placeholder={`Search ${active.toLowerCase()}...`} value={search} onChange={(event)=>setSearch(event.target.value)}/></label></div>
      <div className="table-scroll"><table><thead><tr>{config.columns.map((column)=><th key={column}>{config.labels[column] || column}</th>)}<th>Action</th></tr></thead><tbody>
        {filtered.map((item,index)=><tr key={item._id || `${active}-${index}`}>{config.columns.map((column)=><td key={column}>{column==="status"?<span className={`status-pill status-${String(item[column]||"active").toLowerCase().replaceAll(" ","-")}`}><i/>{prettify(item[column])}</span>:column==="amount"||column==="due"?<b>{prettify(item[column])}</b>:prettify(item[column])}</td>)}<td><span className="row-actions"><button className="row-action" onClick={()=>config.action && config.actionBehavior !== "edit" ? updateStatus(item) : setModal({record:item})}>{config.action || "Edit"} <ArrowRight size={13}/></button><button className="row-delete" onClick={()=>deleteRecord(item)} aria-label={`Delete ${item.code || item.name || item.customer || active} record`}><Trash2 size={13}/></button></span></td></tr>)}
      </tbody></table>
      {filtered.length===0&&<div className="empty-state"><Search size={24}/><b>No records found</b><span>Try another search or add a new record.</span></div>}</div>
      <div className="table-bottom"><span>Showing {filtered.length} of {rows.length} records</span><button className="page-button" disabled><ChevronDown size={14}/></button></div>
    </section>
    {config.insightCards?.length > 0 && <section className="module-insights">{config.insightCards.map((card) => <article className="panel module-insight-card" key={card.title}><h2>{card.title}</h2><div>{card.rows.map(([label, value]) => <p key={label}><span>{label}</span><b>{value}</b></p>)}</div></article>)}</section>}
    {(active === "Excel import" || active === "Master Data") && <section className="panel import-note"><div><span className="eyebrow"><span className="eyebrow-dot"/> IMPORT CHECKLIST</span><p>Choose a CSV with column names in the first row. Match customer and opening balance fields; verify the preview before importing business data.</p></div><button className="button button-outline button-small" onClick={exportRows}><ArrowDownToLine size={14}/> Download template</button></section>}
    <footer className="page-footer"><span>© 2026 {workspace === "farm" ? "Sri Krishna Poultry Farm" : "Blessing Egg Mart"}</span><span><span className="live-dot"/>{apiReady ? "MySQL connected" : "Demo data · local to this browser"}</span><span>Need help? <b>Talk to support</b></span></footer>
    {modal && config.fields.length > 0 && <RecordModal title={`${modal.record ? "Edit" : "Add"} ${config.title.toLowerCase()} record`} fields={config.fields} record={modal.record} onClose={()=>setModal(null)} onSave={save}/>}
  </>;
}
