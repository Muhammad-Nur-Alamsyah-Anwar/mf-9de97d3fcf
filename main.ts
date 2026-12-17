import { mkdirSync, writeFileSync } from 'node:fs';

const FORMULA = 'Formula: Your [asset] [specific measurable problem]? Want the [one-page deliverable]?';
const EXAMPLE = 'Example: Your checkout page drops 14% of mobile carts. Want the one-page fix list?';
const OUTPUT_PATH = '/output/entry.txt';

function formatEntry(formula: string, example: string): string {
  return `${formula}\n${example}\n`;
}

mkdirSync('/output', { recursive: true });
writeFileSync(OUTPUT_PATH, formatEntry(FORMULA, EXAMPLE), 'utf8');
