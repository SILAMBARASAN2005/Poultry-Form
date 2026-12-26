import { useEffect, useMemo, useState } from "react";
import {
  Activity, AlertTriangle, Bird, Check, ChevronDown, ClipboardList, Droplets,
  Egg, HeartPulse, Minus, Plus, RotateCcw, Save, Send, Scale, StickyNote,
  Wheat, X,
} from "lucide-react";

const recordKey = "farm:Daily Farm Entry";
const apiKey = "farm:daily-farm-entry";
const initialEntry = {
  farm: "Main Farm (SKPF-01)",
  flock: "Flock-24B (Layer)",
  date: "2025-01-27",
  shift: "Morning (06:00 AM – 02:00 PM)",
  openingBirds: 45280,
  additions: 0,
  removals: 0,
  naturalMortality: 42,
  culling: 0,
  openingFeed: 8650,
  feedIssued: 6820,
  feedWastage: 45,
  openingWater: 12400,
  waterIntake: 6200,
  normalEggs: 6670,
  crackedEggs: 90,
  dirtyEggs: 50,
  healthStatus: "Good",
  healthIssues: ["No abnormality"],
  sampleCount: 30,
  averageWeight: 1850,
  previousWeight: 1840,
  notes: "Flock active and feeding well. Litter is dry. No major health issues observed.",
};

const numericEntryFields = ["openingBirds", "additions", "removals", "naturalMortality", "culling", "openingFeed", "feedIssued", "feedWastage", "openingWater", "waterIntake", "normalEggs", "crackedEggs", "dirtyEggs", "sampleCount", "averageWeight", "previousWeight"];

function normalizeEntry(savedEntry) {
  const saved = savedEntry && typeof savedEntry === "object" && !Array.isArray(savedEntry) ? savedEntry : {};
  const normalized = {
    ...initialEntry,
    ...saved,
    farm: typeof saved.farm === "string" && saved.farm ? saved.farm : initialEntry.farm,
    flock: typeof saved.flock === "string" && saved.flock ? saved.flock : initialEntry.flock,
    date: typeof saved.date === "string" && saved.date ? saved.date : initialEntry.date,
    shift: typeof saved.shift === "string" && saved.shift ? saved.shift : initialEntry.shift,
    healthStatus: typeof saved.healthStatus === "string" && saved.healthStatus ? saved.healthStatus : initialEntry.healthStatus,
    healthIssues: Array.isArray(saved.healthIssues) ? saved.healthIssues.filter((issue) => typeof issue === "string") : initialEntry.healthIssues,
    notes: typeof saved.notes === "string" ? saved.notes : initialEntry.notes,
  };
  numericEntryFields.forEach((field) => {
    const value = saved[field];
    if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
      normalized[field] = initialEntry[field];
    }
  });
  return normalized;
}

const dateLabel = (value) => {
  if (!value) return "—";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

function FieldNumber({ label, value, onChange, unit = "", step = 1, tone = "" }) {
  return <div className="farm-field"><label>{label}</label><div className={`number-stepper ${tone}`}><button type="button" aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(0, Number(value || 0) - Number(step)))}><Minus size={13}/></button><input type="number" min="0" step={step} value={value} onChange={(event) => onChange(event.target.value)} aria-label={label}/><button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(Number(value || 0) + Number(step))}><Plus size={13}/></button>{unit && <span>{unit}</span>}</div></div>;
}

function ResultLine({ label, value, tone = "" }) {
  return <div className={`result-line ${tone}`}><span>{label}</span><b>{value}</b></div>;
}

function EntryCard({ id, icon: Icon, title, caption, tone = "", children }) {
  return <article className={`farm-entry-card ${tone}`} id={id}><div className="farm-card-title"><span className="farm-card-icon"><Icon size={17}/></span><div><h2>{title}</h2><p>{caption}</p></div></div>{children}</article>;
}

function EntrySelect({ label, value, options, onChange }) {
  return <label className="farm-select-field"><span>{label}</span><div><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={14}/></div></label>;
}

export default function FarmEntryView({ records, onRecordsChange, notify, apiReady }) {
  const [entry, setEntry] = useState(() => normalizeEntry(records[recordKey]?.find((item) => item?.formData)?.formData));
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState("live-birds");
  const [savedLabel, setSavedLabel] = useState("");

  useEffect(() => {
    if (!apiReady) return undefined;
    let cancelled = false;
    fetch(`/api/modules/${encodeURIComponent(apiKey)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load daily farm entries from MySQL.");
        return response.json();
      })
      .then((savedRows) => {
        if (cancelled) return;
        if (!Array.isArray(savedRows)) throw new Error("Daily farm entries returned an invalid response.");
        onRecordsChange(recordKey, savedRows);
        const latest = savedRows.find((item) => item?.formData);
        if (latest) setEntry(normalizeEntry(latest.formData));
      })
      .catch((error) => { if (!cancelled) notify(error.message); });
    return () => { cancelled = true; };
  }, [apiReady, notify, onRecordsChange]);

  const update = (key, value) => {
    setEntry((current) => ({ ...current, [key]: value }));
    setSavedLabel("");
  };
  const totals = useMemo(() => {
    const openingBirds = Number(entry.openingBirds || 0);
    const additions = Number(entry.additions || 0);
    const removals = Number(entry.removals || 0);
    const mortality = Number(entry.naturalMortality || 0) + Number(entry.culling || 0);
    const feedIssued = Number(entry.feedIssued || 0);
    const feedWastage = Number(entry.feedWastage || 0);
    const normalEggs = Number(entry.normalEggs || 0);
    const crackedEggs = Number(entry.crackedEggs || 0);
    const dirtyEggs = Number(entry.dirtyEggs || 0);
    const mortalityLimit = openingBirds * 0.001;
    const warnings = [];
    if (mortality > mortalityLimit) warnings.push({ kind: "danger", text: `Mortality (${mortality.toLocaleString("en-IN")}) is above the ${mortalityLimit.toFixed(0)}-bird review threshold.` });
    if (feedIssued > 0 && feedWastage / feedIssued > 0.005) warnings.push({ kind: "warning", text: `Feed wastage (${((feedWastage / feedIssued) * 100).toFixed(2)}%) is above the recommended 0.50%.` });
    const activeIssues = entry.healthIssues.filter((issue) => issue !== "No abnormality");
    if (activeIssues.length) warnings.push({ kind: "warning", text: `${activeIssues.length} health observation${activeIssues.length === 1 ? "" : "s"} need review.` });
    if (!warnings.length) warnings.push({ kind: "success", text: "Live balance is valid. No farm-entry checks need attention." });
    return {
      mortality,
      closingBirds: Math.max(0, openingBirds + additions - removals - mortality),
      feedUsed: Math.max(0, feedIssued - feedWastage),
      closingFeed: Math.max(0, Number(entry.openingFeed || 0) - feedIssued),
      closingWater: Number(entry.openingWater || 0) + Number(entry.waterIntake || 0),
      waterIntake: Number(entry.waterIntake || 0),
      totalEggs: normalEggs + crackedEggs + dirtyEggs,
      weightGain: Number(entry.averageWeight || 0) - Number(entry.previousWeight || 0),
      warnings,
    };
  }, [entry]);

  const saveEntry = async (status) => {
    if (!entry.farm || !entry.flock || !entry.date) {
      notify("Choose a farm, flock and entry date before saving.");
      return;
    }
    if (numericEntryFields.some((field) => !Number.isFinite(Number(entry[field])) || Number(entry[field]) < 0)) {
      notify("Farm entry counts, quantities and weights must be zero or greater.");
      return;
    }
    setSaving(true);
    const row = {
      date: dateLabel(entry.date),
      flock: entry.flock,
      opening: Number(entry.openingBirds || 0).toLocaleString("en-IN"),
      additions: Number(entry.additions || 0).toLocaleString("en-IN"),
      mortality: totals.mortality.toLocaleString("en-IN"),
      closing: totals.closingBirds.toLocaleString("en-IN"),
      feed: `${totals.feedUsed.toLocaleString("en-IN")} kg`,
      water: `${totals.waterIntake.toLocaleString("en-IN")} L`,
      eggs: totals.totalEggs.toLocaleString("en-IN"),
      status,
      formData: entry,
    };
    try {
      if (apiReady) {
        const response = await fetch(`/api/modules/${encodeURIComponent(apiKey)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ record: row }),
        });
        if (!response.ok) throw new Error("Unable to save this farm entry to MySQL.");
        const saved = await response.json();
        onRecordsChange(recordKey, [saved, ...(records[recordKey] || [])]);
      } else {
        onRecordsChange(recordKey, [{ ...row, _id: `daily-entry-${Date.now()}` }, ...(records[recordKey] || [])]);
      }
      setSavedLabel(`${status} · ${dateLabel(entry.date)}`);
      notify(status === "Draft" ? "Daily farm entry saved as a draft." : "Daily farm entry submitted successfully.");
    } catch (error) {
      notify(error.message);
    } finally {
      setSaving(false);
    }
  };

  const clearEntry = () => {
    if (window.confirm("Clear all entered farm values? Farm, flock, date and shift will be kept.")) {
      setEntry({
        ...initialEntry,
        farm: entry.farm,
        flock: entry.flock,
        date: entry.date,
        shift: entry.shift,
        openingBirds: 0,
        additions: 0,
        removals: 0,
        naturalMortality: 0,
        culling: 0,
        openingFeed: 0,
        feedIssued: 0,
        feedWastage: 0,
        openingWater: 0,
        waterIntake: 0,
        normalEggs: 0,
        crackedEggs: 0,
        dirtyEggs: 0,
        healthStatus: "Good",
        healthIssues: ["No abnormality"],
        sampleCount: 0,
        averageWeight: 0,
        previousWeight: 0,
        notes: "",
      });
      setSavedLabel("");
    }
  };

  const tabs = [
    ["live-birds", "Live Birds", Bird],
    ["feed-consumption", "Feed Consumption", Wheat],
    ["water-intake", "Water Intake", Droplets],
    ["mortality", "Mortality", HeartPulse],
    ["egg-production", "Egg Production", Egg],
    ["health-observation", "Health Observation", Activity],
    ["body-weight", "Body Weight", Scale],
    ["notes", "Notes", StickyNote],
  ];
  const toggleIssue = (issue) => {
    const selected = entry.healthIssues.includes(issue);
    if (issue === "No abnormality") update("healthIssues", selected ? [] : ["No abnormality"]);
    else update("healthIssues", selected ? entry.healthIssues.filter((item) => item !== issue) : [...entry.healthIssues.filter((item) => item !== "No abnormality"), issue]);
  };

  return <>
    <section className="farm-entry-welcome"><div className="farm-welcome-main"><div className="eyebrow"><span className="eyebrow-dot"/> FARM OPERATIONS · DAILY REGISTER</div><h1>Good morning, Krishna Rao! <span>✦</span></h1><p>Record today’s farm operations — birds, feed, water, eggs, health and more.</p></div><div className="farm-welcome-side"><span className="farm-welcome-sun">☀</span><span>Healthy flocks<br/>grow strong farms</span></div></section>
    <section className="farm-context-bar">
      <EntrySelect label="Farm *" value={entry.farm} options={["Main Farm (SKPF-01)", "Layer Farm (SKPF-02)", "Chick Unit (SKPF-03)"]} onChange={(value)=>update("farm",value)}/>
      <EntrySelect label="Flock *" value={entry.flock} options={["Flock-24B (Layer)", "Flock-F03 (Layer)", "Flock-A1 (Broiler)", "Flock-B2 (Broiler)"]} onChange={(value)=>update("flock",value)}/>
      <label className="farm-select-field"><span>Date *</span><input type="date" value={entry.date} onChange={(event)=>update("date",event.target.value)}/></label>
      <EntrySelect label="Shift *" value={entry.shift} options={["Morning (06:00 AM – 02:00 PM)", "Evening (02:00 PM – 10:00 PM)", "Night (10:00 PM – 06:00 AM)", "Full Day"]} onChange={(value)=>update("shift",value)}/>
    </section>
    <nav className="farm-entry-tabs" aria-label="Daily entry sections">{tabs.map(([id,label,Icon])=><a href={`#farm-card-${id}`} key={id} className={activeSection===id?"farm-tab-active":""} onClick={()=>setActiveSection(id)}><Icon size={15}/><span>{label}</span></a>)}</nav>
    <section className="farm-entry-layout">
      <div className="farm-entry-cards">
        <EntryCard id="farm-card-live-birds" icon={Bird} title="Live birds" caption="Bird count and flock movement for the day." tone="farm-tone-green">
          <div className="farm-entry-fields"><ResultLine label="Opening birds" value={Number(entry.openingBirds).toLocaleString("en-IN")}/><FieldNumber label="Additions (in)" value={entry.additions} onChange={(value)=>update("additions",value)}/><FieldNumber label="Removals (out)" value={entry.removals} onChange={(value)=>update("removals",value)}/><ResultLine label="Ending / live birds" value={totals.closingBirds.toLocaleString("en-IN")} tone="result-green"/></div>
        </EntryCard>
        <EntryCard id="farm-card-feed-consumption" icon={Wheat} title="Feed consumption" caption="Feed issued and consumed (kg)." tone="farm-tone-gold">
          <div className="farm-entry-fields"><ResultLine label="Opening feed stock" value={`${Number(entry.openingFeed).toLocaleString("en-IN")} kg`}/><FieldNumber label="Feed issued today" value={entry.feedIssued} onChange={(value)=>update("feedIssued",value)} unit="kg"/><FieldNumber label="Feed wastage" value={entry.feedWastage} onChange={(value)=>update("feedWastage",value)} unit="kg"/><ResultLine label="Feed used" value={`${totals.feedUsed.toLocaleString("en-IN")} kg`} tone="result-green"/></div>
        </EntryCard>
        <EntryCard id="farm-card-water-intake" icon={Droplets} title="Water intake" caption="Total water consumption (liters)." tone="farm-tone-blue">
          <div className="farm-entry-fields"><ResultLine label="Opening water" value={`${Number(entry.openingWater).toLocaleString("en-IN")} L`}/><FieldNumber label="Water intake" value={entry.waterIntake} onChange={(value)=>update("waterIntake",value)} unit="L"/><ResultLine label="Closing water" value={`${totals.closingWater.toLocaleString("en-IN")} L`} tone="result-green"/></div>
        </EntryCard>
        <EntryCard id="farm-card-mortality" icon={HeartPulse} title="Mortality" caption="Birds died or culled today." tone="farm-tone-rose">
          <div className="farm-entry-fields"><FieldNumber label="Natural mortality" value={entry.naturalMortality} onChange={(value)=>update("naturalMortality",value)}/><FieldNumber label="Culling / other" value={entry.culling} onChange={(value)=>update("culling",value)}/><ResultLine label="Total mortality" value={totals.mortality.toLocaleString("en-IN")} tone="result-red"/></div>
        </EntryCard>
        <EntryCard id="farm-card-egg-production" icon={Egg} title="Egg production" caption="Eggs collected today (numbers)." tone="farm-tone-cream">
          <div className="farm-entry-fields"><FieldNumber label="Normal eggs" value={entry.normalEggs} onChange={(value)=>update("normalEggs",value)}/><FieldNumber label="Cracked eggs" value={entry.crackedEggs} onChange={(value)=>update("crackedEggs",value)}/><FieldNumber label="Dirty / set aside" value={entry.dirtyEggs} onChange={(value)=>update("dirtyEggs",value)}/><ResultLine label="Total eggs" value={totals.totalEggs.toLocaleString("en-IN")} tone="result-green"/></div>
        </EntryCard>
        <EntryCard id="farm-card-health-observation" icon={Activity} title="Health observation" caption="General health and behavior of the flock." tone="farm-tone-blue">
          <label className="health-select"><span>Flock health status *</span><select value={entry.healthStatus} onChange={(event)=>update("healthStatus",event.target.value)}><option>Good</option><option>Under observation</option><option>Sick</option><option>Quarantine</option></select></label>
          <div className="health-issues">{["Coughing","Sneezing","Lameness","Diarrhea","Reduced feed intake","No abnormality"].map((issue)=><label key={issue}><input type="checkbox" checked={entry.healthIssues.includes(issue)} onChange={()=>toggleIssue(issue)}/>{issue}</label>)}</div>
        </EntryCard>
        <EntryCard id="farm-card-body-weight" icon={Scale} title="Body weight" caption="Average body weight of sample birds." tone="farm-tone-sage">
          <div className="farm-entry-fields"><FieldNumber label="No. of birds sampled" value={entry.sampleCount} onChange={(value)=>update("sampleCount",value)}/><FieldNumber label="Avg. body weight" value={entry.averageWeight} onChange={(value)=>update("averageWeight",value)} unit="g"/><ResultLine label="Previous avg. weight" value={`${Number(entry.previousWeight).toLocaleString("en-IN")} g`}/><ResultLine label="Weight gain" value={`${totals.weightGain>=0?"+":""}${totals.weightGain} g`} tone="result-green"/></div>
        </EntryCard>
        <EntryCard id="farm-card-notes" icon={StickyNote} title="Notes" caption="Remarks, observations, or any special events." tone="farm-tone-lilac">
          <textarea className="farm-notes" maxLength={500} value={entry.notes} onChange={(event)=>update("notes",event.target.value)} aria-label="Farm entry notes"/><div className="notes-count">{entry.notes.length} / 500</div>
        </EntryCard>
      </div>
      <aside className="farm-entry-aside">
        <section className="farm-summary-card"><div className="farm-aside-heading"><span className="farm-card-icon"><ClipboardList size={17}/></span><h2>Today’s summary — {entry.flock.split(" ")[0]}</h2></div>
          <ResultLine label="Opening birds" value={Number(entry.openingBirds).toLocaleString("en-IN")}/><ResultLine label="Additions (in)" value={Number(entry.additions).toLocaleString("en-IN")}/><ResultLine label="Mortality" value={totals.mortality.toLocaleString("en-IN")} tone="result-red"/><ResultLine label="Live balance" value={totals.closingBirds.toLocaleString("en-IN")} tone="result-green"/><div className="farm-summary-divider"/>
          <ResultLine label="Feed used" value={`${totals.feedUsed.toLocaleString("en-IN")} kg`}/><ResultLine label="Eggs produced" value={totals.totalEggs.toLocaleString("en-IN")}/><ResultLine label="Water intake" value={`${Number(entry.waterIntake).toLocaleString("en-IN")} L`}/>
        </section>
        <section className="farm-alert-card"><div className="farm-aside-heading"><span className="alert-heading-icon"><AlertTriangle size={17}/></span><h2>Validation alerts</h2><span className="alert-count">{totals.warnings.filter((item)=>item.kind!=="success").length}</span></div>
          {totals.warnings.map((warning,index)=><div className={`farm-alert ${warning.kind}`} key={index}><span>{warning.kind==="success"?<Check size={14}/>:<AlertTriangle size={14}/>}</span><p>{warning.text}</p></div>)}
        </section>
        {savedLabel&&<div className="farm-saved-state"><Check size={14}/><span>{savedLabel}</span></div>}
      </aside>
    </section>
    <div className="farm-entry-actions"><button className="button button-outline" onClick={clearEntry}><RotateCcw size={15}/> Clear entry</button><div><button className="button button-outline" disabled={saving} onClick={()=>saveEntry("Draft")}><Save size={15}/> Save draft</button><button className="button button-primary" disabled={saving} onClick={()=>saveEntry("Submitted")}><Send size={15}/> Submit entry</button><button className="button button-primary button-close-day" disabled={saving} onClick={()=>saveEntry("Closed")}><Check size={15}/> Day closing</button></div></div>
  </>;
}
