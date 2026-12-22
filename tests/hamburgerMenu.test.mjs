// hamburgerMenu.test.mjs
// Tests for hamburgerMenu.js
//
// Test 1: Should export initializeHamburgerMenu function
//   - Verifies that the hamburgerMenu module exports the required function.
//
// Test 2: Should export updateNavigationLanguage function
//   - Verifies that the hamburgerMenu module exports the language update function.

import { jest } from '@jest/globals';

describe('hamburgerMenu.js', () => {
  test('should export initializeHamburgerMenu function', async () => {
    const hamburgerMenuModule = await import('../scripts/hamburgerMenu.js');
    expect(typeof hamburgerMenuModule.initializeHamburgerMenu).toBe('function');
  });

  test('should export updateNavigationLanguage function', async () => {
    const hamburgerMenuModule = await import('../scripts/hamburgerMenu.js');
    expect(typeof hamburgerMenuModule.updateNavigationLanguage).toBe('function');
  });

  test('keeps aria-expanded in sync when the menu opens and closes', async () => {
    document.documentElement.lang = 'fr';
    document.body.innerHTML = `
      <button id="hamburgerMenu" aria-expanded="false"></button>
      <nav id="navMenu"><a href="index.html#home">Accueil</a></nav>
    `;
    const { initializeHamburgerMenu } = await import('../scripts/hamburgerMenu.js');

    initializeHamburgerMenu();
    const button = document.getElementById('hamburgerMenu');
    button.click();
    expect(button.getAttribute('aria-expanded')).toBe('true');

    button.click();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  test.each(['fr', 'en'])('top bar marks the current page and stays complete (%s)', async language => {
    const { renderQuickNav } = await import('../scripts/hamburgerMenu.js');
    document.body.innerHTML = renderQuickNav(language, 'veille.html');
    expect(document.querySelectorAll('[aria-current="page"]').length).toBe(1);
    expect(document.querySelector('[aria-current="page"]').getAttribute('href')).toBe('veille.html');
    expect(document.querySelector('.quick-nav__experience').getAttribute('href')).toBe('index.html#experience');
    for (const page of ['projects.html', 'ai.html', 'trainings.html', 'howto.html']) {
      expect(document.querySelector(`a[href="${page}"]`)).not.toBeNull();
    }
    document.body.innerHTML = renderQuickNav(language, 'index.html');
    expect(document.querySelector('.quick-nav__experience').getAttribute('href')).toBe('#experience');
  });
});
