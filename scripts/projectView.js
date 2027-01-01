// Project cards, shared by the live page, the homepage and the static HTML preview.
export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

// Stable anchor for a project card, so the homepage can link to the right project.
export const projectId = title => `project-${title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

export const projectLabels = {
    fr: { caseStudy: 'Voir l’étude de cas', contact: 'En discuter', technologies: 'Technologies', newTab: 'nouvel onglet' },
    en: { caseStudy: 'View case study', contact: 'Discuss this project', technologies: 'Technologies', newTab: 'new tab' }
};

const image = ({ src, width, height }, alt, eager) =>
    `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="${width}" height="${height}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

// Mobile apps show three screens side by side; everything else shows one wide capture.
export function renderProjectMedia(project, eager = false) {
    if (project.layout === 'phone') {
        return `<div class="project-media project-media--phone">${project.gallery.slice(0, 3)
            .map((shot, index) => image(shot, index ? '' : `${project.title} : ${shot.caption}`, eager)).join('')}</div>`;
    }
    const shot = project.gallery.find(item => item.src === project.image) ?? { src: project.image, width: 1200, height: 630 };
    return `<div class="project-media">${image(shot, project.title, eager)}</div>`;
}

export function renderProjectLinks(project, language) {
    const t = projectLabels[language];
    const links = [{ label: project.linkLabel, url: project.link }, ...(project.extraLinks ?? [])].filter(item => item.url);
    if (!links.length) return `<a class="project-link" href="index.html#contact">${t.contact}<span class="sr-only"> : ${escapeHtml(project.title)}</span></a>`;
    return links.map((item, index) => `<a class="project-link${index ? '' : ' project-link--main'}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)}<span class="sr-only"> : ${escapeHtml(project.title)} (${t.newTab})</span></a>`).join('');
}

export const renderFacts = facts => facts?.length ? `<dl class="project-facts">${facts.map(fact =>
    `<div><dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd></div>`).join('')}</dl>` : '';

// Profile picture of a project that has one, such as a channel. The name next to it says who it is.
export const renderAvatar = (project, size) => project.avatar
    ? `<img class="project-avatar" src="${escapeHtml(project.avatar)}" alt="" width="${size}" height="${size}" decoding="async">` : '';

function renderCard(project, index, language) {
    const t = projectLabels[language];
    const heading = project.featured ? 'h2' : 'h3';
    const stack = project.technologies.slice(0, project.featured ? 5 : 4);
    return `<article class="project-card${project.featured ? ' project-card--featured' : ''}" id="${projectId(project.title)}">
            ${renderProjectMedia(project, index === 0)}
            <div class="project-card__body">
                <p class="project-status${project.live ? ' is-live' : ''}">${escapeHtml(project.availability)}</p>
                ${project.avatar ? `<div class="project-identity">${renderAvatar(project, 64)}<${heading}>${escapeHtml(project.title)}</${heading}></div>` : `<${heading}>${escapeHtml(project.title)}</${heading}>`}
                <p class="project-meta"><span>${escapeHtml(project.category)}</span> <span>${escapeHtml(project.period)}</span></p>
                <p class="project-summary">${escapeHtml(project.summary)}</p>
                ${project.featured ? renderFacts(project.facts) : ''}
                <ul class="project-stack" aria-label="${t.technologies}">${stack.map(tech => `<li>${escapeHtml(tech)}</li>`).join('')}</ul>
                <div class="project-actions">
                    ${renderProjectLinks({ ...project, extraLinks: [] }, language)}
                    <button type="button" class="project-details" data-project-index="${index}" aria-haspopup="dialog">${t.caseStudy}<span class="sr-only"> : ${escapeHtml(project.title)}</span></button>
                </div>
            </div>
        </article>`;
}

export function renderProjects(projects, page, language) {
    const cards = projects.map((project, index) => ({ featured: project.featured, html: renderCard(project, index, language) }));
    const pick = featured => cards.filter(card => card.featured === featured).map(card => card.html).join('\n        ');
    return `<div class="projects-featured">${pick(true)}</div>
        <h2 class="projects-others-title">${escapeHtml(page.others)}</h2>
        <div class="projects-others">${pick(false)}</div>`;
}
