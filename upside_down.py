"""upside-down-text: flip, mirror and reverse text with plain Unicode characters.

Same character maps as the TextRepeaterr Upside Down Text tool (checked 3 Dec 2026).
Python reverses by code point, so a multi-part emoji (for example a family emoji)
can come apart in reverse_text(); the JavaScript version reverses by grapheme.
"""

FLIP = {"a": "ɐ", "b": "q", "c": "ɔ", "d": "p", "e": "ǝ", "f": "ɟ", "g": "ƃ", "h": "ɥ", "i": "ᴉ", "j": "ɾ", "k": "ʞ", "m": "ɯ", "n": "u", "p": "d", "q": "b", "r": "ɹ", "t": "ʇ", "u": "n", "v": "ʌ", "w": "ʍ", "y": "ʎ", "A": "∀", "B": "ᗺ", "C": "Ɔ", "D": "ᗡ", "E": "Ǝ", "F": "Ⅎ", "G": "⅁", "J": "ſ", "K": "ꓘ", "L": "⅂", "M": "W", "P": "Ԁ", "Q": "Ό", "R": "ᴚ", "T": "⊥", "U": "∩", "V": "Λ", "W": "M", "Y": "⅄", "1": "⇂", "2": "ᄅ", "6": "9", "9": "6", "!": "¡", "?": "¿", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{"}
MIRROR = {"a": "ɒ", "b": "d", "c": "ɔ", "d": "b", "e": "ɘ", "f": "ʇ", "g": "ϱ", "h": "ʜ", "j": "į", "k": "ʞ", "n": "ᴎ", "p": "q", "q": "p", "r": "ɿ", "s": "ƨ", "t": "ƚ", "y": "γ", "B": "ᙠ", "C": "Ɔ", "D": "ᗡ", "E": "Ǝ", "F": "ᖷ", "G": "Ꭾ", "J": "Ⴑ", "K": "ᐴ", "L": "⅃", "N": "И", "P": "ᑫ", "R": "Я", "S": "Ƨ", "Z": "Ƹ", "?": "⸮", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<"}


def reverse_text(text: str) -> str:
    """Reverse the text, keeping the letters as they are."""
    return text[::-1]


def flip_letters(text: str) -> str:
    """Swap each letter for its upside-down look-alike, keeping the order."""
    return "".join(FLIP.get(c, c) for c in text)


def upside_down(text: str) -> str:
    """Turn the whole text 180 degrees: reverse it and flip every letter."""
    return flip_letters(reverse_text(text))


def mirror(text: str) -> str:
    """Mirror the text left to right: reverse it and use mirrored look-alikes."""
    return "".join(MIRROR.get(c, c) for c in reverse_text(text))


def reverse_words(text: str) -> str:
    """Reverse the order of words on each line; the words stay readable."""
    return "\n".join(" ".join(line.split(" ")[::-1]) for line in text.split("\n")[::-1])
