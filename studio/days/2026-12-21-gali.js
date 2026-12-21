const ph=(x,y,b,f,t,c)=>card(x,y,270,150,b,'pop',`<div style="${C}font-size:46px;font-weight:800;line-height:150px;color:${c}">${t}</div>`,'border-radius:24px',`data-f="${f}"`);
V.push({file:'gali-ko-kamai',bg:'#3F1D38',fg:W,title:'हल्ला र भ्युज',beats:[
 ['एउटा मान्छेले गाली गर्‍यो।','एउटा मान्छेले गाली गर्यो।'],['अर्कोले जवाफ दियो।'],['तर कमायो चाहिँ तेस्रोले। कसरी?'],
 ['एउटा गालीपछि धेरै "कडा जवाफ" भिडियो आउँछन्।','एउटा गालीपछि, धेरै कडा जवाफ भिडियो आउँछन्।'],
 ['कुरा उही, थम्बनेल नयाँ। मुद्दा हराउँछ, झगडा बाँकी रहन्छ।'],
 ['ताली बजाउने र गाली गर्ने, दुवैले भ्युज दिन्छन्।'],
 ['सेयर बजारमा पनि हल्लाले मूल्य उचाल्छ।'],
 ['हल्ला फैलाउनेले बेचेर निस्कन्छ, पछि आउने अड्किन्छ।'],
 ['त्यसैले सोध्नुहोस्: यसमा तर्क छ, कि हल्ला मात्र?','त्यसैले सोध्नुहोस्, यसमा तर्क छ, कि हल्ला मात्र?'],
 ['र हो, यो भिडियोलाई पनि यही प्रश्न सोध्नुहोस्।'],
 ['आलोचना र गालीमा के फरक? कमेन्ट गर्नुहोस्।'],['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,120,0,'now','एउटा गाली,<br>धेरै भिडियो',`${C}font-weight:800;line-height:1.12`)+card(70,620,940,400,0,'now')+
  svg(70,620,940,400,0,'pop',`<circle cx="160" cy="150" r="60" fill="${I}"/><rect x="95" y="225" width="130" height="130" rx="50" fill="${I}"/><path d="M240 80h170v80h-120l-30 30z" fill="${R}"/><text x="325" y="138" font-size="54" font-weight="800" fill="#fff" text-anchor="middle">गाली</text>`)+
  svg(70,620,940,400,1,'pop',`<circle cx="470" cy="150" r="60" fill="${S}"/><rect x="405" y="225" width="130" height="130" rx="50" fill="${S}"/><path d="M540 80h170v80h-120l-30 30z" fill="${R}"/><text x="625" y="138" font-size="54" font-weight="800" fill="#fff" text-anchor="middle">जवाफ</text>`)+
  svg(70,620,940,400,2,'pop',`<circle cx="790" cy="150" r="60" fill="${G}"/><rect x="725" y="225" width="130" height="130" rx="50" fill="${G}"/>`+[0,1,2].map(i=>`<circle cx="${740+i*50}" cy="${60-i*14}" r="26" fill="${Y}" stroke="#B97E00" stroke-width="5"/>`).join(''))+
  stamp(200,1070,680,100,2,'कमायो कसले?',Y,I,.4)],
 [3,tx(70,280,940,84,3,'up','त्यसपछिको खेल',`${C}font-weight:800`)+
  [[90,420,'कडा जवाफ!',R],[405,420,'नयाँ विवाद!',R],[720,420,'पोल खुल्यो!',R],[90,600,'सत्य यो हो!',R],[405,600,'हेर्नै पर्ने!',R],[720,600,'भाग २!',R]].map(([x,y,t,c],i)=>ph(x,y,3,(i*.14).toFixed(2),t,c)).join('')+
  stamp(110,820,860,84,4,'कुरा उही, थम्बनेल नयाँ',Y,I)+tx(70,960,940,64,4,'up','मुद्दा हरायो, झगडा बाँकी',`${C}font-weight:700`,'data-f=".5"')],
 [5,tx(70,280,940,84,5,'up','भ्युज कसले दिन्छ?',`${C}font-weight:800`)+
  card(70,420,455,400,5,'pop',`<div style="${C}font-size:150px;line-height:250px;padding-top:10px">👏</div><div style="${C}font-size:62px;font-weight:800;color:${G}">ताली</div>`)+
  card(555,420,455,400,5,'pop',`<div style="${C}font-size:150px;line-height:250px;padding-top:10px">😡</div><div style="${C}font-size:62px;font-weight:800;color:${R}">गाली</div>`,'','data-f=".25"')+
  stamp(140,900,800,110,5,'दुवैले भ्युज!',Y,I,.6)],
 [6,tx(70,280,940,84,6,'up','सेयर बजारमा पनि',`${C}font-weight:800`)+card(70,420,940,700,6,'pop')+
  svg(70,420,940,700,6,'draw',`<path class="dr" d="M70 560C250 550 330 240 520 160" stroke="${I}" stroke-width="18" fill="none" stroke-linecap="round"/>`)+tx(110,760,330,54,6,'up','हल्ला',`${C}color:${I};font-weight:800`,'data-f=".4"')+
  svg(70,420,940,700,7,'pop',`<circle cx="520" cy="160" r="34" fill="${Y}" stroke="${I}" stroke-width="8"/><text x="300" y="100" font-size="52" font-weight="800" fill="${G}">उसले बेच्यो</text>`)+
  svg(70,420,940,700,7,'draw',`<path class="dr" d="M520 160C640 140 690 470 870 580" stroke="${R}" stroke-width="18" fill="none" stroke-linecap="round"/>`,'data-f=".3"')+tx(330,960,380,52,7,'pop','पछि आउने<br>अड्कियो',`${C}color:${R};font-weight:800;line-height:1.15`,'data-f=".6"')],
 [8,tx(70,300,940,104,8,'up','सोध्नुहोस्',`${C}font-weight:800`)+
  card(90,480,900,230,8,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:72px;font-weight:800"><span>तर्क छ?</span>${tick(G)}</div>`,'','data-f=".2"')+
  card(90,750,900,230,8,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:72px;font-weight:800"><span>हल्ला मात्र?</span>${cross(R)}</div>`,'','data-f=".55"')+
  stamp(110,1050,860,84,9,'यो भिडियोलाई पनि!',Y,I)],
 end(10,'आलोचना र गालीमा<br>के फरक?',Y,I)]});
