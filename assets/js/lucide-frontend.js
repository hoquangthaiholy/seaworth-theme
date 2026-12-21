/*! Lucide v1.52.0 (ISC). See lucide-LICENSE.txt. */

/**
 * Frontend icon set for the Seaworth theme.
 * Build with lucide@1.52.0 and esbuild:
 * esbuild assets/js/lucide-frontend.js --bundle --minify --outfile=assets/js/lucide-frontend.min.js
 */
import {
    Anchor, ArrowRight, Award, Check, ChevronDown, Cpu, Globe,
    HeartHandshake, Route, Scale, ShieldCheck, Ship, Snowflake, createIcons,
} from 'lucide';

const icons = {
    Anchor, ArrowRight, Award, Check, ChevronDown, Cpu, Globe,
    HeartHandshake, Route, Scale, ShieldCheck, Ship, Snowflake,
};
const fallbackUrl = new URL('lucide.min.js', document.currentScript.src);
let fallback;

function renderIcons(options = {}) {
    const { root = document, nameAttr = 'data-lucide' } = options;
    const placeholders = root.querySelectorAll(`[${nameAttr}], [icon-name]`);
    const needsFallback = Array.from(placeholders).some((element) => {
        const name = element.getAttribute(nameAttr) || element.getAttribute('icon-name') || '';
        const key = name.replace(/(^\w|[-_\s]+\w)/g, (part) => part.slice(-1).toUpperCase());
        return key !== '' && !Object.hasOwn(icons, key);
    });

    if (!needsFallback) {
        createIcons({ ...options, icons });
        return;
    }

    // Keep saved/custom block icons working without loading the catalog on ordinary pages.
    if (!fallback) {
        fallback = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = fallbackUrl.href;
            script.onload = () => resolve(window.lucide.createIcons);
            script.onerror = reject;
            document.head.append(script);
        });
    }
    fallback.then((render) => render(options)).catch(() => {
        createIcons({ ...options, icons });
    });
}

window.lucide = { createIcons: renderIcons, icons };
