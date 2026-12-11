import type { Block } from "../data/blocks";

const OUT = 280;
const IN = 520;
const STEP = 45;

const place = (rect: SVGRectElement, [x, y, w, h]: Block) => {
    rect.setAttribute("x", String(x));
    rect.setAttribute("y", String(y));
    rect.setAttribute("width", String(w));
    rect.setAttribute("height", String(h));
};

const collapsed = (rect: SVGRectElement) => {
    const w = Number(rect.getAttribute("width"));
    const h = Number(rect.getAttribute("height"));
    return w >= h ? "scaleX(0)" : "scaleY(0)";
};

export const createMorph = (rects: SVGRectElement[]) => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let run = 0;

    rects.forEach((rect) => {
        rect.style.transformBox = "fill-box";
        rect.style.transformOrigin = "left top";
    });

    return (shape: Block[]) => {
        const id = ++run;

        if (calm) {
            rects.forEach((rect, i) => place(rect, shape[i]));
            return;
        }

        rects.forEach((rect, i) => {
            rect.style.transition = `transform ${OUT}ms cubic-bezier(0.7, 0, 0.84, 0) ${i * STEP}ms`;
            rect.style.transform = collapsed(rect);
        });

        window.setTimeout(
            () => {
                if (id !== run) return;
                rects.forEach((rect, i) => {
                    rect.style.transition = "none";
                    place(rect, shape[i]);
                    rect.style.transform = collapsed(rect);
                });
                void rects[0]?.getBoundingClientRect();
                rects.forEach((rect, i) => {
                    rect.style.transition = `transform ${IN}ms cubic-bezier(0.16, 1, 0.3, 1) ${i * STEP}ms`;
                    rect.style.transform = "none";
                });
            },
            OUT + rects.length * STEP
        );
    };
};
