// Chapter: Center, spread and outliers (Math, Unit 3: Problem-Solving and Data Analysis, chapter 4). Drawn by assets/chapter.js.
// All wording and examples are original to this site.
const M = (s) => `<span class="ls-math">${s}</span>`;

module.exports = {
  h1: "Center, spread and outliers",
  unit: "Math · Unit 3: Problem-Solving and Data Analysis · Chapter 4",
  minutes: 22,
  lesson: "one-variable-data",
  next: ["scatterplots-and-residuals", "Scatterplots, lines of fit and residuals"],
  intro: "The SAT rarely asks you to compute a standard deviation, but it often asks how the mean, median or spread would change, or which of two data sets is more spread out. This chapter builds the intuition for those questions, shows how to read the common data displays, and gives you the shortcuts for working backward from a mean.",
  inShort: [
    "Mean = sum ÷ count. Median = middle value when sorted (average the two middle values if the count is even).",
    "An outlier pulls the mean toward it but barely moves the median.",
    "Range, interquartile range and standard deviation measure spread.",
    "Adding the same number to every value doesn't change the spread. Multiplying every value by a positive k multiplies the spread by k.",
    "In data with a long tail to the right, the mean is usually bigger than the median."
  ],
  keys: [
    { big: "sum ÷ n", t: "Mean", d: "Total = mean × count. Use it to work backward." },
    { big: "middle", t: "Median", d: "Resistant to outliers." },
    { big: "+ k: same SD", t: "Shifting data", d: "Shifts change center, not spread." }
  ],
  sections: [
    {
      id: "why", title: "Two questions about any data set",
      short: "Where is the middle? How spread out is it? Center and spread answer those.",
      body: `<p>A list of numbers, such as the daily high temperatures for a month, is hard to take in all at once. Statistics boils it down to two ideas. <b>Center</b> answers \"what is a typical value?\" <b>Spread</b> answers \"how much do the values vary?\"</p>
<p>Two towns might both have a typical July high of 28°C. In one, every day is between 26° and 30°; in the other, days swing from 18° to 38°. Same center, very different spread, and very different packing lists.</p>
<p>The SAT tests these ideas more with reasoning than with arithmetic: which measure changes, which set is more spread out, what a display shows. Knowing what each measure <i>means</i> matters more than any formula.</p>`
    },
    {
      id: "center", title: "Mean, median and mode",
      short: "Sort the data for the median. Use total = mean × count to work backward.",
      body: `<p>The <b>mean</b> is the sum divided by the count. Think of it as the value everyone would have if the total were shared out equally. The <b>median</b> is the middle value once the data is sorted; with an even count, it's the average of the two middle values. The <b>mode</b> is the value that appears most often.</p>
<p>For 7, 2, 9, 4, 11, 3: sorted, 2, 3, 4, 7, 9, 11. The median is ${M("(4 + 7)/2 = 5.5")} and the mean is ${M("36/6 = 6")}.</p>
<p><b>A set can have one mode, several, or none.</b> In 4, 7, 7, 9, 9, 12 both 7 and 9 appear twice, so there are two modes. In 3, 5, 8, 11 every value appears once, so there is no mode. The SAT asks about the mode far less often than the mean or median.</p>
<p><b>Working backward:</b> the mean hands you the total, since ${M("sum = mean × count")}. If 6 numbers have a mean of 14, they add to 84. If one is removed and the other 5 have a mean of 12 (sum 60), the removed number was ${M("84 − 60 = 24")}. The same flip finds a missing value: if 9, 13, 16, 20 and x have a mean of 15, the total is ${M("5 × 15 = 75")}, the four known values make 58, so ${M("x = 17")}. Most \"missing value\" and \"new score\" questions fall to this one idea.</p>
<p><b>Median from a dot plot.</b> Count all the dots, find the middle position, then count in from the left. With 15 dots, the median is the 8th.</p>`,
      lab: { type: "steps", title: "Data walkthrough",
        intro: "Step through each one.",
        sets: [
          { name: "Frequency table", steps: [
            ["Values 1, 2, 3, 4 with frequencies 3, 5, 8, 4", "There are 3 + 5 + 8 + 4 = 20 values."],
            ["Sum = 1·3 + 2·5 + 3·8 + 4·4 = 53", "Multiply each value by how often it appears."],
            ["Mean = 53 / 20 = 2.65", "Divide by 20, not by 4."],
            ["Median: 10th and 11th values are both 3", "Count up: 3 ones, 5 twos (8 so far), then the threes."]] },
          { name: "Outlier", steps: [
            ["12, 14, 15, 15, 16, 48", "Mean = 120/6 = 20. Median = 15."],
            ["Remove 48: 12, 14, 15, 15, 16", "Mean = 72/5 = 14.4. Median = 15."],
            ["Mean dropped 5.6; median didn't move", "The outlier was pulling the mean up."]] }
        ] },
      labs: [ { type: "explore", title: "Drag one delivery time",
        intro: "Seven delivery times, in minutes, stay fixed. Drag the eighth time, X. The mean (the balance point) follows X; the median hardly moves.",
        params: [ { k: "x", label: "Time X (minutes)", min: 0, max: 100, v: 39 } ],
        presets: [ ["Inside the cluster (39)", { x: 39 }], ["Far above (92)", { x: 92 }], ["Far below (3)", { x: 3 }] ],
        calc: "const sum=a=>a.reduce((x,y)=>x+y,0); const mean=a=>sum(a)/a.length; const med=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length;return m%2?b[(m-1)/2]:(b[m/2-1]+b[m/2])/2;}; const sd=a=>{const u=mean(a);return Math.sqrt(sum(a.map(x=>(x-u)*(x-u)))/a.length);}; const dots=(a,y,X,c,pl)=>{pl=pl||[];let s='';[...a].sort((p,q)=>p-q).forEach(v=>{let k=1;while(pl.some(p=>p[1]===k&&Math.abs(p[0]-X(v))<8))k++;pl.push([X(v),k]);s+=O(X(v),y-k*9,4,c||'ch-dot');});return s;}; const D=[31,36,38,40,41,44,48,x]; const X=v=>20+v*2.8; const mn=mean(D), md=med(D); const pl=[]; let g=L(20,80,300,80,'ch-aux')+dots(D.slice(0,7),80,X,0,pl); let kx=1; while(pl.some(p=>p[1]===kx&&Math.abs(p[0]-X(x))<8))kx++; g+=O(X(x),80-9*kx,5,'poi k2'); g+=G([[X(mn),84],[X(mn)-7,98],[X(mn)+7,98]],'ch-fillA')+L(X(md),22,X(md),80,'ch-hi'); [0,20,40,60,80,100].forEach(t=>g+=T(X(t),116,t,'k2','middle')); return {mn,md,s:sd(D),rg:Math.max(...D)-Math.min(...D),g};",
        read: [ ["k1", "mean ${fmt(mn,1)}"], ["k2", "median ${fmt(md,1)}"], ["k0", "range ${rg}, SD ${fmt(s,1)}"] ],
        note: "${Math.abs(mn-md)<1?'Mean and median agree: the data is balanced.':mn>md?'A high value pulls the mean above the median.':'A low value drags the mean below the median.'} The triangle is the mean, the line is the median.",
        svg: { w: 320, h: 124, alt: "Dot plot with a movable delivery time, the mean as a triangle and the median as a line", t: "${g}" } } ]
    },
    {
      id: "displays", title: "Reading data displays",
      short: "Dot plots and frequency tables show every value. Histograms group values into bins. Box plots show five numbers.",
      body: `<ul><li><b>Dot plots and frequency tables</b> show how many times each value appears. Treat them like the frequency-table walkthrough above: multiply for the sum, and count up to the middle position for the median.</li>
<li><b>Histograms</b> group values into bars, like 10 to 20 and 20 to 30. You can find which bar holds the median by counting, but not the exact value.</li>
<li><b>Box plots</b> show five numbers: minimum, first quartile (Q1), median, third quartile (Q3) and maximum. The box covers the middle half of the data. Its width, ${M("Q3 − Q1")}, is the <b>interquartile range</b> (IQR).</li></ul>
<p>For a box plot with Q1 = 40 and Q3 = 65, the middle half of the data lies between 40 and 65, and the IQR is 25. A box plot doesn't show the mean.</p>
<figure class="ch-fig" style="margin:12px 0"><svg viewBox="0 0 320 205" width="320" style="max-width:100%;height:auto" role="img" aria-label="A box plot with minimum 25, first quartile 40, median 52, third quartile 65 and maximum 78, above a dot plot of 15 values from 1 to 5."><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="30" y1="80" x2="300" y2="80"/><line x1="30" y1="80" x2="30" y2="85"/><line x1="75" y1="80" x2="75" y2="85"/><line x1="120" y1="80" x2="120" y2="85"/><line x1="165" y1="80" x2="165" y2="85"/><line x1="210" y1="80" x2="210" y2="85"/><line x1="255" y1="80" x2="255" y2="85"/><line x1="300" y1="80" x2="300" y2="85"/><line x1="52.5" y1="45" x2="120" y2="45"/><line x1="232.5" y1="45" x2="291" y2="45"/><rect x="120" y="28" width="112.5" height="34"/><line x1="174" y1="28" x2="174" y2="62" stroke-width="3"/><line x1="52.5" y1="37" x2="52.5" y2="53"/><line x1="291" y1="37" x2="291" y2="53"/></g><g fill="currentColor" font-size="12" font-family="inherit"><text x="23" y="99">20</text><text x="68" y="99">30</text><text x="113" y="99">40</text><text x="158" y="99">50</text><text x="203" y="99">60</text><text x="248" y="99">70</text><text x="293" y="99">80</text><text x="40.5" y="22" font-size="11">min 25</text><text x="106" y="22" font-size="11">Q1 40</text><text x="168" y="74" font-size="11">median 52</text><text x="226.5" y="22" font-size="11">Q3 65</text><text x="277" y="22" font-size="11">max 78</text></g><g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><line x1="35" y1="180" x2="285" y2="180"/></g><circle cx="60" cy="172" r="5" fill="currentColor"/><circle cx="60" cy="160" r="5" fill="currentColor"/><circle cx="110" cy="172" r="5" fill="currentColor"/><circle cx="110" cy="160" r="5" fill="currentColor"/><circle cx="110" cy="148" r="5" fill="currentColor"/><circle cx="110" cy="136" r="5" fill="currentColor"/><circle cx="160" cy="172" r="5" fill="currentColor"/><circle cx="160" cy="160" r="5" fill="currentColor"/><circle cx="160" cy="148" r="5" fill="currentColor"/><circle cx="160" cy="136" r="5" fill="currentColor"/><circle cx="160" cy="124" r="5" fill="currentColor"/><circle cx="210" cy="172" r="5" fill="currentColor"/><circle cx="210" cy="160" r="5" fill="currentColor"/><circle cx="210" cy="148" r="5" fill="currentColor"/><circle cx="260" cy="172" r="5" fill="currentColor"/><g fill="currentColor" font-size="12" font-family="inherit"><text x="56" y="196">1</text><text x="106" y="196">2</text><text x="156" y="196">3</text><text x="206" y="196">4</text><text x="256" y="196">5</text><text x="200" y="125" font-size="11">each dot = one value</text></g></svg><figcaption style="font-size:.85rem;opacity:.75">Top: the box covers the middle half of the data (IQR = 65 − 40 = 25). Bottom: a dot plot of 15 values; the 8th value in order, a 3, is the median.</figcaption></figure>
<p class="ch-warn"><b>A wider box section is not more data.</b> Each of the four sections of a box plot holds about 25% of the values. A long section just means those values are spread out. That is also why at least half the values are at or below the median.</p>`,
      labs: [ { type: "explore", title: "Same data, three pictures",
        intro: "Twenty values drawn as a dot plot, a histogram and a box plot. Switch the shape and watch the mean and median.",
        presets: [ ["Symmetric", { s: 0 }], ["Skewed right", { s: 1 }], ["Skewed left", { s: 2 }] ], init: { s: 0 },
        calc: "const sum=a=>a.reduce((x,y)=>x+y,0); const mean=a=>sum(a)/a.length; const med=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length;return m%2?b[(m-1)/2]:(b[m/2-1]+b[m/2])/2;}; const sd=a=>{const u=mean(a);return Math.sqrt(sum(a.map(x=>(x-u)*(x-u)))/a.length);}; const dots=(a,y,X,c,pl)=>{pl=pl||[];let s='';[...a].sort((p,q)=>p-q).forEach(v=>{let k=1;while(pl.some(p=>p[1]===k&&Math.abs(p[0]-X(v))<8))k++;pl.push([X(v),k]);s+=O(X(v),y-k*9,4,c||'ch-dot');});return s;}; const D=[[22,30,35,38,42,44,46,48,49,50,50,51,52,54,56,58,62,65,70,78],[12,15,18,20,22,23,25,27,28,30,32,34,36,40,45,52,60,71,85,96],[4,15,29,40,48,55,60,64,66,68,70,72,73,75,77,78,80,82,85,88]][s]; const n=20, b=[...D].sort((p,q)=>p-q); const X=v=>20+v*2.8; const mn=mean(b), md=med(b), q1=med(b.slice(0,10)), q3=med(b.slice(10)); let g=dots(b,62,X)+L(20,62,300,62,'ch-aux'); const B=Array(10).fill(0); b.forEach(v=>B[Math.min(9,Math.floor(v/10))]++); const mbin=Math.min(9,Math.floor(md/10)); B.forEach((c,i)=>{ if(c) g+=R(X(i*10),160-c*11,28,c*11,i===mbin?'ch-fillA':'ch-fillB'); }); g+=L(20,160,300,160,'ch-aux'); g+=L(X(b[0]),196,X(q1),196,'ch-tri')+R(X(q1),182,X(q3)-X(q1),28,'ch-fillB')+L(X(md),182,X(md),210,'ch-hi')+L(X(q3),196,X(b[19]),196,'ch-tri')+L(X(b[0]),188,X(b[0]),204,'ch-tri')+L(X(b[19]),188,X(b[19]),204,'ch-tri')+G([[X(mn),214],[X(mn)-5,224],[X(mn)+5,224]],'ch-fillA'); [0,20,40,60,80,100].forEach(t=>g+=T(X(t),238,t,'k2','middle')); return {g,mn,md,q1,q3,mi:b[0],mx:b[19],mbin};",
        read: [ ["k1", "mean ${fmt(mn,1)} vs median ${fmt(md,1)}"], ["k2", "five numbers: ${mi}, ${fmt(q1)}, ${fmt(md)}, ${fmt(q3)}, ${mx}"], ["k0", "IQR = ${fmt(q3-q1)}"] ],
        note: "${s===0?'Symmetric: mean and median are close.':s===1?'Long tail to the right: the mean is pulled above the median, and the right part of the box is wider.':'Long tail to the left: the mean is pulled below the median.'} The highlighted histogram bar, ${mbin*10} to ${mbin*10+10}, holds the median; the histogram can't tell you more than that.",
        svg: { w: 320, h: 244, alt: "Dot plot, histogram and box plot of the same twenty values", t: "${g}" } } ]
    },
    {
      id: "spread", title: "Spread",
      short: "Range is max − min. Standard deviation is roughly the typical distance from the mean.",
      body: `<ul><li><b>Range</b> is the maximum minus the minimum. It's quick, but one extreme value can blow it up.</li>
<li><b>IQR</b> is the range of the middle half. Like the median, it ignores the extremes.</li>
<li><b>Standard deviation</b> (SD) is roughly the typical distance of values from the mean. Data bunched close to the mean has a <b>small</b> SD; spread-out data has a <b>large</b> one. You will almost never calculate it; you compare it.</li></ul>
<p>Two rules about changing every value: adding the same number to every value shifts the mean and median but leaves the range, IQR and SD unchanged. Multiplying every value by a positive number ${M("k")} multiplies the mean, median, range and SD by ${M("k")}.</p>
<p>On a dot plot or histogram, compare spreads by eye: which set has more values far from its center? Tall in the middle with short tails means a small SD.</p>
<p><b>What one new value does.</b> A new value right at the mean sits zero distance from the center, so the SD goes down. A new value far from the mean pushes the SD up, and taking an outlier away pulls it down. A new value that lands between the current minimum and maximum never changes the range, even when it changes the SD.</p>
<p><b>Range alone can't rank spreads.</b> Set P = 0, 20, 20, 20, 40 and set Q = 0, 0, 20, 40, 40 both run from 0 to 40 with a mean of 20. Q keeps four of its five values at the ends, so Q has the bigger SD.</p>`,
      trap: { title: "Trap: same mean, same data?", html: `<p>Two classes can both average 78 while one has scores from 70 to 86 and the other from 55 to 98. Same center, very different spread.</p>` },
      labs: [ { type: "explore", title: "Spread you can see",
        intro: "Two sets on the same scale, each with its mean marked. The one bunched near its mean has the smaller standard deviation.",
        presets: [ ["Narrow vs wide", { s: 0 }], ["One extra far value", { s: 1 }], ["Trim both ends", { s: 2 }] ], init: { s: 0 },
        calc: "const sum=a=>a.reduce((x,y)=>x+y,0); const mean=a=>sum(a)/a.length; const med=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length;return m%2?b[(m-1)/2]:(b[m/2-1]+b[m/2])/2;}; const sd=a=>{const u=mean(a);return Math.sqrt(sum(a.map(x=>(x-u)*(x-u)))/a.length);}; const dots=(a,y,X,c,pl)=>{pl=pl||[];let s='';[...a].sort((p,q)=>p-q).forEach(v=>{let k=1;while(pl.some(p=>p[1]===k&&Math.abs(p[0]-X(v))<8))k++;pl.push([X(v),k]);s+=O(X(v),y-k*9,4,c||'ch-dot');});return s;}; const P=[[[38,42,45,47,50,53,55,58,62],[10,22,30,41,50,59,70,78,90]],[[40,44,47,50,53,56,60],[40,44,47,50,53,56,60,95]],[[15,35,42,48,52,58,65,85],[35,42,48,52,58,65]]][s]; const A=P[0],B=P[1]; const X=v=>20+v*2.8; let g=dots(A,60,X)+dots(B,140,X,'poi k2')+L(20,60,300,60,'ch-aux')+L(20,140,300,140,'ch-aux')+L(X(mean(A)),20,X(mean(A)),64,'ch-hi')+L(X(mean(B)),100,X(mean(B)),144,'ch-hi')+T(20,76,'Set A','k0','start')+T(20,156,'Set B','k0','start'); return {g,ma:mean(A),mb:mean(B),sa:sd(A),sb:sd(B),ra:Math.max(...A)-Math.min(...A),rb:Math.max(...B)-Math.min(...B)};",
        read: [ ["k1", "A: mean ${fmt(ma,1)}, range ${ra}, SD ${fmt(sa,1)}"], ["k2", "B: mean ${fmt(mb,1)}, range ${rb}, SD ${fmt(sb,1)}"] ],
        note: "${sa<sb?'Set A':'Set B'} has the smaller SD: its values sit closer to the mean on average.${s===0?' Both means are 50; only the spread differs.':s===1?' Set B is Set A plus one value of 95: the range nearly triples and the SD more than doubles.':' Set B is Set A with its lowest and highest values removed, so the range and SD both shrink while the mean stays 50.'}",
        svg: { w: 320, h: 164, alt: "Two dot plots on the same scale with their means marked", t: "${g}" } } ]
    },
    {
      id: "outliers", title: "Outliers, skew and which measure to use",
      short: "With outliers or skewed data, the median describes a typical value better than the mean.",
      body: `<p>An <b>outlier</b> is a value far from the rest. Because the mean uses every value's size, an outlier drags it along. The median uses only position, so it barely moves.</p>
<p>Home prices, incomes and wait times often have a few very large values, giving a long tail to the right (<b>skewed right</b>). Those pull the mean above the median, so the median is the better \"typical\" value. A long tail to the left pulls the mean below the median. When a question asks which measure changes more when an outlier is removed, it is almost always the mean.</p>`,
      worked: { title: "Worked example: removing a value",
        stem: "The data set 12, 15, 15, 18, 20, 95 has its largest value removed. What happens to the mean and median?",
        steps: [
          ["Before.", "Mean = 175/6 ≈ 29.2. Median = (15 + 18)/2 = 16.5."],
          ["After.", "Mean = 80/5 = 16. Median = 15."],
          ["Compare.", "The mean drops about 13; the median drops 1.5. The mean decreases more."]] }
    },
    {
      id: "transform", title: "Changing every value at once",
      short: "Adding a constant moves the center but not the spread. Multiplying stretches both.",
      body: `<div class="ch-wrap"><table class="ch-data"><thead><tr><th scope="col">Change</th><th scope="col">Mean and median</th><th scope="col">Range, IQR and SD</th></tr></thead><tbody>
<tr><th scope="row">Add k to every value</th><td>+ k</td><td>no change</td></tr>
<tr><th scope="row">Multiply every value by c (c &gt; 0)</th><td>× c</td><td>× c</td></tr>
<tr><th scope="row">Remove a high outlier</th><td>mean drops; median barely moves</td><td>range and SD shrink</td></tr>
<tr><th scope="row">Copy every value once</th><td>no change</td><td>range and SD: no change (IQR can shift slightly)</td></tr>
</tbody></table></div>
<p>The SAT asks this as "every student gets 5 bonus points" (shift) or "every price goes up 10%" (multiply by 1.1). Reason it out instead of computing.</p>`,
      lab: { type: "explore", title: "Transformation lab",
        intro: "The gray row is the original data: 40, 46, 52, 55, 58, 61, 73 (mean 55). Pick a change and compare the statistics.",
        presets: [ ["Subtract 8 from all", { op: 1 }], ["Double every value", { op: 2 }], ["Raise the top value by 30", { op: 3 }], ["Add a value at the mean", { op: 4 }], ["Add a low value (5)", { op: 5 }] ], init: { op: 1 },
        calc: "const sum=a=>a.reduce((x,y)=>x+y,0); const mean=a=>sum(a)/a.length; const med=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length;return m%2?b[(m-1)/2]:(b[m/2-1]+b[m/2])/2;}; const sd=a=>{const u=mean(a);return Math.sqrt(sum(a.map(x=>(x-u)*(x-u)))/a.length);}; const dots=(a,y,X,c,pl)=>{pl=pl||[];let s='';[...a].sort((p,q)=>p-q).forEach(v=>{let k=1;while(pl.some(p=>p[1]===k&&Math.abs(p[0]-X(v))<8))k++;pl.push([X(v),k]);s+=O(X(v),y-k*9,4,c||'ch-dot');});return s;}; const A=[40,46,52,55,58,61,73]; const B=op===1?A.map(v=>v-8):op===2?A.map(v=>v*2):op===3?A.slice(0,6).concat([103]):op===4?A.concat([55]):A.concat([5]); const X=v=>20+v*1.9; let g=dots(A,60,X,'ch-ghost')+dots(B,150,X,'poi k2')+L(20,60,300,60,'ch-aux')+L(20,150,300,150,'ch-aux')+T(20,76,'original','k2','start')+T(20,166,'after','k0','start'); return {g,m0:mean(A),m1:mean(B),d0:med(A),d1:med(B),r0:Math.max(...A)-Math.min(...A),r1:Math.max(...B)-Math.min(...B),s0:sd(A),s1:sd(B)};",
        read: [ ["k1", "mean ${fmt(m0,1)} → ${fmt(m1,1)}"], ["k2", "median ${fmt(d0,1)} → ${fmt(d1,1)}"], ["k0", "range ${fmt(r0)} → ${fmt(r1)}"], ["k3", "SD ${fmt(s0,1)} → ${fmt(s1,1)}"] ],
        note: "${op===1?'Every value slides 8 to the left: the mean and median drop by 8, and the range and SD stay exactly the same.':op===2?'Doubling stretches the whole picture: the mean, median, range and SD are all multiplied by 2.':op===3?'Only the top value moved: the total grew by 30, so the mean rises, but the median stays 55. The range and SD grow.':op===4?'The new value sits exactly at the mean, zero distance from the center: the mean, median and range stay put, and the SD shrinks.':'One far low value: the mean drops by more than 6, the median slips only 1.5, and the range roughly doubles.'}",
        svg: { w: 320, h: 176, alt: "Original and changed data as two dot plots", t: "${g}" } }
    },
    {
      id: "sat", title: "How the SAT makes it harder",
      short: "Changes to the data, two displays to compare, and missing values to find.",
      body: `<ul><li><b>\"What happens if…\"</b> A value is added, removed or changed. Ask: does it change the total (mean)? Does it change the middle position (median)? Does it move values away from or toward the center (SD)?</li>
<li><b>Comparing two sets.</b> Two dot plots or histograms side by side, and four statements about their means, medians and spreads. Check each one quickly; usually one is clearly supported and the rest are not.</li>
<li><b>Missing values.</b> \"The mean of five scores is 82. Four are 78, 85, 90 and 74. What's the fifth?\" Total 410, known 327, missing 83.</li>
<li><b>Even counts.</b> The median of an even-sized set averages the two middle values, which may not be in the data at all.</li>
<li><b>Weighted means.</b> Combining two groups of different sizes: add the totals, not the means.</li></ul>
<p><b>Slips that cost points.</b></p>
<ol><li><b>Averaging the labels of a frequency table.</b> If 4 students scored 90 and 11 scored 70, the mean is ${M("(4·90 + 11·70)/15 ≈ 75.3")}, not ${M("(90 + 70)/2 = 80")}.</li>
<li><b>Taking the middle of an unsorted list.</b> In 31, 7, 18, 42, 25 the middle entry is 18, but sorted (7, 18, 25, 31, 42) the median is 25.</li>
<li><b>Reading an exact value off a histogram.</b> A bar from 30 to 40 tells you the median is somewhere in that interval, not that it is 35.</li>
<li><b>Ranking spreads by range alone.</b> Two sets with the same range can have very different SDs; look at how many values sit far from the center.</li></ol>`
    },
    {
      id: "timing", title: "Timing and Desmos",
      short: "Reason first; most questions need no arithmetic. Desmos has mean, median and stdev built in.",
      body: `<p>Many data questions can be answered without calculating anything: an outlier removed lowers the mean more than the median; values added near the center shrink the SD. Ask what changes before you compute.</p>
<p><b>Desmos lists.</b> When you do need numbers, type the list once, for example <code>L = [12, 15, 15, 18, 20, 95]</code>, then <code>mean(L)</code>, <code>median(L)</code>, <code>total(L)</code> or <code>length(L)</code>. For spread, <code>stdevp(L)</code> gives the population SD, the \"typical distance from the mean\" used in this chapter; <code>stdev(L)</code> is the sample SD, which divides by one less and comes out slightly bigger. SAT questions almost always ask you to compare spreads rather than compute one, so for sets of similar size either one gives the same ranking. For a frequency table, multiplying by hand is usually faster than typing every repeated value.</p>`
    }
  ],
  check: [
    { lvl: "Easy", stem: "What is the median of the data set 8, 3, 12, 5, 10, 6?", num: 7,
      exp: "Sorted: 3, 5, 6, 8, 10, 12. The middle two are 6 and 8, so the median is 7." },
    { lvl: "Easy", stem: "Every value in a data set is increased by 5. What happens to the standard deviation?", choices: ["It stays the same.", "It increases by 5.", "It is multiplied by 5.", "It decreases by 5."], answer: 0,
      why: ["Every value moves the same amount, so the distances between them don't change.", "The mean increases by 5, but the spread doesn't.", "That would happen if every value were multiplied by 5.", "Spread can't shrink when values all move together."] },
    { lvl: "Medium", stem: "A data set has values 1, 2, 3 and 4 with frequencies 2, 6, 7 and 5. What is the mean?", num: 2.75,
      exp: "There are 20 values with sum 2 + 12 + 21 + 20 = 55. 55 ÷ 20 = 2.75." },
    { lvl: "Medium", stem: "Two bakeries both sell a mean of 120 loaves a day. Over one month, bakery A's daily sales range from 112 to 131 loaves, and bakery B's from 85 to 160. Which statement is best supported?", choices: ["Bakery B's daily sales likely have a larger standard deviation.", "Bakery A's daily sales likely have a larger standard deviation.", "The bakeries have the same median daily sales.", "Bakery B was open on more days than bakery A."], answer: 0,
      why: ["Bakery B's sales are spread over a much wider range.", "Bakery A's sales are packed into a narrower range.", "Equal means don't make the medians equal.", "Nothing tells us how many days each bakery was open."] },
    { lvl: "Medium", stem: "Data set: 22, 25, 25, 28, 30, 110. If 110 is removed, which statement is true?", choices: ["The mean decreases more than the median.", "The median decreases more than the mean.", "Neither the mean nor the median changes.", "The mean increases."], answer: 0,
      why: ["Mean goes from 40 to 26; median from 26.5 to 25.", "The median barely moves.", "Removing a value that far from the rest changes the mean.", "Removing the largest value can only lower the mean."] },
    { lvl: "Medium", stem: "A box plot of a data set shows a minimum of 12, a first quartile of 18, a median of 24, a third quartile of 31 and a maximum of 45. What is the interquartile range of the data set?", num: 13,
      exp: "IQR = Q3 − Q1 = 31 − 18 = 13. (33, the range, is a common slip.)" },
    { lvl: "Medium", stem: "Every value in a data set is multiplied by 3, and then 4 is added to each result. The original data set had a mean of 10 and a standard deviation of 2. What is the standard deviation of the new data set?", num: 6,
      exp: "Multiplying by 3 stretches every distance from the mean by 3, so the SD becomes 6. Adding 4 slides everything without changing distances, so it stays 6. (The new mean is 34.)" },
    { lvl: "Medium", stem: "In a survey, 25 students reported how many pets they have: 3 students have 0, 5 have 1, 9 have 2, 6 have 3 and 2 have 4. What is the median number of pets?", choices: ["5", "1.96", "2", "9"], answer: 2,
      why: ["That's the median of the frequencies. The median is a number of pets, found by counting students.", "That's the mean (49 ÷ 25).", "The 13th student is the middle. Counting up: 3 have 0, 8 have 1 or fewer, 17 have 2 or fewer, so the 13th has 2.", "That's the largest frequency, which points to the mode, 2 pets, but 9 is a count of students."] },
    { lvl: "Medium", stem: "A box plot of the commute times of 41 workers shows a minimum of 8 minutes, a first quartile of 19, a median of 26, a third quartile of 34 and a maximum of 70. Which statement must be true?", choices: ["At least half of the workers commute 26 minutes or less.", "The mean commute time is 26 minutes.", "About half of the workers commute between 26 and 34 minutes.", "No worker commutes longer than 34 minutes."], answer: 0,
      why: ["The median splits the sorted data in half: the 21st of 41 times is 26, so at least 21 workers are at or below 26.", "A box plot doesn't show the mean; with the long upper whisker it is probably above 26.", "From the median to Q3 is only about a quarter of the workers, not half.", "34 is Q3. The maximum is 70, so about a quarter of the workers commute longer than 34 minutes."] },
    { lvl: "Hard", stem: "The mean of 7 numbers is 15. Two of the numbers are removed, and the mean of the remaining 5 numbers is 13. One of the removed numbers is 19. What is the other removed number?", num: 21,
      exp: "Total before: 7 × 15 = 105. Total after: 5 × 13 = 65. The two removed numbers add to 105 − 65 = 40, so the other one is 40 − 19 = 21." },
    { lvl: "Hard", stem: "A data set has 9 different positive integers. The largest value is increased by 20, and all other values stay the same. Which statement must be true?", choices: ["The mean increases and the median stays the same.", "Both the mean and the median increase.", "The median increases and the mean stays the same.", "The standard deviation decreases."], answer: 0,
      why: ["The total rises by 20, so the mean rises by 20/9. The middle (5th) value doesn't change.", "The 5th value in order is still the same number, so the median can't change.", "This reverses the two measures.", "The largest value moves farther from the center, so the spread grows."] }
  ],
  takeaway: "Find the median by sorting, use total = mean × count to work backward, and remember that outliers and skew move the mean far more than the median. Shifting every value changes the center but not the spread; scaling changes both."
};
