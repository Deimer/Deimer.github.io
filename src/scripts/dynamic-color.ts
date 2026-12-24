import { argbFromHex, Hct, hexFromArgb, SchemeTonalSpot } from '@material/material-color-utilities';

const roles: [string, keyof SchemeTonalSpot][] = [
    ['surface', 'surface'],
    ['surface-dim', 'surfaceDim'],
    ['surface-container-lowest', 'surfaceContainerLowest'],
    ['surface-container-low', 'surfaceContainerLow'],
    ['surface-container', 'surfaceContainer'],
    ['surface-container-high', 'surfaceContainerHigh'],
    ['surface-container-highest', 'surfaceContainerHighest'],
    ['on-surface', 'onSurface'],
    ['on-surface-variant', 'onSurfaceVariant'],
    ['outline', 'outline'],
    ['outline-variant', 'outlineVariant'],
    ['primary', 'primary'],
    ['on-primary', 'onPrimary'],
    ['primary-container', 'primaryContainer'],
    ['on-primary-container', 'onPrimaryContainer'],
    ['tertiary-container', 'tertiaryContainer'],
    ['on-tertiary-container', 'onTertiaryContainer'],
    ['secondary-container', 'secondaryContainer'],
    ['on-secondary-container', 'onSecondaryContainer'],
    ['inverse-surface', 'inverseSurface'],
    ['inverse-on-surface', 'inverseOnSurface']
];

const STYLE_ID = 'dynamic-color';

function declarations(seed: string, dark: boolean) {
    const scheme = new SchemeTonalSpot(Hct.fromInt(argbFromHex(seed)), dark, 0);
    return roles.map(([name, key]) => `--${name}:${hexFromArgb(scheme[key] as number)}`).join(';');
}

export function cssForSeed(seed: string) {
    return `html:root{${declarations(seed, false)}}html.dark:root{${declarations(seed, true)}}`;
}

export function injectCss(css: string | null) {
    let style = document.getElementById(STYLE_ID);
    if (css === null) {
        style?.remove();
        return;
    }
    if (style === null) {
        style = document.createElement('style');
        style.id = STYLE_ID;
        document.head.appendChild(style);
    }
    style.textContent = css;
}

export function getSeed() {
    try {
        return localStorage.getItem('seed');
    } catch {
        return null;
    }
}

export function setSeed(seed: string | null) {
    const css = seed ? cssForSeed(seed) : null;
    injectCss(css);
    try {
        if (seed && css) {
            localStorage.setItem('seed', seed);
            localStorage.setItem('seed-css', css);
        } else {
            localStorage.removeItem('seed');
            localStorage.removeItem('seed-css');
        }
    } catch {}
}
