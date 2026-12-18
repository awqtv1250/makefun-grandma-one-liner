import { mkdirSync, writeFileSync } from 'fs';
// Grandma has entered the group chat:
const parts = [
  'Sweetie, I joined the group chat, so nobody say anything fun ',
  'until I find my glasses and my opinions.',
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
