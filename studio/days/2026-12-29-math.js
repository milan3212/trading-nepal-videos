(()=>{
const H=(b,s)=>tx(70,280,940,84,b,'up',s,`${C}font-weight:800`);
const two=(y,l,r,col,b,f=0)=>card(90,y,900,190,b,'left',`<div style="display:flex;align-items:center;height:100%;padding:10px 46px 0;justify-content:space-between;font-weight:800"><span style="font-size:54px;font-weight:700">${l}</span><span style="font-size:80px;color:${col}">${r}</span></div>`,'',`data-f="${f}"`);
const ccard=(b,a,lab,x,z,col)=>card(110,620,860,380,b,a,`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">${lab}</div><div style="${C}font-size:160px;font-weight:800;line-height:1.3;color:${col}">रु ${cnt(x,z)}</div>`,'','data-float="1" data-f="0.001"');
V.push({file:'one-percent',bg:'#7F1D1D',fg:W,title:'१% घाटाको हिसाब',beats:[['के तपाईंको पैसा चुपचाप डुब्दै छ?','के तपाईँको पैसा चुपचाप डुब्दै छ?'],['हरेक ट्रेडमा १% मात्र घाटा...','हरेक ट्रेडमा एक प्रतिशत मात्र घाटा,'],['७० ट्रेडपछि आधा पैसा गायब!','सत्तरी ट्रेडपछि, आधा पैसा गायब!'],['घाटाको सीमा तोक्नुभएको छ? छ कि छैन?','घाटाको सीमा तोक्नुभएको छ? छ कि छैन?'],['यस्तै हिसाबका लागि फलो गर्नुहोस्।','यस्तै हिसाबका लागि, फलो गर्नुहोस्।']],
scenes:[
[0,tx(70,280,940,104,0,'now','पैसा चुपचाप<br><span style="color:'+Y+'">डुब्दै छ?</span>',`${C}font-weight:800;line-height:1.12`)+ccard(0,'now','तपाईंको १ लाख (उदाहरण)',100000,49500,R)+stamp(190,1060,700,92,0,'थाहै नपाई!',Y,I,.6)],
[1,H(1,'हरेक ट्रेडमा')+card(110,480,860,400,1,'pop',`<div style="${C}font-size:230px;font-weight:800;line-height:1.3;color:${R};padding-top:40px">−१%</div>`)+stamp(190,970,700,92,1,'सानो लाग्छ?',Y,I,.5)],
[2,H(2,'७० ट्रेडपछि (लगातार घाटा)')+ccard(2,'pop','बाँकी पैसा',100000,49500,R)+stamp(140,1060,800,96,2,'आधा पैसा गायब!',W,R,.6)],
end(3,'घाटाको सीमा<br>तोक्नुभएको छ?',Y,I)]});

})();
(()=>{
const H=(b,s)=>tx(70,280,940,84,b,'up',s,`${C}font-weight:800`);
const two=(y,l,r,col,b,f=0)=>card(90,y,900,190,b,'left',`<div style="display:flex;align-items:center;height:100%;padding:10px 46px 0;justify-content:space-between;font-weight:800"><span style="font-size:54px;font-weight:700">${l}</span><span style="font-size:80px;color:${col}">${r}</span></div>`,'',`data-f="${f}"`);
V.push({file:'fifty-percent',bg:'#312E81',fg:W,title:'५०% घाटाको हिसाब',beats:[['५०% घाटा भयो। ५०% कमाए पुग्छ?','पचास प्रतिशत घाटा भयो। पचास प्रतिशत कमाए पुग्छ?'],['पुग्दैन!','पुग्दैन!'],['रु १०० → रु ५०। त्यसमा ५०% थप्दा रु ७५ मात्र।','एक सय रुपैयाँ पचास भयो। त्यसमा पचास प्रतिशत थप्दा, पचहत्तर मात्र।'],['फर्किन त १००% कमाउनुपर्छ!','फर्किन त, एक सय प्रतिशत कमाउनुपर्छ!'],['थाहा थियो?','यो कुरा थाहा थियो?'],['यस्तै हिसाबका लागि फलो गर्नुहोस्।','यस्तै हिसाबका लागि, फलो गर्नुहोस्।']],
scenes:[
[0,tx(70,280,940,112,0,'now','<span style="color:'+Y+'">५०%</span> घाटा',`${C}font-weight:800`)+card(110,620,860,380,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">रु १०० मध्ये बाँकी (उदाहरण)</div><div style="${C}font-size:190px;font-weight:800;line-height:1.3;color:${R}">रु ५०</div>`)+stamp(150,1060,780,88,0,'५०% कमाए पुग्छ?',Y,I,.55)],
[1,H(1,'जवाफ')+stamp(140,620,800,190,1,'पुग्दैन!',W,R,.05)],
[2,H(2,'हिसाब हेर्नुहोस्')+two(430,'सुरु','रु १००',I,2,.02)+two(650,'५०% घाटा','रु ५०',R,2,.2)+two(870,'५०% नाफा','रु ७५',G,2,.7)],
[3,H(3,'फर्किन कति चाहिन्छ?')+card(110,480,860,420,3,'pop',`<div style="${C}font-size:220px;font-weight:800;line-height:1.3;color:${G};padding-top:50px">+१००%</div>`)+stamp(150,1000,780,92,3,'रु ५० → रु १००',Y,I,.5)],
end(4,'यो कुरा<br>थाहा थियो?',Y,I)]});

})();
(()=>{
const H=(b,s)=>tx(70,280,940,84,b,'up',s,`${C}font-weight:800`);
const no=(b,lab)=>[b,H(b,lab)+card(110,480,860,330,b,'pop',`<div style="${C}font-size:170px;font-weight:800;line-height:1.3;color:${I};padding-top:45px">${lab}</div>`)+stamp(190,940,700,110,b,'होइन!',W,R,.6)];
V.push({file:'ninety-percent',bg:'#0C4A6E',fg:W,title:'९०% घाटाको हिसाब',beats:[['९०% घटेको सेयर फर्किन कति बढ्नुपर्छ?','नब्बे प्रतिशत घटेको सेयर, फर्किन कति बढ्नुपर्छ?'],['९०%? होइन...','नब्बे प्रतिशत? होइन।'],['१००%? होइन...','एक सय प्रतिशत? होइन।'],['९००%!','नौ सय प्रतिशत!'],['तपाईंको अनुमान कति थियो?','तपाईँको अनुमान कति थियो?'],['यस्तै हिसाबका लागि फलो गर्नुहोस्।','यस्तै हिसाबका लागि, फलो गर्नुहोस्।']],
scenes:[
[0,tx(70,280,940,100,0,'now','<span style="color:'+Y+'">९०%</span> घटेको सेयर',`${C}font-weight:800`)+card(110,620,860,380,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">रु १०० बाट (उदाहरण)</div><div style="${C}font-size:190px;font-weight:800;line-height:1.3;color:${R}">रु १०</div>`)+stamp(150,1060,780,88,0,'फर्किन कति?',Y,I,.55)],
no(1,'९०%'),
no(2,'१००%'),
[3,H(3,'सही जवाफ')+card(110,480,860,420,3,'pop',`<div style="${C}font-size:220px;font-weight:800;line-height:1.3;color:${G};padding-top:50px">+९००%</div>`)+stamp(150,1000,780,92,3,'रु १० → रु १००',Y,I,.4)],
end(4,'तपाईंको अनुमान<br>कति थियो?',Y,I)]});

})();
(()=>{
const H=(b,s)=>tx(70,280,940,84,b,'up',s,`${C}font-weight:800`);
const two=(y,l,r,col,b,f=0)=>card(90,y,900,190,b,'left',`<div style="display:flex;align-items:center;height:100%;padding:10px 46px 0;justify-content:space-between;font-weight:800"><span style="font-size:54px;font-weight:700">${l}</span><span style="font-size:80px;color:${col}">${r}</span></div>`,'',`data-f="${f}"`);
const ccard=(b,lab,a,z,col)=>card(110,620,860,380,b,'pop',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">${lab}</div><div style="${C}font-size:140px;font-weight:800;line-height:1.3;color:${col}">रु ${cnt(a,z)}</div>`,'','data-float="1" data-f="0.001"');
V.push({file:'monthly-5000',bg:'#064E3B',fg:W,title:'महिनाको ५ हजार',beats:[['महिनाको रु ५,०००... १० वर्षमा कति?','महिनाको पाँच हजार, दस वर्षमा कति हुन्छ?'],['घरमा राखे: रु ६ लाख','घरमा राखे, छ लाख।'],['वर्षको १०% प्रतिफल मान्ने हो भने...','वर्षको दस प्रतिशत प्रतिफल मान्ने हो भने,'],['करिब रु १० लाख!','करिब दस लाख!'],['उदाहरण मात्र, प्रतिफलको ग्यारेन्टी हुँदैन।','यो उदाहरण मात्र हो, प्रतिफलको ग्यारेन्टी हुँदैन।'],['तपाईं महिनाको कति बचाउनुहुन्छ?','तपाईँ महिनाको कति बचाउनुहुन्छ?'],['यस्तै हिसाबका लागि फलो गर्नुहोस्।','यस्तै हिसाबका लागि, फलो गर्नुहोस्।']],
scenes:[
[0,tx(70,280,940,110,0,'now','महिनाको<br><span style="color:'+Y+'">रु ५,०००</span>',`${C}font-weight:800;line-height:1.12`)+card(110,620,860,380,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">१० वर्षपछि</div><div style="${C}font-size:170px;font-weight:800;line-height:1.3;color:${R}">रु ?</div>`)+stamp(190,1060,700,92,0,'कति हुन्छ?',Y,I,.55)],
[1,H(1,'घरमा राख्दा')+ccard(1,'१० वर्षमा जम्मा',0,600000,I)+stamp(190,1060,700,92,1,'रु ५,००० × १२०',Y,I,.3)],
[2,H(2,'वर्षको १०% मान्दा')+two(430,'हरेक महिना','रु ५,०००',I,2,.05)+two(650,'प्रतिफल (अनुमान)','१०%',G,2,.4)+two(870,'समय','१० वर्ष',I,2,.7)],
[3,H(3,'करिब १० लाख!')+card(110,620,860,380,3,'pop',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">१० वर्षपछि (उदाहरण)</div><div style="${C}font-size:140px;font-weight:800;line-height:1.3;color:${G}">रु १०,२४,०००</div>`)+stamp(190,1060,700,92,3,'फरक: करिब ४ लाख',Y,I,.4)],
[4,H(4,'ध्यान दिनुहोस्')+card(110,470,860,420,4,'pop',`<div style="${C}font-size:76px;font-weight:800;line-height:1.4;padding-top:60px">उदाहरण मात्र<br><span style="color:${R}">ग्यारेन्टी होइन</span></div>`)],
end(5,'महिनाको कति<br>बचाउनुहुन्छ?',Y,I)]});

})();
(()=>{
const H=(b,s)=>tx(70,280,940,84,b,'up',s,`${C}font-weight:800`);
const two=(y,l,r,col,b,f=0)=>card(90,y,900,190,b,'left',`<div style="display:flex;align-items:center;height:100%;padding:10px 46px 0;justify-content:space-between;font-weight:800"><span style="font-size:54px;font-weight:700">${l}</span><span style="font-size:80px;color:${col}">${r}</span></div>`,'',`data-f="${f}"`);
const bigc=(b,a,html,f=0)=>card(110,480,860,420,b,a,`<div style="${C}font-weight:800;line-height:1.3;padding-top:50px">${html}</div>`,'',`data-f="${f}"`);
V.push({file:'double-money',bg:'#134E4A',fg:W,title:'पैसा दोब्बर',beats:[['तपाईंको पैसा दोब्बर हुन कति वर्ष लाग्छ?','तपाईँको पैसा दोब्बर हुन, कति वर्ष लाग्छ?'],['एउटा सजिलो हिसाब छ...','एउटा सजिलो हिसाब छ।'],['७२ लाई वार्षिक प्रतिफलले भाग गर्नुहोस्!','बहत्तरलाई, वार्षिक प्रतिफलले भाग गर्नुहोस्!'],['८% भए... करिब ९ वर्ष।','आठ प्रतिशत भए, करिब नौ वर्ष।'],['तपाईंको बैंकले कति दिन्छ?','तपाईँको बैंकले कति दिन्छ?'],['यस्तै हिसाबका लागि फलो गर्नुहोस्।','यस्तै हिसाबका लागि, फलो गर्नुहोस्।']],
scenes:[
[0,tx(70,280,940,104,0,'now','पैसा <span style="color:'+Y+'">दोब्बर</span><br>कहिले?',`${C}font-weight:800;line-height:1.12`)+bigc(0,'now',`<div style="font-size:90px;color:${I}">रु १ लाख</div><div style="font-size:90px;color:${S}">↓</div><div style="font-size:100px;color:${G}">रु २ लाख</div>`).replace('top:480px','top:600px')+stamp(190,1080,700,92,0,'कति वर्ष?',Y,I,.55)],
[1,H(1,'सजिलो हिसाब')+bigc(1,'pop',`<div style="font-size:250px;color:${R}">७२</div>`)+stamp(120,970,840,84,1,'यो अंक याद राख्नुहोस्',Y,I,.4)],
[2,H(2,'सूत्र')+bigc(2,'pop',`<div style="font-size:110px;color:${I};padding-top:40px">७२ ÷ प्रतिफल<br><span style="color:${G}">= वर्ष</span></div>`)],
[3,H(3,'उदाहरण')+two(430,'वार्षिक प्रतिफल','८%',I,3,.02)+two(650,'७२ ÷ ८','९',I,3,.3)+two(870,'दोब्बर हुने समय','करिब ९ वर्ष',G,3,.55)],
end(4,'तपाईंको बैंकले<br>कति दिन्छ?',Y,I)]});

})();(()=>{
const H=(b,s)=>tx(70,280,940,84,b,'up',s,`${C}font-weight:800`);
const big=(b,html)=>card(110,480,860,420,b,'pop',`<div style="${C}font-weight:800;line-height:1.35;padding-top:70px">${html}</div>`);
V.push({file:'asset-vs-liability',bg:'#3F2A14',fg:W,title:'सम्पत्ति र दायित्व',
beats:[['तपाईंको मोटरसाइकल सम्पत्ति हो कि खर्च?','तपाईँको मोटरसाइकल, सम्पत्ति हो कि खर्च?'],['रिच ड्याड पुअर ड्याड किताबको एउटा सजिलो कसी...','रिच ड्याड पुअर ड्याड किताबले, एउटा सजिलो कसी दिन्छ।'],['पैसा लैजाने = दायित्व','जसले खल्तीबाट पैसा लैजान्छ, त्यो दायित्व।'],['पैसा ल्याउने = सम्पत्ति!','जसले खल्तीमा पैसा ल्याउँछ, त्यो सम्पत्ति!'],['तर त्यही मोटरसाइकलले कमाइ गराउँछ भने?','तर त्यही मोटरसाइकलले कमाइ गराउँछ भने?'],['तपाईंको सबैभन्दा ठूलो सम्पत्ति के हो?','तपाईँको सबैभन्दा ठूलो सम्पत्ति के हो? कमेन्टमा लेख्नुहोस्!'],['यस्तै कुराका लागि फलो गर्नुहोस्।','यस्तै कुराका लागि, फलो गर्नुहोस्।']],
scenes:[
[0,tx(70,280,940,104,0,'now','<span style="color:'+Y+'">मोटरसाइकल</span><br>सम्पत्ति कि खर्च?',`${C}font-weight:800;line-height:1.15`)+card(110,620,860,380,0,'now',`<div style="${C}font-size:230px;line-height:1.5">🏍️</div>`)+stamp(190,1060,700,92,0,'के हो?',Y,I,.5)],
[1,H(1,'एउटा सजिलो कसी')+big(1,`<div style="font-size:250px">📘</div>`)+stamp(140,970,800,88,1,'रिच ड्याड पुअर ड्याड',Y,I,.4)],
[2,H(2,'दायित्व')+big(2,`<div style="font-size:200px">👛➡️💸</div><div style="font-size:70px;color:${R}">पैसा बाहिर</div>`)],
[3,H(3,'सम्पत्ति')+big(3,`<div style="font-size:200px">💰➡️👛</div><div style="font-size:70px;color:${G}">पैसा भित्र</div>`)],
[4,H(4,'तर यदि...')+big(4,`<div style="font-size:88px;color:${I}">🏍️ + कमाइ<br><span style="color:${G}">= सम्पत्ति?</span></div>`)+stamp(140,990,800,84,4,'खर्च कटाएर हेर्नुहोस्',Y,I,.4)],
end(5,'तपाईंको ठूलो<br>सम्पत्ति के हो?',Y,I)]});
})();
