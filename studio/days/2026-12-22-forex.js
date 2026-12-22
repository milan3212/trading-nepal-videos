V.push({file:'fx01-stop-hunt',bg:'#0F172A',fg:W,title:'Trader गल्ती',beats:[
 ['Stop loss लाग्यो, अनि price उल्टो गयो?','स्टप लस लाग्यो, अनि प्राइस उल्टो गयो?'],
 ['यो bad luck होइन।','यो ब्याड लक होइन।'],
 ['तपाईंको SL त्यहीँ थियो, जहाँ सबैको थियो।','तपाईँको स्टप लस त्यहीँ थियो, जहाँ सबैको थियो।'],
 ['सबैले देख्ने low को ठीक मुनि।','सबैले देख्ने लो को ठीक मुनि।'],
 ['धेरै stop एकै ठाउँमा हुँदा price ले त्यो level छुन सक्छ,','धेरै स्टप एकै ठाउँमा हुँदा, प्राइसले त्यो लेभल छुन सक्छ,'],
 ['अनि मात्र अर्को तर्फ जान्छ।'],
 ['उपाय: SL structure को पछाडि, round number मा होइन।','उपाय, स्टप लस स्ट्रक्चरको पछाडि राख्ने, राउन्ड नम्बरमा होइन।'],
 ['र SL टाढा भए lot सानो।','र स्टप लस टाढा भए, लट सानो।'],
 ['तपाईंको SL कहाँ राख्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँको स्टप लस कहाँ राख्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,124,0,'now','SL लाग्यो,<br>अनि UP? 😤',`${C}font-weight:800;line-height:1.12`)+card(70,620,940,420,0,'now')+
  svg(70,620,940,420,0,'now',`<path d="M40 300L900 300" stroke="${R}" stroke-width="8" stroke-dasharray="22 14"/><text x="760" y="285" font-size="40" font-weight="800" fill="${R}">SL</text>`)+
  svg(70,620,940,420,0,'draw',`<path class="dr" d="M60 120L200 170L320 150L440 230L520 360L560 250L700 160L880 50" stroke="${I}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".15"')+
  stamp(220,1090,640,100,1,'Bad luck होइन',Y,I)],
 [2,tx(70,280,940,84,2,'up','सबैको SL एकै ठाउँ',`${C}font-weight:800`)+card(70,420,940,720,2,'pop')+
  svg(70,420,940,720,2,'now',`<path d="M60 160L260 300L380 260L520 420L640 380L700 420" stroke="${I}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M200 440L860 440" stroke="${S}" stroke-width="5" stroke-dasharray="14 10"/><text x="210" y="485" font-size="40" font-weight="700" fill="${S}">Obvious low</text>`)+
  svg(70,420,940,720,3,'pop',[0,1,2,3,4,5].map(i=>`<rect x="${225+i*85}" y="${520+(i%2)*40}" width="80" height="50" rx="10" fill="${R}"/><text x="${265+i*85}" y="${556+(i%2)*40}" font-size="30" font-weight="800" fill="#fff" text-anchor="middle">SL</text>`).join(''))+
  svg(70,420,940,720,4,'draw',`<path class="dr" d="M700 420L740 650L790 360" stroke="${R}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)+
  svg(70,420,940,720,5,'draw',`<path class="dr" d="M790 360L880 120" stroke="${G}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M835 150L882 112L895 172" stroke="${G}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)],
 [6,tx(70,290,940,104,6,'up','उपाय',`${C}font-weight:800`)+ask(470,'१','Structure को पछाडि',6)+ask(680,'२','Round number होइन',6).replace('data-b="6" data-a="left"','data-b="6" data-a="left" data-f=".5"')+ask(890,'३','SL टाढा = lot सानो',7)],
 end(8,'तपाईंको SL<br>कहाँ?',Y,I)]});
