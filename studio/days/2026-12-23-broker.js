const fr=(b,f,buy,sell,q)=>el(110,0,860,0,b,'left',`<div style="display:flex;justify-content:space-between;font-size:46px;font-weight:800;padding:18px 34px 6px;gap:20px;border-top:3px solid #E4DDCC"><span style="color:${G}">Buyer ${buy}</span><span style="color:${R}">Seller ${sell}</span><span style="white-space:nowrap;color:${I}">${q} कित्ता</span></div>`,'',`data-f="${f}"`);
V.push({file:'broker-floorsheet-v2',bg:'#1E293B',fg:W,title:'Floorsheet',beats:[
 ['Broker ले धेरै किन्यो, अब भाउ बढ्छ? सधैँ होइन!','ब्रोकरले धेरै किन्यो, अब भाउ बढ्छ? सधैँ होइन!'],
 ['Floorsheet मा हरेक कारोबार देखिन्छ: कुन broker ले किन्यो, कुनले बेच्यो।','फ्लोरसिटमा हरेक कारोबार देखिन्छ, कुन ब्रोकरले किन्यो, कुनले बेच्यो।'],
 ['एउटै broker ले लगातार धेरै किने, त्यसलाई accumulation भन्छन्।','एउटै ब्रोकरले लगातार धेरै किने, त्यसलाई एक्युमुलेसन भन्छन्।'],
 ['लगातार धेरै बेचे, distribution।','लगातार धेरै बेचे, डिस्ट्रिब्युसन।'],
 ['तर एउटा broker भित्र हजारौँ ग्राहक हुन्छन्।','तर एउटा ब्रोकरभित्र हजारौँ ग्राहक हुन्छन्।'],
 ['एउटै broker बाट किन्ने र बेच्ने दुवै हुन्छन्।','एउटै ब्रोकरबाट किन्ने र बेच्ने दुवै हुन्छन्।'],
 ['त्यसैले broker data अनुमान मात्र हो, प्रमाण होइन।','त्यसैले ब्रोकर डाटा अनुमान मात्र हो, प्रमाण होइन।'],
 ['Broker भन्दा पहिला कम्पनीको नाफा र आफ्नो जोखिम हेर्नुहोस्।','ब्रोकरभन्दा पहिला कम्पनीको नाफा र आफ्नो जोखिम हेर्नुहोस्।'],
 ['तपाईं broker data हेरेर किन्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ ब्रोकर डाटा हेरेर किन्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','Broker ले धेरै<br>किन्यो, अब बढ्छ?',`${C}font-weight:800;line-height:1.12`)+svg(290,640,500,380,0,'now',`<rect x="0" y="0" width="500" height="380" rx="30" fill="${W}"/>${[0,1,2,3].map(i=>`<rect x="${60+i*105}" y="${300-60-i*55}" width="70" height="${60+i*55}" rx="8" fill="${G}"/>`).join('')}<text x="250" y="70" font-size="80" font-weight="800" fill="${R}" text-anchor="middle">?</text>`,'data-float="1"')+stamp(240,1070,600,104,0,'सधैँ होइन!',Y,I,.6)],
 [1,tx(70,280,940,84,1,'up','Floorsheet भनेको',`${C}font-weight:800`)+card(90,420,900,520,1,'pop',`<div style="${C}font-size:44px;font-weight:700;color:${S};padding:26px 0 10px">हरेक कारोबारको अभिलेख (उदाहरण)</div>`)+
  fr(1,.3,'58','34','1,000').replace('top:0px','top:540px')+fr(1,.5,'21','58','500').replace('top:0px','top:640px')+fr(1,.7,'58','45','2,000').replace('top:0px','top:740px')+tx(70,990,940,52,1,'up','स्रोत: NEPSE floorsheet (सार्वजनिक)',`${C}font-weight:600;opacity:.9`,'data-f=".8"')],
 [2,tx(70,280,940,84,2,'up','Accumulation vs Distribution',`${C}font-size:70px;font-weight:800`)+
  card(90,430,900,300,2,'left',`<div style="${C}padding-top:40px;font-size:60px;font-weight:800;color:${G}">लगातार धेरै किन्यो</div><div style="${C}font-size:72px;font-weight:800">Accumulation 📈</div>`)+
  card(90,770,900,300,3,'left',`<div style="${C}padding-top:40px;font-size:60px;font-weight:800;color:${R}">लगातार धेरै बेच्यो</div><div style="${C}font-size:72px;font-weight:800">Distribution 📉</div>`)],
 [4,tx(70,290,940,100,4,'up','तर ध्यान दिनुहोस्',`${C}font-weight:800`)+ask(470,'१','१ broker = हजारौँ ग्राहक',4)+ask(680,'२','किन्ने र बेच्ने दुवै',5)+ask(890,'३','अनुमान मात्र, प्रमाण होइन',6)+stamp(110,1100,860,76,7,'पहिला नाफा र जोखिम',Y,I)],
 end(8,'Broker data हेरेर<br>किन्नुहुन्छ?',Y,I)]});
