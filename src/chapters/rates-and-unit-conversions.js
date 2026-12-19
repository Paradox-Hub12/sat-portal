// Chapter: Rates and unit conversions (Math, Unit 3: Problem-Solving and Data Analysis, chapter 2). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Rates and unit conversions",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 2",
  minutes: 22,
  lesson: "ratios-rates-and-units",
  next: ["percent-change", "Percentages and percent change"],
  intro: "A rate is a ratio with units, like miles per hour or dollars per pound. Converting units is just multiplying by fractions equal to 1. This chapter builds one method that handles any conversion, then uses it on the rate questions the SAT likes most: travel, work, density, and \"which is the better deal\".",
  inShort: [
    "A unit rate is an amount per 1: divide the total by the count.",
    "Convert by multiplying by fractions like (60 min / 1 h), arranged so the unwanted units cancel.",
    "Square and cubic units convert with the factor squared or cubed: 1 yd² = 9 ft².",
    "Amount = rate × time, for travel and for work. Things working together add their rates.",
    "Average speed is total distance ÷ total time, not the average of the speeds."
  ],
  keys: [
    { big: "per = ÷", t: "Unit rate", d: "$9 for 12 pens is $0.75 per pen." },
    { big: "× (60 / 1)", t: "Conversion factor", d: "Units cancel like numbers." },
    { big: "3² = 9", t: "Square units", d: "1 yard = 3 feet, so 1 yd² = 9 ft²." }
  ],
  sections: [
    {
      id: "why", title: "What a rate is",
      short: "A rate compares two different kinds of quantity. The word \"per\" means \"for each one\".",
      body: `<p>A ratio usually compares things of the same kind, like boys to girls. A <b>rate</b> compares two <i>different</i> kinds of quantity: miles and hours, dollars and pounds, heartbeats and minutes. The word \"per\" is the signal, and it means \"for each one\". 60 miles per hour is 60 miles for each hour.</p>
<p>Because a rate has two units, you can read it either way up. 60 miles per hour is also ${M("1/60")} hour per mile (one minute per mile). Which way you need depends on what the question asks for, and the units will tell you, as you'll see below.</p>`
    },
    {
      id: "rates", title: "Unit rates",
      short: "Divide to get an amount per 1 unit, then multiply to scale up.",
      body: `<p>A <b>unit rate</b> is the amount for exactly one unit. If 12 pens cost $9, one pen costs ${M("9 ÷ 12 = $0.75")}. A car that goes 28 miles per gallon needs ${M("210 ÷ 28 = 7.5")} gallons for 210 miles.</p>
<p>Unit rates make comparisons easy. Which is cheaper: 18 ounces of cereal for $4.50 or 24 ounces for $5.76? Per ounce, the first is ${M("4.50 ÷ 18 = $0.25")} and the second is ${M("5.76 ÷ 24 = $0.24")}, so the bigger box is the better deal.</p>
<p>The units tell you whether to multiply or divide. Write them on the numbers: ${M("210 miles ÷ 28 miles/gallon")} leaves gallons, which is what you wanted.</p>
<p><b>Word order matters.</b> Cost per kilogram is dollars ÷ kilograms. Kilograms per dollar is the reverse, and it tells you how much one dollar buys. Decide which one the question wants before you divide.</p>
<p><b>Fractions are fine.</b> Swimming 2/3 of a mile every 1/4 hour is (2/3) ÷ (1/4) = 8/3 ≈ 2.67 miles per hour.</p>
<p><b>Is it proportional?</b> A situation is proportional only if output ÷ input is the same every time, which means the graph is a straight line through (0, 0). A streaming plan with a $15 setup fee plus $9 a month is <i>not</i> proportional: 1 month costs $24 (24 per month) but 5 months cost $60 (12 per month). Subtract the fee before you set up a proportion.</p>`,
      labs: [ { type: "explore", title: "Read a rate both ways",
        intro: "Pick a rate. Dividing gives the amount for 1 unit of the bottom quantity; press Flip to divide the other way.",
        presets: [ ["135 words / 3 min", { s: 0 }], ["$7.20 / 4.5 kg", { s: 1 }], ["0.6 km / 0.15 h", { s: 2 }], ["96 photos / 8 pages", { s: 3 }] ], init: { s: 0 },
        toggles: [ { k: "fl", label: "Flip it", v: false } ],
        calc: "const S=[[135,'words',3,'minute'],[7.2,'dollars',4.5,'kilogram'],[0.6,'kilometers',0.15,'hour'],[96,'photos',8,'page']][s]; const [p,pu,q,qu]=S; return {p,pu,q,qu,r:p/q,rr:q/p};",
        read: [ ["k1", "${fl?fmt(q)+' '+qu+'s ÷ '+fmt(p)+' '+pu:fmt(p)+' '+pu+' ÷ '+fmt(q)+' '+qu+'s'}"], ["k0", "${fl?fmt(rr,4)+' '+qu+' per '+pu.replace(/s$/,''):fmt(r)+' '+pu+' per '+qu}"] ],
        note: "${fl?'Flipped: '+fmt(rr,4)+' '+qu+'s for each single '+pu.replace(/s$/,'')+'. Use this version when the question gives you '+pu+' and asks for '+qu+'s.':'One '+qu+' matches '+fmt(r)+' '+pu+'. Use this version when the question gives you '+qu+'s and asks for '+pu+'.'}" },
        { type: "views", title: "Proportional or not?",
        intro: "Two tables. Check the ratio in each row.",
        views: [
          { name: "Hourly tutor", html: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Hours</th><th scope="col">Cost</th><th scope="col">Cost ÷ hours</th></tr></thead><tbody><tr><td>1</td><td>$30</td><td>30</td></tr><tr><td>2</td><td>$60</td><td>30</td></tr><tr><td>5</td><td>$150</td><td>30</td></tr><tr><td>8</td><td>$240</td><td>30</td></tr></tbody></table></div><p>Same ratio in every row, and 0 hours cost $0. <b>Proportional:</b> 12 hours cost 12 × $30 = $360.</p>` },
          { name: "Plan with a setup fee", html: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Months</th><th scope="col">Total cost</th><th scope="col">Cost ÷ months</th></tr></thead><tbody><tr><td>1</td><td>$24</td><td>24</td></tr><tr><td>3</td><td>$42</td><td>14</td></tr><tr><td>5</td><td>$60</td><td>12</td></tr><tr><td>10</td><td>$105</td><td>10.5</td></tr></tbody></table></div><p>The ratio keeps shrinking because the $15 setup fee is spread over more months, and the graph starts at (0, 15). <b>Not proportional.</b> Doubling the months from 5 to 10 does not double the cost.</p>` }
        ] }
      ]
    },
    {
      id: "convert", title: "Converting units",
      short: "Write each step as a fraction equal to 1 and cancel units as you go.",
      body: `<p>A <b>conversion factor</b> is a fraction whose top and bottom are equal amounts, like ${M("60 min / 1 h")}. Its value is 1, so multiplying by it changes the units without changing the amount. Choose which way up it goes so the unit you want to get rid of cancels.</p>
<p>To turn 45 miles per hour into feet per second:</p>
<p>${M("45 mi/h × 5,280 ft/mi × 1 h/3,600 s = 66 ft/s")}. Miles cancel, hours cancel, feet per second remain.</p>
<p>Writing the units on every number is the whole trick: if they don't cancel, you have a fraction upside down. The SAT gives any conversion it expects you to use, except common ones like 60 minutes in an hour.</p>
<p><b>Let the units choose for you.</b> If the unit you're removing is on top of what you have, write the factor with that unit underneath, and the other way round. Then you never have to decide between multiplying and dividing; the factor's orientation does it.</p>
<p><b>Compound rates in one chain.</b> 30 gallons per minute in liters per hour (1 gallon ≈ 3.785 liters): 30 gal/min × 3.785 L/gal × 60 min/h ≈ 6,813 L/h. Because "per minute" is on the bottom, there is 60 times as much in an hour: you multiply by 60.</p>
<p><b>A hidden first step.</b> A trail climbs from a trailhead at 2,350 feet above sea level to a summit at 3,990 feet. How many meters does it climb (1 m ≈ 3.28 ft)? Subtract first, then convert: ${M("1,640 ft ÷ 3.28 = 500 m")}.</p>
<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Know by heart</th><th scope="col">Given in the question</th></tr></thead><tbody>
<tr><td>12 in = 1 ft, 3 ft = 1 yd, 5,280 ft = 1 mi</td><td>1 mi ≈ 1.609 km</td></tr>
<tr><td>60 s = 1 min, 60 min = 1 h, 24 h = 1 day</td><td>1 m ≈ 3.28 ft</td></tr>
<tr><td>16 oz = 1 lb, 8 fl oz = 1 cup, 4 qt = 1 gal</td><td>1 gal ≈ 3.785 L</td></tr>
<tr><td>kilo ×1,000, centi ÷100, milli ÷1,000</td><td>exchange rates, densities</td></tr>
</tbody></table></div>`,
      lab: { type: "steps", title: "Conversion walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Speed", steps: [
            ["45 miles per hour → feet per second", "Two changes: miles to feet, hours to seconds."],
            ["45 × 5,280 / 3,600", "× 5,280 ft per mile, ÷ 3,600 seconds per hour."],
            ["66 feet per second", "237,600 ÷ 3,600 = 66."]] },
          { name: "Square units", steps: [
            ["3 square yards → square feet", "1 yard = 3 feet, so 1 square yard = 3 × 3 = 9 square feet."],
            ["3 × 9", "Use the squared factor."],
            ["27 square feet", "Not 9: that would be converting a length."]] },
          { name: "Density", steps: [
            ["Aluminum: 2.7 grams per cubic centimeter. Mass of 50 cm³?", "Mass = density × volume."],
            ["2.7 g/cm³ × 50 cm³", "cm³ cancels."],
            ["135 grams", "2.7 × 50 = 135."]] }
        ] },
      trap: { title: "Trap: square units with a linear factor", html: `<p>2 square meters is ${M("2 × 100² = 20,000")} square centimeters. <span class="ch-no">Wrong:</span> ${M("2 × 100 = 200")}.</p>` },
      worked: { title: "Worked example: a leaky faucet",
        stem: "A faucet drips 3 milliliters of water every 10 seconds. How many liters does it waste in one day? (1 liter = 1,000 milliliters)",
        steps: [
          ["Rate as a fraction.", "3 mL / 10 s = 0.3 mL per second."],
          ["Seconds in a day.", "60 × 60 × 24 = 86,400 seconds."],
          ["Multiply so seconds cancel.", "0.3 mL/s × 86,400 s = 25,920 mL."],
          ["Convert to liters.", "25,920 ÷ 1,000 = 25.92 liters. A small drip adds up."]] },
      more: `<p><b>Why the cubic factor is so big.</b> One cubic meter is a cube 100 cm on each edge, so it holds ${M("100 × 100 × 100 = 1,000,000")} cubic centimeters. A 2-meter-long box that is 0.5 m wide and 0.4 m deep holds ${M("0.4")} m³, which is ${M("400,000")} cm³. Whenever a question mixes area or volume with a unit change, convert each <i>length</i> first and then multiply; you can't forget a square or a cube that way.</p>
<p><b>Rates with two unit changes.</b> Converting dollars per pound to cents per ounce changes the top and the bottom. Do one at a time: ${M("$4.80/lb × 100 ¢/$ = 480 ¢/lb")}, then ${M("480 ¢/lb × 1 lb/16 oz = 30 ¢/oz")}.</p>`,
      labs: [ { type: "explore", title: "A chain of factors",
        intro: "Pick a conversion. Each factor is worth 1. Flip the first factor to see what happens when a unit doesn't cancel.",
        presets: [ ["3.5 h → s", { s: 0 }], ["2.5 lb → g", { s: 1 }], ["8 gal → cups", { s: 2 }], ["90 km/h → m/s", { s: 3 }] ], init: { s: 0 },
        toggles: [ { k: "fl", label: "Flip the first factor (trap)", v: false } ],
        calc: "const C=[[3.5,'h','',[[3600,'s',1,'h']],'s'],[2.5,'lb','',[[453.6,'g',1,'lb']],'g'],[8,'gal','',[[4,'qt',1,'gal'],[4,'cups',1,'qt']],'cups'],[90,'km','h',[[1000,'m',1,'km'],[1,'h',3600,'s']],'m/s']][s]; const [q,u,du,F,target]=C; let v=q; const fr2=F.map((x,i)=>{ const z=(i===0&&fl)?[x[2],x[3],x[0],x[1]]:x; v=v*z[0]/z[2]; return '× ('+fmt(z[0])+' '+z[1]+' / '+fmt(z[2])+' '+z[3]+')'; }); const vs=v!==0&&Math.abs(v)<0.01?String(Number(v.toPrecision(3))):Number(v.toFixed(4)).toLocaleString('en-US'); return {q,u,du,target,v,vs,chain:fr2.join(' ')};",
        read: [ ["k0", "${fmt(q)} ${u}${du?'/'+du:''} ${chain}"], ["${fl?'k3':'k1'}", "= ${vs} ${fl?'(units wrong)':target}"] ],
        note: "${fl?'<span class=ch-no>Now '+u+' sits on top twice, so '+u+' never cancels and the result is in the wrong units.</span>':'Every factor puts the unit being removed underneath, opposite where it sat before, so it cancels; only '+target+' survives.'}" } ]
    },
    {
      id: "dims", title: "Square and cubic units",
      short: "Area conversions use the factor squared; volume conversions use it cubed.",
      body: `<p>A square foot is a square 12 inches on each side, so it holds 12 × 12 = <b>144 square inches</b>, not 12. A cubic foot holds 12 × 12 × 12 = <b>1,728 cubic inches</b>. In general, if 1 big unit = k small units, then 1 big² = k² small² and 1 big³ = k³ small³.</p>
<p><b>Square every factor in the chain.</b> 4 square feet in square centimeters (1 ft = 12 in, 1 in = 2.54 cm): ${M("4 × 12² × 2.54² = 4 × 144 × 6.4516 ≈ 3,716")} cm². Squaring only one factor gives ${M("4 × 144 × 2.54 ≈ 1,463")}; squaring neither gives ${M("4 × 12 × 2.54 ≈ 122")}.</p>
<p><b>Densities too.</b> A city has 1,200 people per square kilometer. Per square mile (1 mi ≈ 1.609 km)? One square mile is ${M("1.609² ≈ 2.589")} km², so it holds ${M("1,200 × 2.589 ≈ 3,107")} people.</p>`,
      lab: { type: "explore", title: "Length, area, volume",
        intro: "Choose the conversion, then slide between length, area and volume. The factor gets the same power as the units.",
        params: [ { k: "dm", label: "Measuring", min: 1, max: 3, v: 2, show: "${dm===1?'length (units¹)':dm===2?'area (units²)':'volume (units³)'}" }, { k: "q", label: "How many big units", min: 1, max: 10, v: 1 } ],
        presets: [ ["1 yd = 3 ft", { kk: 3, big: 'yd', sm: 'ft' }], ["1 ft = 12 in", { kk: 12, big: 'ft', sm: 'in' }], ["1 m = 100 cm", { kk: 100, big: 'm', sm: 'cm' }] ], init: { kk: 3, big: 'yd', sm: 'ft' },
        calc: "const e=['','²','³'][dm-1], f=Math.pow(kk,dm), v=q*f, naive=q*kk, c=x=>x.toLocaleString('en-US'); const n=kk>12?10:kk; let g=''; if(dm===1){ const cell=200/n; for(let i=0;i<n;i++) g+=R(60+i*cell,95,cell,30,'ch-fillB'); g+=R(60,95,200,30,'ch-tri'); } else if(dm===2){ const cell=200/n; for(let i=0;i<n;i++) for(let j=0;j<n;j++) g+=R(60+i*cell,10+j*cell,cell,cell,'ch-fillB'); g+=R(60,10,200,200,'ch-tri'); } else { const S=150, cell=S/n, x0=70, y0=60, dx=60, dy=-45; for(let i=0;i<n;i++) for(let j=0;j<n;j++) g+=R(x0+i*cell,y0+j*cell,cell,cell,'ch-fillB'); g+=G([[x0,y0],[x0+S,y0],[x0+S+dx,y0+dy],[x0+dx,y0+dy]],'ch-fillA')+G([[x0+S,y0],[x0+S+dx,y0+dy],[x0+S+dx,y0+S+dy],[x0+S,y0+S]],'ch-fillA'); for(let i=1;i<n;i++){ const t=i/n; g+=L(x0+i*cell,y0,x0+i*cell+dx,y0+dy,'ch-aux')+L(x0+dx*t,y0+dy*t,x0+S+dx*t,y0+dy*t,'ch-aux')+L(x0+S,y0+i*cell,x0+S+dx,y0+i*cell+dy,'ch-aux')+L(x0+S+dx*t,y0+dy*t,x0+S+dx*t,y0+S+dy*t,'ch-aux'); } g+=R(x0,y0,S,S,'ch-tri'); } return {e,f,v,naive,g,n,fs:c(f),vs:c(v)};",
        read: [ ["k1", "1 ${big}${e} = ${dm>1?kk+e+' = ':''}${fs} ${sm}${e}"], ["k0", "${q} ${big}${e} = ${q} × ${fs} = ${vs} ${sm}${e}"], ["k3", "${dm>1?'trap: × '+kk+' only → '+fmt(naive)+' '+sm+e:'no trap for a length: the factor is just '+kk}"] ],
        note: "${dm===1?'A length of 1 '+big+' is '+kk+' '+sm:dm===2?'A square '+kk+' '+sm+' on each side holds '+kk+' × '+kk+' = '+fs+' small squares':'A cube '+kk+' '+sm+' on each edge holds '+kk+' × '+kk+' × '+kk+' = '+fs+' small cubes'}${kk>12?' (the picture groups them: each block stands for '+(dm===1?'10':dm===2?'10 × 10 = 100':'10 × 10 × 10 = 1,000')+' '+sm+e+')':''}. Slide between length, area and volume to compare.",
        svg: { w: 320, h: 220, alt: "Grid showing how many small units fit in one big unit", t: "${g}" } }
    },
    {
      id: "combine", title: "Rates in word problems",
      short: "Distance = rate × time, and work done = rate × time. Add rates for things working together.",
      body: `<p>The same formula covers travel and work: <b>amount = rate × time</b>. Solve for whichever piece is missing. A train at 80 km/h for 2.5 hours covers ${M("80 × 2.5 = 200")} km.</p>
<p><b>Working together.</b> When two machines or people work at the same time, add their rates. When a job is described as \"done in 4 hours\", the rate is ${M("1/4")} of the job per hour. A painter who finishes a room in 4 hours and a helper who would take 12 hours together do ${M("1/4 + 1/12 = 1/3")} of the room per hour, so they finish in 3 hours.</p>
<p><b>Average speed.</b> If you drive 90 miles at 45 mph and then 90 miles at 30 mph, the trip takes 2 + 3 = 5 hours for 180 miles. The average speed is ${M("180 ÷ 5 = 36")} mph, not ${M("(45 + 30) ÷ 2 = 37.5")}. You spend more time at the slower speed, so it counts more.</p>
<p><b>Equal distances, a shortcut.</b> For a round trip at speeds v₁ and v₂, the average speed is ${M("2v₁v₂ ÷ (v₁ + v₂)")}. At 50 and 75 mph that's ${M("7,500 ÷ 125 = 60")}, not 62.5. No formula needed, though: pick a distance both speeds divide into, such as 150 miles. The legs take 3 h and 2 h, and ${M("300 ÷ 5 = 60")}.</p>
<p><b>When one leg is given as a time.</b> Drive 2 hours at 60 mph, then 90 miles at 45 mph. Turn each leg into a distance and a time: leg 1 is 120 miles in 2 hours, leg 2 is 90 miles in 2 hours. Average speed ${M("= 210 ÷ 4 = 52.5")} mph.</p>
<p><b>The same idea for any combined rate.</b> Machines working different lengths of time, prices over different quantities: always total amount ÷ total time (or total quantity), never the plain average of the rates.</p>`,
      worked: { title: "Worked example: two printers",
        stem: "One printer prints 18 pages per minute and another prints 12 pages per minute. Working together, how many minutes will they take to print 450 pages?",
        steps: [
          ["Add the rates.", "18 + 12 = 30 pages per minute."],
          ["Time = amount ÷ rate.", "450 ÷ 30 = 15 minutes."]] },
      labs: [ { type: "explore", title: "Average speed: trap vs truth",
        intro: "Two legs of the same length. The slower leg takes longer, so it drags the average below the simple mean.",
        params: [ { k: "v1", label: "Leg 1 speed", min: 10, max: 80, step: 5, v: 50, unit: " mph" }, { k: "v2", label: "Leg 2 speed", min: 10, max: 80, step: 5, v: 75, unit: " mph" }, { k: "d", label: "Each leg", min: 30, max: 300, step: 30, v: 150, unit: " mi" } ],
        presets: [ ["50 and 75", { v1: 50, v2: 75, d: 150 }], ["30 and 60", { v1: 30, v2: 60, d: 60 }], ["20 and 80", { v1: 20, v2: 80, d: 240 }] ],
        toggles: [ { k: "eqt", label: "Equal times instead of equal distances", v: false } ],
        calc: "let t1,t2,d1,d2; if(eqt){t1=2;t2=2;d1=v1*2;d2=v2*2;} else {d1=d;d2=d;t1=d/v1;t2=d/v2;} const TT=t1+t2, D=d1+d2, avg=D/TT, mean=(v1+v2)/2; const w1=260*t1/TT; return {t1,t2,d1,d2,TT,D,avg,mean,w1};",
        read: [ ["k3", "simple mean ${fmt(mean)} mph"], ["k1", "true average ${fmt(avg)} mph"] ],
        note: "${eqt?'With equal times, each speed counts equally, so the true average is the simple mean: '+fmt(D)+' mi ÷ '+fmt(TT)+' h = '+fmt(avg)+' mph.':'Leg 1: '+fmt(d1)+' mi in '+fmt(t1)+' h. Leg 2: '+fmt(d2)+' mi in '+fmt(t2)+' h. Total '+fmt(D)+' mi ÷ '+fmt(TT)+' h = <b>'+fmt(avg)+' mph</b>. The bar shows how the time splits.'}",
        svg: { w: 320, h: 80, alt: "Bar showing the share of time spent at each speed", t: "${R(30,16,w1,34,'ch-fillA')}${R(30+w1,16,260-w1,34,'ch-fillB')}${T(30+w1/2,38,fmt(t1)+' h @ '+v1,'k0','middle')}${T(30+w1+(260-w1)/2,38,fmt(t2)+' h @ '+v2,'k0','middle')}${T(160,68,'share of total time','k2','middle')}" } } ]
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Several conversions in a row, rates hidden in tables or graphs, and mixed units in one problem.",
      body: `<ul><li><b>Chains of conversions.</b> Gallons per minute to liters per hour, with both factors given. Line the fractions up in one row and cancel.</li>
<li><b>Mixed time units.</b> 3 hours and 15 minutes is 3.25 hours, not 3.15. Convert minutes by dividing by 60.</li>
<li><b>Density in disguise.</b> Population per square mile, trees per acre and grams per cubic centimeter all work like any other rate: amount = density × area (or volume).</li>
<li><b>Rates on graphs.</b> On a distance-time graph, speed is the slope. On a total-cost graph, the cost per item is the slope.</li>
<li><b>Two-part trips or jobs.</b> One machine starts, the other joins later. Find what's done in the first part, then work out the rest at the combined rate.</li></ul>`
    },
    {
      id: "timing", title: "Timing and checks",
      short: "Units on every number. Then ask whether the answer is sensibly bigger or smaller.",
      body: `<p>Rate questions are quick once the units are written down. Before you multiply, ask whether the answer should get bigger or smaller: converting hours to minutes should give a bigger number, and converting feet to miles a much smaller one.</p>
<p>Desmos is handy for long conversion chains. Type the whole product, such as ${M("45 × 5280 / 3600")}, in one line. Rounding along the way is a common source of wrong answers, so keep full values until the end.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "A pack of 16 granola bars costs $12. What is the cost of one bar, in dollars?", num: 0.75,
      exp: "12 ÷ 16 = 0.75 dollars per bar." },
    { lvl: "Easy", stem: "How many minutes are in 3.5 hours?", choices: ["210", "350", "21", "180"], answer: 0,
      why: ["3.5 × 60 = 210.", "This multiplies by 100 instead of 60.", "This multiplies by 6 instead of 60.", "This counts only the 3 whole hours."] },
    { lvl: "Medium", stem: "A truck travels 21 miles on each gallon of fuel. How many gallons does it use on a 189-mile trip?", num: 9,
      exp: "189 ÷ 21 = 9 gallons." },
    { lvl: "Medium", stem: "A cyclist rides at 22 feet per second. What is this speed in miles per hour? (1 mile = 5,280 feet)", choices: ["15", "32.3", "1.47", "0.25"], answer: 0,
      why: ["22 × 3,600 ÷ 5,280 = 15 miles per hour.", "This multiplies by 5,280 and divides by 3,600: the factors are upside down.", "This is 22 ÷ 15, a conversion factor, not the speed.", "This divides 22 by 88, as if 88 ft/s were 1 mph; 88 ft/s is actually 60 mph."] },
    { lvl: "Medium", stem: "A whiteboard has an area of 3 square meters. What is its area in square centimeters? (1 meter = 100 centimeters)", choices: ["30,000", "300", "3,000", "300,000"], answer: 0,
      why: ["1 m² = 100 × 100 = 10,000 cm², so 3 m² = 30,000 cm².", "This uses the length factor 100 instead of 100².", "This uses a factor of 1,000.", "This uses a factor of 100,000."] },
    { lvl: "Medium", stem: "A hiker walks 8 miles at 4 miles per hour, then walks 6 more miles at 2 miles per hour. What is the hiker's average speed for the whole walk, in miles per hour?", num: 2.8,
      exp: "The first part takes 8 ÷ 4 = 2 hours and the second 6 ÷ 2 = 3 hours. Average speed: 14 miles ÷ 5 hours = 2.8 miles per hour, not the average of the two speeds, 3." },
    { lvl: "Medium", stem: "A hallway floor is 4 yards long and 2 yards wide. Tile costs $1.50 per square foot. What is the cost of tiling the whole hallway floor? (1 yard = 3 feet)", choices: ["$108", "$12", "$36", "$72"], answer: 0,
      why: ["Area = 8 yd² = 8 × 9 = 72 ft², and 72 × $1.50 = $108.", "That charges $1.50 per square yard: 8 × $1.50. The price is per square foot.", "That converts with 3 instead of 9: 8 × 3 = 24 ft², then 24 × $1.50.", "That's the area in square feet, not the cost."] },
    { lvl: "Medium", stem: "A sandbox needs 1.5 cubic yards of sand. How many cubic feet of sand is that? (1 yard = 3 feet)", choices: ["40.5", "4.5", "13.5", "18"], answer: 0,
      why: ["1 yd³ = 3 × 3 × 3 = 27 ft³, so 1.5 × 27 = 40.5 ft³.", "That uses the length factor 3 instead of 3³.", "That uses the area factor 3² = 9 instead of 3³ = 27.", "That multiplies by 12, the number of inches in a foot, which is the wrong conversion."] },
    { lvl: "Medium", stem: "A store sold 40 notebooks at $3 each and 10 notebooks at $8 each. What was the mean price per notebook sold, in dollars?", num: 4,
      exp: "Total money = 40 × 3 + 10 × 8 = 200 dollars. Total notebooks = 50. Mean price = 200 ÷ 50 = $4. The simple average of the two prices, $5.50, ignores that four times as many $3 notebooks were sold." },
    { lvl: "Hard", stem: "Machine A fills 40 bottles per minute and machine B fills 25 bottles per minute. Machine A starts alone, and after 4 minutes machine B joins it. How many more minutes will it take to finish a total of 680 bottles?", num: 8,
      exp: "In 4 minutes A fills 160, leaving 520. Together they fill 65 per minute: 520 ÷ 65 = 8 minutes." },
    { lvl: "Hard", stem: "Working alone, one volunteer can sort a pile of donated books in 10 hours, and a second volunteer can sort the same pile in 15 hours. How many hours will it take the two volunteers working together to sort the pile?", num: 6,
      exp: "Rates: 1/10 and 1/15 of the pile per hour. Together: 1/10 + 1/15 = 3/30 + 2/30 = 1/6 of the pile per hour, so the job takes 6 hours." },
    { lvl: "Hard", stem: "A cyclist rides for 1 hour at 18 miles per hour and then rides 12 more miles at 6 miles per hour. What is the cyclist's average speed for the whole ride, in miles per hour?", num: 10,
      exp: "Leg 1: 18 miles in 1 hour. Leg 2: 12 ÷ 6 = 2 hours. Total: 30 miles in 3 hours, so 10 miles per hour. The simple average of the speeds, 12, ignores that more time was spent at 6 mph." }
  ],
  takeaway: "Find rates by dividing, convert by multiplying fractions equal to 1 so the units cancel, and square or cube the factor for area or volume. Use amount = rate × time, add rates for things working together, and find average speed as total distance over total time."
};
