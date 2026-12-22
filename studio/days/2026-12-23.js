V.push(
{file:'inflation-savings',bg:'#065F46',fg:W,title:'महँगी र बचत',beats:[
 ['घरमा राखेको १ लाख, १० वर्षमा ५६ हजार जस्तो!','घरमा राखेको एक लाख, दस वर्षमा छपन्न हजार जस्तो!'],
 ['रकम उही, तर महँगीले किन्ने शक्ति घटाउँछ।','रकम् उही, तर् महँगीले किन्ने शक्ति घटाउँछ।'],
 ['उदाहरण: महँगी हरेक वर्ष ६% मान्नुहोस्।','उदाहरण, महँगी हरेक वर्ष छ प्रतिशत मान्नुहोस्।'],
 ['आज १ लाखको सामान, १० वर्षपछि करिब १ लाख ७९ हजार।','आज् एक लाखको सामान, दस वर्षपछि करिब एक लाख उनासी हजार।'],
 ['घरको १ लाखले त्यति बेला करिब ५६ हजारको सामान मात्र।','घरको एक लाखले त्यति बेला, करिब छपन्न हजारको सामान मात्र।'],
 ['त्यसैले बचतको ब्याज वा प्रतिफल महँगीसँग तुलना गर्नुहोस्।','त्यसैले बचतको ब्याज वा प्रतिफल, महँगीसँग तुलना गर्नुहोस्।'],
 ['महँगीभन्दा कम कमाइ भए, पैसा चुपचाप घटिरहेको हुन्छ।','महँगीभन्दा कम् कमाइ भए, पैसा चुपचाप घटिरहेको हुन्छ।'],
 ['तपाईंको बचत महँगीभन्दा छिटो बढ्छ? कमेन्ट गर्नुहोस्।','तपाईँको बचत महँगीभन्दा छिटो बढ्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','घरको १ लाख,<br>१० वर्षपछि?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">किन्ने शक्ति करिब</div><div style="${C}font-size:160px;font-weight:800;line-height:1.25;color:${R}">५६ हजार</div>`,'','data-float="1"')+
  stamp(240,1060,600,96,1,'महँगीको असर',Y,I)],
 [2,tx(70,280,940,84,2,'up','महँगी ६% (उदाहरण)',`${C}font-weight:800`)+
  card(70,420,940,220,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:58px">आजको सामान</span><span style="font-size:80px">रु १,००,०००</span></div>`)+
  tx(70,670,940,70,3,'pop','↓ १० वर्षपछि',`${C}font-weight:800`)+
  card(70,770,940,220,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:58px">उही सामान</span><span style="font-size:80px;color:${R}">रु १,७९,०८५</span></div>`,'','data-f=".3"')+
  tx(70,1030,940,44,2,'up','(उदाहरण, करिब अंक)',`${C}font-weight:600;opacity:.85`,'data-f=".5"')],
 [4,tx(70,290,940,96,4,'up','घरको १ लाखले',`${C}font-weight:800`)+
  card(120,470,840,380,4,'pop',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:50px">आजको हिसाबमा करिब</div><div style="${C}font-size:140px;font-weight:800;line-height:1.3;color:${R}">रु ५५,८३९</div>`)+
  stamp(140,960,800,80,4,'रकम उही, सामान कम',Y,I,.5)],
 [5,tx(70,300,940,96,5,'up','प्रतिफल र महँगी',`${C}font-weight:800`)+
  card(90,500,900,230,5,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:62px;font-weight:800"><span>प्रतिफल > महँगी</span>${tick(G)}</div>`,'','data-f=".3"')+
  card(90,770,900,230,6,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:62px;font-weight:800"><span>प्रतिफल < महँगी</span>${cross(R)}</div>`)+
  stamp(120,1060,840,76,6,'पैसा चुपचाप घट्छ',Y,I,.5)],
 end(7,'बचत महँगीभन्दा<br>छिटो बढ्छ?',Y,I)]},

{file:'pb-ratio',bg:'#1E3A8A',fg:W,title:'P/B रेसियो',beats:[
 ['३०० को सेयर, २०० को भन्दा सस्तो हुन सक्छ!','तीन सयको सेयर, दुई सयको भन्दा सस्तो हुन् सक्छ!'],
 ['यो बुझ्न P/B रेसियो हेरिन्छ।','यो बुझ्न पी बी रेसियो हेरिन्छ।'],
 ['P/B = सेयरको मूल्य ÷ प्रति सेयर बुक भ्यालु।','पी बी भनेको, सेयरको मूल्यलाई प्रति सेयर बुक् भ्यालुले भाग गरेको।'],
 ['उदाहरण: क को मूल्य २००, बुक भ्यालु १००, P/B २।','उदाहरण, क को मूल्य दुई सय, बुक् भ्यालु एक सय, पी बी दुई।'],
 ['ख को मूल्य ३००, बुक भ्यालु २००, P/B १.५।','ख को मूल्य तीन सय, बुक् भ्यालु दुई सय, पी बी एक दशमलव् पाँच।'],
 ['मूल्य बढी भए पनि, ख को P/B कम।','मूल्य बढी भए पनि, ख को पी बी कम्।'],
 ['तर कम P/B सधैँ राम्रो होइन, कम्पनी कमजोर पनि हुन सक्छ।','तर् कम् पी बी सधैँ राम्रो होइन्, कम्पनी कमजोर पनि हुन् सक्छ।'],
 ['एउटै क्षेत्रका कम्पनीबीच मात्र तुलना गर्नुहोस्।'],
 ['तपाईं P/B हेर्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ पी बी हेर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','महँगो देखिने सेयर<br>सस्तो?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">मूल्य मात्र होइन, हेर्नुहोस्</div><div style="${C}font-size:180px;font-weight:800;line-height:1.2">P/B</div>`,'','data-float="1"')+
  stamp(140,1060,800,88,1,'P/B रेसियो',Y,I)],
 [2,tx(70,290,940,96,2,'up','सूत्र',`${C}font-weight:800`)+
  card(90,460,900,520,2,'pop',`<div style="${C}font-size:110px;font-weight:800;padding-top:50px">P/B =</div><div style="${C}font-size:64px;font-weight:800;padding-top:10px">सेयरको मूल्य</div><div style="margin:18px 90px;height:8px;background:${I};border-radius:4px"></div><div style="${C}font-size:64px;font-weight:800">प्रति सेयर बुक भ्यालु</div>`)],
 [3,tx(70,280,940,84,3,'up','दुई कम्पनी (उदाहरण)',`${C}font-weight:800`)+
  card(70,410,940,260,3,'left',`<div style="font-weight:800;padding:34px 44px 0"><div style="display:flex;justify-content:space-between;font-size:58px"><span>क: २०० ÷ १००</span><span style="font-size:84px">२</span></div><div style="font-size:44px;color:${S};font-weight:700">मूल्य रु २००, बुक भ्यालु रु १००</div></div>`)+
  card(70,710,940,260,4,'left',`<div style="font-weight:800;padding:34px 44px 0"><div style="display:flex;justify-content:space-between;font-size:58px"><span>ख: ३०० ÷ २००</span><span style="font-size:84px;color:${G}">१.५</span></div><div style="font-size:44px;color:${S};font-weight:700">मूल्य रु ३००, बुक भ्यालु रु २००</div></div>`)+
  stamp(90,1030,900,80,5,'मूल्य बढी, P/B कम',Y,I,.2)],
 [6,tx(70,300,940,96,6,'up','तर सावधान',`${C}font-weight:800`)+
  card(90,480,900,250,6,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:60px;font-weight:800;line-height:1.15"><span>कम P/B =<br>सधैँ राम्रो?</span>${cross(R)}</div>`,'','data-f=".2"')+
  card(90,770,900,250,7,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 50px;justify-content:space-between;font-size:60px;font-weight:800;line-height:1.15"><span>एउटै क्षेत्रसँग<br>तुलना</span>${tick(G)}</div>`)],
 end(8,'तपाईं P/B<br>हेर्नुहुन्छ?',Y,I)]},

{file:'dividend-yield',bg:'#9A3412',fg:W,title:'डिभिडेन्ड यिल्ड',beats:[
 ['८% डिभिडेन्ड यिल्ड देख्दा खुसी? कारण पनि हेर्नुहोस्।','आठ प्रतिशत डिभिडेन्ड् यिल्ड् देख्दा खुसी? कारण पनि हेर्नुहोस्।'],
 ['डिभिडेन्ड यिल्ड = वार्षिक लाभांश ÷ सेयरको मूल्य।','डिभिडेन्ड् यिल्ड् भनेको, वार्षिक् लाभांशलाई सेयरको मूल्यले भाग गरेको।'],
 ['उदाहरण: मूल्य १०० डलर, लाभांश ४ डलर।','उदाहरण, मूल्य एक सय डलर्, लाभांश चार डलर्।'],
 ['यिल्ड ४%।','यिल्ड् चार प्रतिशत।'],
 ['मूल्य ५० डलरमा झर्‍यो, पुरानो लाभांशले यिल्ड ८% देखियो।','मूल्य पचास डलर्मा झर्यो, पुरानो लाभांशले यिल्ड् आठ प्रतिशत देखियो।'],
 ['तर मूल्य किन झर्‍यो? कम्पनी कमजोर भए लाभांश घट्न सक्छ।','तर् मूल्य किन झर्यो? कम्पनी कमजोर भए लाभांश घट्न सक्छ।'],
 ['लाभांश २ डलरमा घटे, यिल्ड फेरि ४%।','लाभांश दुई डलर्मा घटे, यिल्ड् फेरि चार प्रतिशत।'],
 ['ठूलो यिल्ड देख्दा नाफा र लाभांशको इतिहास पनि हेर्नुहोस्।','ठूलो यिल्ड् देख्दा, नाफा र लाभांशको इतिहास पनि हेर्नुहोस्।'],
 ['तपाईं डिभिडेन्ड यिल्ड हेर्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ डिभिडेन्ड् यिल्ड् हेर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','८% यिल्ड!<br>खुसी हुने?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">डिभिडेन्ड यिल्ड</div><div style="${C}font-size:180px;font-weight:800;line-height:1.2;color:${G}">८%</div>`,'','data-float="1"')+
  stamp(140,1060,800,88,0,'कारण पनि हेर्नुहोस्',Y,I,.6)],
 [1,tx(70,290,940,96,1,'up','सूत्र',`${C}font-weight:800`)+
  card(90,460,900,520,1,'pop',`<div style="${C}font-size:96px;font-weight:800;padding-top:50px">यिल्ड =</div><div style="${C}font-size:64px;font-weight:800;padding-top:10px">वार्षिक लाभांश</div><div style="margin:18px 90px;height:8px;background:${I};border-radius:4px"></div><div style="${C}font-size:64px;font-weight:800">सेयरको मूल्य</div>`)],
 [2,tx(70,280,940,84,2,'up','हिसाब (उदाहरण)',`${C}font-weight:800`)+
  card(70,400,940,200,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">$४ ÷ $१००</span><span style="font-size:84px">४%</span></div>`)+
  card(70,630,940,200,4,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">$४ ÷ $५०</span><span style="font-size:84px;color:${G}">८%</span></div>`)+
  card(70,860,940,200,6,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">$२ ÷ $५०</span><span style="font-size:84px;color:${R}">४%</span></div>`)+
  stamp(90,1100,900,76,5,'मूल्य किन झर्‍यो?',Y,I,.1)],
 [7,tx(70,300,940,96,7,'up','ठूलो यिल्ड देख्दा',`${C}font-weight:800`)+ask(500,'१','नाफाको इतिहास',7)+ask(710,'२','लाभांशको इतिहास',7)+
  tx(70,930,940,56,7,'up','दुवै हेर्नुहोस्',`${C}font-weight:700`,'data-f=".6"')],
 end(8,'डिभिडेन्ड यिल्ड<br>हेर्नुहुन्छ?',Y,I)]},

{file:'anchoring',bg:'#5B21B6',fg:W,title:'एंकरिङ',beats:[
 ['बजारलाई तपाईंले किनेको मूल्य थाहा हुँदैन!','बजारलाई तपाईँले किनेको मूल्य थाहा हुँदैन्!'],
 ['तैपनि हामी त्यही मूल्यमा अड्किन्छौँ। यसलाई एंकरिङ भनिन्छ।','तैपनि हामी त्यही मूल्यमा अड्किन्छौँ। यसलाई एंकरिङ् भनिन्छ।'],
 ['उदाहरण: ५०० मा किनेको सेयर ३५० मा झर्‍यो।','उदाहरण, पाँच सयमा किनेको सेयर, तीन सय पचासमा झर्यो।'],
 ['मन भन्छ: "५०० नपुगी केही गर्दिनँ।"','मन भन्छ, पाँच सय नपुगी केही गर्दिनँ।'],
 ['तर ५०० एउटा पुरानो अंक मात्र हो।','तर् पाँच सय एउटा पुरानो अंक् मात्र हो।'],
 ['आफैँलाई सोध्नुहोस्: आज नयाँ भए, यो मूल्यमा किन्थेँ?','आफैँलाई सोध्नुहोस्, आज् नयाँ भए, यो मूल्यमा किन्थेँ?'],
 ['निर्णय कम्पनीको अवस्था र आफ्नो योजनाले गर्नुहोस्।'],
 ['तपाईं पनि किनेको मूल्यमा अड्किनुभएको छ? कमेन्ट गर्नुहोस्।','तपाईँ पनि किनेको मूल्यमा अड्किनुभएको छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','तपाईंको किन्ने मूल्य<br>बजारलाई थाहा छ?',`${C}font-weight:800;line-height:1.12`)+
  card(190,640,700,360,0,'now',`<div style="${C}font-size:240px;line-height:370px">⚓</div>`,'','data-float="1"')+
  stamp(190,1060,700,88,1,'एंकरिङ',Y,I,.5)],
 [2,tx(70,280,940,84,2,'up','पुरानो अंकमा अड्किँदा',`${C}font-weight:800`)+card(70,410,940,560,2,'pop')+
  [[200,'किन्दा','रु ५००',500,I,2],[600,'अहिले','रु ३५०',350,R,2]].map(([x,l,v,h,c,b],j)=>el(x+20,910-h*.8,240,h*.8,b,'growY','',`background:${c};border-radius:16px 16px 0 0`,`data-f="${.2+j*.3}"`)+tx(x,920-h*.8-76,280,52,b,'up',v,`${C}color:${I};font-weight:800`,`data-f="${.35+j*.3}"`)+tx(x,910,280,44,b,'up',l,`${C}color:${S};font-weight:700`,`data-f="${.35+j*.3}"`)).join('')+
  tx(70,990,940,40,2,'up','(उदाहरण)',`${C}font-weight:600;opacity:.85`,'data-f=".6"')+
  card(90,1070,900,130,3,'left',`<div style="${C}font-size:52px;font-weight:700;line-height:136px">"५०० नपुगी केही गर्दिनँ"</div>`,'border-radius:36px 36px 36px 6px')],
 [4,tx(70,290,940,96,4,'up','५०० = पुरानो अंक',`${C}font-weight:800`)+
  card(90,470,900,400,5,'pop',`<div style="${C}font-size:52px;font-weight:700;color:${S};padding-top:50px">आफैँलाई सोध्नुहोस्</div><div style="${C}font-size:74px;font-weight:800;line-height:1.2;padding:20px 40px 0">आज नयाँ भए,<br>यो मूल्यमा किन्थेँ?</div>`)+
  stamp(90,960,900,80,6,'कम्पनीको अवस्था र योजना',Y,I,.2)],
 end(7,'किनेको मूल्यमा<br>अड्किनुभयो?',Y,I)]},

{file:'phishing-link',bg:'#7F1D1D',fg:W,title:'नक्कली लिंक',beats:[
 ['एउटा लिंक थिच्दा खाता खाली हुन सक्छ!','एउटा लिंक् थिच्दा खाता खाली हुन् सक्छ!'],
 ['उदाहरण सन्देश: "तपाईंको IPO परेको छ, यहाँ थिच्नुहोस्।"','उदाहरण सन्देश, तपाईँको आई पी ओ परेको छ, यहाँ थिच्नुहोस्।'],
 ['लिंकले असली जस्तै देखिने नक्कली पेज खोल्न सक्छ।','लिंक्ले असली जस्तै देखिने नक्कली पेज खोल्न सक्छ।'],
 ['त्यहाँ पासवर्ड वा OTP हाल्दा ठगको हातमा पुग्छ।','त्यहाँ पासवर्ड् वा ओ टी पी हाल्दा, ठगको हातमा पुग्छ।'],
 ['खतराका तीन संकेत:','खतराका तीन संकेत।'],
 ['"अहिल्यै" भनेर हतार गराउने,','अहिल्यै भनेर हतार् गराउने,'],
 ['ठेगानाको हिज्जे अलिकति फरक,','ठेगानाको हिज्जे अलिकति फरक्,'],
 ['र पासवर्ड, OTP वा PIN माग्ने।','र पासवर्ड्, ओ टी पी वा पिन माग्ने।'],
 ['लिंक नथिची, सधैँ चलाउने app वा वेबसाइट आफैँ खोल्नुहोस्।','लिंक् नथिची, सधैँ चलाउने एप वा वेबसाइट आफैँ खोल्नुहोस्।'],
 ['तपाईंलाई यस्तो लिंक आएको छ? कमेन्ट गर्नुहोस्।','तपाईँलाई यस्तो लिंक् आएको छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,104,0,'now','एउटा लिंक,<br>खाता खाली?',`${C}font-weight:800;line-height:1.15`)+el(130,590,820,420,0,'now','',`background:#DCE5EE;border-radius:44px`)+
  card(180,650,720,130,1,'now',`<div style="padding:30px 36px;font-size:54px;font-weight:700;line-height:1.2">तपाईंको IPO परेको छ! 🎉</div>`,'border-radius:36px 36px 36px 6px')+
  card(180,820,720,130,1,'left',`<div style="padding:28px 36px;font-size:54px;font-weight:700;line-height:1.2;color:#1D4ED8;text-decoration:underline">यहाँ थिच्नुहोस् 🔗</div>`,'border-radius:36px 36px 36px 6px','data-f=".5"')+
  tx(70,1030,940,40,1,'up','(उदाहरण सन्देश)',`${C}font-weight:600;opacity:.85`,'data-f=".6"')+
  stamp(250,1100,580,100,2,'सावधान!',R,'#fff',.2)],
 [3,tx(70,300,940,96,3,'up','नक्कली पेजमा',`${C}font-weight:800`)+
  card(140,470,800,460,3,'pop',`<div style="padding:50px 60px 0;font-weight:700"><div style="font-size:48px;color:${S}">पासवर्ड</div><div style="height:90px;border:5px solid ${S};border-radius:18px;margin:10px 0 30px"></div><div style="font-size:48px;color:${S}">OTP</div><div style="height:90px;border:5px solid ${S};border-radius:18px;margin-top:10px"></div></div>`)+
  stamp(140,980,800,90,3,'ठगको हातमा',R,'#fff',.6)],
 [4,tx(70,290,940,104,4,'up','खतराका ३ संकेत',`${C}font-weight:800`)+ask(470,'१','"अहिल्यै" भन्ने हतार',5)+ask(670,'२','ठेगानाको हिज्जे फरक',6)+ask(870,'३','पासवर्ड, OTP, PIN माग',7)+
  stamp(70,1090,940,70,8,'लिंक नथिची, app आफैँ खोल्नुहोस्',Y,I,.1)],
 end(9,'यस्तो लिंक<br>आएको छ?',Y,I)]}
);
