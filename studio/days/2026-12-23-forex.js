V.push({file:'fx02-esma-74-89',bg:'#2A0F1E',fg:W,title:'एउटा number',beats:[
 ['७४-८९% retail CFD account ले पैसा गुमाउँछन्।','चौहत्तर् देखि उनान्नब्बे प्रतिशत रिटेल सी एफ डी खाताले पैसा गुमाउँछन्।'],
 ['यो Europe को regulator ESMA को data हो।','यो युरोपको रेगुलेटर्, ई एस एम एको डाटा हो।'],
 ['अर्थात् सय account मा ७४ देखि ८९ loss मा।','अर्थात्, सय खातामा चौहत्तर् देखि उनान्नब्बे घाटामा।'],
 ['धेरैले दोहोर्‍याउने तीन गल्ती:','धेरैले दोहोर्‍याउने तीन गल्ती।'],
 ['एक: धेरै leverage।','एक, धेरै लिभरेज।'],
 ['दुई: rule बिना trade।','दुई, रुल बिना ट्रेड।'],
 ['तीन: loss पछि revenge trade।','तीन, लस पछि रिभेन्ज ट्रेड।'],
 ['उपाय: नाफाभन्दा पहिले loss सानो राख्ने rule।','उपाय, नाफाभन्दा पहिले लस सानो राख्ने रुल।'],
 ['यो number देखेपछि पनि trade गर्नुहुन्छ? कमेन्ट गर्नुहोस्।','यो नम्बर् देखेपछि पनि ट्रेड गर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,330,940,130,0,'stamp',`<span style="font-size:210px;color:#FF5A6E">७४-८९%</span>`,`${C}font-weight:800;line-height:1`)+
  tx(70,640,940,84,0,'up','Retail CFD account<br>loss मा 📉',`${C}font-weight:800;line-height:1.15`,'data-f=".3"')+
  stamp(160,1000,760,80,1,'स्रोत: ESMA, Europe',Y,I)],
 [2,tx(70,290,940,84,2,'up','सय account मा',`${C}font-weight:800`)+card(70,420,940,760,2,'pop')+
  svg(70,420,940,760,2,'now',[...Array(100)].map((_,i)=>`<circle cx="${110+(i%10)*80}" cy="${70+Math.floor(i/10)*58}" r="24" fill="${i<74?R:i<89?'#F28C28':G}"/>`).join('')+
  `<circle cx="120" cy="680" r="20" fill="${R}"/><text x="155" y="694" font-size="38" font-weight="700" fill="${I}">७४ loss</text><circle cx="400" cy="680" r="20" fill="#F28C28"/><text x="435" y="694" font-size="38" font-weight="700" fill="${I}">८९ सम्म</text><circle cx="680" cy="680" r="20" fill="${G}"/><text x="715" y="694" font-size="38" font-weight="700" fill="${I}">बाँकी</text>`)],
 [3,tx(70,290,940,104,3,'up','३ गल्ती',`${C}font-weight:800`)+ask(470,'१','धेरै leverage 🚀',4)+ask(680,'२','Rule बिना trade 📋',5)+ask(890,'३','Revenge trade 😡',6)],
 [7,tx(70,290,940,104,7,'up','उपाय',`${C}font-weight:800`)+card(70,450,940,560,7,'pop')+
  svg(70,450,940,560,7,'now',`<path d="M60 120L880 120" stroke="${S}" stroke-width="4"/><text x="235" y="80" font-size="40" font-weight="700" fill="${I}" text-anchor="middle">Rule बिना</text><text x="705" y="80" font-size="40" font-weight="700" fill="${I}" text-anchor="middle">Rule सहित</text>`)+
  svg(70,450,940,560,7,'growY',`<rect x="135" y="120" width="200" height="380" rx="14" fill="${R}"/>`,'data-f=".2"')+
  svg(70,450,940,560,7,'growY',`<rect x="605" y="120" width="200" height="90" rx="14" fill="${R}"/><text x="705" y="270" font-size="44" font-weight="800" fill="${G}" text-anchor="middle">Loss सानो</text>`,'data-f=".5"')+
  stamp(170,1080,740,84,7,'Loss सानो, पहिले',Y,I,.7)],
 end(8,'यो number देखेर<br>पनि trade?',Y,I)]});
