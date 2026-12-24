V.push({file:'fx03-revenge-trading',bg:'#1F1030',fg:W,title:'Trader मनोविज्ञान',beats:[
 ['एउटा loss पछि लगातार ५ trade?','एउटा लस पछि, लगातार् पाँच ट्रेड?'],
 ['पहिलो trade loss। रिस उठ्यो।','पहिलो ट्रेड लस। रिस उठ्यो।'],
 ['"अब recover गर्छु" भन्दै lot double।','अब रिकभर् गर्छु भन्दै, लट डबल।'],
 ['तेस्रो, चौथो, पाँचौँ... plan बिना।','तेस्रो, चौथो, पाँचौँ, प्लान बिना।'],
 ['उही SL मा कुल loss पहिलोको ३१ गुणा।','उही स्टप लसमा, जम्मा लस पहिलोको एकतीस गुणा।'],
 ['यसलाई revenge trading भनिन्छ।','यसलाई रिभेन्ज् ट्रेडिङ भनिन्छ।'],
 ['Rule: दिनमा २ loss भए screen बन्द।','रुल सजिलो छ, दिनमा दुई लस भए, स्क्रिन बन्द्।'],
 ['भोलि नयाँ दिन।','भोलि नयाँ दिन।'],
 ['तपाईंले कति revenge trade गर्नुभएको छ? कमेन्ट गर्नुहोस्।','तपाईँले कति वटा रिभेन्ज् ट्रेड गर्नुभएको छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,112,0,'now','Loss पछि<br>लगातार trade 😡',`${C}font-weight:800;line-height:1.12`)+
  card(220,610,640,400,0,'pop',`<div style="${C}font-size:56px;font-weight:700;color:${S};padding-top:46px">Trade नम्बर</div><div style="${C}font-size:220px;font-weight:800;line-height:1.2;color:${R}">${cnt(1,5)}</div>`)+
  stamp(220,1090,640,84,1,'Loss → रिस',Y,I,.3)],
 [2,tx(70,280,940,84,2,'up','Lot double हुँदै',`${C}font-weight:800`)+card(70,400,940,630,2,'pop')+
  svg(70,400,940,630,2,'now',`<text x="40" y="60" font-size="34" font-weight="600" fill="${S}">उदाहरण, उही SL</text><path d="M40 500L900 500" stroke="${S}" stroke-width="4"/>`+
   ['0.01','0.02','0.04','0.08','0.16'].map((l,i)=>`<text x="${150+i*170}" y="555" font-size="38" font-weight="700" fill="${I}" text-anchor="middle">${l}</text>`).join(''))+
  [1,2,4,8,16].map((m,i)=>svg(70,400,940,630,i<2?2:3,'growY',`<rect x="${90+i*170}" y="${500-m*25}" width="120" height="${m*25}" rx="12" fill="${R}"/><text x="${150+i*170}" y="${485-m*25}" font-size="40" font-weight="800" fill="${R}" text-anchor="middle">${m}x</text>`,`data-f="${i<2?(.3+i*.3):(i-2)*.3}"`)).join('')+
  stamp(120,1070,840,80,4,'कुल loss: ३१ गुणा',Y,I)],
 [5,tx(70,290,940,100,5,'up','Revenge trading',`${C}font-weight:800`)+ask(470,'१','Loss 📉',5)+ask(680,'२','रिस 😡',5).replace('data-b="5" data-a="left"','data-b="5" data-a="left" data-f=".35"')+ask(890,'३','५ trade, plan बिना',5).replace('data-b="5" data-a="left"','data-b="5" data-a="left" data-f=".7"')],
 [6,tx(70,290,940,100,6,'up','Rule',`${C}font-weight:800`)+stamp(120,450,840,96,6,'२ loss = STOP 🛑',R,W,.2)+
  card(170,660,740,440,7,'pop')+
  svg(170,660,740,440,7,'now',`<rect x="90" y="300" width="380" height="26" rx="10" fill="${I}"/><rect x="120" y="270" width="320" height="34" rx="8" fill="${S}"/>`+
   `<path d="M530 210h110v90a40 40 0 0 1-40 40h-30a40 40 0 0 1-40-40z" fill="${Y}"/><path d="M640 230a28 28 0 0 1 0 56" stroke="${Y}" stroke-width="12" fill="none"/>`+
   `<path d="M560 190c-20-30 20-50 0-80M610 190c-20-30 20-50 0-80" stroke="${S}" stroke-width="8" fill="none" stroke-linecap="round"/>`+
   `<text x="370" y="410" font-size="52" font-weight="800" fill="${I}" text-anchor="middle">भोलि नयाँ दिन</text>`)],
 end(8,'कति revenge<br>trade गर्नुभयो?',Y,I)]});
