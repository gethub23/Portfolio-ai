/** The project window and the project grid. Both sites use them. */
import { each } from "./html.mjs";

const img = (file, cls, alt, root, size) =>
  `<img class="${cls}" src="${root}${file}" ${size} alt="${alt}" loading="lazy" decoding="async">`;
const APP = 'width="520" height="1080"';
const WEB = 'width="1440" height="960"';

/** Real screens: the website with the app in front of it, or whichever of the two exists. */
const shot = (p, root, alt) =>
  `<div class="shot${p.web ? "" : " apps"}">${p.web ? img(p.web, "web", alt, root, WEB) : ""}${p.app && (p.featured || !p.web) ? img(p.app, "app", p.web ? "" : alt, root, APP) : ""}${p.app2 ? img(p.app2, "app", "", root, APP) : ""}</div>`;

const links = (p) =>
  p.links.length ? `<p class="links">${p.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</p>` : "";

const tags = (p) => {
  const all = [p.role, p.tag].filter(Boolean);
  return all.length ? `<p class="tags">${all.map((t) => `<span>${t}</span>`).join("")}</p>` : "";
};

/** details(p) renders what this site says about a featured project. */
export const projectWindow = ({ projects, title, root, alt, details }) => {
  const featured = projects.filter((p) => p.featured);
  return `<div class="window">
          <div class="side" role="group" aria-labelledby="work-title">
            <h2 id="work-title">${title}</h2>
            ${each(featured, (p, i) => `<button type="button" aria-pressed="${!i}" aria-controls="${p.id}"><b>${p.name}</b><span>${p.kind}</span></button>`)}
          </div>
          <div class="main">
            ${each(featured, (p, i) => `<article id="${p.id}"${i ? " hidden" : ""}>
              ${shot(p, root, `${alt} ${p.name}`)}
              <div class="info">
                <div class="intro"><h3>${p.name}</h3>${tags(p)}<p>${p.lead}</p>${links(p)}</div>
                ${details(p)}
              </div>
            </article>`)}
          </div>
        </div>`;
};

export const projectGrid = ({ projects, root, alt, tech }) =>
  `<ul class="grid">${each(projects.filter((p) => !p.featured), (p) => `<li>
            ${shot(p, root, `${alt} ${p.name}`)}
            <div class="line"><h3>${p.name}</h3>${tags(p)}</div>
            <p>${p.text}</p>${tech && p.tech ? `<p class="tech"><bdi>${p.tech}</bdi></p>` : ""}${links(p)}
          </li>`)}</ul>`;
