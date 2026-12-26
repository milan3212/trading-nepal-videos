V.push({file:'fx05-gold-ounce-tola',bg:'#2A1C08',fg:W,title:'Gold Fact',beats:[
 ['Chart को gold price तोलामा होइन! 😮','चार्टको गोल्ड् प्राइस, तोलामा होइन।'],
 ['XAUUSD = US dollar प्रति troy ounce।','एक्स् ए यु यु एस डी भनेको, प्रति ट्रोय् आउन्स्, अमेरिकी डलर्।'],
 ['१ troy ounce = ३१.१ gram।','एक ट्रोय् आउन्स् बराबर्, एकतीस दशमलव एक ग्राम्।'],
 ['नेपालको १ तोला = ११.६६ gram।','नेपालको एक तोला बराबर्, एघार दशमलव छ छ ग्राम्।'],
 ['३१.१ ÷ ११.६६ ≈ २.६७','एकतीस दशमलव एकलाई, एघार दशमलव छ छले भाग गर्दा, करिब दुई दशमलव छ सात।'],
 ['मतलब १ ounce ≈ २.६७ तोला।','मतलब, एक आउन्स्, करिब दुई दशमलव छ सात तोला।'],
 ['Chart को number तोलाको भाउ होइन।','चार्टको नम्बर्, तोलाको भाउ होइन।'],
 ['सस्तो कि महँगो बुझ्न, पहिले unit हेर्नुहोस्।','सस्तो कि महँगो बुझ्न, पहिले युनिट हेर्नुहोस्।'],
 ['तपाईंलाई यो थाहा थियो? कमेन्ट गर्नुहोस्।','तपाईँलाई यो थाहा थियो? कमेन्ट गर्नुहोस्।'],
 ['अर्को Gold Fact चाहियो भने फलो गर्नुहोस्।','अर्को गोल्ड् फ्याक्ट् चाहियो भने फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,120,0,'now','Ounce = तोला?<br>होइन! 🤔',`${C}font-weight:800;line-height:1.12`)+card(70,600,940,440,0,'now')+
  svg(70,600,940,440,0,'now',`<path d="M470 70L470 340" stroke="#8A6A2A" stroke-width="12" stroke-linecap="round"/><path d="M180 110L760 110" stroke="#8A6A2A" stroke-width="12" stroke-linecap="round"/><path d="M380 370L560 370L520 340L420 340z" fill="#8A6A2A"/><circle cx="470" cy="70" r="16" fill="#8A6A2A"/>`)+
  svg(70,600,940,440,0,'pop',`<path d="M80 250L180 110L280 250z" fill="none" stroke="${S}" stroke-width="5"/><rect x="70" y="160" width="220" height="90" rx="12" fill="${Y}" stroke="#B97E00" stroke-width="7"/><text x="180" y="222" font-size="52" font-weight="800" text-anchor="middle" fill="${I}">1 oz</text>`,'data-f=".15"')+
  svg(70,600,940,440,0,'pop',`<path d="M660 250L760 110L860 250z" fill="none" stroke="${S}" stroke-width="5"/><rect x="705" y="195" width="110" height="55" rx="10" fill="${Y}" stroke="#B97E00" stroke-width="7"/><text x="760" y="310" font-size="50" font-weight="800" text-anchor="middle" fill="${I}">1 तोला</text>`,'data-f=".35"')+
  svg(70,600,940,440,0,'pop',`<text x="470" y="428" font-size="56" font-weight="800" text-anchor="middle" fill="${R}">Same? ❌</text>`,'data-f=".6"')+
  stamp(110,1090,860,80,1,'XAUUSD = USD / oz',Y,I)],
 [2,tx(70,280,940,100,2,'up','Ounce vs तोला ⚖️',`${C}font-weight:800`)+
  card(70,440,940,170,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:0 44px"><span style="font-size:56px;font-weight:700">1 troy oz</span><span style="font-size:84px;font-weight:800;color:${G}">31.1 g</span></div>`)+
  card(70,650,940,170,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:0 44px"><span style="font-size:56px;font-weight:700">1 तोला</span><span style="font-size:84px;font-weight:800;color:${G}">11.66 g</span></div>`)+
  tx(70,880,940,80,4,'pop','31.1 ÷ 11.66 ≈ 2.67',`${C}font-weight:800`)+
  stamp(160,1060,760,96,5,'1 oz ≈ 2.67 तोला',Y,I)],
 [6,tx(70,280,940,100,6,'up','Chart = USD / oz',`${C}font-weight:800`)+card(70,430,940,560,6,'pop')+
  svg(70,430,940,560,6,'now',`<text x="40" y="60" font-size="34" font-weight="600" fill="${S}">उदाहरण chart</text><text x="900" y="60" font-size="40" font-weight="800" fill="${G}" text-anchor="end">XAUUSD · USD/oz</text><path d="M60 480L900 480" stroke="${S}" stroke-width="4"/><path d="M60 110L60 480" stroke="${S}" stroke-width="4"/>`)+
  svg(70,430,940,560,6,'draw',`<path class="dr" d="M80 420L190 380L280 400L380 300L470 330L580 230L680 260L790 170L880 140" stroke="${I}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".2"')+
  svg(70,430,940,560,6,'pop',`<rect x="220" y="495" width="500" height="58" rx="12" fill="${R}"/><text x="470" y="537" font-size="40" font-weight="800" fill="#fff" text-anchor="middle">तोलाको भाउ होइन</text>`,'data-f=".6"')+
  stamp(160,1060,760,84,7,'पहिले unit हेर्नुहोस् 🔍',Y,I)],
 end(8,'तपाईंलाई यो<br>थाहा थियो?',Y,I)]});
