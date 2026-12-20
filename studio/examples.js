// The first 9 videos: copy these layouts, do not repost them.
V.push(
{id:'1',file:'01 Bonus Share',bg:'#F2A71B',fg:I,title:'बोनस सेयर',beats:[
 ['बोनस आयो भनेर खुसी हुनुभयो?'],['एकछिन पर्खिनुहोस्!'],
 ['तपाईंसँग ६०० रुपैयाँका १०० कित्ता छन्, जम्मा ६० हजार।','तपाईँसँग छ सय रुपैयाँका एक सय कित्ता छन्, जम्मा साठी हजार।'],
 ['२०% बोनसपछि १२० कित्ता हुन्छ,','बीस प्रतिशत बोनसपछि एक सय बीस कित्ता हुन्छ,'],
 ['तर मूल्य समायोजन भएर ५०० हुन्छ।','तर मूल्य समायोजन भएर पाँच सय हुन्छ।'],
 ['जम्मा? उही ६० हजार!','जम्मा? उही साठी हजार!'],
 ['५ टुक्राको पिज्जा ६ टुक्रा पार्दा पिज्जा ठूलो हुँदैन।','पाँच टुक्राको पिज्जा छ टुक्रा पार्दा, पिज्जा ठूलो हुँदैन।'],
 ['त्यसैले बोनस मात्र होइन, कम्पनीको कमाइ हेर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,128,0,'now','बोनस सेयर<br>सित्तैको पैसा हो?',`${C}font-weight:800;line-height:1.12`)+svg(310,690,460,470,0,'now',gift,'data-float="1"')+stamp(190,1040,700,110,1,'पर्खिनुहोस्!',I,Y)],
 [2,tx(70,280,940,84,2,'up','पैसा बढ्यो त?',`${C}font-weight:800`)+
  card(70,440,455,620,2,'pop',`<div style="background:${I};color:${W};border-radius:28px 28px 0 0;font-size:56px;font-weight:800;${C}padding:20px 0 8px;margin-bottom:34px">पहिले</div>`+row('कित्ता','१००')+row('मूल्य','रु ६००'))+
  card(555,440,455,620,3,'pop',`<div style="background:${G};color:#fff;border-radius:28px 28px 0 0;font-size:56px;font-weight:800;${C}padding:20px 0 8px;margin-bottom:34px">बोनसपछि</div>`+row('कित्ता',cnt(100,120)))+
  el(555,712,455,0,4,'up',row('मूल्य',cnt(600,500,'','रु ')),`color:${R}`)+
  tx(70,860,455,44,2,'up','जम्मा',`${C}color:${S};font-weight:600`,'data-f=".6"')+tx(70,905,455,96,2,'pop','६०,०००',`${C}color:${I};font-weight:800`,'data-f=".65"')+
  tx(555,860,455,44,5,'up','जम्मा',`${C}color:${S};font-weight:600`)+tx(555,905,455,96,5,'pop','६०,०००',`${C}color:${I};font-weight:800`,'data-f=".3"')+
  stamp(240,1110,600,84,5,'जम्मा उही!',I,Y,.5)],
 [6,tx(70,290,940,88,6,'up','टुक्रा बढ्यो, पिज्जा उही',`${C}font-weight:800`)+svg(80,520,420,420,6,'pop',pizza(5,210))+svg(580,520,420,420,6,'pop',pizza(6,210),'data-f=".4"')+tx(80,970,420,78,6,'up','५ टुक्रा',`${C}font-weight:800`)+tx(580,970,420,78,6,'up','६ टुक्रा',`${C}font-weight:800`,'data-f=".4"')],
 [7,tx(70,290,940,104,7,'up','कम्पनीको कमाइ<br>हेर्नुहोस्',`${C}font-weight:800;line-height:1.15`)+card(110,620,860,560,7,'pop')+[130,200,290,390].map((h,i)=>el(190+i*185,1100-h,135,h,7,'growY','',`background:${i==3?G:I};border-radius:14px 14px 0 0`,`data-f="${.3+i*.12}"`)).join('')+tx(110,1100,860,44,7,'up','वर्षैपिच्छे कमाइ (उदाहरण)',`${C}color:${S};font-weight:600`,'data-f=".3"')]]},
{id:'2',file:'02 PE Ratio',bg:'#2443C4',fg:W,title:'P/E Ratio',beats:[
 ['५०० को सेयर महँगो, कि १००० को?','पाँच सयको सेयर महँगो, कि एक हजारको?'],['मूल्य मात्र हेरेर थाहा हुँदैन।'],
 ['सेयरको मूल्यलाई प्रतिसेयर आम्दानी, अर्थात् EPS ले भाग गर्नुहोस्।','सेयरको मूल्यलाई प्रति सेयर आम्दानी, अर्थात् ई पी एस ले भाग गर्नुहोस्।'],
 ['मूल्य ५००, EPS २५ भए P/E २० हुन्छ।','मूल्य पाँच सय, ई पी एस पच्चीस भए, पी ई बीस हुन्छ।'],
 ['अर्थात् १ रुपैयाँ कमाइका लागि तपाईं २० रुपैयाँ तिर्दै हुनुहुन्छ।','अर्थात् एक रुपैयाँ कमाइका लागि तपाईँ बीस रुपैयाँ तिर्दै हुनुहुन्छ।'],
 ['अब १००० को सेयरको EPS १०० छ भने P/E १० मात्र हुन्छ।','अब एक हजारको सेयरको ई पी एस एक सय छ भने, पी ई दस मात्र हुन्छ।'],
 ['मूल्य दोब्बर, तर कमाइको तुलनामा सस्तो!'],
 ['तुलना चाहिँ एउटै क्षेत्रका कम्पनीबीच गर्नुहोस्।'],['र P/E मात्र हेरेर निर्णय नगर्नुहोस्।','र पी ई मात्र हेरेर निर्णय नगर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,132,0,'now','कुन सेयर<br>महँगो?',`${C}font-weight:800;line-height:1.12`)+card(90,700,430,400,0,'now',`<div style="${C}padding-top:70px;font-size:52px;color:${S};font-weight:600">सेयर क</div><div style="${C}font-size:124px;font-weight:800;line-height:1.2">रु ५००</div>`,'transform-origin:top;','data-float="1"')+card(560,700,430,400,0,'now',`<div style="${C}padding-top:70px;font-size:52px;color:${S};font-weight:600">सेयर ख</div><div style="${C}font-size:108px;font-weight:800;line-height:1.38">रु १०००</div>`,'','data-float="2"')+stamp(160,1130,760,78,1,'मूल्यले मात्र भन्दैन',Y,I)],
 [2,tx(70,280,940,84,2,'up','P/E कसरी निकाल्ने?',`${C}font-weight:800`)+card(140,430,800,420,2,'pop')+tx(140,460,800,90,2,'up','सेयरको मूल्य',`${C}color:${I};font-weight:800`,'data-f=".1"')+el(240,622,600,10,2,'growX','',`background:${I}`,'data-f=".35"')+tx(140,640,800,90,2,'up','EPS',`${C}color:${G};font-weight:800`,'data-f=".4"')+tx(140,768,800,42,2,'up','प्रतिसेयर आम्दानी',`${C}color:${S};font-weight:600`,'data-f=".4"')+
  tx(70,890,940,130,3,'pop','५०० ÷ २५ = <span style="color:'+Y+'">२०</span>',`${C}font-weight:800`)+svg(102,1085,880,180,4,'up',coins(20))],
 [5,tx(70,280,940,84,5,'up','अब तुलना गरौँ',`${C}font-weight:800`)+
  card(70,430,455,690,5,'pop',`<div style="${C}padding:44px 0 20px;font-size:56px;font-weight:800">सेयर क</div>`+row('मूल्य','रु ५००')+row('EPS','२५')+`<div style="${C}margin-top:26px;font-size:46px;color:${S};font-weight:600">P/E</div><div style="${C}font-size:150px;line-height:1.05;font-weight:800;color:${R}">२०</div>`)+
  card(555,430,455,690,5,'pop',`<div style="${C}padding:44px 0 20px;font-size:56px;font-weight:800">सेयर ख</div>`+row('मूल्य','रु १०००')+row('EPS','१००')+`<div style="${C}margin-top:26px;font-size:46px;color:${S};font-weight:600">P/E</div>`,'','data-f=".15"')+tx(555,922,455,150,5,'pop','१०',`${C}line-height:1.05;font-weight:800;color:${G}`,'data-f=".7"')+stamp(555,1150,455,72,6,'तुलनामा सस्तो',Y,I,.4)],
 [7,tx(70,290,940,96,7,'up','कससँग तुलना गर्ने?',`${C}font-weight:800`)+
  card(90,500,900,230,7,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:70px;font-weight:800"><span>बैंक ↔ बैंक</span>${tick(G)}</div>`,'','data-f=".2"')+
  card(90,770,900,230,7,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:70px;font-weight:800"><span>बैंक ↔ हाइड्रो</span>${cross(R)}</div>`,'','data-f=".5"')+stamp(130,1070,820,74,8,'P/E मात्र पनि पुग्दैन',Y,I)]]},
{id:'3',file:'03 Ghata ko Hisab',bg:'#C4203A',fg:W,title:'घाटाको हिसाब',beats:[
 ['५०% घाटा उठाउन कति बढ्नुपर्छ?','पचास प्रतिशत घाटा उठाउन कति बढ्नुपर्छ?'],['धेरैले भन्छन्, ५०%। गलत!','धेरैले भन्छन्, पचास प्रतिशत। गलत!'],
 ['१ लाख घटेर ५० हजार भयो।','एक लाख घटेर पचास हजार भयो।'],['अब ५०% बढ्यो भने ७५ हजार मात्र पुग्छ।','अब पचास प्रतिशत बढ्यो भने पचहत्तर हजार मात्र पुग्छ।'],['फेरि १ लाख पुग्न १००% बढ्नुपर्छ!','फेरि एक लाख पुग्न, सय प्रतिशत बढ्नुपर्छ!'],
 ['२०% घाटा उठाउन २५% बढे पुग्छ,','बीस प्रतिशत घाटा उठाउन पच्चीस प्रतिशत बढे पुग्छ,'],['तर ८०% घाटा उठाउन ४००% बढ्नुपर्छ!','तर असी प्रतिशत घाटा उठाउन चार सय प्रतिशत बढ्नुपर्छ!'],['त्यसैले घाटा सानो हुँदै निर्णय गर्न सिक्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,96,0,'now','घाटा उठाउन<br>कति बढ्नुपर्छ?',`${C}font-weight:800;line-height:1.15`)+card(140,590,800,400,0,'now',`<div style="${C}font-size:290px;font-weight:800;line-height:450px;color:${R}">-५०%</div>`,'','data-float="1"')+tx(140,1050,400,130,1,'up','+५०%?',`${C}font-weight:800`)+stamp(560,1060,380,92,1,'गलत!',Y,I,.65)],
 [2,tx(70,280,940,84,2,'up','१ लाखको कथा',`${C}font-weight:800`)+card(70,420,940,790,2,'pop')+
  [[100,'सुरु','१ लाख',600,I,2,0],[325,'घट्यो','५० हजार',300,R,2,.45],[550,'+५०%','७५ हजार',450,'#E08A00',3,.2],[775,'+१००%','१ लाख',600,G,4,.3]].map(([x,l,v,h,c,b,f])=>el(x+15,1110-h*.95,175,h*.95,b,'growY','',`background:${c};border-radius:16px 16px 0 0`,`data-f="${f}"`)+tx(x,1120,205,50,b,'up',l,`${C}color:${I};font-weight:800`,`data-f="${f}"`)+tx(x,1110-h*.95-72,205,46,b,'up',v,`${C}color:${I};font-weight:700`,`data-f="${f+.1}"`)).join('')],
 [5,tx(70,280,940,84,5,'up','घाटा र उठ्ने हिसाब',`${C}font-weight:800`)+card(70,420,940,780,5,'pop',`<div style="display:flex;font-size:50px;font-weight:700;color:${S};padding:40px 0 0"><span style="width:50%;${C}">घाटा</span><span style="width:50%;${C}">बढ्नुपर्ने</span></div>`)+
  [['२०%','२५%',5],['५०%','१००%',5],['८०%','४००%',6]].map(([a,c,b],i)=>el(70,540+i*215,940,200,b,'left',`<div style="display:flex;align-items:center;height:200px;font-weight:800"><span style="width:50%;${C}font-size:${100+i*12}px;color:${R}">-${a}</span><span style="width:50%;${C}font-size:${100+i*10}px;color:${G}">+${c}</span></div>`,`border-top:4px solid #E4DDCC;`,`data-f="${[.2,.75,.15][i]}"`)).join('')],
 [7,tx(70,300,940,112,7,'up','घाटा सानो<br>हुँदै निर्णय',`${C}font-weight:800;line-height:1.15`)+card(90,660,900,500,7,'pop')+svg(90,660,900,500,7,'now',`<path d="M70 130L260 130L400 210" stroke="${I}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="dr" d="M400 210L560 330L820 430" stroke="${R}" stroke-width="18" stroke-dasharray="6 34" fill="none" stroke-linecap="round"/><circle cx="400" cy="210" r="32" fill="${G}"/><text x="450" y="195" font-size="58" font-weight="800" fill="${G}">यहीँ सोच्नुहोस्</text><text x="300" y="450" font-size="50" font-weight="700" fill="${R}">यहाँसम्म नकुर्नुहोस्</text>`,'data-f=".15"')]]},
{id:'4',file:'04 Ghateko Share Thapne',bg:'#5B2D8E',fg:W,title:'एभरेज गर्ने?',beats:[
 ['सेयर घट्यो, अझै थप्ने?'],['पहिला यो हिसाब हेर्नुहोस्।'],['५०० मा १० कित्ता किन्नुभयो,','पाँच सयमा दस कित्ता किन्नुभयो,'],['४०० मा झर्‍यो, र १० कित्ता थप्नुभयो।','चार सयमा झर्यो, र दस कित्ता थप्नुभयो।'],['औसत मूल्य ४५० भयो। राम्रो लाग्यो?','औसत मूल्य चार सय पचास भयो। राम्रो लाग्यो?'],
 ['तर लगानी ५ हजारबाट ९ हजार पुग्यो।','तर लगानी पाँच हजारबाट नौ हजार पुग्यो।'],['मूल्य ३०० मा झर्‍यो भने घाटा ३ हजार हुन्छ,','मूल्य तीन सयमा झर्यो भने, घाटा तीन हजार हुन्छ,'],['नथपेको भए २ हजार मात्र।','नथपेको भए दुई हजार मात्र।'],
 ['त्यसैले थप्नुअघि सोध्नुहोस्:'],['मूल्य मात्र घटेको हो, कि कम्पनी नै कमजोर भएको हो?']],
 scenes:[
 [0,tx(70,290,940,132,0,'now','सेयर घट्यो,<br>अझै थप्ने?',`${C}font-weight:800;line-height:1.12`)+card(90,690,900,490,0,'now')+svg(90,690,900,490,0,'now',`<path d="M70 90L210 160L300 120L460 260L560 220L800 400" stroke="${R}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M810 320L815 412L722 408" stroke="${R}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)+tx(720,700,220,220,0,'now','?',`${C}color:${I};font-weight:800;line-height:1.2`,'data-float="1"')],
 [2,tx(70,280,940,84,2,'up','औसत मूल्य कसरी बन्छ?',`${C}font-weight:800`)+card(70,420,940,780,2,'pop')+svg(70,420,940,780,2,'now',`<path d="M60 190L250 190" stroke="${I}" stroke-width="14" stroke-linecap="round"/><circle cx="250" cy="190" r="34" fill="${I}"/><text x="310" y="170" font-size="64" font-weight="800" fill="${I}">रु ५००</text><text x="310" y="235" font-size="48" font-weight="600" fill="${S}">१० कित्ता</text>`,'data-f=".2"')+svg(70,420,940,780,3,'now',`<path d="M250 190L640 590" stroke="${R}" stroke-width="14" stroke-linecap="round"/><circle cx="640" cy="590" r="34" fill="${R}"/><text x="695" y="585" font-size="64" font-weight="800" fill="${R}">रु ४००</text><text x="695" y="650" font-size="48" font-weight="600" fill="${S}">१० कित्ता</text>`,'data-f=".1"')+el(120,806,840,0,4,'growX','',`border-top:10px dashed ${G}`)+tx(560,690,420,82,4,'pop','औसत ४५०',`${C}color:${G};font-weight:800`,'data-f=".25"')],
 [5,tx(70,280,940,84,5,'up','औसत घट्यो, जोखिम बढ्यो',`${C}font-weight:800`)+card(70,420,940,270,5,'pop',`<div style="${C}font-size:48px;color:${S};font-weight:600;padding-top:34px">तपाईंको लगानी</div><div style="${C}font-size:112px;font-weight:800;line-height:1.3">${cnt(5000,9000,'','रु ')}</div>`)+tx(70,730,940,64,6,'up','मूल्य ३०० मा झर्दा घाटा',`${C}font-weight:700`)+
  card(70,840,455,340,6,'pop',`<div style="${C}font-size:54px;font-weight:700;padding-top:46px">थप्दा</div><div style="${C}font-size:112px;font-weight:800;color:${R};line-height:1.4">३,०००</div>`,'','data-f=".4"')+card(555,840,455,340,7,'pop',`<div style="${C}font-size:54px;font-weight:700;padding-top:46px">नथप्दा</div><div style="${C}font-size:112px;font-weight:800;line-height:1.4">२,०००</div>`)],
 [8,tx(70,300,940,104,8,'up','थप्नुअघि सोध्नुहोस्',`${C}font-weight:800`)+card(90,520,900,280,9,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:74px;font-weight:800;line-height:1.15"><span>मूल्य मात्र<br>घटेको?</span>${tick(G)}</div>`)+card(90,850,900,280,9,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:74px;font-weight:800;line-height:1.15"><span>कम्पनी नै<br>कमजोर?</span>${cross(R)}</div>`,'','data-f=".45"')]]},
{id:'5',file:'05 Tips Sanga Sawadhan',bg:'#17203A',fg:W,title:'टिपसँग सावधान',beats:[
 ['"यो स्टक दोब्बर हुन्छ, छिटो किन्नुहोस्!"','यो स्टक दोब्बर हुन्छ, छिटो किन्नुहोस्!'],['ग्रुपमा यस्तो सन्देश आयो? सावधान!'],['सोध्नुहोस्: उसले पहिल्यै किनिसकेको त छैन?','सोध्नुहोस्, उसले पहिल्यै किनिसकेको त छैन?'],['हल्लाले मूल्य बढ्छ,'],['ऊ बेचेर निस्कन्छ,'],['र तपाईं माथि अड्किनुहुन्छ।','र तपाईँ माथि अड्किनुहुन्छ।'],['खतराका तीन संकेत:','खतराका तीन संकेत।'],['हतार गराउने,'],['नाफाको ग्यारेन्टी दिने,'],['र कारण नबताउने।'],['टिप होइन, तथ्य खोज्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,104,0,'now','ग्रुपमा यस्तो<br>सन्देश आयो?',`${C}font-weight:800;line-height:1.15`)+el(130,590,820,620,0,'now','',`background:#DCE5EE;border-radius:44px`)+card(180,650,690,130,0,'now',`<div style="padding:30px 36px;font-size:60px;font-weight:700;line-height:1.2">यो स्टक दोब्बर हुन्छ! 🚀</div>`,'border-radius:36px 36px 36px 6px')+card(180,820,690,130,0,'left',`<div style="padding:28px 36px;font-size:60px;font-weight:700;line-height:1.2">छिटो किन्नुहोस्!</div>`,'border-radius:36px 36px 36px 6px','data-f=".5"')+stamp(250,1060,640,110,1,'सावधान!',R,'#fff',.55)],
 [2,tx(70,280,940,84,2,'up','टिपको पछाडि के हुन्छ?',`${C}font-weight:800`)+card(70,420,940,790,2,'pop')+svg(70,420,940,790,2,'now',`<path d="M60 640L230 630" stroke="${I}" stroke-width="18" stroke-linecap="round"/><circle cx="230" cy="630" r="32" fill="${G}"/><text x="50" y="550" font-size="54" font-weight="800" fill="${G}">उसले किन्यो</text>`,'data-f=".4"')+svg(70,420,940,790,3,'draw',`<path class="dr" d="M230 630C380 610 440 300 580 230" stroke="${I}" stroke-width="18" fill="none" stroke-linecap="round"/>`)+tx(130,740,350,54,3,'up','हल्ला',`${C}color:${I};font-weight:800`)+svg(70,420,940,790,4,'pop',`<circle cx="580" cy="230" r="34" fill="${Y}" stroke="${I}" stroke-width="8"/><text x="330" y="165" font-size="54" font-weight="800" fill="${I}">उसले बेच्यो</text>`)+svg(70,420,940,790,5,'draw',`<path class="dr" d="M580 230C680 190 700 560 870 670" stroke="${R}" stroke-width="18" fill="none" stroke-linecap="round"/>`)+tx(690,545,310,54,5,'pop','तपाईं यहाँ<br>अड्किनुभयो',`${C}color:${R};font-weight:800;line-height:1.15`,'data-f=".3"')],
 [6,tx(70,290,940,104,6,'up','खतराका ३ संकेत',`${C}font-weight:800`)+ask(500,'१','हतार गराउने',7)+ask(710,'२','नाफाको ग्यारेन्टी दिने',8)+ask(920,'३','कारण नबताउने',9)],
 [10,tx(70,440,940,170,10,'up','टिप होइन,',`${C}font-weight:800;line-height:1.1`)+stamp(90,680,900,160,10,'तथ्य खोज्नुहोस्',Y,I,.35)+svg(390,920,300,300,10,'pop',`<circle cx="120" cy="120" r="95" fill="none" stroke="${W}" stroke-width="30"/><path d="M190 190L280 280" stroke="${W}" stroke-width="38" stroke-linecap="round"/>`,'data-f=".5" data-float="1"')]]},
{id:'6',file:'06 Kinnu Aghi 5 Prashna',bg:'#0B7F58',fg:W,title:'किन्नुअघि ५ प्रश्न',beats:[
 ['सेयर किन्नुअघि यी ५ प्रश्न सोध्नुहोस्।','सेयर किन्नुअघि यी पाँच प्रश्न सोध्नुहोस्।'],['एक: कम्पनीले के गरेर कमाउँछ?','एक, कम्पनीले के गरेर कमाउँछ?'],['दुई: नाफा बढ्दै छ, कि घट्दै?','दुई, नाफा बढ्दै छ, कि घट्दै?'],['तीन: कमाइको तुलनामा मूल्य महँगो त छैन?','तीन, कमाइको तुलनामा मूल्य महँगो त छैन?'],['चार: कति समय राख्ने?','चार, कति समय राख्ने?'],['पाँच: कुन अवस्थामा बेच्ने?','पाँच, कुन अवस्थामा बेच्ने?'],['पाँचै उत्तर छैन भने, अहिले किन्ने होइन, पढ्ने बेला हो।'],['यो भिडियो सेभ गर्नुहोस्!']],
 scenes:[
 [0,tx(70,300,940,120,0,'now','सेयर किन्नुअघि',`${C}font-weight:800`)+el(290,520,500,500,0,'now',`<div style="${C}font-size:430px;font-weight:800;line-height:580px">५</div>`,`background:${Y};color:${I};border-radius:60px`,'data-float="1"')+tx(70,1070,940,140,0,'now','प्रश्न',`${C}font-weight:800`)],
 [1,ask(290,'१','के गरेर कमाउँछ?',1)+ask(478,'२','नाफा बढ्दै छ?',2)+ask(666,'३','मूल्य महँगो त छैन?',3)+ask(854,'४','कति समय राख्ने?',4)+ask(1042,'५','कहिले बेच्ने?',5)],
 [6,tx(70,330,940,120,6,'up','उत्तर छैन भने',`${C}font-weight:800`)+tx(70,560,940,150,6,'up','किन्ने होइन,',`${C}font-weight:800;line-height:1.1`,'data-f=".4"')+stamp(90,770,900,150,6,'पढ्ने बेला हो',Y,I,.65)+tx(70,1080,940,90,7,'pop','सेभ गर्नुहोस्!',`${C}font-weight:800`)]]}
);
V.push(
{id:'7',file:'07 Right Share',bg:'#C2410C',fg:W,title:'राइट सेयर',beats:[
 ['राइट सेयर नभर्दा २५ हजार घाटा हुन सक्छ!','राइट सेयर नभर्दा, पच्चीस हजार घाटा हुन सक्छ!'],['कसरी? हिसाब हेर्नुहोस्।'],
 ['तपाईंसँग ६०० रुपैयाँका १०० कित्ता छन्।','तपाईँसँग छ सय रुपैयाँका एक सय कित्ता छन्।'],
 ['कम्पनीले १०० रुपैयाँमा १०० कित्ता राइट दियो।','कम्पनीले सय रुपैयाँमा, एक सय कित्ता राइट दियो।'],
 ['अब मूल्य समायोजन भएर ३५० हुन्छ।','अब मूल्य समायोजन भएर तीन सय पचास हुन्छ।'],
 ['भर्नुभयो भने ७० हजार लगानी, ७० हजारकै सेयर।','भर्नुभयो भने, सत्तरी हजार लगानी, सत्तरी हजारकै सेयर।'],
 ['नभरे ६० हजारको सेयर ३५ हजार मात्र रहन्छ।','नभरे, साठी हजारको सेयर, पैंतीस हजार मात्र रहन्छ।'],
 ['तपाईं राइट भर्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ राइट भर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,124,0,'now','राइट सेयर<br>नभर्दा',`${C}font-weight:800;line-height:1.12`)+card(120,640,840,360,0,'now',`<div style="${C}font-size:200px;font-weight:800;line-height:400px;color:${R}">-२५,०००</div>`,'','data-float="1"')+stamp(240,1060,600,96,1,'कसरी?',Y,I)],
 [2,tx(70,280,940,84,2,'up','मूल्य कसरी बदलिन्छ?',`${C}font-weight:800`)+
  card(70,430,940,190,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:60px">१०० × ६००</span><span style="font-size:84px">६०,०००</span></div>`)+
  card(70,650,940,190,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:60px">+ १०० × १००</span><span style="font-size:84px">१०,०००</span></div>`)+
  tx(70,890,940,84,4,'up','७०,००० ÷ २०० कित्ता',`${C}font-weight:800`)+stamp(220,1040,640,110,4,'= रु ३५०',Y,I,.5)],
 [5,tx(70,280,940,84,5,'up','भर्ने कि नभर्ने?',`${C}font-weight:800`)+
  card(70,430,455,720,5,'pop',`<div style="background:${G};color:#fff;border-radius:28px 28px 0 0;font-size:60px;font-weight:800;${C}padding:20px 0 8px;margin-bottom:30px">भर्दा</div><div style="${C}font-size:44px;font-weight:600;color:${S}">लगानी</div><div style="${C}font-size:88px;font-weight:800">७०,०००</div><div style="${C}font-size:44px;font-weight:600;color:${S};margin-top:26px">सेयरको मूल्य</div><div style="${C}font-size:88px;font-weight:800;color:${G}">७०,०००</div>`)+
  card(555,430,455,720,6,'pop',`<div style="background:${R};color:#fff;border-radius:28px 28px 0 0;font-size:60px;font-weight:800;${C}padding:20px 0 8px;margin-bottom:30px">नभर्दा</div><div style="${C}font-size:44px;font-weight:600;color:${S}">पहिले</div><div style="${C}font-size:88px;font-weight:800">६०,०००</div><div style="${C}font-size:44px;font-weight:600;color:${S};margin-top:26px">अहिले</div><div style="${C}font-size:88px;font-weight:800;color:${R}">३५,०००</div>`)],
 end(7,'राइट भर्नुहुन्छ?',Y,I)]},
{id:'8',file:'08 Dividend',bg:'#0F766E',fg:W,title:'नगद लाभांश',beats:[
 ['२०% लाभांश! १ लाखको २० हजार आउँछ?','बीस प्रतिशत लाभांश! एक लाखको बीस हजार आउँछ?'],['आउँदैन! धेरै यहीँ झुक्किन्छन्।'],
 ['लाभांश बजार मूल्यमा होइन, अंकित मूल्य १०० मा हिसाब हुन्छ।','लाभांश बजार मूल्यमा होइन, अंकित मूल्य सय रुपैयाँमा हिसाब हुन्छ।'],
 ['त्यसैले २०% भनेको प्रतिकित्ता २० रुपैयाँ।','त्यसैले बीस प्रतिशत भनेको, प्रति कित्ता बीस रुपैयाँ।'],
 ['५०० मा किनेको भए १ लाखमा २०० कित्ता हुन्छ।','पाँच सयमा किनेको भए, एक लाखमा दुई सय कित्ता हुन्छ।'],
 ['जम्मा लाभांश ४ हजार, कर कट्नुअघि।','जम्मा लाभांश चार हजार, कर कट्नुअघि।'],
 ['अर्थात् लगानीको ४% मात्र!','अर्थात् लगानीको चार प्रतिशत मात्र!'],
 ['तपाईंलाई यो थाहा थियो? कमेन्ट गर्नुहोस्।','तपाईँलाई यो थाहा थियो? कमेन्ट गर्नुहोस्।'],['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,124,0,'now','२०% लाभांश!<br>कति आउँछ?',`${C}font-weight:800;line-height:1.12`)+card(120,650,840,340,0,'now',`<div style="${C}font-size:56px;font-weight:700;color:${S};padding-top:44px">१ लाख लगानी</div><div style="${C}font-size:170px;font-weight:800;line-height:1.15">२०,०००?</div>`,'','data-float="1"')+stamp(240,1050,600,104,1,'आउँदैन!',Y,I)],
 [2,tx(70,280,940,84,2,'up','२०% केको?',`${C}font-weight:800`)+
  card(90,430,900,230,2,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:64px;font-weight:800"><span>बजार मूल्य ५००</span>${cross(R)}</div>`,'','data-f=".1"')+
  card(90,690,900,230,2,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:64px;font-weight:800"><span>अंकित मूल्य १००</span>${tick(G)}</div>`,'','data-f=".5"')+stamp(90,1010,900,88,3,'१ कित्ता = २० रुपैयाँ',Y,I,.3)],
 [4,tx(70,280,940,84,4,'up','१ लाखको असली हिसाब',`${C}font-weight:800`)+card(70,430,940,190,4,'pop',`<div style="${C}font-size:80px;font-weight:800;line-height:200px">२०० कित्ता × रु २०</div>`)+card(70,660,940,330,5,'pop',`<div style="${C}font-size:50px;font-weight:600;color:${S};padding-top:34px">लाभांश (कर कट्नुअघि)</div><div style="${C}font-size:160px;font-weight:800;line-height:1.2;color:${G}">रु ४,०००</div>`)+stamp(190,1060,700,96,6,'लगानीको ४%',Y,I,.3)],
 end(7,'यो थाहा थियो?',Y,I)]},
{id:'9',file:'09 IPO',bg:'#1E293B',fg:W,title:'IPO',beats:[
 ['IPO मा पैसा कहिल्यै डुब्दैन? गलत!','आई पी ओ मा पैसा कहिल्यै डुब्दैन? गलत!'],['यो उदाहरण हेर्नुहोस्।'],
 ['मानौँ, प्रिमियम IPO मा प्रतिकित्ता २५० तिर्नुभयो।','मानौँ, प्रिमियम आई पी ओ मा प्रति कित्ता दुई सय पचास तिर्नुभयो।'],
 ['बजारमा आएपछि मूल्य २०० मा झर्‍यो।','बजारमा आएपछि मूल्य दुई सयमा झर्यो।'],
 ['१० कित्तामा ५०० रुपैयाँ घाटा!','दस कित्तामा पाँच सय रुपैयाँ घाटा!'],
 ['भर्नुअघि तीन कुरा हेर्नुहोस्:','भर्नुअघि तीन कुरा हेर्नुहोस्।'],['कम्पनी नाफामा छ कि छैन,'],['उठाएको पैसा के गर्छ,'],['र मूल्य उचित छ कि छैन।'],
 ['तपाईं IPO हेरेर भर्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ आई पी ओ हेरेर भर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,124,0,'now','IPO मा पैसा<br>डुब्दैन?',`${C}font-weight:800;line-height:1.12`)+card(190,640,700,360,0,'now',`<div style="${C}font-size:270px;font-weight:800;line-height:390px;color:${I}">IPO</div>`,'','data-float="1"')+stamp(240,1050,600,110,0,'गलत!',R,'#fff',.8)],
 [2,tx(70,280,940,84,2,'up','प्रिमियम IPO को उदाहरण',`${C}font-weight:800`)+card(70,420,940,620,2,'pop')+el(200,590,260,400,2,'growY','',`background:${I};border-radius:16px 16px 0 0`,'data-f=".3"')+tx(200,478,260,76,2,'up','रु २५०',`${C}color:${I};font-weight:800`,'data-f=".5"')+el(620,670,260,320,3,'growY','',`background:${R};border-radius:16px 16px 0 0`,'data-f=".3"')+tx(620,558,260,76,3,'up','रु २००',`${C}color:${R};font-weight:800`,'data-f=".5"')+tx(200,920,260,48,2,'up','किन्दा',`${C}color:#fff;font-weight:700`,'data-f=".5"')+tx(620,920,260,48,3,'up','बजारमा',`${C}color:#fff;font-weight:700`,'data-f=".5"')+stamp(140,1090,800,88,4,'१० कित्तामा -५००',Y,I,.2)],
 [5,tx(70,290,940,104,5,'up','भर्नुअघि ३ कुरा',`${C}font-weight:800`)+ask(500,'१','कम्पनी नाफामा छ?',6)+ask(710,'२','पैसा के गर्छ?',7)+ask(920,'३','मूल्य उचित छ?',8)],
 end(9,'IPO हेरेर<br>भर्नुहुन्छ?',Y,I)]});

