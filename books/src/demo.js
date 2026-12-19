// Sample data for the demo: Jayda Ventures' setup with made-up numbers.
const BRANDS = ["Sabino Solutions", "The Baking Bartender", "The Social Octopus", "ClickD", "Jayda Ventures B.V. (other)"];
const BC = { "Sabino Solutions": "#6366f1", "The Baking Bartender": "#f59e0b", "The Social Octopus": "#0ea5e9", "ClickD": "#ec4899", "Jayda Ventures B.V. (other)": "#14b8a6" };
const CATS = ["Meals", "Travel", "Office Supplies", "Software", "Services", "Rent", "Utilities", "Marketing", "Miscellaneous"];
const CC = { Meals: "#f59e0b", Travel: "#0ea5e9", "Office Supplies": "#6366f1", Software: "#8b5cf6", Services: "#14b8a6", Rent: "#f97316", Utilities: "#22c55e", Marketing: "#ec4899", Miscellaneous: "#94a3b8" };

export function demoData() {
  const y = new Date().getFullYear();
  const d = (m, day) => `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const E = [
    [1, 5, "Adobe Creative Cloud", "Software", 55.74, 8, "Adobe Inc.", "Credit Card", "Sabino Solutions"],
    [1, 18, "Flour, sugar & butter", "Miscellaneous", 142.3, 6, "Cultimara", "Debit Card", "The Baking Bartender"],
    [2, 2, "Office rent February", "Rent", 850, 0, "Kaya Grandi Properties", "Bank Transfer", "Jayda Ventures B.V. (other)"],
    [2, 14, "Client lunch", "Meals", 82.08, 6, "Chez Nous Restaurant", "Cash", "The Social Octopus"],
    [3, 3, "Meta ads – March", "Marketing", 300, 0, "Meta Platforms", "Credit Card", "ClickD"],
    [3, 21, "Flight to Curaçao (client visit)", "Travel", 210, 0, "Divi Divi Air", "Credit Card", "Sabino Solutions"],
    [4, 8, "Electricity", "Utilities", 188.5, 6, "WEB Bonaire", "Bank Transfer", "Jayda Ventures B.V. (other)"],
    [5, 2, "Cables & adapters", "Office Supplies", 46.3, 8, "Kooyman Bonaire", "Debit Card", "Sabino Solutions"],
    [5, 19, "Canva Pro", "Software", 12.99, 8, "Canva", "Credit Card", "The Social Octopus"],
    [6, 11, "Event cocktail supplies", "Services", 265, 6, "Warehouse Bonaire", "Debit Card", "The Baking Bartender"],
    [7, 1, "Google Workspace", "Software", 36, 8, "Google", "Credit Card", "Jayda Ventures B.V. (other)"],
    [8, 15, "Google ads – August", "Marketing", 250, 0, "Google", "Credit Card", "ClickD"],
    [9, 9, "Printer ink", "Office Supplies", 64.9, 8, "Kooyman Bonaire", "Cash", "Sabino Solutions"],
    [10, 4, "Bookkeeping course", "Services", 120, 6, "Bonaire Business Academy", "Bank Transfer", "Jayda Ventures B.V. (other)"],
  ];
  const expenses = E.map(([m, day, description, category, subtotal, taxRate, supplier, payment, brand], i) => {
    const tax = Math.round(subtotal * taxRate) / 100;
    return { id: 1000 + i, date: d(m, day), description, category, subtotal, tax, total: Math.round((subtotal + tax) * 100) / 100, taxRate, supplier, payment, note: "", confidence: "Medium", brand, attachmentIds: [] };
  });
  const I = [
    [1, 20, "INV-001", "Website redesign", "Sabino Solutions", 2800, 8, "Harbour Village Resort", "Paid"],
    [2, 10, "INV-002", "Birthday dessert table", "The Baking Bartender", 450, 6, "Private client", "Paid"],
    [3, 15, "INV-003", "Social media management Q1", "The Social Octopus", 1500, 8, "Bonaire Dive Shop", "Paid"],
    [4, 30, "INV-004", "Ad campaign April", "ClickD", 1200, 8, "Bonaire Tourism Foundation", "Paid"],
    [6, 5, "INV-005", "HR advice retainer", "Sabino Solutions", 900, 8, "Kaya Logistics", "Paid"],
    [7, 22, "INV-006", "Wedding cocktail bar", "The Baking Bartender", 1850, 6, "Sorobon Beach Resort", "Paid"],
    [9, 3, "INV-007", "Smart camera installation", "Sabino Solutions", 1340, 8, "Kralendijk Retail", "Unpaid"],
    [10, 12, "INV-008", "Content package October", "The Social Octopus", 750, 8, "Bonaire Dive Shop", "Unpaid"],
  ];
  const income = I.map(([m, day, inv, desc, brand, subtotal, obRate, client, status], i) => {
    const obAmount = Math.round(subtotal * obRate) / 100;
    return { id: 2000 + i, date: d(m, day), invoiceNumber: inv, description: `${inv} – ${desc}`, brand, subtotal, obRate, obAmount, total: subtotal + obAmount, type: "Invoice", client, note: "", status, attachmentIds: [] };
  });
  const users = [
    { id: "demo", name: "Demo visitor", role: "owner", email: "demo@example.com", avatar: "D", color: "#6366f1", createdAt: `${y}-01-01T00:00:00.000Z` },
    { id: "u2", name: "Danique", role: "collaborator", email: "danique@example.com", avatar: "D", color: "#f59e0b", createdAt: `${y}-01-02T00:00:00.000Z` },
    { id: "u3", name: "Vera", role: "viewer", email: "vera@example.com", avatar: "V", color: "#0ea5e9", createdAt: `${y}-01-03T00:00:00.000Z` },
  ];
  return {
    "jayda-settings": { brands: BRANDS, brandColors: BC, categories: CATS, catColors: CC, companyName: "Jayda Ventures B.V." },
    "jayda-onboarding": { completed: true, step: 6 },
    "jayda-users": users,
    "jayda-expenses": expenses,
    "jayda-income": income,
    "jayda-features": [],
    "jayda-actlog": [],
  };
}
