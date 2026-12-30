const lossRow=(y,b,f)=>svg(70,y,940,80,b,'pop',[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${10+i*93}" y="0" width="80" height="80" rx="14" fill="${R}"/><text x="${50+i*93}" y="56" font-size="40" font-weight="800" fill="#fff" text-anchor="middle">L</text>`).join(''),`data-f="${f}"`);
V.push({file:'fx09-ten-losses',bg:'#3B0A14',fg:W,title:'Risk',beats:[
 ['लगातार १० loss: पैसा ३५% मात्र बाँकी! 😱','लगातार् दस लस्, पैसा पैँतीस प्रतिशत मात्र बाँकी!'],
 ['हरेक trade मा account को १०% risk गर्दा,','हरेक् ट्रेडमा, अकाउन्टको दस प्रतिशत रिस्क् गर्दा,'],
 ['$१,००० बाट १० loss पछि $३४९ मात्र।','एक हजार डलरबाट, दस लस्पछि, तीन सय उनन्चास डलर् मात्र।'],
 ['तर १% risk मा? $९०४, अझै ९०% बाँकी।','तर एक प्रतिशत रिस्क्मा? नौ सय चार डलर्, अझै नब्बे प्रतिशत बाँकी।'],
 ['लगातार loss सबैलाई आउँछ।','लगातार् लस्, सबैलाई आउँछ।'],
 ['फरक यति हो: तपाईं game मा रहनुहुन्छ कि बाहिर।','फरक् यति हो, तपाईँ खेलमा रहनुहुन्छ, कि बाहिर्।'],
 ['तपाईं कति % risk गर्नुहुन्छ? नम्बर लेख्नुहोस्।','तपाईँ कति प्रतिशत रिस्क् गर्नुहुन्छ? नम्बर् लेख्नुहोस्।'],
 ['Save गरेर आफ्नो rule बनाउनुहोस्, फलो गर्नुहोस्।','सेभ गरेर् आफ्नो रुल बनाउनुहोस्, अनि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,104,0,'now','लगातार <span style="color:'+R+'">१० LOSS</span><br>पछि बाँकी? 😱',`${C}font-weight:800;line-height:1.12`)+
  card(110,560,860,400,0,'now',`<div style="${C}font-size:52px;font-weight:700;color:${S};padding-top:40px">तपाईंको account</div><div style="${C}font-size:170px;font-weight:800;line-height:1.25;color:${R}">${cnt(100,35,'%')}</div>`,'','data-float="1" data-f="0.001"')+
  lossRow(1000,0,'.05')+
  stamp(190,1120,700,72,0,'हरेक trade मा १०% risk',Y,I,.5)],
 [1,tx(70,280,940,84,1,'up','१० loss पछि',`${C}font-weight:800`)+
  tx(70,385,940,44,1,'up','सुरु $१,००० (काल्पनिक उदाहरण, शुल्क बाहेक)',`${C}font-weight:600;opacity:.9`)+
  el(170,660,280,520,1,'now','',`border:5px dashed ${S};border-radius:16px 16px 0 0`,'data-f=".2"')+
  el(630,660,280,520,1,'now','',`border:5px dashed ${S};border-radius:16px 16px 0 0`,'data-f=".2"')+
  tx(110,1195,400,52,1,'up','१०% risk',`${C}font-weight:800;color:${R}`,'data-f=".4"')+
  tx(570,1195,400,52,3,'up','१% risk',`${C}font-weight:800;color:${G}`)+
  el(170,999,280,181,2,'growY','',`background:${R};border-radius:16px 16px 0 0`,'data-f=".1"')+
  tx(170,1020,280,64,2,'up','$३४९',`${C}font-weight:800;color:#fff`,'data-f=".4"')+
  stamp(130,560,360,56,2,'३५% बाँकी',R,W,.6)+
  el(630,710,280,470,3,'growY','',`background:${G};border-radius:16px 16px 0 0`,'data-f=".1"')+
  tx(630,730,280,64,3,'up','$९०४',`${C}font-weight:800;color:#fff`,'data-f=".4"')+
  stamp(590,560,360,56,3,'९०% बाँकी',G,W,.6)],
 [4,tx(70,290,940,96,4,'up','Loss सबैलाई आउँछ',`${C}font-weight:800`)+
  lossRow(470,4,'.2')+
  card(70,640,940,170,5,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 34px;gap:30px">${tick(G)}<div style="font-size:56px;font-weight:800">सानो risk = game मा</div></div>`)+
  card(70,850,940,170,5,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 34px;gap:30px">${cross(R)}<div style="font-size:56px;font-weight:800">ठूलो risk = बाहिर</div></div>`,'','data-f=".4"')+
  stamp(140,1090,800,80,5,'Game मा रहनुहोस् 🛡️',Y,I,.75)],
 end(6,'तपाईं कति %<br>risk गर्नुहुन्छ?',Y,I)]});
