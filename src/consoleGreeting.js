import { EMAIL } from './data/contact';
import { LINKS } from './data/profile';

// A small hello for anyone who opens DevTools.
export default function consoleGreeting() {
  if (typeof window === 'undefined' || window.__mmGreeted) return;
  window.__mmGreeted = true;

  const big = 'font: 800 28px Sora, sans-serif; color: #FFC21A; padding: 6px 0;';
  const body = 'font: 500 13px "Fira Code", monospace; color: inherit; line-height: 1.7;';
  const tag = 'font: 700 12px "Fira Code", monospace; background: #FFC21A; color: #1C1806; padding: 3px 8px; border-radius: 4px;';

  /* eslint-disable no-console */
  console.log('%c<mehulm/>', big);
  console.log(
    '%cHey, you opened the console. Looking for bugs?\n' +
    'I already checked. Twice. (Okay, the tests did.)\n\n' +
    '%cFound one anyway? I owe you a coffee ☕',
    body, body
  );
  console.log('%c HIRE ME ', tag, `\n✉  ${EMAIL}\n🔗 ${LINKS.linkedin}\n🐙 ${LINKS.github}`);
  /* eslint-enable no-console */
}
