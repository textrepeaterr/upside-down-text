// Checks the library against outputs copied from the live tool at
// https://textrepeaterr.com/upside-down-text/ on 3 Dec 2026.
const assert = require('assert');
const lib = require('./upside-down.js');
const input = "abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789 .,!?'\"()[]{}<>&_;\nHello world";
const expected = {
  "upsideDown": "plɹoʍ ollǝH\n;_&><{}[]()\"'¿¡,. 6879543ᄅ⇂0 Z⅄XMΛ∩⊥SᴚΌԀONW⅂ꓘſIH⅁ℲƎᗡƆᗺ∀ zʎxʍʌnʇsɹbdouɯlʞɾᴉɥƃɟǝpɔqɐ",
  "flipLetters": "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz ∀ᗺƆᗡƎℲ⅁HIſꓘ⅂WNOԀΌᴚS⊥∩ΛMX⅄Z 0⇂ᄅ3459786 .,¡¿'\")(][}{<>&_;\nHǝllo ʍoɹlp",
  "reverseText": "dlrow olleH\n;_&><}{][)(\"'?!,. 9876543210 ZYXWVUTSRQPONMLKJIHGFEDCBA zyxwvutsrqponmlkjihgfedcba",
  "mirror": "blɿow ollɘH\n;_&<>{}[]()\"'⸮!,. 9876543210 ƸYXWVUTƧЯQᑫOИM⅃ᐴႱIHᎮᖷƎᗡƆᙠA zγxwvuƚƨɿpqoᴎmlʞįiʜϱʇɘbɔdɒ",
  "reverseWords": "world Hello\n.,!?'\"()[]{}<>&_; 0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz"
};
for (const [fn, want] of Object.entries(expected)) {
  assert.strictEqual(lib[fn](input), want, fn);
}
assert.strictEqual(lib.upsideDown('Ali Khan'), 'uɐɥꓘ ᴉl∀');
assert.strictEqual(lib.reverseText('Ali Khan'), 'nahK ilA');
assert.strictEqual(lib.reverseText('hi 👨‍👩‍👧'), '👨‍👩‍👧 ih'); // family emoji stays whole
console.log('all tests passed');
