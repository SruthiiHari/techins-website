# FINAL-12 — homepage + navigation
1. Hero: client image (public/images/hero-client.jpg, from IMG_0625) replaces the robot on the homepage only; subdued, side-feathered, bottom edge not blurred. Contact-page robot untouched.
2. "One ecosystem. Four domains.": the dots are replaced by the real sector emblems (public/images/sectors/*-mark.png, cropped from the client logo files; originals kept in public/images/sectors/source/). Emblems travel from the TECHINS core to each card and stay in the card's upper-left.
3. Navigation: route changes always jump to the top instantly (jumpScroll in src/lib/hooks.ts, used by usePageTop and Layout). Back/forward restore and #hash anchors unchanged.
