V.push({file:'fx06-moving-stop-loss',bg:'#1E1B4B',fg:W,title:'Trader गल्ती',beats:[
 ['Plan मा -20 pip, अहिले -60! 😳','प्लानमा बीस पिपको लस, अहिले साठी!'],
 ['Price तपाईंको SL नजिक आयो।','प्राइस तपाईँको स्टप लस नजिक् आयो।'],
 ['"अलि तल सार्छु, फर्किन्छ।"','अलि तल सार्छु, फर्किन्छ।'],
 ['फेरि सार्नुभयो: -20 → -40 → -60','फेरि सार्नुभयो। बीस, चालीस, साठी।'],
 ['Loss plan भन्दा ३ गुणा ठूलो।','लस, प्लानभन्दा तीन गुणा ठूलो।'],
 ['SL सार्नु = plan तोड्नु।','स्टप लस सार्नु भनेको, प्लान तोड्नु।'],
 ['Trade अघि नै: "यहाँ गलत भए निस्कन्छु।"','ट्रेड लगाउनुअघि नै भन्नुहोस्, यहाँ गलत भए निस्कन्छु।'],
 ['अनि SL नचलाउनुहोस्। 🔒','अनि स्टप लस नचलाउनुहोस्।'],
 ['तपाईंले SL सार्नुभएको छ? हो वा होइन, कमेन्ट गर्नुहोस्।','तपाईँले स्टप लस सार्नुभएको छ? हो वा होइन, कमेन्ट गर्नुहोस्।'],
 ['-20 लाई -60 नबनाउन फलो गर्नुहोस्।','बीसलाई साठी नबनाउन, फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,116,0,'now','Plan: <span style="color:'+G+'">-20</span><br>Reality: <span style="color:'+R+'">-60</span> 😳',`${C}font-weight:800;line-height:1.12`)+
  card(110,620,860,360,0,'now',`<div style="${C}font-size:52px;font-weight:700;color:${S};padding-top:40px">तपाईंको loss (pip)</div><div style="${C}font-size:170px;font-weight:800;line-height:1.3;color:${R}">${cnt(20,60,'','-')}</div>`,'','data-float="1" data-f="0.001"')+
  stamp(160,1050,760,92,0,'SL सार्दा loss ×३',Y,I,.55)],
 [1,tx(70,280,940,84,1,'up','SL लाई तल सार्दा… 👇',`${C}font-weight:800`)+card(70,400,940,640,1,'pop')+
  svg(70,400,940,640,1,'now',`<text x="40" y="56" font-size="34" font-weight="600" fill="${S}">उदाहरण chart</text><path d="M40 120L900 120" stroke="${S}" stroke-width="5" stroke-dasharray="14 10"/><text x="900" y="105" font-size="34" font-weight="700" fill="${S}" text-anchor="end">Entry</text>`)+
  svg(70,400,940,640,1,'now',`<path d="M40 220L900 220" stroke="${R}" stroke-width="6" stroke-dasharray="18 12"/><text x="900" y="205" font-size="38" font-weight="800" fill="${R}" text-anchor="end">SL -20</text>`,'data-f=".2"')+
  svg(70,400,940,640,1,'draw',`<path class="dr" d="M60 120L160 140L240 125L330 180L400 205" stroke="${I}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".35"')+
  svg(70,400,940,640,2,'pop',`<path d="M40 320L900 320" stroke="${R}" stroke-width="6" stroke-dasharray="18 12"/><text x="900" y="305" font-size="38" font-weight="800" fill="${R}" text-anchor="end">SL -40</text><path d="M130 232L130 300" stroke="${Y}" stroke-width="10" stroke-linecap="round"/><path d="M108 280L130 306L152 280" stroke="${Y}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".3"')+
  svg(70,400,940,640,3,'draw',`<path class="dr" d="M400 205L470 190L540 260L600 305" stroke="${I}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)+
  svg(70,400,940,640,3,'pop',`<path d="M40 420L900 420" stroke="${R}" stroke-width="6" stroke-dasharray="18 12"/><text x="900" y="405" font-size="38" font-weight="800" fill="${R}" text-anchor="end">SL -60</text><path d="M210 332L210 400" stroke="${Y}" stroke-width="10" stroke-linecap="round"/><path d="M188 380L210 406L232 380" stroke="${Y}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".4"')+
  svg(70,400,940,640,3,'draw',`<path class="dr" d="M600 305L640 290L690 370L730 420" stroke="${I}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="730" cy="420" r="18" fill="${R}"/>`,'data-f=".6"')+
  svg(70,400,940,640,4,'pop',`<rect x="60" y="490" width="820" height="110" rx="20" fill="${R}"/><text x="470" y="566" font-size="56" font-weight="800" fill="#fff" text-anchor="middle">60 ÷ 20 = ३ गुणा loss</text>`)],
 [5,tx(70,280,940,90,5,'up','SL सार्नु = plan तोड्नु',`${C}font-weight:800`)+
  card(70,440,940,180,5,'pop',`<div style="${C}font-size:64px;font-weight:800;padding-top:50px">📋 Plan: SL -20 pip</div>`)+
  svg(70,440,940,180,5,'draw',`<path class="dr" d="M30 110L130 70L230 140L330 60L430 130L530 70L630 140L730 60L830 120L910 90" stroke="${R}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".45"')+
  ask(665,'१','Trade अघि नै SL तय',6)+
  ask(855,'२','गलत भए निस्कने',6).replace('data-b="6" data-a="left"','data-b="6" data-a="left" data-f=".5"')+
  stamp(160,1045,760,84,7,'Set it. Lock it. 🔒',Y,I)],
 end(8,'SL सार्नुभएको छ?<br>हो वा होइन',Y,I)]});
