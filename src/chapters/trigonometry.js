// Chapter: Trigonometry, SOH-CAH-TOA (Math, Unit 4: Geometry and Trigonometry, chapter 5). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

const VALUES = `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Angle</th><th scope="col">sin</th><th scope="col">cos</th><th scope="col">tan</th></tr></thead>
<tbody><tr><th scope="row">30°</th><td>${M("1/2")}</td><td>${M("√3/2")}</td><td>${M("1/√3")}</td></tr>
<tr><th scope="row">45°</th><td>${M("√2/2")}</td><td>${M("√2/2")}</td><td>${M("1")}</td></tr>
<tr><th scope="row">60°</th><td>${M("√3/2")}</td><td>${M("1/2")}</td><td>${M("√3")}</td></tr></tbody></table></div>`;

module.exports = {
  h1: "Trigonometry: SOH-CAH-TOA",
  unit: "Math · Unit 4: Geometry and Trigonometry · Chapter 5",
  minutes: 22,
  lesson: "right-triangles-and-trigonometry",
  next: ["circles", "Circles, radians and circle equations"],
  intro: "Most SAT trigonometry stays inside right triangles. This chapter also introduces the unit circle and radians; the Circles chapter covers radians, arcs and sectors in more depth. You need to understand why the three ratios work, the habit of labeling sides from the angle you're using, a handful of exact values, and two facts that connect sine and cosine. This chapter covers each from zero.",
  inShort: [
    "sin = opposite / hypotenuse, cos = adjacent / hypotenuse, tan = opposite / adjacent (SOH-CAH-TOA).",
    "Label opposite and adjacent from the angle in the question; they swap for the other acute angle.",
    "The two acute angles add to 90°, so sin x° = cos(90 − x)°.",
    "Know sin and cos of 30°, 45° and 60° from the special triangles.",
    "sin²x + cos²x = 1, and tan x = sin x / cos x."
  ],
  keys: [
    { big: "SOH", t: "Sine", d: "Opposite over hypotenuse." },
    { big: "CAH", t: "Cosine", d: "Adjacent over hypotenuse." },
    { big: "TOA", t: "Tangent", d: "Opposite over adjacent." }
  ],
  sections: [
    {
      id: "why", title: "Why trigonometry works",
      short: "Every right triangle with the same acute angle has the same shape, so its side ratios are fixed.",
      body: `<p>Draw two right triangles that both have a ${M("35°")} angle. They might be different sizes, but they have the same three angles, so they are similar (the previous chapters showed why). Similar triangles keep the same side ratios. So in <i>every</i> right triangle with a 35° angle, the side across from that angle divided by the hypotenuse is the same number, about 0.574.</p>
<p>That fixed number has a name: the <b>sine</b> of 35°. Cosine and tangent are the other two ratios. Trigonometry is just a way to name these ratios so you can go from an angle to a side, or from two sides to an angle, without measuring anything.</p>
<p>On the SAT, trig questions are usually short. The challenge is setting up the right ratio, which comes down to labeling the sides correctly.</p>`
    },
    {
      id: "ratios", title: "The three ratios",
      short: "Stand at the angle. The side across from you is opposite; the leg touching you is adjacent.",
      body: `<p>Imagine standing at one acute angle of a right triangle. The side across the triangle from you is the <b>opposite</b> side. The leg that touches your corner is the <b>adjacent</b> side. The longest side, across from the right angle, is always the <b>hypotenuse</b>. Then:</p>
<ul><li><b>SOH:</b> ${M("sin = opposite / hypotenuse")}</li><li><b>CAH:</b> ${M("cos = adjacent / hypotenuse")}</li><li><b>TOA:</b> ${M("tan = opposite / adjacent")}</li></ul>
<p>Take a right triangle with legs 33 and 56 and hypotenuse 65. For angle ${M("K")}, across from the side of length 33: ${M("sin K = 33/65")}, ${M("cos K = 56/65")} and ${M("tan K = 33/56")}. For the other acute angle, opposite and adjacent swap, so its sine is ${M("56/65")}.</p>
<p>Because the hypotenuse is the longest side, sine and cosine of an acute angle are always between 0 and 1. Tangent can be any positive number.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 200" width="320" style="max-width:100%;height:auto" role="img" aria-label="A right triangle with angle K at the bottom left. The side across from K is labeled opposite, 33. The leg touching K is adjacent, 56. The longest side is the hypotenuse, 65."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="40,170 264,170 264,38"/><polyline points="252,170 252,158 264,158" stroke-width="1.5"/><path d="M 74,170 A 34 34 0 0 0 69.3,152.7" stroke-width="1.5"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="24" y="182">K</text><text x="82" y="164" font-size="11">angle K</text><text x="120" y="190">adjacent = 56</text><text x="270" y="108">opposite</text><text x="270" y="123">= 33</text><text x="92.0" y="92.0" transform="rotate(-30.5 92.0 92.0)">hypotenuse = 65</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Stand at angle K: the side across from you is opposite, the leg touching you is adjacent. sin K = 33/65, cos K = 56/65, tan K = 33/56.</figcaption></figure>`,
      trap: { title: "Trap: labeling from the wrong angle", html: `<p>\"Opposite\" depends on which angle you're standing at. <span class="ch-no">Wrong:</span> using the same opposite side for both acute angles. The hypotenuse is the only side that never changes.</p>` },
      labs: [ { type: "explore", title: "Switch corners",
        intro: "Pick a triangle, then stand at angle A or angle B. Watch opposite and adjacent trade places while the hypotenuse stays put.",
        presets: [ ["12-35-37", { t: 0 }], ["48-55-73", { t: 1 }], ["65-72-97", { t: 2 }], ["39-80-89", { t: 3 }] ], init: { t: 0 },
        toggles: [ { k: "fb", label: "Move to angle B", v: false } ],
        calc: "const TT=[[35,12,37],[55,48,73],[72,65,97],[80,39,89]][t]; const p=TT[0],q=TT[1],r=TT[2]; const sc=Math.min(180/p,160/q); const Ax=110+p*sc, By=200-q*sc; const o=fb?p:q, a=fb?q:p; const ph=Math.atan(q/p)*180/Math.PI; return {p,q,r,sc,Ax,By,o,a,ph,ang:fb?'B':'A'};",
        read: [ ["k1", "sin ${ang} = ${o}/${r}"], ["k2", "cos ${ang} = ${a}/${r}"], ["k3", "tan ${ang} = ${o}/${a}"] ],
        note: "From angle ${ang}, the opposite side is ${o} and the adjacent side is ${a}. Switch corners and sine and cosine swap: sin A = cos B = ${q}/${r}.",
        svg: { w: 320, h: 230, alt: "Right triangle with the opposite and adjacent sides marked from the chosen angle", t: "${G([[110,200],[Ax,200],[110,By]],'ch-tri')}${R(110,188,12,12,'ch-aux')}${L(110,200,110,By,fb?'ch-hi2':'ch-hi')}${L(110,200,Ax,200,fb?'ch-hi':'ch-hi2')}${fb?A(110,By,24,270,360-ph,'ch-hia'):A(Ax,200,24,180-ph,180,'ch-hia')}${T(Ax+6,216,'A','k0','start')}${T(104,By-6,'B','k0','end')}${T(104,216,'C','k0','end')}${T(102,(200+By)/2+4,(fb?'adjacent ':'opposite ')+q,fb?'k2':'k1','end')}${T((110+Ax)/2,218,(fb?'opposite ':'adjacent ')+p,fb?'k1':'k2','middle')}${T((110+Ax)/2+8,(200+By)/2-6,'hyp '+r,'k0','start')}" } } ]
    },
    {
      id: "sides", title: "Finding missing sides",
      short: "Pick the ratio that uses the side you know and the side you want.",
      body: `<p>Write down the angle, the side you know and the side you want. Name each as opposite, adjacent or hypotenuse. The pair tells you the ratio: opposite and hypotenuse means sine, adjacent and hypotenuse means cosine, opposite and adjacent means tangent.</p>
<p>Hypotenuse 26 and an angle of 30°: the side opposite is ${M("26 · sin 30° = 26 · ½ = 13")}. If the unknown is on the bottom of the fraction, as in ${M("cos 40° = 9 / x")}, solve with ${M("x = 9 / cos 40°")}.</p>
<p>Often you're given a ratio instead of an angle. If ${M("cos A = 12/13")}, picture a triangle with adjacent side 12 and hypotenuse 13. The opposite side is ${M("√(169 − 144) = 5")}, so ${M("sin A = 5/13")} and ${M("tan A = 5/12")}. The real triangle may be bigger, but the ratios are the same.</p>`,
      lab: { type: "steps", title: "Missing side walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "From cosine", steps: [
            ["Right angle at C, AC = 24, cos A = 0.6", "AC is adjacent to A, so 24 / AB = 0.6."],
            ["AB = 24 / 0.6 = 40", "Now find BC with Pythagoras."],
            ["BC = √(1600 − 576) = 32", "Check: sin A = 32/40 = 0.8."]] },
          { name: "From tangent", steps: [
            ["tan B = 20/99", "Opposite 20, adjacent 99."],
            ["Hypotenuse = √(400 + 9801) = 101", "So cos B = 99/101."]] },
          { name: "From an angle, in context", steps: [
            ["A kite string is 50 m long and makes a 40° angle with the ground.", "Height is opposite the angle; the string is the hypotenuse."],
            ["height = 50 · sin 40°", "Sine pairs opposite with hypotenuse."],
            ["≈ 50 × 0.643 ≈ 32.1 m", "Desmos in degree mode does the sine."]] }
        ] },
      labs: [ { type: "explore", title: "Multiply or divide?",
        intro: "Choose what you know and what you want. If x lands on top of the fraction you multiply; if it lands on the bottom you divide.",
        params: [ { k: "th", label: "Angle", min: 10, max: 80, v: 52, unit: "°" }, { k: "g", label: "Known side", min: 2, max: 30, v: 7 } ],
        presets: [ ["Opposite known, hypotenuse wanted", { m: 2 }], ["Adjacent known, opposite wanted", { m: 1 }], ["Hypotenuse known, opposite wanted", { m: 0 }], ["Opposite known, adjacent wanted", { m: 3 }] ], init: { m: 2 },
        toggles: [ { k: "rad", label: "What a calculator set to radians would say", v: false } ],
        calc: "const s=sind(th),c=cosd(th),tn=tand(th); let h,o,a,eq,x,w; if(m===0){h=g;o=g*s;a=g*c;x=o;w=g*sin(th);eq='sin '+th+'° = x/'+g+', so x = '+g+' · sin '+th+'°';} else if(m===1){a=g;o=g*tn;h=g/c;x=o;w=g*tan(th);eq='tan '+th+'° = x/'+g+', so x = '+g+' · tan '+th+'°';} else if(m===2){o=g;h=g/s;a=g/tn;x=h;w=g/sin(th);eq='sin '+th+'° = '+g+'/x, so x = '+g+' ÷ sin '+th+'°';} else {o=g;a=g/tn;h=g/s;x=a;w=g/tan(th);eq='tan '+th+'° = '+g+'/x, so x = '+g+' ÷ tan '+th+'°';} const sc=Math.min(200/a,160/o); const Cx=50+a*sc, By=200-o*sc; const KS=['h','a','o','o'][m], US=['o','o','h','a'][m]; const cl=z=>z===KS?'ch-hi2':z===US?'ch-hi':'ch-tri'; const lb=(z,v)=>z===KS?String(g):z===US?'x':fmt(v); return {h,o,a,x,w,eq,sc,Cx,By,cl,lb,mul:m<2};",
        read: [ ["k1", "x ≈ ${fmt(x)}"], ["k2", "known side = ${g}"] ],
        note: "${eq} ≈ <b>${fmt(x)}</b>. ${mul?'x was on top, so you multiply.':'x was on the bottom, so you divide.'}${rad?' <span class=ch-no>In radian mode Desmos would read '+th+' as radians and give '+fmt(w)+'.</span> Check the wrench menu before you type sin.':''}",
        svg: { w: 320, h: 230, alt: "Right triangle with the known side and the unknown side x marked", t: "${G([[50,200],[Cx,200],[Cx,By]],'ch-tri')}${L(50,200,Cx,200,cl('a'))}${L(Cx,200,Cx,By,cl('o'))}${L(50,200,Cx,By,cl('h'))}${R(Cx-12,188,12,12,'ch-aux')}${A(50,200,26,0,th,'ch-hia')}${T(80,194,th+'°','k1','start')}${T((50+Cx)/2,218,lb('a',a),'k0','middle')}${T(Cx+6,(200+By)/2,lb('o',o),'k0','start')}${T((50+Cx)/2-8,(200+By)/2-8,lb('h',h),'k0','end')}" } } ]
    },
    {
      id: "exact", title: "Exact values and the big identity",
      short: "The special triangles give exact sines and cosines. sin² + cos² = 1 always.",
      body: `${VALUES}<p>You don't have to memorize this table. Read it off the special triangles: in a 30-60-90 triangle with sides 1, ${M("√3")} and 2, the side opposite 30° is 1, so ${M("sin 30° = 1/2")}. In a 45-45-90 with legs 1 and hypotenuse ${M("√2")}, ${M("sin 45° = 1/√2 = √2/2")}.</p>
<p><b>Pythagoras in disguise.</b> For any angle, ${M("(sin x)² + (cos x)² = 1")}. Divide ${M("a² + b² = c²")} by ${M("c²")} and that's what you get. So if you know one of sine and cosine, you know the other. Also ${M("tan x = sin x / cos x")}.</p>`,
      worked: { title: "Worked example: exact values from a special triangle",
        stem: "A ramp makes a 30° angle with the ground and rises 4 feet. How long is the ramp, and how far along the ground does it run?",
        steps: [
          ["Label from the 30° angle.", "The rise (4) is opposite the 30° angle. The ramp is the hypotenuse; the ground run is adjacent."],
          ["Use sine for the ramp.", "sin 30° = 4/ramp. Since sin 30° = 1/2, the ramp is 8 feet."],
          ["Use the 30-60-90 pattern for the run.", "Sides are x, x√3, 2x with x = 4, so the run is 4√3 ≈ 6.93 feet."],
          ["Check.", "4² + (4√3)² = 16 + 48 = 64 = 8². ✓ Keep 4√3 exact if the choices use radicals."]] }
    },
    {
      id: "cofunction", title: "Sine and cosine of complementary angles",
      short: "sin x° = cos(90 − x)°. The SAT loves to test this.",
      body: `<p>The two acute angles of a right triangle add to 90°, and the side opposite one is adjacent to the other. So the sine of one angle is the cosine of the other: ${M("sin 25° = cos 65°")}. In general, ${M("sin x° = cos(90 − x)°")}.</p>
<p>Questions phrase this in many ways: \"sin(x°) = cos(y°); what is x + y?\" (answer 90, if both are acute), or \"in right triangle ABC, sin A = k; what is cos B?\" (answer k).</p>
<p><b>How the SAT disguises it.</b> The angle expressions get algebra inside them, but the rule doesn't change: if a sine equals a cosine (both angles acute), the two angles add to 90.</p>
<ul><li><b>Algebra inside.</b> sin(2k + 20)° = cos(k + 10)°: add them, 3k + 30 = 90, so k = 20. Setting the two angles <i>equal</i> is the trap.</li>
<li><b>A difference that equals 0.</b> sin 17° − cos 73° = 0, because 17 + 73 = 90 makes the two values identical.</li>
<li><b>In a triangle.</b> In right triangle ABC with the right angle at C, sin A = cos B and cos A = sin B, always.</li>
<li><b>Tangents flip.</b> tan B = 1 / tan A, because opposite and adjacent swap. If tan A = 5/12, tan B = 12/5.</li></ul>`,
      worked: { title: "Worked example: complementary angles",
        stem: "In right triangle ABC with right angle C, sin A = 0.42. What is cos B?",
        steps: [
          ["A and B add to 90°.", "So they are complementary."],
          ["The side opposite A is adjacent to B.", "sin A and cos B use the same two sides."],
          ["Answer.", "cos B = 0.42."]] },
      labs: [ { type: "explore", title: "The complementary mirror",
        intro: "Slide the angle. The side across from x° is the side next to the other angle, so the two readouts always match.",
        params: [ { k: "x", label: "Angle x", min: 5, max: 85, v: 25, unit: "°" } ],
        presets: [ ["20 and 70", { x: 20 }], ["36 and 54", { x: 36 }], ["45 and 45", { x: 45 }], ["80 and 10", { x: 80 }] ],
        calc: "const y=90-x; const a=200*cosd(x), o=200*sind(x); const sc=Math.min(1,190/o); const Cx=50+a*sc, By=230-o*sc; return {y,Cx,By};",
        read: [ ["k1", "sin ${x}° ≈ ${fmt(sind(x),3)}"], ["k1", "cos ${y}° ≈ ${fmt(cosd(y),3)}"], ["k2", "cos ${x}° = sin ${y}° ≈ ${fmt(cosd(x),3)}"] ],
        note: "The highlighted side is opposite the ${x}° angle and adjacent to the ${y}° angle. So sin ${x}° = cos ${y}°, and ${x} + ${y} = 90.",
        svg: { w: 320, h: 262, alt: "Right triangle with complementary angles and the shared side highlighted", t: "${G([[50,230],[Cx,230],[Cx,By]],'ch-tri')}${L(Cx,230,Cx,By,'ch-hi')}${R(Cx-12,218,12,12,'ch-aux')}${A(50,230,28,0,x,'ch-hia')}${A(Cx,By,24,180+x,270,'ch-a1')}${T(84,224,x+'°','k1','start')}${T(Cx-6,By+40,y+'°','k2','end')}${T(50,250,'Highlighted: opposite '+x+'°, adjacent to '+y+'°','k1','start')}" } },
        { type: "choices", title: "Spot the disguise",
        intro: "Each one is the complementary rule in disguise. Tap every answer to see why the others fail.",
        sets: [
          { name: "Algebra inside", stem: `<p>If sin(3n + 4)° = cos(n + 6)° and both angles are acute, what is n?</p>`,
            choices: [["20", true, "Add the angles: 4n + 10 = 90, so n = 20. Check: 64° and 26° add to 90°."], ["1", false, "That sets the angles equal (3n + 4 = n + 6). Sine equals cosine when the angles add to 90, not when they match."], ["42.5", false, "That uses 180 instead of 90: 4n + 10 = 180 gives n = 42.5."], ["21", false, "Close, but 4n + 10 = 90 gives 4n = 80, not 84."]] },
          { name: "A ratio", stem: `<p>What is the value of cos 27° / sin 63°?</p>`,
            choices: [["1", true, "27 + 63 = 90, so cos 27° = sin 63°. Same number over itself."], ["27/63", false, "Trig values aren't proportional to the angles. You can't cancel degrees."], ["0", false, "That would need the top to be 0, and cos 27° isn't."], ["It can't be found without a calculator", false, "No calculator needed: the two values are identical because the angles are complementary."]] },
          { name: "Inside a triangle", stem: `<p>In right triangle JKL, angle L is the right angle and tan J = 11/60. What is tan K?</p>`,
            choices: [["60/11", true, "From K, opposite and adjacent swap, so the tangent flips."], ["11/60", false, "That's tan J. The tangents of complementary angles are reciprocals, not equal."], ["11/61", false, "That's sin J (the hypotenuse is √(121 + 3,600) = 61)."], ["60/61", false, "That's cos J, which equals sin K, not tan K."]] }
        ] }
      ]
    },
    {
      id: "circle", title: "Beyond the triangle: the unit circle and radians",
      short: "Put the triangle inside a circle of radius 1 and sine and cosine become coordinates. That lets angles go past 90°.",
      body: `<p>Draw a circle of radius 1 centered at the origin. Start at (1, 0) and turn counterclockwise by an angle θ. The point you land on is <b>(cos θ, sin θ)</b>. For an acute angle this is the same triangle as before: the hypotenuse is the radius 1, so the horizontal leg is cos θ and the vertical leg is sin θ.</p>
<p>The circle explains three things the SAT occasionally asks:</p>
<ul><li><b>Signs.</b> Past 90° the point moves left, so cosine turns negative. Past 180° it moves below the axis, so sine turns negative too.</li>
<li><b>Mirror angles.</b> 150° sits level with 30°, so sin 150° = sin 30° = 1/2, while cos 150° = −cos 30°.</li>
<li><b>sin²θ + cos²θ = 1</b> is just the distance from the origin: the point is always 1 away.</li></ul>
<p><b>The four axis points.</b> At 0° the point is (1, 0), at 90° it is (0, 1), at 180° it is (−1, 0), and at 270° it is (0, −1); 360° brings you back to (1, 0). Read sine and cosine straight off: sin 90° = 1, cos 180° = −1, sin 270° = −1. Since tan θ = sin θ / cos θ, the tangent is 0 at 0° and 180°, and it is <b>undefined</b> at 90° and 270°, where the cosine is 0.</p>
<p><b>Radians.</b> A radian measures an angle by arc length on a radius-1 circle. Half a turn is π radians, so <b>π radians = 180°</b>. To convert degrees to radians multiply by π/180; to go back multiply by 180/π. The common ones: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2.</p>
<p><b>Arcs and sectors in radians.</b> With the angle θ in radians, arc length is s = rθ and sector area is ½r²θ. Using degrees in these formulas is a classic mistake; the circles chapter walks through both.</p>`,
      lab: { type: "explore", title: "Walk around the unit circle",
        intro: "Turn the angle. The point's x-coordinate is the cosine and its y-coordinate is the sine.",
        params: [ { k: "th", label: "Angle θ", min: 0, max: 360, step: 15, v: 30, unit: "°" } ],
        presets: [ ["30°", { th: 30 }], ["45°", { th: 45 }], ["120°", { th: 120 }], ["210°", { th: 210 }], ["300°", { th: 300 }] ],
        calc: "const c=cosd(th), s=sind(th); const cx=160,cy=135,Rr=95; const Px=cx+Rr*c, Py=cy-Rr*s; const parts=fr(th/180).split('/'); let rs; if(th===0) rs='0'; else { rs=(parts[0]==='1'?'':parts[0])+'π'; if(parts[1]) rs+='/'+parts[1]; } const qd=th%90===0?'on an axis':th<90?'quadrant I: both positive':th<180?'quadrant II: cosine negative':th<270?'quadrant III: both negative':'quadrant IV: sine negative'; return {c,s,cx,cy,Rr,Px,Py,rs,qd};",
        read: [ ["k1", "cos θ ≈ ${fmt(c,3)}"], ["k2", "sin θ ≈ ${fmt(s,3)}"], ["k0", "θ = ${rs} rad"] ],
        note: "${th}° = ${rs} radians, ${qd}. Check: ${fmt(c,3)}² + ${fmt(s,3)}² = 1.",
        svg: { w: 320, h: 270, alt: "Unit circle with a point at the chosen angle and its cosine and sine marked", t: "${O(cx,cy,Rr,'ch-ghost')}${L(cx-115,cy,cx+115,cy,'ch-aux')}${L(cx,cy-115,cx,cy+115,'ch-aux')}${th>0?A(cx,cy,22,0,th,'ch-hia'):''}${L(cx,cy,Px,Py,'ch-tri')}${L(cx,cy,Px,cy,'ch-hi')}${L(Px,cy,Px,Py,'ch-hi2')}${O(Px,Py,5,'ch-dot')}${T(Px+(c>=0?8:-8),Py+(s>=0?-8:16),'('+fmt(c,2)+', '+fmt(s,2)+')','k0',c>=0?'start':'end')}${T(cx+118,cy+4,'x','k2','start')}${T(cx+4,cy-118,'y','k2','start')}" } }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Similar triangles, ratios with no angle, and trig hidden in word problems.",
      body: `<ul><li><b>Trig with similar triangles.</b> Two similar right triangles share the same sine, cosine and tangent for matching angles. If the small one has ${M("tan = 3/4")}, so does the big one.</li>
<li><b>A ratio but no triangle.</b> Build one: ${M("sin x = 7/25")} means opposite 7, hypotenuse 25, and the adjacent side is 24.</li>
<li><b>Word problems.</b> Angle of elevation (looking up from the ground), ramps, ladders, shadows. Sketch the triangle and mark the right angle and the given angle first.</li>
<li><b>Answers left exact.</b> Choices like ${M("10√3")} mean the angle is 30°, 45° or 60° and you should use exact values, not decimals.</li>
<li><b>The identity.</b> Expressions like ${M("(sin x)² + (cos x)²")} or ${M("1 − (cos x)²")} simplify to 1 and ${M("(sin x)²")}.</li></ul>
<p><b>Slips to check before you answer.</b></p>
<ul><li><b>Sine next to cosine.</b> If two different angles appear, add them first. A total of 90 means the sine of one equals the cosine of the other.</li>
<li><b>The hypotenuse as the unknown.</b> It lands in the denominator, so you divide: if sin 52° = 7/x, then x = 7 ÷ sin 52°, about 8.9. Multiplying gives about 5.5, shorter than the leg, which is impossible.</li>
<li><b>sin⁻¹ is not 1/sin.</b> sin⁻¹(0.5) is an angle, 30°. 1 ÷ sin 30° is the number 2.</li>
<li><b>A new angle, new labels.</b> When the question moves from angle A to angle B, opposite and adjacent trade places; only the hypotenuse stays.</li>
<li><b>Calculator units.</b> With the calculator set to radians, sin 30 comes out negative, near −1, instead of 0.5. Check the setting whenever a question uses degrees.</li>
<li><b>Find the right-angle mark.</b> The hypotenuse is the side across from it, even when another side looks longer in a rough sketch.</li></ul>`,
      worked: { title: "Worked example: the scale cancels",
        stem: "Right triangles ABC and DEF are similar, with right angles at C and F, and angle A corresponds to angle D. In triangle ABC, BC = 9 and AB = 15. If DF = 36, what is tan D?",
        steps: [
          ["Finish the small triangle.", "9 and 15 are 3 × 3 and 3 × 5, so this is 3-4-5 times 3: AC = 12."],
          ["Find the ratio in the small triangle.", "From A, BC is opposite and AC is adjacent: tan A = 9/12 = 3/4."],
          ["Carry it across.", "Matching angles of similar triangles have the same trig ratios, so tan D = 3/4."],
          ["Check with the big triangle.", "DF matches AC, so the scale is 36/12 = 3 and EF = 27. tan D = 27/36 = 3/4. ✓ The 36 was never needed."]] }
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Label, pick the ratio, solve. Check that Desmos is in degree mode.",
      body: `<p>A typical trig question takes 30 to 60 seconds: sketch, label O, A and H from the given angle, pick the ratio, and solve one small equation.</p>
<p>Desmos knows sine, cosine and tangent. Before using it, open the settings (the wrench) and make sure it is in <b>degrees</b> if the question uses degrees; radian mode gives very different numbers. It also has inverse functions: ${M("sin⁻¹(0.5)")} in degree mode returns 30, which finds an angle from a ratio.</p>
<p>Sense check: in a right triangle, the side across from the larger acute angle is the longer leg. A sine or cosine bigger than 1 means you divided the wrong way.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A right triangle has legs 20 and 21 and hypotenuse 29. Angle P is across from the side of length 20. What is sin P?", choices: ["20/29", "21/29", "20/21", "29/20"], answer: 0,
      why: ["Opposite over hypotenuse.", "That's cos P.", "That's tan P.", "That's hypotenuse over opposite, upside down."] },
    { lvl: "Easy", stem: "If sin(x°) = cos(25°) and 0 < x < 90, what is the value of x?", num: 65,
      exp: "sin x° = cos(90 − x)°, so 90 − x = 25 and x = 65." },
    { lvl: "Medium", stem: "In a right triangle, tan B = 28/45. What is cos B?", choices: ["45/53", "28/53", "45/28", "28/45"], answer: 0,
      why: ["Hypotenuse √(784 + 2025) = 53, and cos is adjacent/hypotenuse.", "That's sin B.", "That's adjacent over opposite.", "That's tan B."] },
    { lvl: "Medium", stem: "A right triangle has a hypotenuse of 30 and one angle of 30°. What is the length of the side opposite the 30° angle?", num: 15,
      exp: "sin 30° = ½, so the side is 30 × ½ = 15." },
    { lvl: "Medium", stem: "In right triangle RST, angle T is the right angle and sin R = 0.28. What is cos S?", num: 0.28,
      exp: "R and S are complementary, so cos S = sin R = 0.28." },
    { lvl: "Medium", stem: "A straight support wire is 20 feet long. It runs from the top of a vertical pole to the ground and makes a 60° angle with the ground. How tall is the pole?", choices: ["10√3 feet", "10 feet", "20√3 feet", "10√2 feet"], answer: 0,
      why: ["The pole is opposite the 60° angle: 20 · sin 60° = 20 · √3/2 = 10√3.", "That's 20 · cos 60°, the distance along the ground.", "That multiplies 20 by √3 without the ½.", "That uses the 45° value √2/2."] },
    { lvl: "Medium", stem: "What is the value of cos 58° − sin 32°?", choices: ["0", "1", "26", "cos 26°"], answer: 0,
      why: ["58 + 32 = 90, so cos 58° = sin 32°, and a number minus itself is 0.", "That's the value of the ratio cos 58° ÷ sin 32°, not the difference.", "That subtracts the angle measures, 58 − 32. Trig values don't subtract like that.", "That subtracts inside the function, as if cos 58° − sin 32° were cos(58° − 32°)."] },
    { lvl: "Medium", stem: "An angle θ satisfies 90° < θ < 180°. Which statement about θ must be true?", choices: ["sin θ > 0 and cos θ < 0", "sin θ < 0 and cos θ > 0", "sin θ > 0 and cos θ > 0", "sin θ < 0 and cos θ < 0"], answer: 0,
      why: ["Between 90° and 180° the point on the unit circle is left of the y-axis (cosine negative) and above the x-axis (sine positive).", "That describes angles between 270° and 360°.", "That describes angles between 0° and 90°.", "That describes angles between 180° and 270°."] },
    { lvl: "Medium", stem: "If cos(3w + 8)° = sin(5w − 14)° and both angles are acute, what is the value of w?", num: 12,
      exp: "A cosine of one acute angle equals the sine of another when the angles add to 90: (3w + 8) + (5w − 14) = 90, so 8w − 6 = 90 and w = 12. Check: 44° and 46° add to 90°." },
    { lvl: "Hard", stem: "In right triangle ABC, angle C is the right angle, AC = 16 and cos A = 0.8. What is the length of BC?", num: 12,
      exp: "cos A = AC/AB, so AB = 16/0.8 = 20. Then BC = √(20² − 16²) = 12." },
    { lvl: "Hard", stem: "For an acute angle x, sin x = 0.6. What is the value of tan x?", num: 0.75,
      exp: "cos x = √(1 − 0.36) = √0.64 = 0.8, so tan x = 0.6 / 0.8 = 0.75. (It's a 3-4-5 triangle.)" },
    { lvl: "Hard", stem: "Right triangles PQR and XYZ are similar, with right angles at R and Z, and angle P corresponds to angle X. In triangle PQR, PR = 40 and QR = 9. If XZ = 120, what is sin X?", choices: ["40/41", "9/40", "9/41", "27/41"], answer: 2,
      why: ["That's cos X: adjacent over hypotenuse.", "That's tan X: opposite over adjacent.", "PQ = √(1,600 + 81) = 41, so sin P = 9/41, and the similar angle X has the same sine.", "That scales only the top. The ratio stays the same in the bigger triangle."] }
  ],
  takeaway: "Trig ratios are fixed because right triangles with the same angle are similar. Label sides from the angle in the question, use SOH-CAH-TOA, and pick the ratio that links what you know to what you want. Remember sin x° = cos(90 − x)°, sin² + cos² = 1, and the exact values from the special triangles."
};
