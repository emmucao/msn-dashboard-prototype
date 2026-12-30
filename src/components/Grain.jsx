// Fine film grain and soft mottling for an SVG shape. Draw it inside a mask or clip path.
export default function Grain({ id, mottle = 0.5, grain = 0.5, seed = 3 }) {
  return (
    <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed={seed} result="clouds" />
      <feColorMatrix in="clouds" values={`0 0 0 0 1  0 0 0 0 .99  0 0 0 0 .96  ${2 * mottle} 0 0 0 ${-0.85 * mottle}`} result="light" />
      <feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed={seed + 1} result="specks" />
      <feColorMatrix in="specks" values={`0 0 0 0 .3  0 0 0 0 .22  0 0 0 0 .16  ${1.6 * grain} 0 0 0 ${-0.68 * grain}`} result="dark" />
      <feMerge><feMergeNode in="light" /><feMergeNode in="dark" /></feMerge>
    </filter>
  );
}
