import { supplementalFarmModules, supplementalMartModules } from "./supplementalModules.js";

export const navigation = {
  farm: [
    { heading: "Farm workspace", items: ["Dashboard", "Flock & Birds", "Egg Production", "Daily Farm Entry", "Feed Management", "Health & Vaccination", "Inventory & Stock"] },
    { heading: "Business", items: ["Sales & Customers", "Purchases & Suppliers", "Accounts & Finance"] },
    { heading: "Health & operations", items: ["Flock Health & Weight", "Vaccination Management", "Medicine & Treatment", "Lab Management", "Tray & Returnable Management", "Broker & Commission Management"] },
    { heading: "Finance & people", items: ["Supplier Master", "Vehicles & Assets", "Attendance & Salary", "Payments & Customer Ledger", "Income & Expense", "Daily Market Rates"] },
    { heading: "Reports & masters", items: ["Farm Production Reports", "Sales & Payment Reports", "Purchase & Inventory Reports", "Profit & Loss Reports", "Customer Master", "Employee Management"] },
    { heading: "Insights & setup", items: ["Reports & Analytics", "Master Data", "Settings"] },
  ],
  mart: [
    { heading: "Overview", items: ["Dashboard"] },
    { heading: "Masters", items: ["Customers", "Customer profile"] },
    { heading: "Operations", items: ["Daily sales", "Daily Sales Grid", "Deliveries", "Collections", "Record Customer Payment", "Egg inventory", "Day closing"] },
    { heading: "Billing", items: ["Invoices", "Invoice Preview", "Bulk WhatsApp & Email Billing", "WhatsApp & email", "Notification logs"] },
    { heading: "Insights", items: ["Reports", "Excel import", "Settings"] },
  ],
};

const row = (cells, status = "Active", extra = {}) => ({ ...cells, status, ...extra });

export const modules = {
  farm: {
    Dashboard: {
      eyebrow: "FARM OVERVIEW",
      title: "Farm dashboard",
      subtitle: "Your daily flock, production and business performance in one place.",
      metrics: [["Live birds", "48,650", "Across 12 active flocks"], ["Eggs produced today", "45,280", "↑ 2.6% vs yesterday"], ["Feed consumed", "6,820 kg", "Across active flocks"], ["Customer outstanding", "₹8,42,500", "Across 126 customers"]],
      columns: ["date", "flock", "eggs", "feed", "health"],
      labels: { date: "Date", flock: "Flock", eggs: "Egg production", feed: "Feed used", health: "Health check" },
      rows: [row({ date: "27 Jan 2025", flock: "Layer F-03", eggs: "45,280", feed: "6,820 kg", health: "Healthy" }), row({ date: "26 Jan 2025", flock: "Layer F-02", eggs: "44,130", feed: "6,710 kg", health: "Healthy" }), row({ date: "25 Jan 2025", flock: "Layer F-03", eggs: "44,350", feed: "6,590 kg", health: "Review" })],
      fields: [],
    },
    "Flock & Birds": {
      eyebrow: "FLOCK REGISTER", title: "Flocks, herds & batches", subtitle: "Manage your flocks, breeds, bird counts and lifecycle stages.",
      metrics: [["Active flocks", "12", "↑ 9.1% this month"], ["Live birds", "48,650", "Across all farms"], ["Ready for sale", "7,560", "Birds ready for dispatch"], ["Needs attention", "2", "Flocks to review"]],
      columns: ["code", "type", "breed", "stage", "birds", "age", "status"], labels: { code: "Flock ID", type: "Type", breed: "Breed", stage: "Lifecycle", birds: "Live birds", age: "Age (weeks)", status: "Status" },
      rows: [row({ code: "INV-FL-3278", type: "Broiler", breed: "Cobb 500", stage: "Grower", birds: "43,200", age: "6" }), row({ code: "INV-FL-3276", type: "Layer", breed: "Hy-Line Brown", stage: "Laying", birds: "14,920", age: "24" }), row({ code: "INV-FL-3274", type: "Broiler", breed: "Ross 308", stage: "Finisher", birds: "19,350", age: "7", status: "Ready for sale" }), row({ code: "INV-FL-3271", type: "Layer", breed: "BV 300", stage: "Grower", birds: "9,870", age: "28" })],
      fields: [["code", "Flock ID"], ["type", "Flock type"], ["breed", "Breed"], ["birds", "Opening birds", "number"], ["age", "Age (weeks)", "number"], ["stage", "Lifecycle stage"]],
    },
    "Egg Production": {
      eyebrow: "PRODUCTION REGISTER", title: "Egg production", subtitle: "Record production, quality grades and damaged eggs by flock.",
      metrics: [["Today’s production", "45,280", "Eggs collected today"], ["Saleable eggs", "44,920", "99.2% of total"], ["Damaged / loss", "360", "0.8% of production"], ["Average egg weight", "52.8 g", "↑ 0.6 g this week"]],
      columns: ["date", "flock", "shift", "eggs", "damaged", "weight", "status"], labels: { date: "Date", flock: "Flock", shift: "Shift", eggs: "Total eggs", damaged: "Damaged", weight: "Avg. weight", status: "Status" },
      rows: [row({ date: "27 Jan 2025", flock: "Layer F-03", shift: "Full day", eggs: "45,280", damaged: "360", weight: "52.8 g" }), row({ date: "26 Jan 2025", flock: "Layer F-03", shift: "Full day", eggs: "44,130", damaged: "420", weight: "52.6 g" }), row({ date: "25 Jan 2025", flock: "Layer F-02", shift: "Full day", eggs: "44,350", damaged: "410", weight: "52.7 g" })],
      fields: [["date", "Production date", "date"], ["flock", "Flock"], ["shift", "Shift"], ["eggs", "Total eggs", "number"], ["damaged", "Damaged eggs", "number"], ["weight", "Average egg weight (g)", "number"]],
    },
    "Daily Farm Entry": {
      eyebrow: "FARM ACTIVITY", title: "Daily farm entry", subtitle: "Capture the day’s birds, feed, water, mortality, eggs and health observations.",
      metrics: [["Opening birds", "45,280", "Starting live count"], ["Feed issued", "6,820 kg", "45 kg wastage logged"], ["Eggs collected", "6,810", "Today’s total"], ["Validation alerts", "3", "Review before submitting"]],
      columns: ["date", "flock", "opening", "additions", "mortality", "closing", "status"], labels: { date: "Date", flock: "Flock", opening: "Opening birds", additions: "Additions", mortality: "Mortality", closing: "Closing birds", status: "Entry status" },
      rows: [row({ date: "27 Jan 2025", flock: "Layer F-03", opening: "45,280", additions: "0", mortality: "42", closing: "45,238" }, "Submitted"), row({ date: "26 Jan 2025", flock: "Layer F-02", opening: "45,322", additions: "0", mortality: "38", closing: "45,284" }, "Closed")],
      fields: [["date", "Entry date", "date"], ["flock", "Flock"], ["opening", "Opening birds", "number"], ["additions", "Birds added", "number"], ["mortality", "Mortality / removed", "number"], ["closing", "Closing birds", "number"], ["feed", "Feed used (kg)", "number"], ["water", "Water intake (L)", "number"], ["eggs", "Eggs collected", "number"]],
    },
    "Feed Management": {
      eyebrow: "FEED & WATER", title: "Feed management", subtitle: "Follow feed inventory, daily consumption and water intake by flock.",
      metrics: [["Current feed stock", "18,950 kg", "Across active feed types"], ["Consumed today", "6,820 kg", "↓ 2.9% vs yesterday"], ["Water intake", "28,360 L", "Across all flocks"], ["Low stock alerts", "3 items", "Below reorder levels"]],
      columns: ["date", "flock", "feed", "quantity", "cost", "water", "status"], labels: { date: "Date", flock: "Flock", feed: "Feed type", quantity: "Feed used (kg)", cost: "Cost", water: "Water intake", status: "Status" },
      rows: [row({ date: "27 Jan 2025", flock: "Flock-24A", feed: "Layer Mash (16%)", quantity: "6,820", cost: "₹3,57,420", water: "28,360 L" }), row({ date: "26 Jan 2025", flock: "Flock-24A", feed: "Layer Mash (16%)", quantity: "6,760", cost: "₹3,54,280", water: "27,980 L" }), row({ date: "25 Jan 2025", flock: "Flock-24B", feed: "Grower Feed", quantity: "3,120", cost: "₹1,63,800", water: "14,120 L" })],
      fields: [["date", "Entry date", "date"], ["flock", "Flock"], ["feed", "Feed type"], ["quantity", "Quantity (kg)", "number"], ["cost", "Total cost", "number"], ["water", "Water intake (L)", "number"]],
    },
    "Health & Vaccination": {
      eyebrow: "FLOCK HEALTH", title: "Health & vaccination", subtitle: "Keep treatment records, vaccine schedules and follow-ups in sync.",
      metrics: [["Healthy birds", "47,540", "98.3% of live birds"], ["Under observation", "620", "Across 2 flocks"], ["Vaccinations due", "5", "Next 7 days"], ["Treatments in progress", "18", "Follow-up required"]],
      columns: ["date", "flock", "record", "affected", "medicine", "followup", "status"], labels: { date: "Date", flock: "Flock", record: "Health record", affected: "Birds affected", medicine: "Treatment / vaccine", followup: "Follow-up", status: "Status" },
      rows: [row({ date: "27 Jan 2025", flock: "Flock-A1", record: "Respiratory infection", affected: "360", medicine: "Tylosin 20%", followup: "02 Feb 2025" }, "In treatment"), row({ date: "27 Jan 2025", flock: "Flock-F03", record: "ND vaccination", affected: "6,500", medicine: "Newcastle vaccine", followup: "10 Feb 2025" }, "Completed"), row({ date: "25 Jan 2025", flock: "Flock-B2", record: "Coccidiosis", affected: "120", medicine: "Electrolytes", followup: "01 Feb 2025" }, "Under observation")],
      fields: [["date", "Record date", "date"], ["flock", "Flock"], ["record", "Disease / vaccine"], ["affected", "Affected birds", "number"], ["medicine", "Medicine / vaccine"], ["followup", "Follow-up date", "date"]],
    },
    "Inventory & Stock": {
      eyebrow: "STOCK REGISTER", title: "Inventory & stock", subtitle: "Review lots, feed, medicines, equipment, egg trays and stock movements.",
      metrics: [["Active items", "186", "Across 8 categories"], ["Stock value", "₹74,52,300", "Current valuation"], ["Low stock items", "8", "Below reorder level"], ["Expiry alerts", "3", "Upcoming expiry"]],
      columns: ["item", "category", "lot", "onhand", "reserved", "available", "unit", "status"], labels: { item: "Item", category: "Category", lot: "Lot / expiry", onhand: "On hand", reserved: "Reserved", available: "Available", unit: "Unit", status: "Stock status" },
      rows: [row({ item: "Layer Mash Feed", category: "Feed", lot: "FD-2501-03", onhand: "5,900", reserved: "0", available: "5,900", unit: "kg" }), row({ item: "White Eggs", category: "Eggs", lot: "EGG-2701-A", onhand: "24,300", reserved: "3,600", available: "20,700", unit: "piece" }), row({ item: "Vitamin Supplement", category: "Medicine", lot: "MD-2412-07", onhand: "2,400", reserved: "0", available: "2,400", unit: "g" }), row({ item: "Plastic Egg Tray", category: "Returnables", lot: "TRY-001", onhand: "35,640", reserved: "0", available: "35,640", unit: "piece" })],
      fields: [["item", "Item name"], ["category", "Category"], ["lot", "Lot / expiry"], ["onhand", "Quantity on hand", "number"], ["reserved", "Reserved quantity", "number"], ["unit", "Unit"]],
    },
    "Sales & Customers": {
      eyebrow: "SALES REGISTER", title: "Sales & customers", subtitle: "Follow customer orders, egg and flock sales, dispatches and settlements.",
      metrics: [["Today’s orders", "18", "5 awaiting dispatch"], ["Egg sales today", "₹3,24,600", "Confirmed sales"], ["Flock sales today", "₹1,20,000", "Live birds & weight"], ["Total sales today", "₹4,44,600", "Across both channels"]],
      columns: ["code", "date", "customer", "type", "quantity", "amount", "dispatch", "status"], labels: { code: "Sale / order", date: "Date", customer: "Customer", type: "Sale type", quantity: "Quantity", amount: "Amount", dispatch: "Dispatch", status: "Status" },
      rows: [row({ code: "SAL-2025-0168", date: "27 Jan 2025", customer: "Sri Balaji Eggs", type: "Egg sale", quantity: "24,000 eggs", amount: "₹1,24,800", dispatch: "Dispatched" }, "Confirmed"), row({ code: "SAL-2025-0167", date: "27 Jan 2025", customer: "Karthik Trading", type: "Egg sale", quantity: "18,000 eggs", amount: "₹93,600", dispatch: "Dispatched" }, "Confirmed"), row({ code: "ORD-2025-0064", date: "27 Jan 2025", customer: "Lakshmi Super Store", type: "Egg order", quantity: "5,000 eggs", amount: "₹26,000", dispatch: "Pending" }, "Open")],
      fields: [["code", "Sale / order reference"], ["date", "Date", "date"], ["customer", "Customer"], ["type", "Sale type"], ["quantity", "Quantity"], ["amount", "Amount (₹)", "number"], ["dispatch", "Dispatch status"]],
    },
    "Purchases & Suppliers": {
      eyebrow: "PURCHASE REGISTER", title: "Purchases & suppliers", subtitle: "Record received stock, supplier invoices, purchase returns and settlements.",
      metrics: [["Purchase value", "₹52,76,490", "All posted purchases"], ["This month", "₹8,74,200", "January 2025"], ["Pending payments", "₹6,32,480", "Supplier payable"], ["Received items", "1,248", "Stock receipt lines"]],
      columns: ["code", "date", "supplier", "category", "quantity", "amount", "payment", "status"], labels: { code: "Purchase / invoice", date: "Date", supplier: "Supplier", category: "Category", quantity: "Quantity", amount: "Amount", payment: "Payment", status: "Receipt" },
      rows: [row({ code: "PUR-2025-0416", date: "27 Jan 2025", supplier: "Sri Lakshmi Feeds", category: "Feed", quantity: "5,000 kg", amount: "₹1,62,500", payment: "Paid" }, "Received"), row({ code: "PUR-2025-0415", date: "26 Jan 2025", supplier: "VetCare Pharma", category: "Medicine", quantity: "85 packs", amount: "₹75,320", payment: "Partial" }, "Received"), row({ code: "PUR-2025-0414", date: "25 Jan 2025", supplier: "Bird Nutrition Pvt Ltd", category: "Feed", quantity: "3,000 kg", amount: "₹88,500", payment: "Pending" }, "Received")],
      fields: [["code", "Purchase reference"], ["date", "Purchase date", "date"], ["supplier", "Supplier"], ["category", "Category"], ["quantity", "Quantity"], ["amount", "Amount (₹)", "number"], ["payment", "Payment status"]],
    },
    "Accounts & Finance": {
      eyebrow: "FINANCIAL REGISTER", title: "Accounts & finance", subtitle: "Review sales income, operating costs, collections and business cash flow.",
      metrics: [["Recognized revenue", "₹67,500", "Today"], ["Operating costs", "₹43,000", "Today"], ["Cash inflow", "₹42,000", "Actual receipts"], ["Cash outflow", "₹18,500", "Actual payments"]],
      columns: ["code", "date", "category", "source", "account", "debit", "credit", "status"], labels: { code: "Transaction", date: "Date", category: "Category", source: "Source", account: "Account / mode", debit: "Debit", credit: "Credit", status: "Status" },
      rows: [row({ code: "JRN-0251", date: "27 Jan 2025", category: "Sales revenue", source: "INV-0428", account: "Receivable", debit: "₹54,000", credit: "₹54,000" }, "Posted"), row({ code: "JRN-0252", date: "27 Jan 2025", category: "Feed issue", source: "FC-0018", account: "Inventory", debit: "₹35,200", credit: "₹35,200" }, "Posted"), row({ code: "JRN-0253", date: "27 Jan 2025", category: "Utilities", source: "EXP-0091", account: "Bank", debit: "₹700", credit: "₹700" }, "Posted")],
      fields: [["code", "Transaction reference"], ["date", "Transaction date", "date"], ["category", "Category"], ["source", "Source reference"], ["account", "Account / mode"], ["debit", "Debit (₹)", "number"], ["credit", "Credit (₹)", "number"]],
    },
    "Reports & Analytics": {
      eyebrow: "BUSINESS INSIGHTS", title: "Reports & analytics", subtitle: "Explore production, inventory, customer, sales and financial performance.",
      metrics: [["Sales revenue", "₹4,12,800", "Last 7 days"], ["Collections", "₹3,36,000", "Last 7 days"], ["Closing outstanding", "₹10,73,300", "All open receivables"], ["Invoices", "64", "Issued in period"]],
      columns: ["date", "report", "period", "records", "value", "status"], labels: { date: "Last updated", report: "Report", period: "Period", records: "Records", value: "Total value", status: "Status" },
      rows: [row({ date: "27 Jan 2025", report: "Production performance", period: "Last 7 days", records: "7 days", value: "315,840 eggs" }, "Ready"), row({ date: "27 Jan 2025", report: "Sales & collections", period: "Last 30 days", records: "284 sales", value: "₹18,24,500" }, "Ready"), row({ date: "26 Jan 2025", report: "Inventory movements", period: "This month", records: "186 items", value: "₹74,52,300" }, "Ready")],
      fields: [["report", "Report name"], ["period", "Reporting period"], ["records", "Records included"], ["value", "Total value"]],
    },
    "Master Data": {
      eyebrow: "MASTER DATA", title: "Master data", subtitle: "Maintain the reference records shared across farms and business operations.",
      metrics: [["Customers", "142", "126 active"], ["Suppliers", "58", "54 active"], ["Employees", "28", "26 active"], ["Flocks", "12", "Across 3 farms"]],
      columns: ["name", "type", "code", "area", "phone", "balance", "status"], labels: { name: "Name", type: "Record type", code: "Code", area: "Location", phone: "Contact", balance: "Balance", status: "Status" },
      rows: [row({ name: "Sri Balaji Eggs", type: "Customer", code: "CUS-001", area: "Madurai", phone: "98421 66789", balance: "₹1,24,560" }), row({ name: "Sri Lakshmi Feeds", type: "Supplier", code: "SUP-001", area: "Namakkal", phone: "98428 55123", balance: "₹2,45,000" }), row({ name: "Kumar S", type: "Employee", code: "EMP-001", area: "Main Farm", phone: "98420 12345", balance: "₹25,000" })],
      fields: [["name", "Name"], ["type", "Record type"], ["code", "Code / ID"], ["area", "Location / assignment"], ["phone", "Phone"], ["balance", "Opening balance"]],
    },
    Settings: {
      eyebrow: "WORKSPACE SETTINGS", title: "Business settings", subtitle: "Manage workspace preferences, access controls and notification setup.",
      metrics: [["Business", "Sri Krishna Poultry Farm", "Workspace profile"], ["Date format", "DD MMM YYYY", "Regional display"], ["Eggs per tray", "30 eggs", "Business default"], ["Integrations", "Not configured", "Email & WhatsApp"]],
      columns: ["setting", "value", "updated", "status"], labels: { setting: "Setting", value: "Current value", updated: "Last updated", status: "Status" },
      rows: [row({ setting: "Business profile", value: "Sri Krishna Poultry Farm", updated: "27 Jan 2025" }, "Active"), row({ setting: "Invoice number prefix", value: "SKPF-INV", updated: "20 Jan 2025" }, "Active"), row({ setting: "WhatsApp provider", value: "Not configured", updated: "—" }, "Setup needed")],
      fields: [["setting", "Setting"], ["value", "Value"], ["updated", "Last updated"], ["status", "Status"]],
    },
    ...supplementalFarmModules,
  },
  mart: {
    "Customer profile": {
      eyebrow: "CUSTOMER LEDGER", title: "Customer profile & ledger", subtitle: "Review customer balances, egg quantities and recent ledger movements.",
      metrics: [["Opening due", "₹34,500", "Financial balance at start"], ["Current outstanding", "₹34,500", "Karthi Agency"], ["Egg balance", "2,372", "Eggs with this customer"], ["Payments this week", "₹23,000", "Cash and UPI receipts"]],
      columns: ["date", "opening", "sales", "rate", "amount", "cash", "upi", "closing"], labels: { date: "Date", opening: "Opening due", sales: "Sales qty", rate: "Rate / egg", amount: "Sales amount", cash: "Cash", upi: "UPI", closing: "Closing due" },
      rows: [row({ date: "24 Dec 2026", opening: "₹18,845", sales: "2,372", rate: "₹6.90", amount: "₹16,367", cash: "₹10,000", upi: "₹6,000", closing: "₹34,500" }), row({ date: "23 Dec 2026", opening: "₹16,365", sales: "0", rate: "—", amount: "₹0", cash: "₹5,000", upi: "₹0", closing: "₹18,845" }), row({ date: "22 Dec 2026", opening: "₹13,016", sales: "370", rate: "₹6.60", amount: "₹2,442", cash: "₹0", upi: "₹0", closing: "₹16,365" })],
      fields: [["date", "Ledger date", "date"], ["opening", "Opening due (₹)", "number"], ["sales", "Sales quantity", "number"], ["rate", "Rate per egg (₹)", "number"], ["amount", "Sales amount (₹)", "number"], ["cash", "Cash collected (₹)", "number"], ["upi", "UPI collected (₹)", "number"], ["closing", "Closing due (₹)", "number"]],
    },
    Deliveries: {
      eyebrow: "DISPATCH & COLLECTION", title: "Delivery management", subtitle: "Assign and follow customer orders through delivery and collection.",
      metrics: [["Scheduled", "12", "Deliveries to dispatch"], ["In transit", "5", "Currently out for delivery"], ["Delivered", "38", "Completed today"], ["Pending payment", "₹1,07,050", "Expected collection"]],
      columns: ["code", "customer", "area", "quantity", "staff", "collection", "delivery", "status"], labels: { code: "Delivery ID", customer: "Customer", area: "Area", quantity: "Dispatch qty", staff: "Delivery staff", collection: "Expected collection", delivery: "Delivery status", status: "Payment" },
      rows: [row({ code: "DEL-02156", customer: "Kali", area: "Anna Nagar", quantity: "384", staff: "Ramesh", collection: "₹20,000", delivery: "Scheduled" }, "Pending"), row({ code: "DEL-02157", customer: "Prakash", area: "Mogappair", quantity: "370", staff: "Ramesh", collection: "₹25,000", delivery: "In transit" }, "Pending"), row({ code: "DEL-02158", customer: "Samuel", area: "Ambattur", quantity: "895", staff: "Kumar", collection: "₹41,000", delivery: "In transit" }, "Pending"), row({ code: "DEL-02159", customer: "Karthi", area: "Padi", quantity: "2,372", staff: "Kumar", collection: "₹34,500", delivery: "Delivered" }, "Collected")],
      fields: [["code", "Delivery ID"], ["customer", "Customer"], ["area", "Area / route"], ["quantity", "Dispatch quantity", "number"], ["staff", "Delivery staff"], ["collection", "Expected collection (₹)", "number"], ["delivery", "Delivery status"]],
      action: "Update delivery",
    },
    Collections: {
      eyebrow: "PAYMENTS & RECEIPTS", title: "Payment collections", subtitle: "Record customer receipts and follow cash, UPI and pending payments.",
      metrics: [["Cash today", "₹60,650", "56.7% of collections"], ["UPI today", "₹46,400", "43.3% of collections"], ["Total collections", "₹1,07,050", "From 22 receipts"], ["Outstanding pending", "₹31,348", "From 7 customers"]],
      columns: ["code", "date", "customer", "mode", "amount", "reference", "status"], labels: { code: "Receipt no.", date: "Date", customer: "Customer", mode: "Payment mode", amount: "Amount", reference: "Reference", status: "Status" },
      rows: [row({ code: "RC-000422", date: "24 Dec 2026", customer: "Kali", mode: "Cash", amount: "₹20,000", reference: "INV-00842" }, "Verified"), row({ code: "RC-000421", date: "24 Dec 2026", customer: "Prakash", mode: "UPI", amount: "₹25,000", reference: "INV-00841" }, "Verified"), row({ code: "RC-000420", date: "23 Dec 2026", customer: "Samuel", mode: "Split", amount: "₹25,000", reference: "INV-00840" }, "Partial")],
      fields: [["code", "Receipt reference"], ["date", "Payment date", "date"], ["customer", "Customer"], ["mode", "Payment mode"], ["amount", "Amount (₹)", "number"], ["reference", "Invoice / UPI reference"]],
      action: "Verify receipt",
    },
    "Egg inventory": {
      eyebrow: "EGG QUANTITY LEDGER", title: "Egg quantity ledger", subtitle: "Track opening stock, purchases, sales, damaged eggs and closing stock.",
      metrics: [["Opening stock", "12,450", "Eggs · 415 trays"], ["Total purchases", "36,000", "Eggs received"], ["Total sales", "32,640", "Eggs delivered"], ["Closing stock", "15,690", "Eggs · 523 trays"]],
      columns: ["date", "opening", "purchases", "sales", "damaged", "closing", "status"], labels: { date: "Date", opening: "Opening stock", purchases: "Purchases", sales: "Sales delivered", damaged: "Damaged / loss", closing: "Closing stock", status: "Reconciled" },
      rows: [row({ date: "24 Dec 2026", opening: "12,450", purchases: "4,800", sales: "2,640", damaged: "12", closing: "14,598" }, "Reconciled"), row({ date: "23 Dec 2026", opening: "10,302", purchases: "5,000", sales: "2,640", damaged: "22", closing: "12,640" }, "Reconciled"), row({ date: "22 Dec 2026", opening: "7,942", purchases: "5,000", sales: "2,600", damaged: "40", closing: "10,302" }, "Review")],
      fields: [["date", "Movement date", "date"], ["opening", "Opening stock", "number"], ["purchases", "Eggs purchased", "number"], ["sales", "Eggs sold / delivered", "number"], ["damaged", "Damaged / loss", "number"], ["closing", "Physical closing stock", "number"]],
      action: "Reconcile stock",
    },
    "Day closing": {
      eyebrow: "DAILY CLOSING", title: "Day closing", subtitle: "Review sales, receipts and egg stock, then close the business day.",
      metrics: [["Total sales", "₹1,72,800", "5,760 eggs"], ["Collections", "₹1,50,000", "Cash and UPI"], ["Pending payments", "₹22,800", "3 customers"], ["Closing stock", "8,640", "Eggs on hand"]],
      columns: ["particular", "quantity", "amount", "notes", "status"], labels: { particular: "Particulars", quantity: "Quantity (eggs)", amount: "Amount (₹)", notes: "Notes", status: "Review" },
      rows: [row({ particular: "Opening stock", quantity: "12,400", amount: "₹72,000", notes: "Verified at start" }, "Verified"), row({ particular: "Today received", quantity: "12,000", amount: "₹3,60,000", notes: "Egg load receipt" }, "Verified"), row({ particular: "Sales / delivered", quantity: "5,760", amount: "₹1,72,800", notes: "Daily invoices" }, "Verified"), row({ particular: "Closing stock", quantity: "8,640", amount: "₹2,59,200", notes: "Physical count" }, "Open")],
      fields: [["particular", "Particular"], ["quantity", "Quantity (eggs)", "number"], ["amount", "Amount (₹)", "number"], ["notes", "Closing notes"]],
      action: "Close day",
    },
    Invoices: {
      eyebrow: "BILLING & STATEMENTS", title: "Daily invoices & statements", subtitle: "Generate, review and share customer bills for daily egg sales.",
      metrics: [["Total invoices", "24", "Today"], ["Total amount", "₹1,68,320", "Gross billed"], ["Paid amount", "₹1,32,500", "Settled invoices"], ["Outstanding", "₹35,820", "Pending customer balances"]],
      columns: ["id", "date", "customer", "qty", "amount", "payment", "delivery", "status"], labels: { id: "Invoice no.", date: "Invoice date", customer: "Customer", qty: "Egg qty", amount: "Amount", payment: "Payment", delivery: "Delivery", status: "Invoice status" },
      rows: [row({ id: "BEM-000842", date: "24 Dec 2026", customer: "Sri Venkatesa Stores", qty: "900", amount: "₹31,500", payment: "Paid", delivery: "Delivered" }, "Sent"), row({ id: "BEM-000841", date: "24 Dec 2026", customer: "Anand Mess", qty: "600", amount: "₹21,000", payment: "Paid", delivery: "Delivered" }, "Sent"), row({ id: "BEM-000840", date: "24 Dec 2026", customer: "City Hotel", qty: "1,200", amount: "₹42,000", payment: "Partial", delivery: "Partially delivered" }, "Pending")],
      fields: [["id", "Invoice number"], ["date", "Invoice date", "date"], ["customer", "Customer"], ["qty", "Egg quantity", "number"], ["amount", "Amount (₹)", "number"], ["payment", "Payment status"], ["delivery", "Delivery status"]],
      action: "Mark sent",
    },
    "WhatsApp & email": {
      eyebrow: "CUSTOMER MESSAGES", title: "WhatsApp & email billing", subtitle: "Review invoice delivery statuses and prepare reminders for customers.",
      metrics: [["Bills today", "24", "Generated from sales"], ["Delivered", "18", "Provider accepted"], ["Pending / queued", "4", "Ready for sending"], ["Failed", "2", "Review contact details"]],
      columns: ["customer", "reference", "template", "amount", "channel", "lastattempt", "status"], labels: { customer: "Customer / message", reference: "Reference", template: "Template", amount: "Invoice amount", channel: "Channel", lastattempt: "Last attempt", status: "Delivery" },
      rows: [row({ customer: "Sri Venkatesa Stores", reference: "INV-0842", template: "Daily invoice", amount: "₹31,500", channel: "WhatsApp", lastattempt: "10:18 AM" }, "Delivered"), row({ customer: "Anand Mess", reference: "INV-0841", template: "Daily invoice", amount: "₹21,000", channel: "Email", lastattempt: "10:21 AM" }, "Queued"), row({ customer: "City Hotel", reference: "INV-0840", template: "Payment reminder", amount: "₹42,000", channel: "WhatsApp", lastattempt: "—" }, "Failed")],
      fields: [["customer", "Customer"], ["reference", "Invoice / reference"], ["template", "Message template"], ["amount", "Invoice amount"], ["channel", "Channel"], ["lastattempt", "Last attempt"]],
      action: "Retry message",
    },
    "Notification logs": {
      eyebrow: "DELIVERY AUDIT", title: "Notification logs & retries", subtitle: "Review message history, identify failed deliveries and retry notifications.",
      metrics: [["Queued", "8", "Awaiting provider"], ["Sent", "6", "Provider accepted"], ["Delivered", "4", "Confirmed delivery"], ["Failed / skipped", "2", "Needs intervention"]],
      columns: ["date", "customer", "document", "channel", "reference", "status"], labels: { date: "Created at", customer: "Customer", document: "Document", channel: "Channel", reference: "Message ID", status: "Status" },
      rows: [row({ date: "24 Dec · 10:18", customer: "Kali", document: "Invoice v1", channel: "WhatsApp", reference: "MSG-0091" }, "Delivered"), row({ date: "24 Dec · 10:21", customer: "Prakash", document: "Statement v1", channel: "Email", reference: "MSG-0092" }, "Sent"), row({ date: "24 Dec · 10:24", customer: "Samuel", document: "Invoice v1", channel: "WhatsApp", reference: "MSG-0093" }, "Failed")],
      fields: [["date", "Created at", "date"], ["customer", "Customer"], ["document", "Document"], ["channel", "Channel"], ["reference", "Message ID"]],
      action: "Retry failed",
    },
    Reports: {
      eyebrow: "BUSINESS REPORTS", title: "Business reports", subtitle: "Date-wise, customer-wise and financial reports for the wholesale business.",
      metrics: [["Opening dues", "₹44,27,694", "06 Nov close"], ["Daily sales", "₹2,64,000", "24 Dec"], ["Collected", "₹1,07,050", "24 Dec"], ["Closing dues", "₹45,84,644", "24 Dec close"]],
      columns: ["date", "report", "period", "customers", "amount", "status"], labels: { date: "Report date", report: "Report", period: "Period", customers: "Customers", amount: "Value", status: "Status" },
      rows: [row({ date: "24 Dec 2026", report: "Daily sales report", period: "Today", customers: "24 invoices", amount: "₹2,64,000" }, "Ready"), row({ date: "24 Dec 2026", report: "Payment collection", period: "Today", customers: "22 receipts", amount: "₹1,07,050" }, "Ready"), row({ date: "24 Dec 2026", report: "Customer outstanding", period: "Current", customers: "7 customers", amount: "₹45,84,644" }, "Ready")],
      fields: [["report", "Report name"], ["period", "Date range"], ["customers", "Customer / record count"], ["amount", "Total value"]],
    },
    "Excel import": {
      eyebrow: "DATA MIGRATION", title: "Excel import & export", subtitle: "Import customer records and opening balances from a CSV spreadsheet.",
      metrics: [["Import scope", "Customer master", "Opening balances included"], ["Supported format", ".CSV", "Export Excel sheets as CSV"], ["Validation", "Required", "Review before import"], ["Rows imported", "0", "This session"]],
      columns: ["step", "description", "status"], labels: { step: "Import step", description: "What happens", status: "Status" },
      rows: [row({ step: "1 · Upload", description: "Choose a CSV file with customer name, business, phone and area.", status: "Ready" }), row({ step: "2 · Preview", description: "Review columns and validate required fields.", status: "Waiting" }), row({ step: "3 · Confirm", description: "Save valid rows to the customer register.", status: "Waiting" })],
      fields: [["step", "Step"], ["description", "Details"], ["status", "Status"]],
    },
    Settings: {
      eyebrow: "WORKSPACE SETTINGS", title: "Business settings", subtitle: "Configure invoice numbering, egg-unit defaults and workspace preferences.",
      metrics: [["Business name", "Blessing Egg Mart", "Wholesale management"], ["Default eggs per tray", "30 eggs", "Confirm with client"], ["Invoice prefix", "BEM-INV", "Numbering preference"], ["Integrations", "Not configured", "Email & WhatsApp"]],
      columns: ["setting", "value", "updated", "status"], labels: { setting: "Setting", value: "Current value", updated: "Last updated", status: "Status" },
      rows: [row({ setting: "Business profile", value: "Blessing Egg Mart", updated: "24 Dec 2026" }), row({ setting: "Date format", value: "DD MMM YYYY", updated: "24 Dec 2026" }), row({ setting: "WhatsApp provider", value: "Not configured", updated: "—" }, "Setup needed")],
      fields: [["setting", "Setting"], ["value", "Value"], ["updated", "Last updated"], ["status", "Status"]],
    },
    ...supplementalMartModules,
  },
};

export function makeInitialRecords() {
  return Object.fromEntries(
    Object.entries(modules).flatMap(([workspace, workspaceModules]) =>
      Object.entries(workspaceModules).map(([name, config]) => [`${workspace}:${name}`, config.rows.map((item, index) => ({ ...item, _id: `${workspace}-${name}-${index}` }))]),
    ),
  );
}
