"""Checks the library against outputs copied from the live tool at
https://textrepeaterr.com/upside-down-text/ on 3 Dec 2026."""
import upside_down as lib

INPUT = "abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789 .,!?'\"()[]{}<>&_;\nHello world"
EXPECTED = {
    "upside_down": "plɹoʍ ollǝH\n;_&><{}[]()\"'¿¡,. 6879543ᄅ⇂0 Z⅄XMΛ∩⊥SᴚΌԀONW⅂ꓘſIH⅁ℲƎᗡƆᗺ∀ zʎxʍʌnʇsɹbdouɯlʞɾᴉɥƃɟǝpɔqɐ",
    "flip_letters": "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz ∀ᗺƆᗡƎℲ⅁HIſꓘ⅂WNOԀΌᴚS⊥∩ΛMX⅄Z 0⇂ᄅ3459786 .,¡¿'\")(][}{<>&_;\nHǝllo ʍoɹlp",
    "reverse_text": "dlrow olleH\n;_&><}{][)(\"'?!,. 9876543210 ZYXWVUTSRQPONMLKJIHGFEDCBA zyxwvutsrqponmlkjihgfedcba",
    "mirror": "blɿow ollɘH\n;_&<>{}[]()\"'⸮!,. 9876543210 ƸYXWVUTƧЯQᑫOИM⅃ᐴႱIHᎮᖷƎᗡƆᙠA zγxwvuƚƨɿpqoᴎmlʞįiʜϱʇɘbɔdɒ",
    "reverse_words": "world Hello\n.,!?'\"()[]{}<>&_; 0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz"
}


def test_matches_live_tool():
    for name, want in EXPECTED.items():
        assert getattr(lib, name)(INPUT) == want, name


def test_examples():
    assert lib.upside_down("Ali Khan") == "uɐɥꓘ ᴉl∀"
    assert lib.reverse_text("Ali Khan") == "nahK ilA"


if __name__ == "__main__":
    test_matches_live_tool()
    test_examples()
    print("all tests passed")
