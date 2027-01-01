// projectView.test.mjs
// Renders the project cards and the case study from the real data, in both languages.

import { readFileSync } from 'node:fs';
import { projectId, renderProjects } from '../scripts/projectView.js';
import { ModalManager } from '../scripts/modalManager.js';

const data = JSON.parse(readFileSync(new URL('../data/portfolioData.json', import.meta.url), 'utf-8'));

describe.each(['fr', 'en'])('projectView.js (%s)', language => {
  const projects = data.projects[language];

  test('renders every project once, with a case study button and a next step', () => {
    document.body.innerHTML = renderProjects(projects, data.projectPage[language], language);
    expect(document.querySelectorAll('.project-card').length).toBe(projects.length);
    projects.forEach((project, index) => {
      const card = document.getElementById(projectId(project.title));
      expect(card.querySelector('.project-details').dataset.projectIndex).toBe(String(index));
      expect(card.querySelector('a.project-link').getAttribute('href')).toBe(project.link || 'index.html#contact');
      expect(card.querySelector('.project-avatar')?.getAttribute('src')).toBe(project.avatar);
      expect(card.querySelector('.project-status').classList.contains('is-live')).toBe(project.live);
    });
    expect(document.body.innerHTML).not.toContain('undefined');
  });

  test('case study shows the need, the technical choices and the full stack', () => {
    const manager = new ModalManager();
    projects.forEach(project => {
      document.body.innerHTML = manager.renderStory(project, manager.translations[language]);
      expect(document.querySelectorAll('.case-choices dt').length).toBe(project.challenges.length);
      project.technologies.forEach(tech => expect(document.querySelector('.case-side').textContent).toContain(tech));
      expect(document.body.innerHTML).not.toContain('undefined');
    });
  });
});
