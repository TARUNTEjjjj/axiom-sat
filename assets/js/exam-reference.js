// Original diagrams. Each description includes the dimensions marked on its diagram.
function figure(title, drawing, formula, description) {
  return `<div class="formula-cell">
    <h3>${title}</h3>
    <svg viewBox="0 0 128 80" focusable="false" aria-hidden="true">${drawing}</svg>
    <span class="formula" role="img" aria-label="${description}">${formula}</span>
  </div>`;
}

const third = '<span class="fraction"><span>1</span><span>3</span></span>';
const fourThirds = '<span class="fraction"><span>4</span><span>3</span></span>';

export const reference = `
<div class="formula-sheet">
  ${figure('Circle', `
    <circle cx="64" cy="40" r="31"/>
    <path class="dimension" d="M64 40h31"/>
    <circle class="point" cx="64" cy="40" r="2.4"/>
    <text x="79" y="34">r</text>`,
    '<span class="circle-value"><i>A</i> = π<i>r</i>²</span> <span class="circle-value"><i>C</i> = 2π<i>r</i></span>',
    'For radius r, area equals pi times r squared. Circumference equals two pi times r.')}
  ${figure('Rectangle', `
    <rect x="21" y="14" width="80" height="45"/>
    <path class="dimension" d="M21 51h8v8"/>
    <text x="61" y="75">ℓ</text><text x="113" y="42">w</text>`,
    '<i>A</i> = ℓ<i>w</i>',
    'Area equals length l times width w.')}
  ${figure('Triangle', `
    <path d="M13 60 77 10 115 60Z"/>
    <path class="dimension dotted" d="M77 10v50"/>
    <path class="dimension" d="M69 60v-8h8"/>
    <text x="64" y="75">b</text><text x="67" y="43">h</text>`,
    '<i>A</i> = ½<i>bh</i>',
    'Area equals one half times base b times perpendicular height h.')}
  ${figure('Right triangle', `
    <path d="M25 10V60H108Z"/>
    <path class="dimension" d="M25 52h8v8"/>
    <text x="14" y="41">a</text><text x="66" y="75">b</text><text x="76" y="31">c</text>`,
    '<i>a</i>² + <i>b</i>² = <i>c</i>²',
    'For legs a and b and hypotenuse c, a squared plus b squared equals c squared.')}
  ${figure('45° · 45° · 90°', `
    <path d="M35 6V60H89Z"/>
    <path class="dimension" d="M35 52h8v8 M31 33h8 M62 56v8"/>
    <text x="24" y="38">x</text><text x="62" y="75">x</text><text x="86" y="31">x√2</text>`,
    '<i>x</i>, <i>x</i>, <i>x</i>√2',
    'The sides opposite 45, 45 and 90 degrees have lengths x, x and x times the square root of two.')}
  ${figure('30° · 60° · 90°', `
    <path d="M23 8V60H113Z"/>
    <path class="dimension" d="M23 52h8v8"/>
    <text x="12" y="40">x</text><text x="68" y="75">x√3</text><text x="81" y="30">2x</text>
    <text class="angle" x="42" y="34">60°</text><text class="angle" x="78" y="54">30°</text>`,
    '<i>x</i>, <i>x</i>√3, 2<i>x</i>',
    'The sides opposite 30, 60 and 90 degrees have lengths x, x times the square root of three, and two x.')}
  ${figure('Rectangular prism', `
    <path d="M19 24 40 10H109V46L88 60H19Z"/>
    <path class="face" d="M88 24 109 10V46L88 60Z"/>
    <path class="edge" d="M19 24H88V60"/>
    <path class="edge dotted" d="M40 10V46H109 M40 46 19 60"/>
    <text x="53" y="75">ℓ</text><text x="108" y="67">w</text><text x="9" y="47">h</text>`,
    '<i>V</i> = ℓ<i>wh</i>',
    'Volume equals length l times width w times height h.')}
  ${figure('Pyramid', `
    <path d="M63 5 17 61H86L111 44Z"/>
    <path class="face" d="M63 5 86 61 111 44Z"/>
    <path class="edge dotted" d="M17 61 42 44H111 M42 44 63 5"/>
    <path class="dimension dotted" d="M63 5V53"/>
    <path class="dimension" d="M63 46h7v7h-7"/>
    <text x="51" y="76">ℓ</text><text x="108" y="67">w</text><text x="54" y="38">h</text>`,
    '<i>V</i> = ' + third + 'ℓ<i>wh</i>',
    'For a rectangular base of length l and width w, volume equals one third times l times w times perpendicular height h.')}
  ${figure('Cylinder', `
    <path d="M31 17V62a31 10 0 0 0 62 0V17Z"/>
    <ellipse class="face" cx="62" cy="17" rx="31" ry="10"/>
    <path class="edge dotted" d="M31 62a31 10 0 0 1 62 0"/>
    <path class="dimension" d="M62 17H93"/>
    <circle class="point" cx="62" cy="17" r="2"/>
    <text x="78" y="41">r</text><path class="dimension" d="M78 19v9"/>
    <text x="104" y="44">h</text>`,
    '<i>V</i> = π<i>r</i>²<i>h</i>',
    'For a cylinder of radius r and height h, volume equals pi times r squared times h.')}
  ${figure('Cone', `
    <path d="M64 6 26 61a38 14 0 0 0 76 0Z"/>
    <path class="edge dotted" d="M26 61a38 14 0 0 1 76 0"/>
    <path class="dimension dotted" d="M64 6V61"/>
    <path class="dimension" d="M64 61h38 M64 54h7v7"/>
    <text x="54" y="43">h</text><text x="79" y="59">r</text>`,
    '<i>V</i> = ' + third + 'π<i>r</i>²<i>h</i>',
    'For a cone of radius r and perpendicular height h, volume equals one third times pi times r squared times h.')}
  ${figure('Sphere', `
    <circle cx="64" cy="40" r="31"/>
    <path class="edge" d="M33 40a31 10 0 0 0 62 0"/>
    <path class="edge dotted" d="M33 40a31 10 0 0 1 62 0"/>
    <path class="dimension" d="M64 40 89 21.67"/>
    <circle class="point" cx="64" cy="40" r="2.4"/>
    <text x="66" y="23">r</text>`,
    '<i>V</i> = ' + fourThirds + 'π<i>r</i>³',
    'For radius r, volume equals four thirds times pi times r cubed.')}
  <div class="angle-facts">
    <h3>One full turn</h3>
    <span class="formula" role="img" aria-label="360 degrees equals two pi radians">360° = 2π rad</span>
    <h3>Triangle angle sum</h3>
    <span class="formula" role="img" aria-label="180 degrees">180°</span>
  </div>
</div>`;
