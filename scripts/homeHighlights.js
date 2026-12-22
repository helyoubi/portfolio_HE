// Shared by the live page and its HTML preview to keep both in sync.
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

// Stable anchor for a project card, so the homepage can link to the right project.
export const projectId = title => `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

const renderTags = (items, core = []) => items.map(item =>
    `<li${core.includes(item) ? ' class="is-core"' : ''}>${escapeHtml(item)}</li>`).join('');

function renderCurrentRole(data, language) {
    const copy = data.homepage[language];
    const role = data.experience[language][0];
    return `<aside class="current-role" aria-labelledby="current-role-title">
            <p class="current-role__label">${escapeHtml(copy.currentRole)}</p>
            <h2 id="current-role-title">${escapeHtml(role.position)}</h2>
            <p class="current-role__meta">${escapeHtml(role.company)} · ${escapeHtml(role.duration)}</p>
            ${role.client ? `<p><strong>${escapeHtml(role.client)}</strong></p>` : ''}
            <p>${escapeHtml(role.achievements[0])}</p>
            <h3>${escapeHtml(copy.coreStack)}</h3>
            <ul class="project-stack">${renderTags(data.technicalExpertise.core)}</ul>
            <a href="#experience">${escapeHtml(copy.viewExperience)}</a>
        </aside>`;
}

function renderRole(role) {
    return `<li class="xp-role">
                    <h4>${escapeHtml(role.position)}</h4>
                    <p class="xp-duration">${escapeHtml(role.duration)}</p>
                    ${role.client ? `<p class="xp-client">${escapeHtml(role.client)}</p>` : ''}
                    <ul class="xp-achievements">${role.achievements.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
                    ${role.stack ? `<ul class="project-stack" aria-label="Stack">${renderTags(role.stack)}</ul>` : ''}
                </li>`;
}

// Consecutive roles at the same company share one block and one overall period.
function renderCompanies(roles, highlights, milestone) {
    const companies = [];
    roles.forEach(role => {
        const last = companies.at(-1);
        if (last?.name === role.company) last.roles.push(role);
        else companies.push({ name: role.company, roles: [role] });
    });
    return companies.map(({ name, roles }) => {
        const start = roles.at(-1).duration.split(' - ')[0];
        const end = roles[0].duration.split(' - ')[1];
        const featured = highlights?.company === name;
        return `<article class="xp-company">
                <header class="xp-company__header">
                    <h3>${escapeHtml(name)}</h3>
                    ${roles.length > 1 ? `<p class="xp-duration">${escapeHtml(start)} - ${escapeHtml(end)}</p>` : ''}
                </header>
                ${featured ? `<div class="xp-highlights">
                    <h4>${escapeHtml(highlights.title)}</h4>
                    <ul class="xp-achievements">${highlights.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
                </div>` : ''}
                <ol class="xp-roles">${roles.map(renderRole).join('')}</ol>
                ${featured ? milestone : ''}
            </article>`;
    }).join('');
}

// `milestone` is optional trusted markup shown inside the highlighted employer's block.
export function renderExperience(data, language, milestone = '') {
    const copy = data.homepage[language];
    return `<section id="experience">
            <h2 class="section-title">${escapeHtml(copy.experienceTitle)}</h2>
            <div class="xp">
                ${renderCompanies(data.experience[language], data.experienceHighlights?.[language], milestone)}
            </div>
        </section>`;
}

export function renderEducation(data, language) {
    const copy = data.homepage[language];
    const cards = items => `<div class="education-container">${items.map(item => `
                <div class="education-card">
                    <h3>${escapeHtml(item.institution)}</h3>
                    <p>${escapeHtml(item.degrees.join(', '))}</p>
                </div>`).join('')}
            </div>`;
    const main = data.education[language].filter(item => item.main);
    const others = data.education[language].filter(item => !item.main);
    return `<section id="education">
            <h2 class="section-title">${escapeHtml(copy.educationTitle)}</h2>
            ${cards(main)}
            ${others.length ? `<details class="fold">
                <summary>${escapeHtml(copy.otherDegrees)} (${others.length})</summary>
                ${cards(others)}
            </details>` : ''}
        </section>`;
}

export function renderSkills(data, language) {
    const copy = data.homepage[language];
    const { groups, core } = data.technicalExpertise;
    const rows = [
        ...groups.map(group => ({ label: group.label[language], tags: renderTags(group.items, core) })),
        { label: copy.softSkills, tags: renderTags(data.softSkills[language]) },
        { label: copy.languages, tags: renderTags(data.languages[language].map(item => `${item.name} – ${item.level}`)) }
    ];
    return `<section id="skills">
            <h2 class="section-title">${escapeHtml(copy.skillsTitle)}</h2>
            <div class="skill-groups">${rows.map(row => `
                <div class="skill-group">
                    <h3>${escapeHtml(row.label)}</h3>
                    <ul class="project-stack">${row.tags}</ul>
                </div>`).join('')}
            </div>
        </section>`;
}

export function renderHomeHighlights(data, language) {
    const copy = data.homepage[language];
    return {
        currentRole: renderCurrentRole(data, language),
        stats: `<dl class="hero-proof">${copy.stats.map(item => `
            <div><dt>${escapeHtml(item.label)}</dt><dd>${escapeHtml(item.value)}</dd></div>
        `).join('')}</dl>`,
        projects: `<section class="featured-work" aria-labelledby="featured-work-title">
            <header class="featured-work__header">
                <div><h2 id="featured-work-title">${escapeHtml(copy.title)}</h2><p>${escapeHtml(copy.intro)}</p></div>
                <a href="projects.html">${escapeHtml(copy.allProjects)}</a>
            </header>
            <div class="featured-work__grid">${copy.projects.map(item => {
                const project = data.projects[language].find(project => project.title === item.title);
                return `<article class="featured-work__card">
                    <img class="featured-work__image" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" width="800" height="500" loading="lazy" decoding="async">
                    <div class="featured-work__body">
                        <p class="featured-work__category">${escapeHtml(project.category)}</p>
                        <h3>${escapeHtml(project.title)}</h3>
                        <p>${escapeHtml(project.summary)}</p>
                        <p class="featured-work__detail">${escapeHtml(item.detail)}</p>
                        <ul class="project-stack">${renderTags(project.technologies.slice(0, 3))}</ul>
                        <a href="projects.html#${projectId(project.title)}">${escapeHtml(copy.viewProject)} ${escapeHtml(project.title)}</a>
                    </div>
                </article>`;
            }).join('')}</div>
        </section>`
    };
}
