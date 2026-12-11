import Lenis from "lenis";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wheel = matchMedia("(hover: hover) and (pointer: fine)").matches;

const markLoaded = () => document.documentElement.classList.add("loaded");
if (document.readyState === "complete") markLoaded();
else addEventListener("load", markLoaded, { once: true });

if (!calm && wheel) {
    const offset = -parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || "0");
    new Lenis({
        autoRaf: true,
        lerp: 0.11,
        anchors: { offset },
        prevent: (node) => node.closest(".mobile-menu") !== null,
    });
}
