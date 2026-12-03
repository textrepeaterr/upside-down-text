// upside-down-text: flip, mirror and reverse text with plain Unicode characters.
// Same character maps as the TextRepeaterr Upside Down Text tool (checked 3 Dec 2026).
'use strict';

const FLIP = {"a": "ɐ", "b": "q", "c": "ɔ", "d": "p", "e": "ǝ", "f": "ɟ", "g": "ƃ", "h": "ɥ", "i": "ᴉ", "j": "ɾ", "k": "ʞ", "m": "ɯ", "n": "u", "p": "d", "q": "b", "r": "ɹ", "t": "ʇ", "u": "n", "v": "ʌ", "w": "ʍ", "y": "ʎ", "A": "∀", "B": "ᗺ", "C": "Ɔ", "D": "ᗡ", "E": "Ǝ", "F": "Ⅎ", "G": "⅁", "J": "ſ", "K": "ꓘ", "L": "⅂", "M": "W", "P": "Ԁ", "Q": "Ό", "R": "ᴚ", "T": "⊥", "U": "∩", "V": "Λ", "W": "M", "Y": "⅄", "1": "⇂", "2": "ᄅ", "6": "9", "9": "6", "!": "¡", "?": "¿", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{"};
const MIRROR = {"a": "ɒ", "b": "d", "c": "ɔ", "d": "b", "e": "ɘ", "f": "ʇ", "g": "ϱ", "h": "ʜ", "j": "į", "k": "ʞ", "n": "ᴎ", "p": "q", "q": "p", "r": "ɿ", "s": "ƨ", "t": "ƚ", "y": "γ", "B": "ᙠ", "C": "Ɔ", "D": "ᗡ", "E": "Ǝ", "F": "ᖷ", "G": "Ꭾ", "J": "Ⴑ", "K": "ᐴ", "L": "⅃", "N": "И", "P": "ᑫ", "R": "Я", "S": "Ƨ", "Z": "Ƹ", "?": "⸮", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<"};

// Split into user-perceived characters so emoji and accented letters stay whole.
function graphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

const mapChars = (text, map) => graphemes(text).map((c) => map[c] ?? c).join('');

/** Reverse the text (emoji-safe), keeping the letters as they are. */
function reverseText(text) { return graphemes(text).reverse().join(''); }

/** Swap each letter for its upside-down look-alike, keeping the order. */
function flipLetters(text) { return mapChars(text, FLIP); }

/** Turn the whole text 180 degrees: reverse it and flip every letter. */
function upsideDown(text) { return flipLetters(reverseText(text)); }

/** Mirror the text left to right: reverse it and use mirrored look-alikes. */
function mirror(text) { return mapChars(reverseText(text), MIRROR); }

/** Reverse the order of words on each line; the words themselves stay readable. */
function reverseWords(text) {
  return text.split('\n').reverse().map((line) => line.split(' ').reverse().join(' ')).join('\n');
}

module.exports = { upsideDown, flipLetters, reverseText, mirror, reverseWords, FLIP, MIRROR };
