const small=[[60,300,320,292,336],[150,312,296,288,320],[240,298,316,290,326],[330,308,300,292,318],[420,300,312,294,322],[510,310,302,294,318]];
const candles=small.map(([x,o,c,h,l])=>{const col=c<o?G:R;return `<path d="M${x+22} ${h}L${x+22} ${l}" stroke="${col}" stroke-width="6"/><rect x="${x}" y="${Math.min(o,c)}" width="44" height="${Math.max(8,Math.abs(o-c))}" rx="6" fill="${col}"/>`}).join('');
V.push({file:'fx12-news-spread',bg:'#12324A',fg:W,title:'Chart Story',beats:[
 ['News आयो, gold एकै मिनेटमा धेरै हल्लियो! 😳','न्युज् आयो, गोल्ड् एकै मिनेटमा धेरै हल्लियो!'],
 ['जस्तै US jobs report वा inflation data।','जस्तै, यु एस् जब्स् रिपोर्ट्, वा इन्फ्लेसन् डाटा।'],
 ['त्यतिबेला spread चौडा हुन सक्छ।','त्यतिबेला स्प्रेड् चौडा हुन् सक्छ।'],
 ['SL भन्दा टाढा fill हुन सक्छ, यो slippage हो।','स्टप् लस् भन्दा टाढा फिल् हुन् सक्छ, यो स्लिपेज् हो।'],
 ['नियम १: पहिले economic calendar हेर्ने।','नियम् एक, पहिले इकोनोमिक् क्यालेन्डर् हेर्ने।'],
 ['नियम २: news अघि र पछि केही मिनेट trade नगर्ने।','नियम् दुई, न्युज् अघि र पछि केही मिनेट् ट्रेड् नगर्ने।'],
 ['नियम ३: नत्र position सानो राख्ने।','नियम् तीन, नत्र पोजिसन् सानो राख्ने।'],
 ['News = spread ↑ + slippage','याद राख्नुहोस्, न्युज् भनेको चौडा स्प्रेड् र स्लिपेज्।'],
 ['तपाईं news मा trade गर्नुहुन्छ? हो वा होइन?','तपाईँ न्युज्मा ट्रेड् गर्नुहुन्छ? हो वा होइन्, कमेन्ट् गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,110,0,'now','News आयो,<br><span style="color:'+Y+'">ठूलो candle!</span> ⚡',`${C}font-weight:800;line-height:1.12`)+
  card(70,560,940,480,0,'now','','background:#0A1C2C;border:4px solid #2E5370','data-float="1" data-f="0.001"')+
  svg(70,560,940,480,0,'now',candles+`<path d="M20 430L920 430" stroke="${S}" stroke-width="3"/><text x="30" y="60" font-size="36" font-weight="700" fill="${S}">XAUUSD · काल्पनिक चित्र</text>`,'data-f="0.001"')+
  svg(70,560,940,480,0,'draw',`<path class="dr" d="M682 310L682 40" stroke="${G}" stroke-width="8" fill="none"/>`,'data-f=".12"')+
  svg(70,560,940,480,0,'growY',`<rect x="650" y="70" width="64" height="240" rx="8" fill="${G}"/>`,'data-f=".15"')+
  stamp(570,1070,440,80,0,'News ⚡',Y,I,.45)],
 [1,tx(70,280,940,96,1,'up','कस्तो news?',`${C}font-weight:800`)+
  card(70,460,940,230,1,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 40px;gap:36px"><div style="font-size:110px">💼</div><div style="font-size:70px;font-weight:800">US jobs report</div></div>`)+
  card(70,760,940,230,1,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 40px;gap:36px"><div style="font-size:110px">📊</div><div style="font-size:70px;font-weight:800">Inflation data</div></div>`,'','data-f=".45"')],
 [2,tx(70,280,940,100,2,'up','Spread चौडा ↔',`${C}font-weight:800`)+
  card(70,440,940,600,2,'pop','','background:#0A1C2C;border:4px solid #2E5370')+
  svg(70,440,940,600,2,'now',`<text x="40" y="70" font-size="40" font-weight="800" fill="${S}">सामान्य</text><path d="M40 130L420 130" stroke="${R}" stroke-width="8"/><path d="M40 160L420 160" stroke="${G}" stroke-width="8"/><text x="40" y="215" font-size="36" font-weight="700" fill="${W}">Ask / Bid नजिक</text>`,'data-f=".05"')+
  svg(70,440,940,600,2,'pop',`<text x="500" y="70" font-size="40" font-weight="800" fill="${Y}">News बेला</text><path d="M500 120L900 120" stroke="${R}" stroke-width="8"/><path d="M500 280L900 280" stroke="${G}" stroke-width="8"/><path d="M700 132L700 268" stroke="${Y}" stroke-width="6"/><path d="M680 150L700 128L720 150M680 250L700 272L720 250" stroke="${Y}" stroke-width="6" fill="none"/><text x="500" y="335" font-size="36" font-weight="700" fill="${W}">Ask / Bid टाढा</text>`,'data-f=".4"')+
  svg(70,440,940,600,3,'now',`<path d="M40 430L900 430" stroke="${Y}" stroke-width="6" stroke-dasharray="20 12"/><text x="50" y="415" font-size="38" font-weight="800" fill="${Y}">तपाईंको SL</text>`)+
  svg(70,440,940,600,3,'pop',`<circle cx="700" cy="540" r="26" fill="${R}"/><path d="M700 440L700 510" stroke="${R}" stroke-width="7"/><path d="M684 494L700 514L716 494" stroke="${R}" stroke-width="7" fill="none"/><text x="745" y="555" font-size="38" font-weight="800" fill="${R}">Fill यहाँ</text>`,'data-f=".35"')+
  stamp(190,1080,700,84,3,'Slippage 😬',R,W,.6)],
 [4,tx(70,280,940,100,4,'up','३ नियम',`${C}font-weight:800`)+
  ask(440,'१','Economic calendar 📅',4)+
  ask(660,'२','News अघि-पछि पर्खने ⏳',5)+
  ask(880,'३','नत्र position सानो',6)],
 [7,tx(70,280,940,96,7,'up','याद राख्नुहोस्',`${C}font-weight:800`)+
  card(70,440,940,420,7,'pop',`<div style="${C}font-size:96px;font-weight:800;padding-top:70px;line-height:1.25">News =<br><span style="color:${R}">spread ↑</span> + <span style="color:${R}">slippage</span></div>`,'','data-float="1"')+
  stamp(140,940,800,84,7,'Check the calendar 📅',Y,I,.45)],
 end(8,'News मा trade?<br>हो वा होइन',Y,I)]});
