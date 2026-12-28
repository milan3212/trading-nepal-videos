const fxCandles=(from,to,f)=>svg(70,420,940,640,0,'pop',Array.from({length:to-from},(_,k)=>{const i=from+k,x=60+i*95,t=560-i*40;return `<path d="M${x+30} ${t-22}L${x+30} ${t+92}" stroke="${G}" stroke-width="6"/><rect x="${x}" y="${t}" width="60" height="70" rx="8" fill="${G}"/>`}).join(''),`data-f="${f}"`);
const fxBus=(x,y,col)=>`<g transform="translate(${x} ${y})"><rect x="0" y="0" width="280" height="130" rx="26" fill="${col}"/>${[0,1,2,3].map(i=>`<rect x="${22+i*62}" y="20" width="48" height="46" rx="8" fill="#DCEBFF"/>`).join('')}<rect x="0" y="92" width="280" height="12" fill="${I}" opacity=".25"/><circle cx="62" cy="134" r="24" fill="${I}"/><circle cx="218" cy="134" r="24" fill="${I}"/></g>`;
V.push({file:'fx07-fomo-bought-top',bg:'#3A1406',fg:W,title:'POV Trader',beats:[
 ['POV: ठीक top मा buy गर्नुभयो! 😅','तपाईँले ठीक् टपमा किन्नुभयो!'],
 ['३ घण्टादेखि price माथि मात्र। 🚀','तीन घण्टादेखि प्राइस माथि मात्र।'],
 ['"अहिले नकिने पछुताउँछु!" अनि BUY।','अहिले नकिने पछुताउँछु! अनि किन्नुभयो।'],
 ['ठीक त्यहीबेला price घुम्यो। 📉','ठीक् त्यहीबेला प्राइस घुम्यो।'],
 ['FOMO ले सबैभन्दा late entry गराउँछ।','फोमोले सबैभन्दा ढिलो इन्ट्री गराउँछ।'],
 ['छुटेको bus पछि नदौडनुहोस्। 🚌','छुटेको बसको पछि नदौडनुहोस्।'],
 ['अर्को bus आउँछ: plan को entry पर्खनुहोस्।','अर्को बस आउँछ। प्लानको इन्ट्री पर्खनुहोस्।'],
 ['यो POV तपाईंको हो? हो वा होइन, कमेन्ट गर्नुहोस्।','यो कुरा तपाईँको हो? हो वा होइन, कमेन्ट गर्नुहोस्।'],
 ['Top मा नकिन्न फलो गर्नुहोस्।','टपमा नकिन्न, फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,96,0,'now','POV: <span style="color:'+Y+'">TOP</span> मा BUY 😅',`${C}font-weight:800`)+
  card(70,420,940,640,0,'now','','','data-f="0.001"')+
  tx(110,450,860,54,0,'now','⏱ '+cnt(0,3)+' घण्टादेखि हरियो 🚀',`${C}font-weight:800;color:${I}`,'data-f="0.001"')+
  fxCandles(0,3,'0.001')+fxCandles(3,6,'.25')+fxCandles(6,9,'.5')+
  stamp(190,1090,700,90,0,'Top मा buy! 😅',Y,I,.6)+
  svg(70,420,940,640,2,'pop',`<rect x="40" y="130" width="560" height="100" rx="24" fill="${I}"/><text x="320" y="196" font-size="42" font-weight="800" fill="${W}" text-anchor="middle">"अहिले नकिने पछुताउँछु!"</text>`)+
  svg(70,420,940,640,2,'pop',`<rect x="730" y="120" width="190" height="80" rx="20" fill="${G}"/><text x="825" y="176" font-size="48" font-weight="800" fill="#fff" text-anchor="middle">BUY</text><path d="M850 205L850 228" stroke="${G}" stroke-width="8" stroke-linecap="round"/>`,'data-f=".55"')],
 [3,tx(70,280,940,90,3,'up','ठीक त्यहीबेला… 📉',`${C}font-weight:800`)+card(70,420,940,640,3,'pop')+
  svg(70,420,940,640,3,'now',`<text x="40" y="60" font-size="34" font-weight="600" fill="${S}">उदाहरण chart</text><path d="M60 560L160 520L260 500L360 430L460 400L560 320L640 260L700 180" stroke="${G}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="700" cy="180" r="20" fill="${Y}" stroke="${I}" stroke-width="5"/><text x="680" y="130" font-size="38" font-weight="800" fill="${I}" text-anchor="end">तपाईंको entry</text>`)+
  svg(70,420,940,640,3,'draw',`<path class="dr" d="M700 180L760 300L800 270L880 540" stroke="${R}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".3"')+
  svg(70,420,940,640,3,'pop',`<text x="840" y="600" font-size="40" font-weight="800" fill="${R}" text-anchor="end">Price घुम्यो</text>`,'data-f=".7"')+
  stamp(140,1090,800,84,4,'FOMO = late entry',Y,I,.1)],
 [5,tx(70,280,940,90,5,'up','छुटेको bus 🚌',`${C}font-weight:800`)+
  card(70,420,940,300,5,'pop')+
  svg(70,420,940,300,5,'now',fxBus(40,70,'#9CA3AF')+`<text x="390" y="135" font-size="52" font-weight="800" fill="${I}">पछि नदौडनुहोस्</text><text x="390" y="205" font-size="42" font-weight="600" fill="${S}">(FOMO entry)</text>`)+
  tx(870,450,90,0,5,'pop',cross(R),'','data-f=".4"')+
  card(70,770,940,300,6,'left')+
  svg(70,770,940,300,6,'now',fxBus(40,70,Y)+`<text x="390" y="135" font-size="52" font-weight="800" fill="${I}">अर्को bus आउँछ</text><text x="390" y="205" font-size="42" font-weight="600" fill="${S}">= plan को entry</text>`)+
  tx(870,795,90,0,6,'pop',tick(G),'','data-f=".4"')+
  stamp(160,1110,760,72,6,'Plan को entry पर्खनुहोस्',W,I,.65)],
 end(7,'यो POV<br>तपाईंको हो?',Y,I)]});
