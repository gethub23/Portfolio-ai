import site from "../site.mjs";
import { each, escapeAll, head, header, mail, rootOf } from "../html.mjs";
import { projectsIn } from "../projects.mjs";
import { projectGrid, projectWindow } from "../work.mjs";

const details = (p) =>
  `<dl>${each(p.forCompany, ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`;

/** The screen beside each area of expertise, in the order of t.expertise.items. */
const tileScreens = ["nexon-app", "manadib-2-app", "a2z-draft"];

const tile = (e, i, root) =>
  `<li><div><p class="big">${e.big}</p><h3>${e.name}</h3><p>${e.proof}</p></div>${tileScreens[i] ? `<img src="${root}assets/work/${tileScreens[i]}.webp" loading="lazy" decoding="async" alt="">` : ""}</li>`;

const story = (parts, root) =>
  parts.map((p) => typeof p === "string" ? p : `<b><img src="${root}assets/work/${p.img}-mark.webp" loading="lazy" decoding="async" alt=""> ${p.text}</b>`).join(" ");

export const page = (raw) => {
  const t = escapeAll(raw);
  const root = rootOf(t.path);
  const clients = `${root}solutions/${t.lang === "ar" ? "ar/" : ""}`;
  const role = mail(raw.hire.emailSubject);
  const cv = `${root}${site.cv}`;
  const work = { projects: escapeAll(projectsIn(t.lang)), root, alt: t.work.alt };
  const person = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: raw.name,
    jobTitle: "Full-stack software engineer",
    url: site.url + t.path,
    image: site.url + "assets/portrait.jpg",
    address: { "@type": "PostalAddress", addressLocality: "Mansoura", addressCountry: "EG" },
    worksFor: { "@type": "Organization", name: "Awamer Alshabaka (AAIT)" },
    sameAs: [site.linkedin, site.github, site.gitlab],
  }).replace(/</g, "\\u003c");

  return `${head({ t, name: "company", extra: `<script type="application/ld+json">${person}</script>\n` })}
  <body>
    ${header({ t, links: ["work", "expertise", "experience", "contact"], cross: { href: clients, label: t.clients } })}

    <main id="main">
      <section class="hero">
        <div class="wrap">
          <div class="say">
            <h1>${t.hero.title}</h1>
            <p>${t.hero.intro}</p>
            <div class="actions">
              <a class="button" href="${role}">${t.hero.email}</a>
              <a class="button quiet" href="${cv}" download>${t.hero.cv}</a>
            </div>
          </div>
          <div class="me"><img src="${root}assets/portrait.jpg" width="400" height="400" alt="${t.contact.portraitAlt}"></div>
        </div>
      </section>

      <section id="work" class="showcase wrap" aria-labelledby="work-title">
        ${projectWindow({ ...work, title: t.work.title, details })}
      </section>

      <section class="block wrap">
        <p class="story">${story(t.story, root)}</p>
      </section>

      <section class="block wrap">
        <h2>${t.work.grid} <span>${t.work.gridIntro}</span></h2>
        ${projectGrid({ ...work, tech: true })}
        <p class="private">${t.work.private}</p>
      </section>

      <section id="expertise" class="block wrap">
        <h2>${t.expertise.title} <span>${t.expertise.subtitle}</span></h2>
        <ul class="tiles">
          ${each(t.expertise.items, (e, i) => tile(e, i, root))}
        </ul>
      </section>

      <section class="block wrap">
        <h2>${t.more.title} <span>${t.more.intro}</span></h2>
        <div class="kinds">
          ${each(t.more.groups, (g) => `<div><h3>${g.title}</h3><ul>${each(g.items, (i) => `<li>${i}</li>`)}</ul></div>`)}
        </div>
      </section>

      <section id="experience" class="block wrap">
        <h2>${t.experience.title}</h2>
        <ol class="jobs">
          ${each(t.experience.jobs, (j) => `<li><p class="period">${j.period}</p><div><h3>${j.role}</h3><p>${j.place}</p><ul>${each(j.points, (p) => `<li>${p}</li>`)}</ul></div></li>`)}
        </ol>
        <div class="background">
          <div>
            <h3>${t.experience.skillsTitle}</h3>
            <dl>${each(t.experience.skills, ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
          </div>
          <div>
            <h3>${t.experience.educationTitle}</h3>
            <p>${t.experience.education}</p>
            <h3>${t.base.title}</h3>
            <p>${t.base.body}</p>
            <a href="${site.base}">${t.base.link}</a>
          </div>
        </div>
      </section>

      <section id="contact" class="contact wrap">
        <div class="panel">
          <div>
            <h2>${t.hire.title}</h2>
            <p>${t.hire.body}</p>
            <div class="actions">
              <a class="button" href="${role}">${t.hire.email}</a>
              <a class="button quiet" href="${cv}" download>${t.hire.cv}</a>
            </div>
            <p>${t.hire.clientsText} <a href="${clients}">${t.hire.clientsLink}</a></p>
          </div>
          <dl class="reach">
            <div><dt>${t.contact.labels.email}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
            <div><dt>${t.contact.labels.phone}</dt><dd><a href="tel:${site.phone}"><bdi dir="ltr">${site.phoneLabel}</bdi></a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href="${site.linkedin}">Ahmed Abdullah</a></dd></div>
            <div><dt>GitHub</dt><dd><a href="${site.github}">gethub23</a></dd></div>
          </dl>
        </div>
      </section>
    </main>

    <footer class="wrap">
      <span>© ${new Date().getFullYear()} ${t.name}</span>
      <a href="${root}play/">${t.footer.play}</a>
    </footer>
  </body>
</html>
`;
};
