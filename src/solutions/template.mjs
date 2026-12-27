import site from "../site.mjs";
import { each, escapeAll, head, header, mail, rootOf, whatsapp } from "../html.mjs";
import { projectsIn } from "../projects.mjs";
import { projectGrid, projectWindow } from "../work.mjs";

export const page = (raw) => {
  const t = escapeAll(raw);
  const root = rootOf(t.path);
  const company = root + t.companyPath;
  const work = { projects: escapeAll(projectsIn(t.lang)), root, alt: t.hero.alt };
  const gets = (p) => `<div><h4>${t.hero.get}</h4><ul class="ticks">${each(p.forClient, (x) => `<li>${x}</li>`)}</ul></div>`;
  const chat = whatsapp(raw.contact.whatsappText);

  return `${head({ t, name: "solutions" })}
  <body>
    ${header({ t, links: ["solutions", "examples", "ai", "steps"], cross: { href: company, label: t.company } })}

    <main id="main">
      <section class="hero">
        <div class="wrap">
          <div class="say">
            <h1>${t.hero.title}</h1>
            <p>${t.hero.intro}</p>
            <div class="actions"><a class="button" href="${chat}">${t.hero.cta}</a></div>
          </div>
          <div class="me"><img src="${root}assets/portrait.jpg" width="400" height="400" alt="${t.contact.portraitAlt}"></div>
        </div>
      </section>

      <section class="showcase wrap" aria-labelledby="work-title">
        ${projectWindow({ ...work, title: t.hero.ask, details: gets })}
      </section>

      <section id="solutions" class="block wrap">
        <h2>${t.solutions.title}</h2>
        <div class="solutions">
          ${each(t.solutions.items, (s, i) => `<details name="solution"${i ? "" : " open"}>
            <summary><h3>${s.name}</h3></summary>
            <div class="inside">
              <p>${s.text}</p>
              <div>
                <h4>${t.solutions.get}</h4>
                <ul class="ticks">${each(s.get, (g) => `<li>${g}</li>`)}</ul>
                <a href="${whatsapp(`${raw.solutions.message} ${raw.solutions.items[i].name}`)}">${t.solutions.ask}</a>
              </div>
              <figure>
                <img src="${root}assets/work/${s.screen}.webp" loading="lazy" decoding="async" alt=""${s.screen.endsWith("-app") ? ' class="phone"' : ""}>
                <figcaption>${t.solutions.example}: ${s.from}</figcaption>
              </figure>
            </div>
          </details>`)}
        </div>
      </section>

      <section id="examples" class="block wrap">
        <h2>${t.examples.title} <span>${t.examples.subtitle}</span></h2>
        ${projectGrid(work)}
        <h3 class="before">${t.examples.before}</h3>
        <dl class="figures">${each(t.examples.figures, ([n, unit]) => `<div><dt>${unit}</dt><dd><bdi>${n}</bdi></dd></div>`)}</dl>
      </section>

      <section id="ai" class="block wrap">
        <div class="panel ai">
          <h2>${t.ai.title} <span>${t.ai.intro}</span></h2>
          <img src="${root}assets/work/a2z-draft.webp" width="745" height="412" loading="lazy" decoding="async" alt="">
          <div class="pair">
            ${each(t.ai.parts, (p) => `<div><h3>${p.title}</h3><ul class="ticks">${each(p.items, (i) => `<li>${i}</li>`)}</ul></div>`)}
          </div>
        </div>
      </section>

      <section id="steps" class="block wrap">
        <h2>${t.steps.title}</h2>
        <ol class="steps">
          ${each(t.steps.items, (s) => `<li><h3>${s.name}</h3><p>${s.text}</p></li>`)}
        </ol>
      </section>

      <section id="contact" class="contact wrap">
        <div class="panel">
          <div>
            <h2>${t.contact.title}</h2>
            <p>${t.contact.body}</p>
          </div>
          <div>
            <div class="actions">
              <a class="button" href="${chat}">${t.contact.whatsapp}</a>
              <a class="button quiet" href="${mail(raw.contact.emailSubject)}">${t.contact.email}</a>
            </div>
            <p><bdi dir="ltr">${site.phoneLabel}</bdi><br>${site.email}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="wrap">
      <span>© ${new Date().getFullYear()} ${t.name}</span>
      <a href="${company}">${t.footer}</a>
    </footer>
  </body>
</html>
`;
};
