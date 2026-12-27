/** Writes both sites, in both languages, from src/. Run: node build.mjs */
import { mkdirSync, writeFileSync } from "node:fs";
import * as company from "./src/company/template.mjs";
import * as solutions from "./src/solutions/template.mjs";
import companyEn from "./src/company/en.mjs";
import companyAr from "./src/company/ar.mjs";
import solutionsEn from "./src/solutions/en.mjs";
import solutionsAr from "./src/solutions/ar.mjs";

const shape = (v) =>
  Array.isArray(v) ? v.map(shape)
  : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]))
  : typeof v;

const sites = [
  ["company", company, companyEn, companyAr],
  ["solutions", solutions, solutionsEn, solutionsAr],
];

for (const [name, template, en, ar] of sites) {
  if (JSON.stringify(shape(en)) !== JSON.stringify(shape(ar))) {
    throw new Error(`src/${name}/en.mjs and ar.mjs no longer have the same structure. Add the missing entry to the other file.`);
  }
  for (const content of [en, ar]) {
    if (content.path) mkdirSync(content.path, { recursive: true });
    writeFileSync(`${content.path}index.html`, template.page(content));
    console.log(`wrote ${content.path}index.html`);
  }
}
