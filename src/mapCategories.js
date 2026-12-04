/*
 * The map's categories (scripts/map.mjs), shared with the app's map panel
 * so its legend always matches the pins. Each listing goes in the first
 * category it fits.
 */
export const CATEGORIES = [
  { id: "crisis", label: "Crisis and safety", emoji: "🚨", rgb: "B71C1C", test: (r) => r.sec === "CRISIS" || r.needs.some((k) => ["VII:7a", "VIII:8a"].includes(k)) },
  { id: "food", label: "Food", emoji: "🍎", rgb: "2E7D32", test: (r) => r.needs.some((k) => ["VIII:5a", "VIII:4a", "VIII:3a"].includes(k)) },
  { id: "housing", label: "Housing and shelter", emoji: "🏠", rgb: "6D4C41", test: (r) => r.needs.some((k) => ["VIII:6a", "VIII:7a"].includes(k)) },
  { id: "goods", label: "Clothing, baby and household goods", emoji: "👕", rgb: "F57C00", test: (r) => r.needs.some((k) => ["VIII:10a", "VIII:11a", "VIII:12a", "VIII:13a"].includes(k)) },
  { id: "money", label: "Money, bills and utilities", emoji: "💡", rgb: "F9A825", test: (r) => r.needs.some((k) => ["VIII:1a", "VIII:2a", "VIII:9a", "VIII:14a", "X:4"].includes(k)) },
  { id: "rides", label: "Rides", emoji: "🚌", rgb: "455A64", test: (r) => r.needs.includes("VIII:17a") },
  { id: "legal", label: "Legal and immigration", emoji: "⚖️", rgb: "5E35B1", test: (r) => r.needs.some((k) => ["VIII:15a", "VIII:16a", "X:3", "X:10", "V:6a"].includes(k)) },
  { id: "autism", label: "Autism, development and therapy", emoji: "🧩", rgb: "00838F", test: (r) => r.sec === "IX" || (r.svc || []).length > 0 },
  { id: "children", label: "Child care and early learning", emoji: "🧸", rgb: "1E88E5", test: (r) => r.sec === "I" },
  { id: "mind", label: "Counseling and recovery", emoji: "🧠", rgb: "3949AB", test: (r) => ["VII", "II"].includes(r.sec) },
  { id: "health", label: "Health and dental", emoji: "🩺", rgb: "C2185B", test: (r) => ["III", "VI"].includes(r.sec) },
  { id: "parents", label: "Parent and caregiver support", emoji: "🤝", rgb: "8E24AA", test: (r) => ["IV", "RESPITE"].includes(r.sec) },
  { id: "learning", label: "School, jobs and learning", emoji: "🎓", rgb: "00897B", test: (r) => r.sec === "V" },
  { id: "other", label: "Community and more", emoji: "📌", rgb: "616161", test: () => true },
];
