V.push({file:'fx04-leverage-1-100',bg:'#0B2530',fg:W,title:'Risk को math',beats:[
 ['$100 ले $10,000 को trade? 😮','सय डलरले, दस हजार डलरको ट्रेड?'],
 ['Leverage 1:100 भनेको यही हो।','लिभरेज, एक बराबर सय भनेको यही हो।'],
 ['$100 margin ले $10,000 को position।','सय डलर मार्जिनले, दस हजार डलरको पोजिसन।'],
 ['सुन्दा राम्रो लाग्छ।','सुन्दा राम्रो लाग्छ।'],
 ['तर price १% उल्टो गयो भने?','तर प्राइस एक प्रतिशत उल्टो गयो भने?'],
 ['$10,000 को १% = $100 loss।','दस हजारको एक प्रतिशत, सय डलर लस।'],
 ['तपाईंको पूरै margin खत्तम।','तपाईँको पूरै मार्जिन खत्तम्।'],
 ['Leverage ले loss पनि १०० गुणा बनाउँछ।','लिभरेजले नाफा मात्र होइन, लस पनि सय गुणा बनाउँछ।'],
 ['Position सानो, risk सानो।','पोजिसन सानो, रिस्क सानो।'],
 ['तपाईं कति leverage चलाउनुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ कति लिभरेज चलाउनुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,120,0,'now','१% move ले<br>account zero? 😮',`${C}font-weight:800;line-height:1.12`)+card(70,600,940,440,0,'now')+
  svg(70,600,940,440,0,'now',`<circle cx="170" cy="250" r="70" fill="${Y}" stroke="#B97E00" stroke-width="7"/><text x="170" y="267" font-size="46" font-weight="800" text-anchor="middle" fill="${I}">$100</text><path d="M270 250L390 250" stroke="${S}" stroke-width="10" stroke-linecap="round"/><path d="M370 225L400 250L370 275" stroke="${S}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)+
  svg(70,600,940,440,0,'growY',`<rect x="440" y="50" width="440" height="340" rx="22" fill="${Y}" stroke="#B97E00" stroke-width="7"/><text x="660" y="240" font-size="76" font-weight="800" text-anchor="middle" fill="${I}">$10,000</text>`,'data-f=".35"')+
  stamp(220,1090,640,96,1,'Leverage 1:100',Y,I)],
 [2,tx(70,280,940,84,2,'up','Margin vs Position',`${C}font-weight:800`)+card(70,400,940,640,2,'pop')+
  svg(70,400,940,640,2,'now',`<path d="M60 540L880 540" stroke="${S}" stroke-width="4"/><text x="240" y="595" font-size="40" font-weight="700" fill="${I}" text-anchor="middle">Margin</text><text x="640" y="595" font-size="40" font-weight="700" fill="${I}" text-anchor="middle">Position</text>`)+
  svg(70,400,940,640,2,'growY',`<rect x="170" y="534" width="140" height="6" rx="3" fill="${G}"/><text x="240" y="510" font-size="48" font-weight="800" fill="${G}" text-anchor="middle">$100</text>`,'data-f=".2"')+
  svg(70,400,940,640,2,'growY',`<rect x="520" y="80" width="240" height="460" rx="14" fill="${R}"/><text x="640" y="62" font-size="48" font-weight="800" fill="${R}" text-anchor="middle">$10,000</text>`,'data-f=".55"')+
  stamp(220,1080,640,84,3,'१०० गुणा ठूलो',Y,I)],
 [4,tx(70,280,940,84,4,'up','Price -१% 📉',`${C}font-weight:800`)+card(70,400,940,470,4,'pop')+
  svg(70,400,940,470,4,'now',`<text x="40" y="60" font-size="34" font-weight="600" fill="${S}">उदाहरण chart</text><path d="M40 170L900 170" stroke="${S}" stroke-width="5" stroke-dasharray="14 10"/><text x="900" y="155" font-size="34" font-weight="700" fill="${S}" text-anchor="end">Entry</text><path d="M40 420L900 420" stroke="${R}" stroke-width="5" stroke-dasharray="14 10"/><text x="40" y="405" font-size="34" font-weight="700" fill="${R}">-१%</text>`)+
  svg(70,400,940,470,4,'draw',`<path class="dr" d="M60 170L200 190L300 160L420 260L520 230L640 330L760 300L880 420" stroke="${I}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".3"')+
  tx(70,895,940,84,5,'pop','$10,000 × १% = <span style="color:'+R+'">-$100</span>',`${C}font-weight:800`)+
  stamp(220,1045,640,90,6,'Margin = $0 💥',R,W)],
 [7,tx(70,290,940,100,7,'up','Leverage = दुवैतिर',`${C}font-weight:800`)+ask(470,'१','नाफा ×१००',7)+ask(680,'२','Loss पनि ×१००',7).replace('data-b="7" data-a="left"','data-b="7" data-a="left" data-f=".5"')+ask(890,'३','Position सानो = risk सानो',8)],
 end(9,'तपाईंको<br>leverage कति?',Y,I)]});
