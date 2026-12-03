# Upside down text

Small JavaScript and Python functions that flip, mirror and reverse text using plain Unicode look-alike characters. No dependencies, no fonts: the result is ordinary text you can paste into a bio, a username or a chat.

```js
const { upsideDown, reverseText, mirror } = require('./upside-down.js');

upsideDown('Ali Khan');   // 'uɐɥꓘ ᴉl∀'
reverseText('Ali Khan');  // 'nahK ilA'
mirror('Hello world');    // 'blɿow ollɘH'
```

```python
import upside_down as ud

ud.upside_down("Ali Khan")   # 'uɐɥꓘ ᴉl∀'
ud.reverse_text("Ali Khan")  # 'nahK ilA'
```

## Functions

| JavaScript | Python | What it does |
|---|---|---|
| `upsideDown(text)` | `upside_down(text)` | Turns the text 180°: reverses it and flips every letter |
| `flipLetters(text)` | `flip_letters(text)` | Flips each letter but keeps the order |
| `reverseText(text)` | `reverse_text(text)` | Writes the text backwards, letters unchanged |
| `mirror(text)` | `mirror(text)` | Mirrors the text left to right |
| `reverseWords(text)` | `reverse_words(text)` | Reverses the order of words; each word stays readable |

The character tables are in [`maps.json`](maps.json): 52 upside-down pairs and 40 mirror pairs covering a–z, A–Z, digits and common punctuation. Characters without a pair are left as they are.

## How it works

There's no "upside down" style in Unicode. Each letter is swapped for a different character that happens to look like it turned over: `e` → `ǝ` (U+01DD), `a` → `ɐ` (U+0250), `A` → `∀` (U+2200, the "for all" symbol). Reversing the string at the same time makes the whole line read correctly when the screen is turned around.

Some letters have no good look-alike. In this table the digits 3, 4, 5 and 7 have no flipped form and stay as they are, and a few capitals use characters from other scripts (`K` → `ꓘ`, Lisu letter U+A4D8), which some older phones show as an empty box.

## Notes

- The JavaScript `reverseText` splits by grapheme with `Intl.Segmenter`, so an emoji such as 👨‍👩‍👧 stays whole. The Python version reverses by code point, which can split multi-part emoji.
- Screen readers read these characters by their real names, not as the letters they resemble. Don't use flipped text for anything people need to read with assistive technology.
- The tables only go one way: running `upsideDown` on text that is already flipped won't turn it back.

## Tests

The tests compare every function with output copied from the live tool on 3 December 2026.

```sh
node test.js
python3 test_upside_down.py
```

## Try it in the browser

The same tables power the [upside down text generator](https://textrepeaterr.com/upside-down-text/) on TextRepeaterr, which also has copy and download buttons.

## License

MIT
