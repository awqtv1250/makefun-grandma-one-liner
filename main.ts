import { mkdirSync, writeFileSync } from 'fs';
// Revised: grandma has entered the group chat, glasses pending:
const parts = [
  'Sweetie, I joined the group chat, so nobody say anything fun ',
  'until I find my glasses and my opinions.',
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
