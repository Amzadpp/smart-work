// ⭐ POORE PROJECT KE COLORS YAHI SE AATE HAIN.
// Yaha value badlo, puri site (light + dark) ka color badal jayega.
// Har key CSS variable banta hai: 'primary' -> --c-primary, aur Tailwind me bg-primary / text-primary etc.
export const palette = {
  // dono themes me same
  shared: {
    primary: '#0cb5d4',          // cyan (logo ka "WORK" / swoosh)
    'primary-light': '#4fd6ea',
    'primary-deep': '#0a8aa6',
    'on-primary': '#04161b',     // cyan ke upar likha text
    night: '#0c0d12',            // logo wali dark wall
    night2: '#14171d',
    dgrid: 'rgba(255,255,255,.07)',        // dark sections ki grid
    'dgrid-major': 'rgba(12,181,212,.32)',
    pgrid: 'rgba(0,0,0,.09)',              // cyan band ki grid
    'pgrid-major': 'rgba(0,0,0,.16)',
  },
  light: {
    bg: '#f2f7f9', surface: '#ffffff', fg: '#0c0d12', soft: '#26303a', muted: '#566471',
    line: '#dce5ea', line2: '#c9d6de',
    tint: 'rgba(12,181,212,.08)', 'tint-line': 'rgba(12,181,212,.25)',
    header: 'rgba(255,255,255,.9)', glow: 'rgba(12,181,212,.16)',
    grid: 'rgba(90,110,125,.2)', 'grid-major': 'rgba(12,181,212,.42)',
    'primary-ink': '#0a7c96',    // cyan jab text/icon ki tarah use ho (light page par)
  },
  dark: {
    bg: '#0c0d12', surface: '#14171d', fg: '#eef2f6', soft: '#cdd5dd', muted: '#98a4b0',
    line: 'rgba(255,255,255,.1)', line2: 'rgba(255,255,255,.18)',
    tint: 'rgba(20,23,29,.7)', 'tint-line': 'rgba(255,255,255,.08)',
    header: 'rgba(12,13,18,.9)', glow: 'rgba(12,181,212,.16)',
    grid: 'rgba(255,255,255,.07)', 'grid-major': 'rgba(12,181,212,.3)',
    'primary-ink': '#33c2d2',
  },
};
const decl = (o) => Object.entries(o).map(([k, v]) => `--c-${k}:${v};`).join('');
export const themeCss = () => `:root{${decl(palette.shared)}${decl(palette.light)}}[data-theme="dark"]{${decl(palette.dark)}}`;
