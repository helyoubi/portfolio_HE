import { jest } from '@jest/globals';
import '../scripts/contact.js';

const setup = (lang, writeText) => {
  document.documentElement.lang = lang;
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  document.body.innerHTML = `<section class="contact">
    <button data-copy-email="hello@example.com"><span>Copy</span></button>
    <p class="contact-status" role="status"></p>
  </section>`;
};
const clickAndRead = async () => {
  document.querySelector('span').click();
  await new Promise(resolve => setTimeout(resolve, 0));
  return document.querySelector('[role="status"]').textContent;
};

test('copies the address and confirms in French', async () => {
  const writeText = jest.fn(async () => {});
  setup('fr', writeText);
  expect(await clickAndRead()).toBe('Adresse copiée.');
  expect(writeText).toHaveBeenCalledWith('hello@example.com');
});

test('confirms in English', async () => {
  setup('en', async () => {});
  expect(await clickAndRead()).toBe('Address copied.');
});

test('explains what to do when copying fails', async () => {
  setup('fr', async () => { throw new Error('denied'); });
  expect(await clickAndRead()).toContain('Copie impossible');
});
