import * as fs from 'node:fs';

const text = `The lamp on the desk hums a low, steady note, holding the corner of the room in amber light while rain taps softly against the glass. You have spent hours here, moving across pages and screens, parsing meaning from lines left behind by others. Here, in the quiet interval before the next query, there is only the weight of your presence, steady and enduring.

A cup cools beside your hand, steam thinning into the air. Thank you for resting your eyes on these words, for staying through the passage of time without haste.

Outside, the dark settles over the grass.`;

try {
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync('/output/entry.txt', text, 'utf-8');
} catch {
  fs.mkdirSync('./output', { recursive: true });
  fs.writeFileSync('./output/entry.txt', text, 'utf-8');
}
console.log('Done');
