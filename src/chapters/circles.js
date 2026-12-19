// Chapter: Circles, radians and circle equations (Math, Unit 4: Geometry and Trigonometry, chapter 6). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Circles, radians and circle equations",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 6",
  minutes: 22,
  lesson: "circles",
  intro: "Circle questions come in three kinds: pieces of a circle (arcs and sectors), angles (including radians), and circles on a graph. One idea runs through the first two: a part of the circle is a fraction of the whole. The third is the Pythagorean theorem wearing a new outfit. This chapter builds all three from the radius up.",
  inShort: [
    "Circumference 2πr, area πr². An arc or sector is (angle / 360°) of the whole.",
    "An inscribed angle is half the central angle on the same arc. A tangent meets the radius at 90°.",
    "π radians = 180°. Arc length = r × θ when θ is in radians.",
    "(x − h)² + (y − k)² = r² has center (h, k) and radius r. Complete the square to get there."
  ],
  keys: [
    { big: "θ/360", t: "Part of the circle", d: "Arcs and sectors are fractions." },
    { big: "π = 180°", t: "Radians", d: "Convert by multiplying." },
    { big: "(h, k), r", t: "Circle equation", d: "Watch the signs." }
  ],
  sections: [
    {
      id: "basics", title: "The parts of a circle",
      short: "Everything starts from the radius. Diameter = 2r, circumference = 2πr, area = πr².",
      body: `<p>A circle is every point at the same distance from a center. That distance is the <b>radius</b> ${M("r")}. A <b>diameter</b> goes straight through the center, so it is ${M("2r")}. A <b>chord</b> is any segment joining two points on the circle; the diameter is the longest chord.</p>
<p>The distance around is the <b>circumference</b>, ${M("C = 2πr")} (or ${M("πd")}), and the space inside is the <b>area</b>, ${M("A = πr²")}. Both are on the reference sheet. The most common slip is mixing up radius and diameter, so when a question gives a diameter, halve it straight away and write ${M("r = …")}.</p>
<p>Work backward when needed: a circle with area ${M("49π")} has ${M("r² = 49")}, so ${M("r = 7")} and its circumference is ${M("14π")}.</p>`
    },
    {
      id: "parts", title: "Arcs and sectors",
      short: "Fraction of the circle = central angle / 360°. Use it on circumference or area.",
      body: `<p>A <b>central angle</b> has its vertex at the center. It cuts off an <b>arc</b> (a piece of the edge) and a <b>sector</b> (a pizza slice). Both are the same fraction of the whole circle as the angle is of 360°.</p>
<p>Radius 9 and an 80° central angle is ${M("80/360 = 2/9")} of the circle. Arc length ${M("2/9 × 18π = 4π")}. Sector area ${M("2/9 × 81π = 18π")}.</p>
<p>The same proportion runs backward. If a sector of a circle with area ${M("100π")} has area ${M("25π")}, it is a quarter of the circle, so its angle is ${M("90°")}.</p>`,
      lab: { type: "steps", title: "Fraction-of-the-circle walkthrough",
        intro: "Step through each piece.",
        sets: [
          { name: "Arc from an angle", steps: [
            ["Radius 12, central angle 150°", "Fraction: 150/360 = 5/12."],
            ["Circumference: 2π × 12 = 24π", "The whole edge."],
            ["Arc: 5/12 × 24π = 10π", "Same fraction of the edge."]] },
          { name: "Angle from an arc", steps: [
            ["Radius 5, arc length 4π", "Circumference 10π."],
            ["Fraction: 4π / 10π = 2/5", "The arc is 2/5 of the edge."],
            ["Angle: 2/5 × 360 = 144°", "Same fraction of 360°."]] }
        ] },
      labs: [ { type: "explore", title: "Sector and arc, in degrees and radians",
        intro: "Set the radius and the central angle. The slice and the arc are always the same fraction of the circle.",
        params: [ { k: "r", label: "Radius r", min: 1, max: 10, v: 6 }, { k: "th", label: "Central angle", min: 5, max: 355, step: 5, v: 30, unit: "°" } ],
        presets: [ ["r = 6, 30°", { r: 6, th: 30 }], ["r = 4, 150°", { r: 4, th: 150 }], ["r = 9, 40°", { r: 9, th: 40 }], ["r = 2, 270°", { r: 2, th: 270 }] ],
        toggles: [ { k: "rad", label: "Work in radians", v: false } ],
        calc: "const pq=(n,d)=>{const g=gcd(n,d); n=n/g; d=d/g; return (n===1?'':n)+'π'+(d===1?'':'/'+d);}; const g0=gcd(th,360), kf=(360/g0===1?'1':(th/g0)+'/'+(360/g0)); const k=th/360, s=2*PI*r*k, ar=PI*r*r*k; return {k,kf,s,ar,se:pq(2*r*th,360),ae:pq(r*r*th,360),re:pq(th,180),cx:160,cy:120,Rr:95};",
        read: [ ["k0", "${kf} of the circle"], ["k1", "arc = ${se} ≈ ${fmt(s)}"], ["k2", "sector = ${ae} ≈ ${fmt(ar)}"] ],
        note: "${rad?'θ = '+re+' radians. Arc s = rθ = '+r+' · '+re+' = '+se+'. Sector = ½r²θ = ½ · '+(r*r)+' · '+re+' = '+ae+'.':'Fraction '+th+'/360 = '+kf+'. Arc = '+kf+' × 2π('+r+') = '+se+'. Sector = '+kf+' × π('+r+')² = '+ae+'.'}",
        svg: { w: 320, h: 240, alt: "Circle with a shaded sector and its arc highlighted", t: "${O(cx,cy,Rr,'ch-ghost')}${S(cx,cy,Rr,0,th,'ch-fillA')}${A(cx,cy,Rr,0,th,'ch-hi')}${L(cx,cy,cx+Rr,cy,'ch-tri')}${L(cx,cy,cx+Rr*cosd(th),cy-Rr*sind(th),'ch-tri')}${A(cx,cy,22,0,th,'ch-hia')}${T(cx+Rr/2,cy+16,'r = '+r,'k0','middle')}${T(cx+48*cosd(th/2),cy-48*sind(th/2)+4,rad?re:th+'°','k1','middle')}" } } ]
    },
    {
      id: "angles", title: "Inscribed angles and tangents",
      short: "Inscribed angle = half the central angle. A tangent is perpendicular to the radius.",
      body: `<p>An <b>inscribed angle</b> has its vertex <i>on</i> the circle. It is always half the central angle that cuts off the same arc. If a central angle is ${M("100°")}, every inscribed angle on that arc is ${M("50°")}. A special case: an angle inscribed in a half circle (its sides end at the two ends of a diameter) is ${M("90°")}.</p>
<p>A <b>tangent</b> line touches the circle at exactly one point, and it is perpendicular to the radius drawn to that point. That right angle is the SAT's favorite hidden right triangle in circle questions: a tangent from an outside point, the radius, and the line to the center form a right triangle you can solve with Pythagoras.</p>
<p>On a graph, perpendicular means the slopes are negative reciprocals. For a circle centered at the origin passing through ${M("(−6, 8)")}, the radius has slope ${M("−4/3")}, so the tangent there has slope ${M("3/4")}.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 185" width="320" style="max-width:100%;height:auto" role="img" aria-label="Left: a circle with center O. A central angle of 100 degrees and an inscribed angle at P of 50 degrees cut off the same arc. Right: a tangent line touches a circle at T; the radius OT meets the tangent at a right angle, and O, T and an outside point Q form a right triangle."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="80" cy="100" r="60"/><polyline points="34.0,138.6 80,100 126.0,138.6" stroke-width="1.6"/><polyline points="34.0,138.6 74.8,40.2 126.0,138.6" stroke-dasharray="5 4" stroke-width="1.6"/></g><circle cx="80" cy="100" r="3" fill="currentColor"/><circle cx="74.8" cy="40.2" r="3" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="64" y="126">100°</text><text x="65.8" y="82.2">50°</text><text x="86" y="96" font-size="11">O</text><text x="70.8" y="33.2" font-size="11">P</text></g><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="232" cy="110" r="42"/><line x1="170" y1="68" x2="312" y2="68"/><line x1="232" y1="110" x2="232" y2="68" stroke-width="1.6"/><line x1="232" y1="110" x2="305" y2="68" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="242,68 242,78 232,78" stroke-width="1.4"/></g><circle cx="232" cy="110" r="3" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="218" y="114" font-size="11">O</text><text x="220" y="60" font-size="11">T</text><text x="301" y="60" font-size="11">Q</text><text x="218" y="94" font-size="11">r</text><text x="244" y="60" font-size="11">tangent</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Left: the inscribed angle at P is half the central angle on the same arc. Right: the radius OT is perpendicular to the tangent, so triangle OTQ has a right angle at T.</figcaption></figure>
<p><b>Inscribed quadrilaterals.</b> When all four corners of a quadrilateral sit on a circle, its <b>opposite angles add to 180°</b>. Each of the two opposite angles is half of its arc, and the two arcs together make the whole 360°, so the angles make half of that.</p>
<p><b>Same arc, same angle.</b> Every inscribed angle that cuts off the same arc has the same measure, wherever its vertex sits on the rest of the circle. The SAT turns this into algebra: two angles on one arc are written as expressions, and you set them equal.</p>
<p class="ch-warn"><b>Don't assume a right angle.</b> A triangle inscribed in a circle has a 90° angle only if one of its sides is a diameter (passes through the center). If the question doesn't say so or show it, don't use Pythagoras on it.</p>`,
      labs: [ { type: "explore", title: "Central vs inscribed angle",
        intro: "Set the arc AB, then slide C around the big arc. The inscribed angle at C never changes. Turn on the quadrilateral to see the 180° rule.",
        params: [ { k: "arc", label: "Arc AB", min: 20, max: 180, step: 2, v: 70, unit: "°" }, { k: "pos", label: "Slide C", min: -60, max: 60, v: 0 } ],
        presets: [ ["70° arc", { arc: 70 }], ["110° arc", { arc: 110 }], ["140° arc", { arc: 140 }], ["Diameter", { arc: 180 }] ],
        toggles: [ { k: "q", label: "Add D to make an inscribed quadrilateral", v: false } ],
        calc: "const cx=160,cy=120,Rr=92; const P=d=>[cx+Rr*cosd(d),cy-Rr*sind(d)]; const a1=270-arc/2,a2=270+arc/2; return {cx,cy,Rr,a1,a2,Ap:P(a1),Bp:P(a2),Cp:P(90+pos),Dp:P(270),ins:arc/2};",
        read: [ ["k2", "central ∠AOB = ${arc}°"], ["k1", "inscribed ∠ACB = ${fmt(ins)}°"], ["k3", "${q?'∠ADB = '+fmt(180-ins)+'°':'arc AB = '+arc+'°'}"] ],
        note: "${arc===180?'AB is a diameter, so ∠ACB is locked at 90°, wherever C sits.':'Wherever C sits on the big arc, ∠ACB = '+fmt(ins)+'°, half of the '+arc+'° arc.'}${q?' In quadrilateral ACBD, ∠C + ∠D = '+fmt(ins)+'° + '+fmt(180-ins)+'° = 180°.':''}",
        svg: { w: 320, h: 240, alt: "Circle with a central angle and an inscribed angle on the same arc", t: "${O(cx,cy,Rr,'ch-ghost')}${A(cx,cy,Rr,a1,a2,'ch-hi')}${L(cx,cy,Ap[0],Ap[1],'ch-hi2')}${L(cx,cy,Bp[0],Bp[1],'ch-hi2')}${L(Cp[0],Cp[1],Ap[0],Ap[1],'ch-tri')}${L(Cp[0],Cp[1],Bp[0],Bp[1],'ch-tri')}${q?L(Dp[0],Dp[1],Ap[0],Ap[1],'ch-aux')+L(Dp[0],Dp[1],Bp[0],Bp[1],'ch-aux')+O(Dp[0],Dp[1],4,'ch-dot')+T(Dp[0],Dp[1]+16,'D','k0','middle'):''}${O(cx,cy,4,'ch-dot')}${O(Cp[0],Cp[1],5,'ch-dot')}${T(cx+6,cy-6,'O','k2','start')}${T(Cp[0],Cp[1]-9,'C','k0','middle')}${T(Ap[0]-8,Ap[1]+12,'A','k0','end')}${T(Bp[0]+8,Bp[1]+12,'B','k0','start')}" } } ],
      worked: { title: "Worked example: two angles, one arc",
        stem: "Inscribed angles P and Q both cut off arc RS. If m∠P = (3x − 8)° and m∠Q = (x + 30)°, what is the measure of arc RS?",
        steps: [
          ["Same arc, same angle.", "Set them equal: 3x − 8 = x + 30, so 2x = 38 and x = 19."],
          ["Find the angle.", "m∠P = 3(19) − 8 = 49°. Check: m∠Q = 19 + 30 = 49°. ✓"],
          ["The arc is double.", "An inscribed angle is half its arc, so arc RS = 2 × 49 = 98°."],
          ["Variation: inscribed quadrilateral.", "If opposite angles are (4y + 12)° and (6y − 2)°, add them to 180 instead: 10y + 10 = 180, y = 17, giving 80° and 100°."]] }
    },
    {
      id: "radians", title: "Radians",
      short: "π radians = 180°. Multiply by 180/π to get degrees, by π/180 to get radians.",
      body: `<p>A radian is another unit for angles. One radian is the angle that cuts off an arc exactly one radius long. Since the whole circumference is ${M("2π")} radii, a full turn is ${M("2π")} radians, and a half turn is ${M("π")} radians. So ${M("π radians = 180°")}, and one radian is ${M("180/π ≈ 57.3°")}.</p>
<p>To convert, multiply by a fraction worth 1. ${M("5π/6")} radians is ${M("5/6 × 180 = 150°")}. 210° is ${M("210 × π/180 = 7π/6")} radians. A quick table to hold in your head: ${M("π/6 = 30°")}, ${M("π/4 = 45°")}, ${M("π/3 = 60°")}, ${M("π/2 = 90°")}.</p>
<p>Radians make arc length simple: ${M("s = rθ")}. Radius 5 and ${M("θ = 2")} gives an arc of 10. Check it against the degree method if you like; both always agree.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Degrees</th><th scope="col">Radians</th><th scope="col">Fraction of the circle</th><th scope="col" style="text-align:left">A way to picture it</th></tr></thead><tbody>
<tr><th scope="row">30°</th><td>π/6</td><td>1/12</td><td style="text-align:left">The smallest angle of a 30-60-90 triangle</td></tr>
<tr><th scope="row">45°</th><td>π/4</td><td>1/8</td><td style="text-align:left">Half of a right angle, like a square cut along its diagonal</td></tr>
<tr><th scope="row">60°</th><td>π/3</td><td>1/6</td><td style="text-align:left">Each corner of an equilateral triangle</td></tr>
<tr><th scope="row">90°</th><td>π/2</td><td>1/4</td><td style="text-align:left">A right angle, the corner of a square</td></tr>
<tr><th scope="row">120°</th><td>2π/3</td><td>1/3</td><td style="text-align:left">Two 60° corners side by side</td></tr>
<tr><th scope="row">180°, 270°, 360°</th><td>π, 3π/2, 2π</td><td>1/2, 3/4, 1</td><td style="text-align:left">A straight line, three right angles, all the way around</td></tr>
</tbody></table></div>
<p><b>Sector area in radians</b> is A = ½r²θ. It's the same fraction idea: θ/2π of the area πr² simplifies to ½r²θ. Radius 6 and θ = π/4: ½ · 36 · π/4 = 9π/2.</p>
<p class="ch-warn"><b>Check the units of θ.</b> The shortcuts s = rθ and A = ½r²θ assume θ is a radian measure. If the angle is given as, say, 72°, either change it to 2π/5 first or skip the shortcut and use 72/360 of the circle.</p>`
    },
    {
      id: "equation", title: "Circle equations",
      short: "Center (h, k) and radius r. The signs inside the parentheses flip.",
      body: `<p>Why does a circle have this equation? A point ${M("(x, y)")} is on the circle when its distance from the center ${M("(h, k)")} is ${M("r")}. The distance is a hypotenuse with legs ${M("x − h")} and ${M("y − k")}, so Pythagoras gives ${M("(x − h)² + (y − k)² = r²")}.</p>
<p>Reading it: ${M("(x + 6)² + (y − 1)² = 16")} has center ${M("(−6, 1)")} and radius 4. The signs flip because ${M("x + 6")} is ${M("x − (−6)")}. To test whether a point is on a circle, plug it in: it is on the circle if the left side equals ${M("r²")}, inside if smaller, outside if larger.</p>
<p>When the equation is expanded, like ${M("x² + y² + 8x − 4y = 5")}, complete the square for x and for y to get back to center-radius form.</p>`,
      lab: { type: "steps", title: "Complete-the-square walkthrough",
        intro: "Rewrite x² + y² + 8x − 4y = 5 in center-radius form.",
        sets: [
          { name: "x terms", steps: [
            ["x² + 8x", "Half of 8 is 4; 4² = 16."],
            ["x² + 8x + 16 = (x + 4)²", "Add 16 to both sides."]] },
          { name: "y terms", steps: [
            ["y² − 4y", "Half of −4 is −2; (−2)² = 4."],
            ["y² − 4y + 4 = (y − 2)²", "Add 4 to both sides."]] },
          { name: "Finish", steps: [
            ["(x + 4)² + (y − 2)² = 5 + 16 + 4 = 25", "r² = 25."],
            ["Center (−4, 2), radius 5", "Don't forget the signs flip."]] }
        ] },
      trap: { title: "Trap: r² is not r", html: `<p>In ${M("(x − 2)² + y² = 49")}, the radius is 7. <span class="ch-no">Wrong:</span> radius 49. And after completing the square, add the same numbers to the right side.</p>` },
      labs: [ { type: "explore", title: "Circle on the grid",
        intro: "Move the center and the radius, then drop a test point. The dashed legs are x − h and y − k, so the equation is just Pythagoras.",
        params: [ { k: "h", label: "Center h", min: -6, max: 6, v: 2 }, { k: "kk", label: "Center k", min: -5, max: 5, v: -1 }, { k: "r", label: "Radius r", min: 1, max: 6, v: 5 }, { k: "px", label: "Test point x", min: -12, max: 12, v: 5 }, { k: "py", label: "Test point y", min: -10, max: 10, v: 3 } ],
        presets: [ ["Center (2, −1)", { h: 2, kk: -1, r: 5, px: 5, py: 3 }], ["Center (−4, 3)", { h: -4, kk: 3, r: 4, px: 0, py: 3 }], ["At the origin", { h: 0, kk: 0, r: 5, px: 3, py: -4 }], ["Point inside", { h: 1, kk: 1, r: 6, px: 3, py: 2 }] ],
        calc: "const d2=(px-h)*(px-h)+(py-kk)*(py-kk), r2=r*r; const where=d2===r2?'on the circle':d2<r2?'inside':'outside'; const xs=h===0?'x²':'(x '+sg(-h)+')²', ys=kk===0?'y²':'(y '+sg(-kk)+')²'; const sq=v=>v<0?'('+fmt(v)+')²':fmt(v)+'²'; const tx=h===0?sq(px):'('+fmt(px)+' '+sg(-h)+')²', ty=kk===0?sq(py):'('+fmt(py)+' '+sg(-kk)+')²'; return {d2,r2,where,xs,ys,sq,tx,ty};",
        read: [ ["k1", "${xs} + ${ys} = ${r2}"], ["k2", "center (${fmt(h)}, ${fmt(kk)}), r = ${r}"], ["k3", "(${fmt(px)}, ${fmt(py)}) is ${where}"] ],
        note: "Test: ${tx} + ${ty} = ${sq(px-h)} + ${sq(py-kk)} = ${d2}, ${d2===r2?'equal to':d2<r2?'less than':'more than'} r² = ${r2}, so the point is ${where}. ${h===0&&kk===0?'With the center at the origin, the equation is just x² + y² = r².':h===0?'Notice the signs: a center at k = '+fmt(kk)+' is written y '+sg(-kk)+'.':'Notice the signs: a center at h = '+fmt(h)+' is written x '+sg(-h)+'.'}",
        graph: { x: [-14, 14], y: [-11, 11], sx: 4, sy: 2,
          fns: [ { f: "kk+sqrt(r*r-(x-h)*(x-h))", c: 0, from: "h-r", to: "h+r" }, { f: "kk-sqrt(r*r-(x-h)*(x-h))", c: 0, from: "h-r", to: "h+r" } ],
          segs: "[[h,kk,px,kk,'fn f1 dash'],[px,kk,px,py,'fn f2 dash'],[h,kk,px,py,'fn f3']]",
          pts: "[[h,kk,''],[px,py,'('+fmt(px)+', '+fmt(py)+')','k2']]" } },
        { type: "explore", title: "Complete the square, step by step",
        intro: "Set the numbers in A(x² + y²) + Dx + Ey + G = 0, with everything on the left. Each step updates as you go.",
        params: [ { k: "Ac", label: "A (in front of x² and y²)", min: 1, max: 3, v: 1 }, { k: "D", label: "D (x term)", min: -12, max: 12, step: 2, v: 4 }, { k: "E", label: "E (y term)", min: -12, max: 12, step: 2, v: -8 }, { k: "G", label: "G (constant on the left)", min: -40, max: 20, v: -5 } ],
        presets: [ ["Center on the y-axis", { Ac: 1, D: 0, E: -8, G: 7 }], ["Leading 3", { Ac: 3, D: 12, E: -6, G: -12 }], ["Only a point", { Ac: 1, D: 6, E: 4, G: 13 }], ["Negative r²", { Ac: 1, D: -2, E: 2, G: 10 }] ],
        calc: "const d=D/Ac, e=E/Ac, f=-G/Ac, hx=-d/2, ky=-e/2, R2=f+hx*hx+ky*ky; const a0=Ac===1?'':Ac; const eq0=a0+'x² + '+a0+'y² '+(D?sg(D,'x'):'')+' '+(E?sg(E,'y'):'')+' '+(G?sg(G):'')+' = 0'; const s1='Move the constant across: '+a0+'x² + '+a0+'y² '+(D?sg(D,'x'):'')+' '+(E?sg(E,'y'):'')+' = '+fmt(-G)+'.'+(Ac===1?'':' Then divide every term by '+Ac+': x² + y² '+(d?sg(d,'x'):'')+' '+(e?sg(e,'y'):'')+' = '+fmt(f)+'.'); const s2='Half of '+fmt(d)+' squared is '+fmt(hx*hx)+'; half of '+fmt(e)+' squared is '+fmt(ky*ky)+'. Add both to both sides: '+fmt(f)+' + '+fmt(hx*hx)+' + '+fmt(ky*ky)+' = '+fmt(R2)+'.'; const xs=hx===0?'x²':'(x '+sg(-hx)+')²', ys=ky===0?'y²':'(y '+sg(-ky)+')²'; return {d,e,f,hx,ky,R2,eq0,s1,s2,xs,ys};",
        read: [ ["k0", "${eq0}"], ["k1", "${R2>0?'center ('+fmt(hx)+', '+fmt(ky)+')':'no circle'}"], ["k2", "${R2>0?'r = '+(Number.isInteger(Math.sqrt(R2))?Math.sqrt(R2):'√'+fmt(R2)):'r² = '+fmt(R2)}"] ],
        note: "<b>1.</b> ${s1}<br><b>2.</b> ${s2}<br><b>3.</b> ${R2>0?xs+' + '+ys+' = '+fmt(R2)+', so the center is ('+fmt(hx)+', '+fmt(ky)+') and r = √'+fmt(R2)+(Number.isInteger(Math.sqrt(R2))?' = '+Math.sqrt(R2):' ≈ '+fmt(Math.sqrt(R2)))+'.':'<span class=ch-no>'+xs+' + '+ys+' = '+fmt(R2)+'. A sum of squares cannot be '+(R2===0?'zero except at one point':'negative')+', so this is not a real circle.</span>'}",
        graph: { x: [-14, 14], y: [-11, 11], sx: 4, sy: 2,
          fns: [ { f: "ky+sqrt(R2-(x-hx)*(x-hx))", c: 0, from: "hx-sqrt(Math.max(R2,0))", to: "hx+sqrt(Math.max(R2,0))", when: "R2>0" }, { f: "ky-sqrt(R2-(x-hx)*(x-hx))", c: 0, from: "hx-sqrt(Math.max(R2,0))", to: "hx+sqrt(Math.max(R2,0))", when: "R2>0" } ],
          pts: "R2>0?[[hx,ky,'']]:[]" } }
      ],
      worked: { title: "Worked example: an unknown constant",
        stem: "In the xy-plane, x² + y² + 2x − 6y + k = 0 is a circle that touches the horizontal line y = −2 at exactly one point. What is k?",
        steps: [
          ["Complete the square, keeping k.", "(x² + 2x + 1) + (y² − 6y + 9) = −k + 1 + 9, so (x + 1)² + (y − 3)² = 10 − k."],
          ["Read the center.", "The center is (−1, 3)."],
          ["Use the touching condition.", "The circle just reaches the line y = −2, so the radius is the vertical gap from y = 3 down to y = −2: r = 5 and r² = 25."],
          ["Solve.", "10 − k = 25, so k = −15. A negative k is fine; only r² must be positive. Desmos is slow here (you would need a slider for k), so the algebra is faster."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Diameter versus radius, answers in terms of π, hidden right triangles and messy equations.",
      body: `<ul><li><b>Diameter given, radius needed.</b> Or a circle inside a square, where the side of the square is the diameter.</li>
<li><b>Coefficients in front.</b> ${M("5x² + 5y² − 20x = 25")} must be divided by 5 first: ${M("x² + y² − 4x = 5")}, then ${M("(x − 2)² + y² = 9")}, radius 3.</li>
<li><b>Center from a diameter.</b> If the endpoints of a diameter are given, the center is their midpoint and the radius is half the distance between them.</li>
<li><b>Mixed units.</b> A question gives the angle in radians and asks for a sector area. Convert to a fraction of the circle: ${M("θ / 2π")}.</li>
<li><b>Tangents.</b> Look for the right angle between a tangent and the radius, then use Pythagoras or slopes.</li></ul>
<p><b>Graph it or solve it?</b> An equation made only of numbers can go straight into Desmos: the picture shows the center, the radius, and any crossing points with a line. An equation with a letter in it, such as k, plus a fact about the circle (its radius, or a line it touches) is quicker by hand: complete the square and set the right side equal to r².</p>
<p><b>Slips that cost points.</b></p>
<ol><li><b>Plus inside means minus outside.</b> In (y + 3)², the center's y-coordinate is −3.</li>
<li><b>The right side is r².</b> A right side of 36 means r = 6, and a right side of 20 means r = √20.</li>
<li><b>Diameter in disguise.</b> A circumference of 18π or a diameter of 10 must be halved to r before you use πr².</li>
<li><b>A leading number.</b> In 3x² + 3y² + …, divide the whole equation by 3 first.</li>
<li><b>Balance both sides.</b> The 9 that turns x² + 6x into a perfect square has to be added on the right as well.</li>
<li><b>Degree measures in rθ.</b> Change the angle to radians, or use the fraction of 360°.</li>
<li><b>An invented right angle.</b> An inscribed triangle has a 90° angle only when one side is a diameter.</li></ol>`,
      worked: { title: "Worked example: circle from a diameter",
        stem: "The points (−3, 1) and (5, 7) are the endpoints of a diameter of a circle. What is the equation of the circle?",
        steps: [
          ["Center: the midpoint.", "((−3 + 5)/2, (1 + 7)/2) = (1, 4)."],
          ["Diameter length.", `Gaps 8 and 6, so ${M("√(64 + 36) = 10")}.`],
          ["Radius.", "10 ÷ 2 = 5, so r² = 25."],
          ["Equation.", `${M("(x − 1)² + (y − 4)² = 25")}.`]] }
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Write r first. Keep π as a symbol. Graph a circle equation in Desmos to see its center.",
      body: `<p>Start every circle question by writing the radius, even if the question gave you something else. Keep π as a symbol, since the choices nearly always do.</p>
<p>Desmos graphs circle equations directly. Type the equation exactly as given, even the expanded form, and you can read the center and radius off the picture, or check a point by seeing whether it lands on the curve. This is a strong backup when completing the square feels slow.</p>
<p>For radian conversions, remember that ${M("π")} is 180° and work in fractions of it. That is faster and safer than using 3.14.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A circle has a radius of 11. What is its circumference?", choices: ["22π", "121π", "11π", "44π"], answer: 0,
      why: ["2πr = 22π.", "That's the area.", "That's πr, missing the 2.", "That's twice the circumference."] },
    { lvl: "Easy", stem: "What are the center and radius of the circle (x + 1)² + (y − 5)² = 36?", choices: ["Center (−1, 5), radius 6", "Center (1, −5), radius 6", "Center (−1, 5), radius 36", "Center (1, 5), radius 18"], answer: 0,
      why: ["The signs flip, and r = √36 = 6.", "Those signs weren't flipped.", "36 is r², not r.", "The x sign wasn't flipped, since x + 1 means x = −1, and 18 is half of 36, not its square root."] },
    { lvl: "Medium", stem: "A sector of a circle with radius 6 has a central angle of 120°. What is the area of the sector?", choices: ["12π", "4π", "18π", "36π"], answer: 0,
      why: ["120/360 × 36π = 12π.", "That's the arc length.", "That's half the circle.", "That's the whole circle."] },
    { lvl: "Medium", stem: "How many degrees are in an angle of 3π/4 radians?", num: 135,
      exp: "3/4 × 180 = 135." },
    { lvl: "Medium", stem: "Which of the following is equal to 300°, in radians?", choices: ["5π/3", "5π/6", "3π/5", "5/3"], answer: 0,
      why: ["300 × π/180 = 300π/180 = 5π/3.", "That multiplies by π/360 instead of π/180.", "That multiplies by 180/300, the conversion turned upside down.", "That divides 300 by 180 but drops the π."] },
    { lvl: "Medium", stem: "A circle in the xy-plane has center (2, −3) and radius 5. Which point lies on the circle?", choices: ["(5, 1)", "(5, −1)", "(4, 2)", "(7, 2)"], answer: 0,
      why: ["(5 − 2)² + (1 + 3)² = 9 + 16 = 25 = 5².", "9 + 4 = 13, so it's inside the circle.", "4 + 25 = 29, so it's just outside.", "25 + 25 = 50, so it's outside."] },
    { lvl: "Medium", stem: "Quadrilateral WXYZ is inscribed in a circle. Angles W and Y are opposite angles, with m∠W = (3m + 14)° and m∠Y = (5m − 2)°. What is m∠W, in degrees?", num: 77,
      exp: "Opposite angles of an inscribed quadrilateral add to 180°: 8m + 12 = 180, so m = 21. m∠W = 3(21) + 14 = 77°, and m∠Y = 103°." },
    { lvl: "Medium", stem: "A sector of a circle with radius 8 has a central angle of 3π/8 radians. What is the area of the sector?", choices: ["12π", "3π", "24π", "3π/2"], answer: 0,
      why: ["A = ½r²θ = ½ · 64 · 3π/8 = 12π.", "That's the arc length, rθ = 8 · 3π/8.", "That leaves out the ½ in ½r²θ.", "That's ½rθ, which uses r instead of r²."] },
    { lvl: "Hard", stem: "The equation x² + y² − 10x + 2y + 1 = 0 defines a circle in the xy-plane. What is the radius of the circle?", num: 5,
      exp: "(x − 5)² + (y + 1)² = −1 + 25 + 1 = 25, so the radius is 5." },
    { lvl: "Hard", stem: "A circle in the xy-plane is centered at the origin and passes through the point (3, 4). What is the slope of the line tangent to the circle at (3, 4)?", choices: ["−3/4", "4/3", "3/4", "−4/3"], answer: 0,
      why: ["The radius to (3, 4) has slope 4/3. A tangent is perpendicular to it, so its slope is the negative reciprocal, −3/4.", "That's the slope of the radius, not the tangent.", "This flips the fraction but keeps the wrong sign.", "This changes the sign but doesn't flip the fraction."] },
    { lvl: "Hard", stem: "In the xy-plane, the graph of 4x² + 4y² − 24x + 8y − 60 = 0 is a circle. What is the area of the circle?", choices: ["25π", "5π", "70π", "15π"], answer: 0,
      why: ["Divide by 4: x² + y² − 6x + 2y = 15. Complete the square: (x − 3)² + (y + 1)² = 15 + 9 + 1 = 25. So r² = 25 and the area is 25π.", "That's π times the radius, 5. Area uses r².", "That divides the x and y terms by 4 but not the 60: 60 + 9 + 1 = 70.", "That stops at 15 and forgets to add the 9 and the 1."] },
    { lvl: "Hard", stem: "In the xy-plane, x² + y² − 8x + 4y + k = 0 is a circle that is tangent to the y-axis. What is the value of k?", num: 4,
      exp: "Complete the square: (x − 4)² + (y + 2)² = 20 − k. The center is (4, −2). Touching the y-axis means the radius equals the horizontal distance to x = 0, so r = 4 and r² = 16. Then 20 − k = 16 and k = 4." }
  ],
  takeaway: "Start from the radius. Arcs and sectors are the angle's fraction of the whole, inscribed angles are half the central angle, and a tangent meets the radius at 90°. Convert with π radians = 180°, and read circle equations as center (h, k) with flipped signs and radius √(right side), completing the square when the equation is expanded."
};
