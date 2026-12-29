const fxFloor=(y,col,lab,f)=>svg(70,420,940,640,0,'now',`<path d="M30 ${y}L910 ${y}" stroke="${col}" stroke-width="8" stroke-dasharray="24 14"/><text x="905" y="${y-18}" font-size="38" font-weight="800" fill="${col}" text-anchor="end">${lab}</text>`,`data-f="${f}"`);
V.push({file:'fx08-support-becomes-resistance',bg:'#08261A',fg:W,title:'Price Action',beats:[
 ['टुटेको floor नै नयाँ छाना बन्छ! 🏠','टुटेको फ्लोर् नै, नयाँ छाना बन्छ!'],
 ['Support भनेको floor जस्तै, जहाँ price अड्किन्छ।','सपोर्ट् भनेको फ्लोर् जस्तै हो, जहाँ प्राइस अड्किन्छ।'],
 ['तर floor फुट्यो भने? 💥','तर फ्लोर् फुट्यो भने?'],
 ['Price फर्केर आउँछ, त्यही level छुन्छ,','प्राइस फर्केर आउँछ, त्यही लेभल छुन्छ,'],
 ['अनि फेरि तल जान्छ। 📉','अनि फेरि तल जान्छ।'],
 ['यसलाई role reversal भनिन्छ: support → resistance।','यसलाई रोल रिभर्सल भनिन्छ। सपोर्ट्, रेजिस्टेन्स् बन्छ।'],
 ['तर सधैँ हुँदैन ⚠️ price माथि पनि जान सक्छ।','तर यो सधैँ हुँदैन्। प्राइस माथि पनि जान सक्छ।'],
 ['त्यसैले chart मा हेर्न सिक्नुहोस्, SL सहित।','त्यसैले चार्टमा हेर्न सिक्नुहोस्, स्टप लस सहित।'],
 ['Chart मा यो देख्नुभएको छ? हो वा होइन, कमेन्ट गर्नुहोस्।','चार्टमा यो देख्नुभएको छ? हो वा होइन, कमेन्ट गर्नुहोस्।'],
 ['टुटेको floor चिन्न फलो गर्नुहोस्।','टुटेको फ्लोर् चिन्न, फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,104,0,'now','टुटेको <span style="color:'+Y+'">FLOOR</span><br>= नयाँ छाना 🏠',`${C}font-weight:800;line-height:1.12`)+
  card(70,560,940,500,0,'now','','','data-f="0.001"')+
  svg(70,560,940,500,0,'now',`<text x="40" y="52" font-size="32" font-weight="600" fill="${S}">उदाहरण chart</text><path d="M30 250L910 250" stroke="${S}" stroke-width="6" stroke-dasharray="20 12"/>`,'data-f="0.001"')+
  svg(70,560,940,500,0,'draw',`<path class="dr" d="M50 90L170 250L260 150L370 250L450 160L560 400L660 250L780 450" stroke="${I}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f="0.001"')+
  svg(70,560,940,500,0,'pop',`<circle cx="660" cy="250" r="22" fill="${R}"/><text x="660" y="215" font-size="40" font-weight="800" fill="${R}" text-anchor="middle">बोंक!</text>`,'data-f=".6"')+
  stamp(110,1090,860,66,0,'Support → Resistance',Y,I,.45)],
 [1,tx(70,280,940,90,1,'up','Support = floor',`${C}font-weight:800`)+card(70,420,940,640,1,'pop')+
  svg(70,420,940,640,1,'now',`<text x="40" y="56" font-size="32" font-weight="600" fill="${S}">उदाहरण chart</text>`)+
  fxFloor(320,G,'Support',.15).replace('data-b="0"','data-b="1"')+
  svg(70,420,940,640,1,'draw',`<path class="dr" d="M50 120L170 320L260 200L370 320L450 210" stroke="${I}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".3"')+
  svg(70,420,940,640,2,'draw',`<path class="dr" d="M450 210L560 500" stroke="${R}" stroke-width="15" fill="none" stroke-linecap="round"/>`)+
  svg(70,420,940,640,2,'pop',`<text x="505" y="345" font-size="64" text-anchor="middle">💥</text>`,'data-f=".35"')+
  svg(70,420,940,640,3,'draw',`<path class="dr" d="M560 500L670 320" stroke="${I}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="670" cy="320" r="22" fill="${Y}" stroke="${I}" stroke-width="5"/>`)+
  svg(70,420,940,640,4,'pop',`<path d="M30 320L910 320" stroke="${R}" stroke-width="8" stroke-dasharray="24 14"/><rect x="40" y="345" width="345" height="56" rx="14" fill="${R}"/><text x="212" y="386" font-size="38" font-weight="800" fill="#fff" text-anchor="middle">अब Resistance</text>`)+
  svg(70,420,940,640,4,'draw',`<path class="dr" d="M670 320L790 580" stroke="${R}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M760 560L792 586L805 546" stroke="${R}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".25"')+
  stamp(140,1100,800,80,4,'टुटेको floor = छाना',Y,I,.6)],
 [5,tx(70,280,940,90,5,'up','Role reversal 🔄',`${C}font-weight:800`)+
  card(70,420,940,250,5,'pop',`<div style="${C}font-size:56px;font-weight:800;padding-top:46px">Support <span style="color:${G}">floor</span></div><div style="${C}font-size:56px;font-weight:800;padding-top:10px">टुटेपछि → <span style="color:${R}">छाना</span></div>`)+
  card(70,720,940,340,6,'left')+
  svg(70,720,940,340,6,'now',`<text x="40" y="50" font-size="32" font-weight="600" fill="${S}">यस्तो पनि हुन्छ</text><path d="M30 170L910 170" stroke="${S}" stroke-width="6" stroke-dasharray="20 12"/><path d="M60 110L200 260L330 170L460 30" stroke="${G}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="905" y="225" font-size="36" font-weight="800" fill="${S}" text-anchor="end">पुरानो support</text>`)+
  stamp(560,760,400,62,6,'सधैँ होइन ⚠️',R,W,.4)+
  stamp(120,1105,840,64,7,'हेर्न सिक्नुहोस्, SL सहित 🛡️',Y,I,.1)],
 end(8,'Chart मा यो<br>देख्नुभएको छ?',Y,I)]});
