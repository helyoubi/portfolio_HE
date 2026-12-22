// homeHighlights.test.mjs
// Renders the homepage blocks from the real data, in both languages.

import { readFileSync } from 'node:fs';
import { projectId, renderEducation, renderExperience, renderHomeHighlights, renderSkills } from '../scripts/homeHighlights.js';

const data = JSON.parse(readFileSync(new URL('../data/portfolioData.json', import.meta.url), 'utf-8'));

describe.each(['fr', 'en'])('homeHighlights.js (%s)', language => {
  test('renders every role once and groups consecutive roles by company', () => {
    document.body.innerHTML = renderExperience(data, language);
    expect(document.querySelectorAll('.xp-role').length).toBe(data.experience[language].length);
    const names = [...document.querySelectorAll('.xp-company h3')].map(node => node.textContent);
    expect(new Set(names).size).toBe(names.length);
    expect(document.querySelectorAll('.xp-highlights').length).toBe(1);
    expect(document.querySelectorAll('.xp-client').length).toBe(data.experience[language].length);
  });

  test('shows main degrees first and folds the others without losing any', () => {
    document.body.innerHTML = renderEducation(data, language);
    const total = data.education[language].length;
    const folded = document.querySelectorAll('.fold .education-card').length;
    expect(document.querySelectorAll('.education-card').length).toBe(total);
    expect(total - folded).toBe(3);
  });

  test('renders all skills and highlights the whole core stack', () => {
    document.body.innerHTML = renderSkills(data, language);
    const { core, groups } = data.technicalExpertise;
    const tags = [...document.querySelectorAll('.skill-group li')].map(node => node.textContent);
    groups.flatMap(group => group.items).forEach(item => expect(tags).toContain(item));
    expect(document.querySelectorAll('.is-core').length).toBe(core.length);
    expect(document.body.innerHTML).not.toContain('undefined');
  });

  test('links each featured project to its own card', () => {
    const { projects, currentRole } = renderHomeHighlights(data, language);
    data.homepage[language].projects.forEach(({ title }) => {
      expect(projects).toContain(`projects.html#${projectId(title)}`);
    });
    expect(currentRole).not.toContain('undefined');
  });
});
