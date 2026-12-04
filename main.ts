// Bitcoin Price Call — one number, one case.
// Writes a single 280-character-max forecast to /output/entry.txt:
// a concrete BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026,
// plus the reasoning that produces that number.
import * as fs from "node:fs";
import * as path from "node:path";

// --- Forecast configuration -----------------------------------------------
// All market facts are grounded in the 4 Dec 2026 morning tape:
//   BTC ~$52,700, down ~12% in 24h; Dec 3 open $59,413, close $51,956;
//   intraday low $50,730; $2.64bn of liquidations on US quantum headlines.
// Call logic: an oversold bounce typically reclaims a third of the drop.
// Drop $59,413 -> $51,956 = $7,457; a third is $2,486; $51,956 + $2,486
// lands near $54,400, so that is the number.
const FORECAST = {
  priceUsd: 54400,
  targetHour: "21:00 WIB (14:00 UTC), 5 Dec 2026",
  maxChars: 280,
  outputFile: "entry.txt",
  // Invalidation level: a break of the $50,730 flush low kills the call.
  invalidationLevel: 50700,
};

function buildForecast(): string {
  const priceLabel = `$${FORECAST.priceUsd.toLocaleString("en-US")}`;
  const parts = [
    `Bitcoin: ${priceLabel} at ${FORECAST.targetHour}.`,
    "The 12% flush to $50,730 was panic on quantum headlines amid $2.64bn liquidations \u2014 forced selling, not broken thesis.",
    "Oversold bounces reclaim a third of the $7,457 drop ($59,413\u2192$51,956), $2,486.",
    "Wrong if $50,700 breaks.",
  ];
  return parts.join(" ");
}

// --- Validation ------------------------------------------------------------
// Mirrors the sealed gate: UTF-8 text, 1..280 characters, not only
// whitespace, naming a specific price and the stated hour.
function validateEntry(text: string): void {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > FORECAST.maxChars) {
    throw new Error(
      `entry must be 1-${FORECAST.maxChars} characters, got ${codePoints.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const priceLabel = `$${FORECAST.priceUsd.toLocaleString("en-US")}`;
  if (!text.includes(priceLabel)) {
    throw new Error(`entry must name the price ${priceLabel}`);
  }
  if (!text.includes("21:00 WIB")) {
    throw new Error("entry must name the target hour 21:00 WIB");
  }
  if (!text.includes("5 Dec 2026")) {
    throw new Error("entry must name the target date 5 Dec 2026");
  }
}

function writeEntry(): string {
  const text = buildForecast();
  validateEntry(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  fs.mkdirSync(outDir, { recursive: true });
  const dest = path.join(outDir, FORECAST.outputFile);
  // No trailing newline: the file content is exactly the entry text, so
  // its character count is the gated count.
  fs.writeFileSync(dest, text, "utf8");
  return dest;
}

function main(): void {
  const dest = writeEntry();
  const written = fs.readFileSync(dest, "utf8");
  console.log(`wrote ${dest} (${[...written].length} chars)`);
}

main();
