import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Prediction Price Tomorrow — Dec 6 close forecast.
// The $52,000 low held after the 11% washout from $58,935 on the
// NSA/Cloudflare quantum warning, so dip-buyers and short-covering
// reclaim half of the $6,900 fall.
// Half-retracement math: $58,935 - $52,000 = $6,900; half of that is
// $3,450, and $52,000 + $3,450 = $55,450, rounded to the $55,400 call.
// A daily close under $52,000 invalidates the bounce and opens $48,000,
// while $59,000–$60,000 (the pre-washout supply zone) caps the upside.
const ENTRY =
  "Dec 6 close: $55,400. The $52,000 low held after an 11% washout from $58,935 on the NSA/Cloudflare quantum warning, so dip-buyers and short-covering reclaim half the $6,900 fall. A daily close under $52,000 kills it and opens $48,000; $59,000–$60,000 caps the bounce.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
