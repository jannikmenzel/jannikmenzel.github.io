import stura from "../images/screens/stura.webp";
import findora from "../images/screens/findora.webp";
import fsr from "../images/screens/fsr.webp";
import ascii from "../images/screens/ascii.webp";
import lernstudio from "../images/screens/lernstudio.webp";
import ploucquet from "../images/screens/ploucquet.webp";

export const portfolioProjects = [
    {
        id: "stura",
        title: "Stura TU Dresden",
        href: "https://www.stura.tu-dresden.de/",
        domain: "stura.tu-dresden.de",
        featured: true,
        screen: stura,
        light: true,
    },
    {
        id: "findora",
        title: "Findora",
        href: "https://findora.de",
        domain: "findora.de",
        featured: true,
        screen: findora,
    },
    {
        id: "fsr",
        title: "FSR Informatik TU Dresden",
        href: "https://ifsr.de",
        domain: "ifsr.de",
        featured: true,
        screen: fsr,
        light: true,
    },
    {
        id: "ascii",
        title: "Ascii Dresden",
        href: "https://ascii-dresden.de/",
        domain: "ascii-dresden.de",
        featured: false,
        screen: ascii,
        light: true,
    },
    {
        id: "lernstudio",
        title: "Lernstudio Zittau",
        href: "https://nachhilfe-zittau.de/",
        domain: "nachhilfe-zittau.de",
        featured: false,
        screen: lernstudio,
        light: true,
    },
    {
        id: "ploucquet",
        title: "Ploucquet GMBH",
        href: "https://ploucquet.eu",
        domain: "ploucquet.eu",
        featured: true,
        screen: ploucquet,
        light: true,
    },
] as const;

export type PortfolioProject = (typeof portfolioProjects)[number];
