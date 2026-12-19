// Chapter: Lines, angles and parallel lines (Math, Unit 4: Geometry and Trigonometry, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const FIG = `<figure class="ch-fig" style="margin:10px 0"><svg viewBox="0 0 320 170" width="320" style="max-width:100%;height:auto" role="img" aria-label="Two parallel lines cut by a transversal. At the top crossing the angles are 65 and 115 degrees; the same pattern repeats at the bottom crossing.">
<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="20" y1="50" x2="300" y2="50"/><line x1="20" y1="125" x2="300" y2="125"/><line x1="139" y1="160" x2="206" y2="15"/></g>
<g fill="currentColor" font-size="13" font-family="inherit"><text x="200" y="43">65°</text><text x="148" y="43">115°</text><text x="152" y="68">65°</text><text x="196" y="68">115°</text>
<text x="165" y="118">65°</text><text x="113" y="118">115°</text><text x="117" y="143">65°</text><text x="161" y="143">115°</text>
<text x="290" y="44" font-size="12">ℓ</text><text x="290" y="119" font-size="12">m</text></g></svg>
<figcaption style="font-size:.85rem;opacity:.75">Lines ℓ and m are parallel. Only two angle sizes appear, and they add to 180°.</figcaption></figure>`;

module.exports = {
  h1: "Lines, angles and parallel lines",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 2",
  minutes: 22,
  lesson: "lines-angles-and-triangles",
  next: ["triangles-congruence-and-similarity", "Triangles, congruence and similarity"],
  intro: "Angle questions use only a handful of rules. This chapter builds them from zero: what an angle measures, why straight lines and crossing lines behave the way they do, the pattern parallel lines make, and how to chain the rules together when the SAT hides an angle several steps away.",
  inShort: [
    "Angles on a straight line add to 180°. Angles all the way around a point add to 360°.",
    "Vertical angles (across an X) are equal.",
    "When a line crosses two parallel lines, every angle is one of just two sizes, and those two add to 180°.",
    "A triangle's angles add to 180°, and an exterior angle equals the two far interior angles added together.",
    "A polygon with n sides has interior angles adding to (n − 2) × 180°; its exterior angles always add to 360°."
  ],
  keys: [
    { big: "180°", t: "Straight line", d: "Neighbors on a line add to 180°." },
    { big: "=", t: "Vertical angles", d: "Opposite angles at an X match." },
    { big: "2", t: "Parallel lines", d: "Only two angle sizes appear." }
  ],
  sections: [
    {
      id: "why", title: "What an angle measures",
      short: "An angle is an amount of turn. A full turn is 360°, a half turn 180°, a quarter turn 90°.",
      body: `<p>An angle measures how far one ray has to turn to land on another. A full turn is ${M("360°")}, so a half turn, which points you the opposite way along a straight line, is ${M("180°")}, and a quarter turn, a corner like the edge of a page, is ${M("90°")}. Every rule in this chapter comes from these three facts.</p>
<p>A few words appear constantly. An <b>acute</b> angle is less than 90°, a <b>right</b> angle is exactly 90° (marked with a small square), and an <b>obtuse</b> angle is between 90° and 180°. Two angles are <b>complementary</b> if they add to 90° and <b>supplementary</b> if they add to 180°. A simple memory hook: C comes before S in the alphabet, and 90 comes before 180.</p>
<p>On the SAT, angle questions are rarely about measuring. They give you one or two angles, often as algebra like ${M("(3x + 12)°")}, and ask you to find another. Your job is to find the rule that links them, write one equation, and solve.</p>
<p><b>Five more words.</b> A <b>ray</b> starts at a point and runs on forever in one direction; two rays pointing opposite ways make a straight angle of 180°. <b>Parallel</b> lines (written ∥) stay the same distance apart and never meet; on a graph they have equal slopes, and in a figure they carry little arrow marks. <b>Perpendicular</b> lines (⊥) cross at a right angle, so all four angles at the crossing are 90°. <b>Vertical angles</b> face each other across the point where two lines cross. A <b>linear pair</b> is two angles side by side that together make a straight line.</p>`
    },
    {
      id: "basics", title: "Straight lines, crossing lines and full turns",
      short: "Neighbors on a line add to 180°. Opposite angles at an X are equal. Angles around a point add to 360°.",
      body: `<p><b>Straight line.</b> Angles that sit side by side on a straight line fill a half turn, so they add to ${M("180°")}. If one is ${M("128°")}, its neighbor is ${M("52°")}.</p>
<p><b>Vertical angles.</b> When two lines cross they make an X with four angles. The angles <i>across</i> from each other are equal. Why? Each one is supplementary to the same neighbor, so they must be the same size. If two lines cross and one angle is ${M("(5x − 8)°")} while the angle across from it is ${M("67°")}, then ${M("5x − 8 = 67")} and ${M("x = 15")}. The other two angles are each ${M("180 − 67 = 113°")}.</p>
<p><b>Around a point.</b> Angles that fill the whole space around one point add to ${M("360°")}. Three angles meeting at a point with measures ${M("100°")}, ${M("130°")} and ${M("x°")} give ${M("x = 130")}.</p>
<p><b>Totals without the pieces.</b> Some questions ask for a sum or an average of several angles while giving too little to find any single one. Don't try. Four angles that fill the space around a point always total 360°, so their average is 90°, whatever each one is. Angles that together fill a straight line always total 180°, however the rays between them are placed.</p>`,
      labs: [ { type: "explore", title: "Two crossing lines",
        intro: "Turn line m. One angle decides all four: opposite angles stay equal, neighbors add to 180°.",
        params: [ { k: "t", label: "Angle ∠1", min: 15, max: 165, v: 65, unit: "°" } ],
        presets: [ ["30°", { t: 30 }], ["70°", { t: 70 }], ["90° (perpendicular)", { t: 90 }], ["135°", { t: 135 }] ],
        read: [ ["k1", "∠1 = ∠3 = ${t}°"], ["k2", "∠2 = ∠4 = ${180-t}°"] ],
        note: "${t} + ${180-t} = 180: neighbors on a straight line. ${t===90?'At 90° all four angles are equal: the lines are perpendicular.':'The angle across from ∠1 is a copy of it (vertical angles).'}",
        svg: { w: 320, h: 240, alt: "Two lines crossing, with the four angles labeled", t: "${L(20,120,300,120,'ch-line')}${L(160-125*cosd(t),120+125*sind(t),160+125*cosd(t),120-125*sind(t),'ch-line')}${A(160,120,24,0,t,'ch-a1')}${A(160,120,30,t,180,'ch-a2')}${A(160,120,24,180,180+t,'ch-a1')}${A(160,120,30,180+t,360,'ch-a2')}${T(160+48*cosd(t/2),124-48*sind(t/2),'∠1','k1','middle')}${T(160+52*cosd(90+t/2),124-52*sind(90+t/2),'∠2','k2','middle')}${T(160+48*cosd(180+t/2),124-48*sind(180+t/2),'∠3','k1','middle')}${T(160+52*cosd(270+t/2),124-52*sind(270+t/2),'∠4','k2','middle')}${T(296,112,'l','','end')}${T(160+105*cosd(t)+10,120-105*sind(t),'m','','start')}" } },
        { type: "explore", title: "Split a straight angle",
        intro: "Move the two rays. Each angle changes, but their total and their average never do.",
        params: [ { k: "x", label: "Angle x", min: 15, max: 80, v: 35, unit: "°" }, { k: "z", label: "Angle z", min: 15, max: 80, v: 70, unit: "°" } ],
        calc: "return { y: 180-x-z };",
        read: [ ["k1", "x = ${x}°"], ["k2", "y = ${y}°"], ["k3", "z = ${z}°"], ["ok", "Total 180°, average 60°"] ],
        note: "${x} + ${y} + ${z} = 180, so the average is 180 ÷ 3 = 60, wherever the rays point.",
        svg: { w: 320, h: 200, alt: "A straight line split into three angles", t: "${L(20,160,300,160,'ch-line')}${L(160,160,160+120*cosd(180-x),160-120*sind(180-x),'ch-line')}${L(160,160,160+120*cosd(z),160-120*sind(z),'ch-line')}${A(160,160,30,180-x,180,'ch-a1')}${A(160,160,36,z,180-x,'ch-a2')}${A(160,160,30,0,z,'ch-a3')}${T(160+52*cosd(180-x/2),164-52*sind(180-x/2),'x','k1','middle')}${T(160+58*cosd(z+y/2),164-58*sind(z+y/2),'y','k2','middle')}${T(160+52*cosd(z/2),164-52*sind(z/2),'z','k2','middle')}" } }
      ]
    },
    {
      id: "parallel", title: "Parallel lines cut by a transversal",
      short: "Every angle is either the small size or the big size. Small + big = 180° (or all 90° if the transversal is perpendicular).",
      body: `${FIG}<p>A <b>transversal</b> is a line that crosses two other lines. When those two lines are parallel, the transversal meets both of them at the same tilt, so the four angles at the top crossing are an exact copy of the four at the bottom crossing.</p>
<p>Textbooks name the pairs: <b>corresponding</b> angles sit in the same position at each crossing (equal), <b>alternate interior</b> angles sit between the parallel lines on opposite sides of the transversal (equal), and <b>same-side interior</b> angles sit between the lines on the same side (they add to 180°). You don't need the names to solve SAT questions. All of them come down to one rule: angles in the same size class (both acute or both obtuse) are equal, and a small one plus a big one is ${M("180°")}.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Pair</th><th scope="col">How to spot it</th><th scope="col">Size rule</th><th scope="col">Lab example</th></tr></thead><tbody>
<tr><th scope="row">Vertical</th><td style="text-align:left">Face each other across one crossing</td><td style="text-align:left">Same size, parallel lines or not</td><td>∠2, ∠4</td></tr>
<tr><th scope="row">Corresponding</th><td style="text-align:left">Same spot (say, upper right) at the two crossings</td><td style="text-align:left">Same size when ℓ ∥ m</td><td>∠2, ∠6</td></tr>
<tr><th scope="row">Alternate interior</th><td style="text-align:left">Inside the strip between ℓ and m, one on each side of the transversal</td><td style="text-align:left">Same size when ℓ ∥ m</td><td>∠4, ∠6</td></tr>
<tr><th scope="row">Alternate exterior</th><td style="text-align:left">Outside the strip, one on each side of the transversal</td><td style="text-align:left">Same size when ℓ ∥ m</td><td>∠2, ∠8</td></tr>
<tr><th scope="row">Same-side interior</th><td style="text-align:left">Inside the strip, both on the same side of the transversal</td><td style="text-align:left">One small plus one big: total 180° when ℓ ∥ m</td><td>∠4, ∠5</td></tr>
</tbody></table></div>`,
      lab: { type: "steps", title: "Transversal walkthrough",
        intro: "Two parallel lines are cut by a transversal.",
        sets: [
          { name: "One angle known", steps: [
            ["One angle is 124°.", "It's a big angle."],
            ["Every big angle is 124°.", "Every small angle is 180 − 124."],
            ["Small angles: 56°", "Only two sizes, 124° and 56°."]] },
          { name: "Same-side interior", steps: [
            ["Same-side interior angles: (2x + 30)° and 4x°.", "One is small and one is big, so they add to 180."],
            ["2x + 30 + 4x = 180", "Combine: 6x = 150."],
            ["x = 25", "The angles are 80° and 100°."]] },
          { name: "Corresponding angles", steps: [
            ["Corresponding angles: (7x − 6)° and (4x + 33)°.", "Same position at each crossing, so they are equal."],
            ["7x − 6 = 4x + 33", "Subtract 4x and add 6: 3x = 39."],
            ["x = 13", "Each angle is 85°, and the other size is 95°."]] }
        ] },
      worked: { title: "Worked example: three parallel lines, two transversals",
        stem: "Lines j, k and n are parallel. Transversal t crosses all three, and so does transversal s, which is not parallel to t. Where t crosses j, the acute angle is 35°. Where s crosses k, the obtuse angle is 118°. What is the acute angle where t crosses n, and the acute angle where s crosses j?",
        steps: [
          ["Work one transversal at a time.", "Every crossing along t has the same tilt, because j, k and n are parallel. So the acute angle where t crosses n is also 35°."],
          ["Now switch to s.", "At k, s makes 118° and its neighbor 180 − 118 = 62°."],
          ["Copy along s.", "Every crossing along s repeats 62° and 118°, so the acute angle where s crosses j is 62°."],
          ["Don't mix them.", "The 35° belongs to t only. Nothing forces an angle on s to equal it."]] },
      trap: { title: "Trap: assuming lines are parallel", html: `<p>The angle pattern works only when the problem says the lines are parallel (or marks them with arrows). <span class="ch-no">Don't</span> trust how a figure looks. If the figure says \"not drawn to scale\", that is a warning that your eyes will mislead you.</p>` },
      labs: [ { type: "explore", title: "Eight-angle explorer",
        intro: "Tilt the transversal and pick a pattern. Then break the parallel lines and watch which rules survive.",
        params: [ { k: "a", label: "Transversal tilt (the small angle)", min: 20, max: 80, v: 62, unit: "°" } ],
        presets: [ ["Two sizes only", { p: 0 }], ["Same spot", { p: 1 }], ["Inside, opposite sides", { p: 2 }], ["Outside, opposite sides", { p: 3 }], ["Inside, same side", { p: 4 }] ],
        toggles: [ { k: "brk", label: "Tilt line m" } ], init: { p: 0 },
        calc: "const mr=brk?-11.31:0, ml=mr+180; const x1=160+45/tand(a), y1=80; let x2,y2; if(brk){ const s=-45/(sind(a)+0.2*cosd(a)); x2=160+s*cosd(a); y2=125-s*sind(a);} else { x2=160-45/tand(a); y2=170; } const bs=Math.round(a-mr), v=[180-a,a,180-a,a,180-bs,bs,180-bs,bs]; const pairs=[[],[1,5],[3,5],[1,7],[3,4]], pr=pairs[p||0]; const names=['','corresponding','alternate interior','alternate exterior','same-side interior']; return {mr,ml,x1,y1,x2,y2,v,pr,nm:names[p||0]};",
        read: [ ["k1", "∠1 ${v[0]}°"], ["k1", "∠2 ${v[1]}°"], ["k1", "∠3 ${v[2]}°"], ["k1", "∠4 ${v[3]}°"], ["k2", "∠5 ${v[4]}°"], ["k2", "∠6 ${v[5]}°"], ["k2", "∠7 ${v[6]}°"], ["k2", "∠8 ${v[7]}°"] ],
        note: "${!pr.length ? (brk ? 'The lines are no longer parallel, so the bottom angles no longer copy the top ones. Only vertical angles and straight-line pairs still work.' : 'Lines l and m are parallel, so there are only two sizes: big '+v[0]+'° and small '+v[1]+'°. Any big plus any small is 180°.') : '∠'+(pr[0]+1)+' and ∠'+(pr[1]+1)+' are '+nm+' angles: '+v[pr[0]]+'° and '+v[pr[1]]+'°. '+(p===4 ? (brk ? 'Sum '+(v[pr[0]]+v[pr[1]])+'°: not 180 once the lines tilt.' : 'They add to 180°.') : (brk ? 'Not equal any more: this rule needs parallel lines.' : 'Equal.'))}",
        svg: { w: 320, h: 250, alt: "Two lines cut by a transversal, with eight numbered angles", t: "${L(10,80,310,80,'ch-line')}${brk?L(10,140,310,200,'ch-line'):L(10,170,310,170,'ch-line')}${L(160-150*cosd(a),125+150*sind(a),160+150*cosd(a),125-150*sind(a),'ch-line')}${[[x1,y1,0,180],[x2,y2,mr,ml]].map((q,j)=>{ const ang=[[a,q[3]],[q[2],a],[180+a,360+q[2]],[q[3],180+a]]; return ang.map((g,i)=>{ const k=j*4+i, hi=pr.indexOf(k)>=0, mid=(g[0]+g[1])/2; return A(q[0],q[1],hi?20:16,g[0],g[1],hi?'ch-a3':(i%2?'ch-a1':'ch-a2'))+T(q[0]+32*cosd(mid),q[1]+4-32*sind(mid),String(k+1),hi?'k0':'','middle'); }).join(''); }).join('')}${T(306,74,'l','','end')}${T(306,brk?194:164,'m','','end')}${brk?'':T(20,74,'→','','start')+T(20,164,'→','','start')}" } } ]
    },
    {
      id: "triangles", title: "Angles in a triangle",
      short: "The three angles add to 180°. An exterior angle equals the two far interior angles.",
      body: `<p>Draw a line through the top of any triangle parallel to its base. The two parallel-line angles at the top copy the two base angles, and together with the top angle they make a straight line. That is why every triangle's angles add to ${M("180°")}.</p>
<p>Extend one side of a triangle past a corner and you get an <b>exterior angle</b>. It sits on a straight line with the interior angle beside it, so it equals ${M("180°")} minus that angle, which is the same as the <b>sum of the other two interior angles</b>. A triangle with angles ${M("40°")} and ${M("65°")} has an exterior angle of ${M("105°")} at the third corner, no subtraction needed.</p>
<p>Two shortcuts help: an isosceles triangle (two equal sides) has two equal base angles, and an equilateral triangle has three ${M("60°")} angles.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="Parallel lines l and m with a bent path from l to a point P between them and on to m. The first segment makes 27 degrees with l, the second makes 61 degrees with m. A dashed helper line through P is parallel to both."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="20" y1="30" x2="300" y2="30"/><line x1="20" y1="170" x2="300" y2="170"/><polyline points="62.6,30 200,100 161.2,170" stroke-linejoin="round"/><line x1="60" y1="100" x2="300" y2="100" stroke-dasharray="5 5" stroke-width="1.4"/></g><circle cx="200" cy="100" r="3.5" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="88" y="46">27°</text><text x="174" y="162">61°</text><text x="207" y="96">P</text><text x="168" y="96">?</text><text x="290" y="24" font-size="12">ℓ</text><text x="290" y="164" font-size="12">m</text><text x="232" y="94" font-size="10">helper line</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">The zigzag from the worked example below. The dashed helper line through P is parallel to ℓ and m.</figcaption></figure>
<p><b>A parallel line inside a triangle makes a smaller copy.</b> If segment DE cuts across triangle ABC parallel to its base BC (D on AB, E on AC), the corresponding angles match, so the top triangle ADE is similar to the whole triangle ABC (angle-angle). Its sides are in proportion: <b>AD/AB = AE/AC = DE/BC</b>. Compare the top piece with the <i>whole</i> side, not with the leftover piece below it. The next chapter, on triangles, works through this in more detail.</p>`,
      worked: { title: "Worked example: the zigzag",
        stem: "Lines ℓ and m are parallel. A bent path runs from line ℓ to a point P between the lines and then on to line m. The first segment makes a 27° angle with ℓ and the second makes a 61° angle with m, both measured on the side facing P. What is the angle at P?",
        steps: [
          ["Add a helper line.", "Draw a third line through P, parallel to ℓ and m. It splits the angle at P into two parts."],
          ["Upper part.", "It forms alternate interior angles with the 27° angle, so it is 27°."],
          ["Lower part.", "Likewise, it matches the 61° angle."],
          ["Add.", "The angle at P is 27 + 61 = 88°. The rule: in a zigzag between parallel lines, the angle at the bend equals the two outer angles added."]] },
      labs: [ { type: "anglesum", title: "Why the angles add to 180°",
        intro: "Change ∠B and ∠C. The dashed line through A is parallel to BC, so it copies both base angles onto a straight line.",
        presets: [ ["55° and 63°", 55, 63], ["Square corner at B", 90, 40], ["Tall and thin", 80, 80] ] } ]
    },
    {
      id: "polygons", title: "Angles in polygons",
      short: "Interior sum (n − 2) × 180°. Exterior sum always 360°.",
      body: `<p>Pick one corner of a polygon and draw lines to every other corner. A polygon with ${M("n")} sides splits into ${M("n − 2")} triangles, so its interior angles add to ${M("(n − 2) × 180°")}. A pentagon has ${M("3 × 180 = 540°")} inside.</p>
<p>Now walk around the outside of any polygon. At each corner you turn by the exterior angle, and after one lap you've turned exactly once: ${M("360°")}, whatever the number of sides. In a regular polygon (all sides and angles equal) each exterior angle is ${M("360 / n")}. A regular decagon has exterior angles of ${M("36°")} and interior angles of ${M("180 − 36 = 144°")}.</p>`,
      worked: { title: "Worked example: count the sides",
        stem: "Each interior angle of a regular polygon is 162°. How many sides does it have?",
        steps: [
          ["Find the exterior angle.", "180 − 162 = 18°."],
          ["Exterior angles add to 360°.", "360 ÷ 18 = 20."],
          ["Answer.", "20 sides."]] }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Angle chains, algebra in the angles, extra lines and figures not drawn to scale.",
      body: `<p>Single-rule questions are easy points. Harder ones stack the rules:</p>
<ul><li><b>Angle chains.</b> The angle you want is two or three steps from the one you're given: a vertical angle, then a parallel-line copy, then a triangle sum. Write each angle you find <i>on the figure</i> as you go.</li>
<li><b>Algebra in every angle.</b> Two expressions in x, linked by \"equal\" or \"add to 180\". Decide which before writing anything, then check that your x gives sensible angles (no negative or zero angles).</li>
<li><b>Answering the wrong angle.</b> You solve for x = 25, but the question wants the angle, ${M("(4x + 10)° = 110°")}, or the angle beside it.</li>
<li><b>Hidden helper lines.</b> Zigzags and bent shapes need a parallel line you draw yourself, as in the worked example.</li>
<li><b>Words instead of a figure.</b> Sketch it. A 10-second drawing prevents most mistakes.</li></ul>
<p><b>Slips to watch for.</b></p><ul>
<li><b>Equal or adding to 180?</b> Before you write an equation, look at the two angles. If one is acute and the other obtuse, they can't be equal, so they add to 180°.</li>
<li><b>Copying across transversals.</b> Copy angles only along the same transversal. If t and s both cross ℓ ∥ m, a 40° angle where t meets ℓ tells you the angles where t meets m, but nothing about where s meets m.</li>
<li><b>Exterior angle vs its neighbor.</b> A triangle's exterior angle equals the two far interior angles added, not the interior angle right next to it.</li>
<li><b>Top piece over whole side.</b> With DE ∥ BC inside triangle ABC, DE/BC = AD/AB. Using the strip below (AD/DB) makes DE too long.</li>
<li><b>Parallel by eye.</b> No ∥ symbol, no arrow marks, no words saying so? Then the copying rules are off.</li>
<li><b>The answer is not x.</b> If x = 14 and the angle is (5x − 8)°, the answer is 62.</li></ul>`,
      worked: { title: "Worked example: a parallel segment inside a triangle",
        stem: "In triangle ABC, point D is on AB and point E is on AC, with DE parallel to BC. If AD = 3, DB = 9 and BC = 28, how long is DE?",
        steps: [
          ["Spot the similar triangles.", "DE ∥ BC, so the corresponding angles at D and B match, and so do those at E and C. Triangle ADE is a scaled-down copy of triangle ABC."],
          ["Build the whole side.", "AB = AD + DB = 3 + 9 = 12."],
          ["Write the proportion with whole sides.", "DE/BC = AD/AB → DE/28 = 3/12."],
          ["Solve and check.", "DE = 28 × 3/12 = 7. Using the pieces 3/9 instead would give DE ≈ 9.33. That can't be right: D is only 3/12 = 1/4 of the way down side AB, so DE must be 1/4 of the base."]] }
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Sketch, label, then write one equation. Plug x back in to check.",
      body: `<p>Most angle questions should take 30 to 60 seconds. The steady routine is: label every known angle on the figure, find the rule that links the known angle to the unknown one, write one equation, solve, and reread the question.</p>
<p>A quick sense check catches most slips. Acute angles should look acute, an exterior angle must be bigger than either far interior angle, and every angle must be positive. Desmos is rarely needed here. The arithmetic is light, and the work is in seeing the relationship.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "Two lines intersect. One angle measures (4x + 10)° and the angle vertical to it measures 74°. What is the value of x?", num: 16,
      exp: "Vertical angles are equal: 4x + 10 = 74, so 4x = 64 and x = 16." },
    { lvl: "Easy", stem: "Two parallel lines are cut by a transversal. One of the angles formed measures 118°. Which could be the measure of a same-side interior angle paired with it?", choices: ["62°", "118°", "59°", "28°"], answer: 0,
      why: ["Same-side interior angles add to 180°: 180 − 118 = 62.", "Those angles aren't equal; they're supplementary.", "That's half of 118. The pair adds to 180°; it doesn't split the 118° angle.", "That's 118 − 90. Same-side interior angles add to 180°, not 90°."] },
    { lvl: "Medium", stem: "Two parallel lines are cut by a transversal. Same-side interior angles measure (3x + 20)° and 5x°. What is the value of x?", num: 20,
      exp: "They add to 180: 8x + 20 = 180, so x = 20." },
    { lvl: "Medium", stem: "What is the sum of the interior angles of a hexagon, in degrees?", num: 720,
      exp: "(6 − 2) × 180 = 720." },
    { lvl: "Medium", stem: "What is the measure of each exterior angle of a regular octagon?", choices: ["45°", "135°", "60°", "40°"], answer: 0,
      why: ["360 ÷ 8 = 45.", "That's each interior angle.", "That's for a regular hexagon.", "That's for a regular nonagon (9 sides)."] },
    { lvl: "Medium", stem: "Two parallel lines are cut by a transversal. Two alternate interior angles measure (3x + 15)° and (5x − 25)°. What is the measure, in degrees, of each obtuse angle formed by the transversal?", num: 105,
      exp: "Alternate interior angles are equal: 3x + 15 = 5x − 25, so x = 20 and each of those angles is 75°. The obtuse angles are 180 − 75 = 105°." },
    { lvl: "Medium", stem: "Lines p and q are parallel. A path goes from line p to a point K between the two lines, then on to line q. The first segment makes a 33° angle with p, and the second makes a 44° angle with q, both measured on the side facing K. What is the measure, in degrees, of the angle at K?", num: 77,
      exp: "Draw a line through K parallel to p and q. It splits the angle at K into two alternate-interior copies, 33° and 44°, so the angle at K is 33 + 44 = 77°." },
    { lvl: "Medium", stem: "In triangle JKL, point M is on JK and point N is on JL, with MN parallel to KL. If m∠JMN = 58° and m∠KJL = 70°, what is m∠JLK, in degrees?", num: 52,
      exp: "MN ∥ KL, so ∠JKL corresponds to ∠JMN and is 58°. The angles of triangle JKL add to 180°: m∠JLK = 180 − 70 − 58 = 52°." },
    { lvl: "Medium", stem: "Lines a, b and c are parallel. Transversals t and s each cross all three lines, and t is not parallel to s. Where t crosses line a, the acute angle is 40°. Where s crosses line c, the obtuse angle is 125°. What is the measure, in degrees, of the acute angle where s crosses line a?", num: 55,
      exp: "Work along s only: its obtuse angle is 125°, so its acute angle is 180 − 125 = 55°, and that repeats at every parallel line s crosses. The 40° belongs to t and doesn't carry over to s." },
    { lvl: "Hard", stem: "In a regular polygon, each interior angle is 5 times as large as each exterior angle. How many sides does the polygon have?", num: 12,
      exp: "An interior and an exterior angle add to 180°, so e + 5e = 180 and e = 30°. Exterior angles add to 360°, so 360 ÷ 30 = 12." },
    { lvl: "Hard", stem: "In a triangle, two interior angles measure (2x)° and (x + 15)°. The exterior angle at the third vertex measures (4x − 20)°. What is the value of x?", num: 35,
      exp: "An exterior angle equals the two far interior angles: 2x + x + 15 = 4x − 20, so x = 35. Check: the angles are 70° and 50°, and the exterior angle is 120° = 70 + 50." },
    { lvl: "Hard", stem: "Two parallel lines are cut by a transversal that is not perpendicular to them. Which of the following pairs of angles must be equal in measure?<br>I. A pair of corresponding angles<br>II. A pair of same-side interior angles<br>III. A pair of alternate exterior angles", choices: ["I and III only", "I only", "I, II and III", "II only"], answer: 0,
      why: ["Corresponding and alternate exterior angles are copies of each other when the lines are parallel. Same-side interior angles add to 180° instead.", "This misses III: alternate exterior angles are also copies of each other.", "This includes II. Same-side interior angles are one small and one big, so they're equal only if the transversal is perpendicular, which the question rules out.", "This picks the one pair that is not equal. Same-side interior angles add to 180°."] }
  ],
  takeaway: "A full turn is 360°, a straight line 180°, and vertical angles match. Parallel lines give only two angle sizes that add to 180°, a triangle's angles add to 180° with each exterior angle equal to the two far ones, and polygons follow (n − 2) × 180° inside and 360° outside. Chain the rules one step at a time and label as you go."
};
