// Chapter: Area, volume and scaling (Math, Unit 4: Geometry and Trigonometry, chapter 1). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Area, volume and scaling",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 1",
  minutes: 24,
  lesson: "area-and-volume",
  next: ["lines-angles-and-transversals", "Lines, angles and parallel lines"],
  intro: "Most area and volume formulas are printed on the reference sheet the SAT gives you, so this chapter is not about memorizing. It is about what the test really checks: picking the right height, breaking odd shapes into simple ones, working backward from a volume, handling units, and knowing exactly what happens when a shape is scaled.",
  inShort: [
    "Area counts square units and uses two lengths. Volume counts cubic units and uses three.",
    "The height of a triangle, parallelogram or trapezoid is perpendicular to the base, never a slanted side.",
    "Split odd shapes into rectangles, triangles and circles, then add or subtract.",
    "Prisms and cylinders: base area × height. Cones and pyramids: one third of that.",
    "Scale every length by k and area scales by k², volume by k³."
  ],
  keys: [
    { big: "⊥", t: "Use the true height", d: "Perpendicular to the base." },
    { big: "k²", t: "Area scaling", d: "Two lengths multiply." },
    { big: "k³", t: "Volume scaling", d: "Three lengths multiply." }
  ],
  sections: [
    {
      id: "why", title: "What these questions test",
      short: "Area is how many unit squares cover a shape. Volume is how many unit cubes fill it.",
      body: `<p>Area measures how much flat surface a shape covers, counted in unit squares. A rectangle 5 units long and 3 units wide is covered by 3 rows of 5 squares, so its area is ${M("5 × 3 = 15")} square units. That picture explains every area formula: you are always multiplying <b>two lengths</b> that meet at a right angle.</p>
<p>Volume measures how much space a solid fills, counted in unit cubes. A box 5 by 3 by 2 holds 2 layers of 15 cubes, so its volume is ${M("30")} cubic units. Every volume multiplies <b>three lengths</b>. Keep this \"two lengths versus three lengths\" idea in mind; it is the whole secret of the scaling section later.</p>
<p>Geometry and trigonometry make up roughly 5 to 7 of the 44 Math questions. During each Math module you can open a <b>reference sheet</b> at any time with the area of a circle, rectangle and triangle, the Pythagorean theorem, the special right triangles, and the volumes of a box, cylinder, sphere, cone and pyramid. The trapezoid and the parallelogram are <b>not</b> on it, and neither is surface area, so those are worth knowing by heart.</p>`
    },
    {
      id: "area", title: "Area formulas and the height trap",
      short: "Rectangle lw, triangle ½bh, parallelogram bh, trapezoid ½h(b₁ + b₂), circle πr².",
      body: `<p>Here are the five flat shapes you need, and where each formula comes from:</p>
<ul><li><b>Rectangle:</b> ${M("A = lw")}. Rows times columns of unit squares.</li>
<li><b>Parallelogram:</b> ${M("A = bh")}. Slice a triangle off one end and slide it to the other, and you get a rectangle with the same base and height.</li>
<li><b>Triangle:</b> ${M("A = ½bh")}. Two copies of any triangle fit together into a parallelogram, so one triangle is half of it.</li>
<li><b>Trapezoid:</b> ${M("A = ½h(b₁ + b₂)")}. Average the two parallel sides, then multiply by the height. Parallel sides 9 and 15 with height 4 give ${M("4 × 12 = 48")}.</li>
<li><b>Circle:</b> ${M("A = πr²")}, and the distance around is ${M("C = 2πr")}. A slice of a circle (a sector) is the same fraction of πr² as its angle is of 360°; the Circles chapter covers arcs and sectors in full.</li></ul>
<p>In every one of these, the <b>height</b> is the straight-up distance from the base to the opposite side or vertex, at a right angle to the base. On the SAT it is often drawn as a dashed line with a small square marking the right angle. In an obtuse triangle the height can even fall outside the shape.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 180" width="320" style="max-width:100%;height:auto" role="img" aria-label="A parallelogram with base 9 and slanted side 5. A dashed vertical segment of length 4 shows the height."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="60,150 222,150 276,78 114,78"/><line x1="114" y1="78" x2="114" y2="150" stroke-dasharray="5 4" stroke-width="1.5"/><polyline points="114,140 124,140 124,150" stroke-width="1.3"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="132" y="168">base 9</text><text x="94" y="120">4</text><text x="254" y="122">5</text><text x="120" y="116" font-size="11">height</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Area = base × height = 9 × 4 = 36. The slanted side, 5, is not the height.</figcaption></figure>`,
      trap: { title: "Trap: the slanted side is not the height", html: `<p>A parallelogram with base 9, slanted side 5 and height 4 has area ${M("9 × 4 = 36")}. <span class="ch-no">Wrong:</span> ${M("9 × 5 = 45")}. If a figure gives you a slanted side and no height, you usually have to find the height first, often with the Pythagorean theorem.</p>` },
      more: `<p><b>Finding a missing height.</b> An isosceles triangle has two sides of 17 and a base of 16. The height from the top vertex splits the base into two halves of 8, making two right triangles with hypotenuse 17. So ${M("h² + 8² = 17²")}, which gives ${M("h² = 225")} and ${M("h = 15")}, and the area is ${M("½ × 16 × 15 = 120")}. Expect the SAT to hide a right triangle like this inside many area questions.</p>`,
      labs: [ { type: "explore", title: "Slide the top corner",
        intro: "Slide the top corner sideways. The slanted sides change length, so the perimeter changes, but the area stays put as long as the base and the straight-up height don't change.",
        params: [ { k: "b", label: "Base b", min: 3, max: 10, v: 6 }, { k: "h", label: "Height h", min: 2, max: 7, v: 4 }, { k: "s", label: "Slide the top", min: -4, max: 12, step: 0.5, v: 1.5 } ],
        presets: [ ["Top centered", { b: 6, s: 3 }], ["Right angle", { s: 0 }], ["Leaning out", { b: 6, s: 9 }] ],
        calc: "const s1=Math.hypot(s,h), s2=Math.hypot(b-s,h), P=b+s1+s2, Ar=b*h/2; const z=Math.min(240/(Math.max(b,s)-Math.min(0,s)+0.01),150/h); const x0=40-Math.min(0,s)*z; return {s1,s2,P,Ar,z,x0};",
        read: [ ["k1", "area = ½ · ${b} · ${h} = ${fmt(Ar)}"], ["k2", "perimeter ≈ ${fmt(P)}"] ],
        note: "${s===0||s===b?'One side is vertical here, so that side <b>is</b> the height ('+h+'). The other side, '+fmt(s===0?s2:s1)+', is slanted.':'The slanted sides are '+fmt(s1)+' and '+fmt(s2)+'. Neither is the height. '+(s<0||s>b?'The top corner is past the end of the base, so the height falls <b>outside</b> the triangle, and the area is still ½bh.':'The height is the dashed line, at a right angle to the base.')}",
        svg: { w: 320, h: 210, alt: "Triangle with a fixed base and height and a sliding top corner", t: "${G([[x0,190],[x0+b*z,190],[x0+s*z,190-h*z]],'ch-tri')}${(s<0||s>b)?L(x0+Math.min(0,s)*z,190,x0+Math.max(b,s)*z,190,'ch-aux'):''}${L(x0+s*z,190,x0+s*z,190-h*z,'ch-hi2')}${R(x0+s*z,178,12,12,'ch-aux')}${T(x0+b*z/2,206,'b = '+b,'k0','middle')}${T(x0+s*z+6,190-h*z/2,'h = '+h,'k2','start')}" } },
        { type: "explore", title: "Trapezoid: average the parallel sides",
        intro: "Change the two parallel sides and the height. The area equals a rectangle whose width is the average of the parallel sides.",
        params: [ { k: "p", label: "Bottom side", min: 2, max: 12, v: 10 }, { k: "q", label: "Top side", min: 1, max: 12, v: 4 }, { k: "h", label: "Height", min: 1, max: 8, v: 5 } ],
        presets: [ ["Equal sides (rectangle)", { p: 8, q: 8, h: 4 }], ["Top shrinks to 1", { p: 10, q: 1, h: 6 }], ["Wide and flat", { p: 12, q: 9, h: 2 }] ],
        calc: "const m=(p+q)/2, Ar=m*h; const z=Math.min(260/Math.max(p,q),150/h); const cx=160, yb=180, yt=180-h*z; return {m,Ar,z,cx,yb,yt};",
        read: [ ["k1", "average side = (${p} + ${q}) ÷ 2 = ${fmt(m)}"], ["k2", "area = ${fmt(m)} × ${h} = ${fmt(Ar)}"] ],
        note: "${p===q?'With equal parallel sides the shape is a rectangle, and the formula gives '+p+' × '+h+', just like lw.':'The dashed rectangle is '+fmt(m)+' wide and '+h+' tall. It has exactly the same area as the trapezoid.'}",
        svg: { w: 320, h: 200, alt: "Trapezoid with a dashed rectangle of the same area", t: "${G([[cx-p*z/2,yb],[cx+p*z/2,yb],[cx+q*z/2,yt],[cx-q*z/2,yt]],'ch-fillA')}${R(cx-m*z/2,yt,m*z,h*z,'ch-aux')}${T(cx,yb+16,'bottom '+p,'k0','middle')}${T(cx,yt-6,'top '+q,'k0','middle')}" } } ]
    },
    {
      id: "composite", title: "Odd shapes: add or subtract",
      short: "Split a strange shape into simple pieces, or start with a big shape and cut away what isn't there.",
      body: `<p>When a shape isn't on the list, there are two moves. <b>Add:</b> cut it into rectangles, triangles and circle parts, find each area, and add them. <b>Subtract:</b> draw the simple shape that surrounds it, find that area, and take away the missing pieces. Shaded-region questions almost always want subtraction.</p>
<p>A 10-by-6 rectangle with a half circle of radius 3 attached to one short side has area ${M("60 + ½ · π · 3² = 60 + 4.5π")}. Leave π as π until the end; the answer choices usually do.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 170" width="320" style="max-width:100%;height:auto" role="img" aria-label="A 10 by 6 rectangle with a half circle of radius 3 attached to its right-hand short side."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M 40,40 H 220 A 54 54 0 0 1 220,148 H 40 Z"/><line x1="220" y1="40" x2="220" y2="148" stroke-dasharray="4 4" stroke-width="1.3"/><line x1="220" y1="94.0" x2="274" y2="94.0" stroke-width="1.3"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="124.0" y="32">10</text><text x="22" y="98.0">6</text><text x="236" y="88.0" font-size="11">r = 3</text><text x="94.0" y="98.0" font-size="11">60 (rectangle)</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Cut the shape into pieces: rectangle 10 × 6 = 60, plus half of a circle with radius 3, which is 4.5π.</figcaption></figure>`,
      lab: { type: "steps", title: "Two odd shapes, step by step",
        intro: "Step through each shape and watch it break into simple pieces.",
        sets: [
          { name: "Lawn around a pond", steps: [
            ["A yard is 12 m by 9 m. A 5 m by 4 m rectangular pond sits in it, and grass covers the rest.", "The grass is the yard with a hole in it: subtract."],
            ["Whole yard: 12 × 9 = 108", "The surrounding rectangle."],
            ["Pond: 5 × 4 = 20", "The part that isn't grass."],
            ["Grass: 108 − 20 = 88 m²", "Adding up strips of grass gives the same 88, with more work."]] },
          { name: "Square with a circle cut out", steps: [
            ["A circle of radius 4 sits inside a square, touching all four sides.", "The circle's diameter equals the square's side."],
            ["Square side = 2 × 4 = 8, so square area = 64", "This is the step most people miss."],
            ["Circle area = π · 4² = 16π", "Use the radius, not the diameter."],
            ["Shaded corners: 64 − 16π", "That's about 13.7 square units."]] }
        ] },
      worked: { title: "Worked example: a block with a hole",
        stem: "A concrete block is a box 20 cm long, 10 cm wide and 10 cm tall. A round hole with a diameter of 4 cm is drilled straight through it along its 20-cm length. To the nearest cubic centimeter, how much concrete is left?",
        steps: [
          ["Choose the move.", "The block is a box with a cylinder taken out: subtract."],
          ["The whole box.", "20 × 10 × 10 = 2,000 cm³."],
          ["The hole's radius.", "The diameter is 4, so r = 2. Halve before you square."],
          ["The hole.", "A cylinder 20 cm long: π · 2² · 20 = 80π ≈ 251.3 cm³."],
          ["Subtract.", "2,000 − 80π ≈ 1,748.7, so about 1,749 cm³."]] }
    },
    {
      id: "volume", title: "Volume and surface area",
      short: "Prism and cylinder: base area × height. Cone and pyramid: one third of that. Surface area: add the faces.",
      body: `<p>One idea covers most solids: a <b>prism</b> or <b>cylinder</b> is a flat base stacked up to a height, so its volume is ${M("(base area) × h")}. A box is ${M("lwh")}, a cylinder is ${M("πr²h")}, and a triangular prism is ${M("½bh")} (the triangle) times its length.</p>
<p>Solids that come to a point hold exactly one third as much as the matching prism: a cone is ${M("⅓πr²h")} and a pyramid is ${M("⅓ × (base area) × h")}. A sphere is ${M("⁴⁄₃πr³")}. These are all on the reference sheet.</p>
<p><b>Surface area</b> is the total area of the outside, as if you unfolded the solid flat and added up the pieces. A box has three pairs of matching faces: ${M("2lw + 2lh + 2wh")}. A closed cylinder is two circles plus a rectangle that wraps around: ${M("2πr² + 2πrh")}.</p>
<p><b>A quick sort.</b> Ask one question about the solid: does every slice parallel to the base look the same? If yes (box, prism, cylinder), V = Bh. If the slices shrink to a single tip (pyramid, cone), V = ⅓Bh. A ball has no base at all, so it gets its own formula, ⁴⁄₃πr³.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Solid</th><th scope="col">Volume (on the sheet)</th><th scope="col">Surface area (not on the sheet)</th></tr></thead><tbody>
<tr><th scope="row">Box</th><td>lwh</td><td>2(lw + lh + wh)</td></tr>
<tr><th scope="row">Any prism</th><td>Bh</td><td>2B + (perimeter of base) × h</td></tr>
<tr><th scope="row">Cylinder</th><td>πr²h</td><td>2πr² + 2πrh</td></tr>
<tr><th scope="row">Cone</th><td>⅓πr²h</td><td>πr² + πrℓ, with slant ℓ = √(r² + h²)</td></tr>
<tr><th scope="row">Pyramid</th><td>⅓Bh</td><td>base + the triangular faces</td></tr>
<tr><th scope="row">Sphere</th><td>⁴⁄₃πr³</td><td>4πr²</td></tr>
</tbody></table></div>
<p><b>Example: a triangular prism.</b> Each end is a right triangle with legs 5 and 12, and the prism is 4 long. The third side of the triangle is ${M("√(25 + 144) = 13")}. Two ends: ${M("2 × ½ × 5 × 12 = 60")}. Three rectangles, one per side of the triangle: ${M("(5 + 12 + 13) × 4 = 120")}. Total surface area: ${M("180")}.</p>
<p><b>Slant height vs height.</b> For volume, cones and pyramids use the straight-up height h. For surface area the sloping faces use the slant height ℓ, which is the hypotenuse of a right triangle with legs h and r (or h and half the base side).</p>`,
      worked: { title: "Worked example: the rock's volume from the water rise",
        stem: "An aquarium has a rectangular base 40 cm long and 25 cm wide. A rock is dropped in and sinks completely under the water, and the water level rises by 0.6 cm. What is the volume of the rock?",
        steps: [
          ["Picture the change.", "The extra water height is a thin box with the aquarium's base and a height of 0.6 cm."],
          ["Base area.", `${M("40 × 25 = 1,000")} cm².`],
          ["Volume of the thin box.", `${M("1,000 × 0.6 = 600")} cm³.`],
          ["Answer.", "The rock takes up 600 cm³. The aquarium's height and the starting water level never mattered."]] },
      labs: [ { type: "explore", title: "Solid and its net",
        intro: "Pick a solid and set its sizes. Surface area is the area of the flat net you'd get by unfolding it. The reference sheet gives volumes but no surface areas.",
        params: [ { k: "a", label: "Length, radius or base side", min: 1, max: 12, v: 5 }, { k: "w", label: "Width (box only)", min: 1, max: 10, v: 3 }, { k: "h", label: "Height", min: 1, max: 14, v: 4 } ],
        presets: [ ["Box", { m: 0, a: 5, w: 3, h: 4 }], ["Cylinder", { m: 1, a: 4, h: 6 }], ["Cone", { m: 2, a: 5, h: 12 }], ["Square pyramid", { m: 3, a: 6, h: 4 }], ["Sphere", { m: 4, a: 3 }] ], init: { m: 0 },
        calc: "let V,SA,ve,se,net='',nm; const cx=160; if(m===0){nm='Box';V=a*w*h;SA=2*(a*w+a*h+w*h);ve='lwh = '+a+' · '+w+' · '+h;se='2(lw + lh + wh) = 2('+a*w+' + '+a*h+' + '+w*h+')'; const z=Math.min(300/(a+2*w),226/(2*w+2*h)); const X=cx-a*z/2; let y=4; net+=R(X,y,a*z,w*z,'ch-fillB'); y+=w*z; net+=R(X,y,a*z,h*z,'ch-fillA')+R(X-w*z,y,w*z,h*z,'ch-fillB')+R(X+a*z,y,w*z,h*z,'ch-fillB'); y+=h*z; net+=R(X,y,a*z,w*z,'ch-fillB'); y+=w*z; net+=R(X,y,a*z,h*z,'ch-fillA');} else if(m===1){nm='Cylinder';V=PI*a*a*h;SA=2*PI*a*a+2*PI*a*h;ve='πr²h = π · '+a*a+' · '+h+' = '+fmt(a*a*h)+'π';se='2πr² + 2πrh = '+fmt(2*a*a)+'π + '+fmt(2*a*h)+'π = '+fmt(2*a*a+2*a*h)+'π'; const z=Math.min(300/(2*PI*a),226/(h+4*a)); net+=O(cx,4+a*z,a*z,'ch-fillB')+R(cx-PI*a*z,4+2*a*z,2*PI*a*z,h*z,'ch-fillA')+O(cx,4+2*a*z+h*z+a*z,a*z,'ch-fillB');} else if(m===2){nm='Cone';const l=Math.hypot(a,h);V=PI*a*a*h/3;SA=PI*a*a+PI*a*l;ve='⅓πr²h = '+fmt(a*a*h/3)+'π';se='πr² + πrℓ, ℓ = √('+a*a+' + '+h*h+') = '+fmt(l)+', so '+fmt(a*a)+'π + '+fmt(a*l)+'π = '+fmt(a*a+a*l)+'π'; const ang=360*a/l; const up=ang>180?-cosd(ang/2):0; const hw=ang>=180?l:l*sind(ang/2); const z=Math.min(150/(hw+0.01),226/(l*(1+up)+2*a)); const cy=4+l*up*z; net+=S(cx,cy,l*z,270-ang/2,270+ang/2,'ch-fillA')+O(cx,cy+l*z+a*z,a*z,'ch-fillB');} else if(m===3){nm='Square pyramid';const sl=Math.hypot(h,a/2);V=a*a*h/3;SA=a*a+2*a*sl;ve='⅓Bh = ⅓ · '+a*a+' · '+h;se='base + 4 triangles = '+a*a+' + 4 · ½ · '+a+' · '+fmt(sl)+' (slant height √('+h*h+' + '+fmt(a*a/4)+') = '+fmt(sl)+')'; const z=220/(a+2*sl); const X=cx-a*z/2, Y=113-a*z/2; net+=R(X,Y,a*z,a*z,'ch-fillB')+G([[X,Y],[X+a*z,Y],[cx,Y-sl*z]],'ch-fillA')+G([[X,Y+a*z],[X+a*z,Y+a*z],[cx,Y+a*z+sl*z]],'ch-fillA')+G([[X,Y],[X,Y+a*z],[X-sl*z,113]],'ch-fillA')+G([[X+a*z,Y],[X+a*z,Y+a*z],[X+a*z+sl*z,113]],'ch-fillA');} else {nm='Sphere';V=4*PI*a*a*a/3;SA=4*PI*a*a;ve='⁴⁄₃πr³ = '+fmt(4*a*a*a/3)+'π';se='4πr² = '+fmt(4*a*a)+'π (a sphere has no flat net)'; net+=O(cx,113,90,'ch-fillA')+T(cx,118,'no flat net','k2','middle');} return {V,SA,ve,se,net,nm};",
        read: [ ["k0", "${nm}"], ["k1", "volume ≈ ${fmt(V)}"], ["k2", "surface area ≈ ${fmt(SA)}"] ],
        note: "<b>Volume:</b> ${ve}${m===0||m===3?' = '+fmt(V):''}.<br><b>Surface area:</b> ${se}${m===0?' = '+fmt(SA):m===3?' = '+fmt(SA):''}.",
        svg: { w: 320, h: 234, alt: "Flat net of the chosen solid", t: "${net}" } } ]
    },
    {
      id: "scale", title: "Scaling shapes",
      short: "Lengths × k, areas × k², volumes × k³.",
      body: `<p>Go back to the two-lengths, three-lengths idea. If every length of a shape is multiplied by ${M("k")}, then each area (two lengths) is multiplied by ${M("k × k = k²")} and each volume (three lengths) by ${M("k³")}. Double every edge of a cube and it needs 4 times the paint and holds 8 times the water.</p>
<p>It also works backward. If two similar shapes have areas in the ratio 9 : 25, their lengths are in the ratio 3 : 5 (take the square root). If their volumes are in the ratio 8 : 27, their lengths are in the ratio 2 : 3 (take the cube root).</p>
<p>If only <b>some</b> lengths change, don't use the powers. Look at the formula and multiply only the parts that changed.</p>`,
      lab: { type: "steps", title: "Scaling walkthrough",
        intro: "Step through each change.",
        sets: [
          { name: "All lengths × 3", steps: [
            ["Every length triples.", "Perimeter and edges: × 3."],
            ["Area: × 3² = × 9", "Each area uses two lengths."],
            ["Volume: × 3³ = × 27", "Each volume uses three lengths."]] },
          { name: "Similar solids 2 : 5", steps: [
            ["Length ratio 2 : 5", "Cube it for volume."],
            ["Volume ratio 8 : 125", "If the small one holds 24, the large one holds 24 × 125/8."],
            ["24 × 125 / 8 = 375", "Done."]] },
          { name: "Only the width doubles", steps: [
            ["A box is 6 × 4 × 5, volume 120.", "Only one length changes."],
            ["New box: 6 × 8 × 5 = 240", "Volume × 2, not × 8."],
            ["Rule: one length × k means volume × k.", "Powers are only for scaling every length."]] }
        ] },
      worked: { title: "Worked example: changing two parts",
        stem: "A cone's radius is multiplied by 3 and its height is multiplied by 1/3. How does its volume change?",
        steps: [
          ["Look at the formula.", "V = ⅓πr²h. The radius is squared; the height is not."],
          ["Radius effect.", "3² = 9."],
          ["Height effect.", "× 1/3."],
          ["Combine.", "9 × 1/3 = 3. The volume triples."]] },
      labs: [ { type: "explore", title: "k, k² and k³",
        intro: "Stretch every length by k. Lengths follow k, areas follow k², volumes follow k³.",
        params: [ { k: "k", label: "Scale factor k", min: 0.25, max: 2.5, step: 0.05, v: 1.5 } ],
        presets: [ ["Cube, side 2", { t: 0 }], ["Cylinder r 2, h 3", { t: 1 }], ["Ball r 2", { t: 2 }], ["Cone r 3, h 4", { t: 3 }] ], init: { t: 0 },
        calc: "const B=[['cube',24,8],['cylinder',20*PI,12*PI],['ball',16*PI,32*PI/3],['cone',24*PI,12*PI]][t]; return {nm:B[0],sa:B[1],vo:B[2]};",
        read: [ ["k1", "length × ${fmt(k)}"], ["k2", "area × ${fmt(k*k)}"], ["k3", "volume × ${fmt(k*k*k)}"] ],
        note: "Scaled ${nm}: surface area ${fmt(sa)} → ${fmt(sa*k*k)}, volume ${fmt(vo)} → ${fmt(vo*k*k*k)}. ${k<1?'Shrinking works the same way: k = '+fmt(k)+' cuts volume to '+fmt(k*k*k)+' of the original.':''}",
        graph: { x: [0, 2.7], y: [0, 16], sx: 0.5, sy: 2, fns: [ { f: "x", c: 0, from: 0.25, to: 2.5 }, { f: "x*x", c: 1, from: 0.25, to: 2.5 }, { f: "x*x*x", c: 2, from: 0.25, to: 2.5 } ], vl: "[[k,3,1]]", pts: "[[k,k,'k'],[k,k*k,'k²'],[k,k*k*k,'k³']]" } },
        { type: "explore", title: "Partial scaling",
        intro: "Change the radius and the height by different amounts. Only the uniform rule uses k³; here you multiply through the formula.",
        params: [ { k: "kr", label: "Radius (or base side) × ", min: 0.5, max: 4, step: 0.5, v: 1.5 }, { k: "kh", label: "Height ×", min: 0.25, max: 4, step: 1/12, v: 2, show: "${fr(kh)}" } ],
        presets: [ ["r × 3, h × ⅓", { kr: 3, kh: 1/3 }], ["r × 2, h × ¼", { kr: 2, kh: 0.25 }], ["r × 1.5, h × 2", { kr: 1.5, kh: 2 }], ["Both × 2", { kr: 2, kh: 2 }] ],
        read: [ ["k1", "base area × ${fmt(kr*kr)}"], ["k2", "height × ${fr(kh)}"], ["k0", "volume × ${fmt(kr*kr*kh)}"] ],
        note: "V = πr²h (or ⅓πr²h, or s²h): the radius is squared, the height isn't. So volume is multiplied by (${fmt(kr)})² × ${fr(kh)} = ${fmt(kr*kr*kh)}.${Math.abs(kr-kh)<1e-9?' Both changed by the same factor, so this is just k³ = '+fmt(kr*kr*kr)+'.':''}",
        svg: { w: 320, h: 200, alt: "Original and scaled cylinders side by side", t: "${R(40,180-60,40,60,'ch-ghost')}${R(150,180-60*kh>10?180-60*kh:10,40*kr>150?150:40*kr,Math.min(60*kh,170),'ch-fillA')}${T(60,196,'original','k2','middle')}${T(150+Math.min(40*kr,150)/2,196,'scaled','k1','middle')}" } },
        { type: "choices", title: "Work backward from a ratio",
        intro: "Given a ratio of volumes or areas, find the length factor k first. Tap every answer to see the reasoning.",
        sets: [
          { name: "Volumes to areas", stem: `<p>Two similar cones have volumes 16π and 250π. The smaller cone has surface area 20π. What is the larger cone's surface area?</p>`,
            choices: [["125π", true, "250/16 = 15.625 = 2.5³, so k = 2.5. Surface area scales by k² = 6.25: 20π × 6.25 = 125π."], ["312.5π", false, "That multiplies the area by the volume ratio 15.625. Areas scale by k², not k³."], ["50π", false, "That multiplies by k = 2.5. Areas need k²."], ["80π", false, "That multiplies by 4, as if k were 2. The volume ratio is 15.625, not 8, so k = 2.5."]] },
          { name: "Areas to lengths", stem: `<p>Two similar triangles have areas of 18 and 50. The smaller one has a perimeter of 21. What is the larger one's perimeter?</p>`,
            choices: [["35", true, "50/18 = 25/9, so k = 5/3. Perimeter is a length: 21 × 5/3 = 35."], ["58⅓", false, "That multiplies the perimeter by the area ratio 25/9. Lengths scale by k."], ["53", false, "That adds the area difference (32) to the perimeter. Scaling multiplies."], ["12.6", false, "That divides by k instead of multiplying. The larger triangle must have the larger perimeter."]] },
          { name: "Lengths to volumes", stem: `<p>A model of a water tower is built at a scale of 1 : 20. The model holds 3 liters. How many liters does the real tower hold?</p>`,
            choices: [["24,000", true, "k = 20, so volume scales by 20³ = 8,000: 3 × 8,000 = 24,000."], ["60", false, "That scales a volume by k. Volumes need k³."], ["1,200", false, "That scales by k² = 400, which is for areas."], ["480,000", false, "That's 3 × 20⁴. One power too many."]] }
        ] }
      ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Units that need converting, answers that ask for a different measure, and volumes you work backward from.",
      body: `<p>The formulas stay simple. The difficulty comes from what surrounds them:</p>
<ul><li><b>Square and cubic units.</b> 1 yard = 3 feet, but 1 square yard = ${M("3 × 3 = 9")} square feet and 1 cubic yard = ${M("27")} cubic feet. Convert the lengths <i>first</i>, then multiply, and you can't get this wrong.</li>
<li><b>Working backward.</b> You are given the volume or area and asked for a length. Write the formula, put in what you know, and solve for the missing piece.</li>
<li><b>The question asks for something else.</b> You find the radius, but they want the diameter, the circumference, or the surface area. Underline the last few words of the question.</li>
<li><b>Percent changes to dimensions.</b> Increasing each side by 20% multiplies lengths by 1.2 and area by ${M("1.2² = 1.44")}, a 44% increase, not 40%.</li>
<li><b>Hidden right triangles.</b> A slant height, a diagonal or an isosceles side often needs the Pythagorean theorem before any area or volume step.</li></ul>
<p><b>Three more patterns.</b></p>
<ul><li><b>Density.</b> A steel ball has a radius of 30 <i>millimeters</i>, and steel is about 8 grams per cm³. Convert first: r = 3 cm, so V = ⁴⁄₃π · 27 = 36π ≈ 113 cm³ and the mass is 8 × 36π = 288π ≈ 905 g. Using 30 as the radius would make it 1,000 times too big.</li>
<li><b>Area as an expression.</b> A triangle's area is 10x² + 15x and its base is 5x. From A = ½bh, the height is 2A ÷ b = (20x² + 30x) ÷ 5x = 4x + 6. Forgetting the 2 gives 2x + 3, which is half the true height.</li>
<li><b>Prism vs pyramid.</b> Same base, same volume? The pyramid must be 3 times as tall, because of the ⅓.</li></ul>
<p><b>Desmos tip.</b> To undo a volume ratio, raise it to the power 1/3: entering (250/16)^(1/3) shows 2.5.</p>`,
      trap: { title: "Trap: converting after you multiply", html: `<p>A floor is 4 yd by 3 yd. Its area is 12 square yards, which is ${M("12 × 9 = 108")} square feet. <span class="ch-no">Wrong:</span> ${M("12 × 3 = 36")}. Safer: convert first, ${M("12 ft × 9 ft = 108 ft²")}.</p>` }
    },
    {
      id: "timing", title: "Timing and the calculator",
      short: "Open the reference sheet, keep π as a symbol, and let Desmos do the ugly arithmetic.",
      body: `<p>Most of these questions take under a minute once you've drawn or labeled the figure. A few habits keep you fast:</p>
<ul><li><b>Label the figure</b> with every number from the question before you calculate. Missing lengths often appear once you see the picture.</li>
<li><b>Keep π as a symbol</b> until the end. If the choices are decimals, type the final expression into Desmos, which knows π.</li>
<li><b>Use Desmos to work backward.</b> For ${M("⁴⁄₃πr³ = 288π")}, typing ${M("y = (4/3)πx³")} and ${M("y = 288π")} and clicking the crossing gives ${M("x = 6")} without any cube roots by hand.</li>
<li><b>Check reasonableness.</b> A doubled cube should hold 8 times as much, not twice as much. A quick sense check catches most scaling slips.</li></ul>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A triangle has a base of 14 and a height of 9. What is its area?", num: 63,
      exp: "½ × 14 × 9 = 63." },
    { lvl: "Easy", stem: "A cylinder has a radius of 4 and a height of 10. What is its volume?", choices: ["160π", "40π", "80π", "640π"], answer: 0,
      why: ["π × 4² × 10 = 160π.", "This forgets to square the radius.", "That's 2πrh, the side surface area.", "This uses the diameter, 8, as the radius."] },
    { lvl: "Medium", stem: "Each side of a square is increased by 50%. By what percent does the area increase?", num: 125,
      exp: "The area is multiplied by 1.5² = 2.25, an increase of 125%." },
    { lvl: "Medium", stem: "A trapezoid has parallel sides of length 7 and 13 and a height of 6. What is its area?", choices: ["60", "120", "78", "42"], answer: 0,
      why: ["½ × 6 × (7 + 13) = 60.", "This forgets the ½.", "That's 13 × 6, a rectangle on the longer side.", "That's 7 × 6, a rectangle on the shorter side."] },
    { lvl: "Medium", stem: "Two similar solids have corresponding lengths in the ratio 3 : 4. The smaller solid has a volume of 54 cubic units. What is the volume of the larger solid?", num: 128,
      exp: "The volume ratio is 3³ : 4³ = 27 : 64, so 54 × 64/27 = 128." },
    { lvl: "Medium", stem: "A closed cylinder has a radius of 3 and a height of 5. What is its total surface area?", choices: ["48π", "39π", "45π", "30π"], answer: 0,
      why: ["Two circles, 2 × 9π = 18π, plus the side, 2π × 3 × 5 = 30π. Total 48π.", "This counts only one circular end: 9π + 30π.", "That's the volume, π × 3² × 5.", "That's only the curved side, with no ends."] },
    { lvl: "Medium", stem: "A floor tile is a parallelogram with sides of 16 cm and 10 cm. The perpendicular distance between its two 10-cm sides is 12 cm. What is the area of the tile, in square centimeters?", choices: ["120", "160", "192", "52"], answer: 0,
      why: ["The 12-cm distance is the height for the 10-cm sides, so the area is 10 × 12 = 120.", "That multiplies the two sides. Neither side is a height.", "That pairs the 12-cm height with the 16-cm side, but 12 cm is measured between the 10-cm sides.", "That's the perimeter, 2(16 + 10), not the area."] },
    { lvl: "Medium", stem: "A cone has a base radius of 9 and a height of 12. What is its total surface area, including the base?", choices: ["216π", "135π", "189π", "297π"], answer: 0,
      why: ["The slant height is √(81 + 144) = 15. Base 81π plus curved side π · 9 · 15 = 135π gives 216π.", "That's only the curved side, πrℓ. The base is missing.", "That uses the height 12 in place of the slant height: 81π + 108π.", "That adds two circular bases, as for a cylinder. A cone has only one."] },
    { lvl: "Hard", stem: "A sphere has a volume of 36π cubic units. A cylinder has the same radius as the sphere and the same volume. What is the height of the cylinder?", num: 4,
      exp: "⁴⁄₃πr³ = 36π gives r³ = 27, so r = 3. The cylinder's volume is π · 3² · h = 9πh, and 9πh = 36π gives h = 4." },
    { lvl: "Hard", stem: "A rectangular garden bed is 12 yards long and 5 yards wide. Soil is spread evenly over it to a depth of 4 inches. How many cubic feet of soil are needed?", num: 180,
      exp: "Convert first: 12 yd = 36 ft, 5 yd = 15 ft, 4 in = 1/3 ft. Volume: 36 × 15 × 1/3 = 180 cubic feet." },
    { lvl: "Hard", stem: "A prism is 9 units long. Each end is a right triangle with legs 6 and 8. What is the total surface area of the prism, in square units?", num: 264,
      exp: "The third side of the triangle is √(36 + 64) = 10. Two ends: 2 × ½ × 6 × 8 = 48. Three rectangles: (6 + 8 + 10) × 9 = 216. Total 48 + 216 = 264." },
    { lvl: "Hard", stem: "A large juice bottle and a small juice bottle have exactly the same shape. The large bottle holds 8 times as much juice as the small one. The label on the small bottle uses 30 square inches of paper. A label in the same position on the large bottle uses how many square inches of paper?", num: 120,
      exp: "Volumes scale by k³ = 8, so k = 2. A label is an area, so it scales by k² = 4: 30 × 4 = 120." }
  ],
  takeaway: "Area uses two lengths and volume uses three, which is why scaling every length by k multiplies area by k² and volume by k³. Use the perpendicular height, split or subtract odd shapes, convert units before you multiply, and reread what the question actually asks for."
};
