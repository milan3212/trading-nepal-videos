V.push(
{file:'emi-real-cost',bg:'#0F766E',fg:W,title:'ईएमआईको असली लागत',beats:[
 ['१० लाखको ऋण, तर तिर्नुपर्छ करिब १५ लाख ८६ हजार!','दस लाखको ऋण, तर् तिर्नुपर्छ करिब पन्ध्र लाख छयासी हजार!'],
 ['यो ईएमआईको ब्याजको हिसाब हो।','यो ई एम आईको ब्याजको हिसाब हो।'],
 ['उदाहरण: ऋण रु १० लाख, वार्षिक ब्याज १०%, अवधि १० वर्ष।','उदाहरण, दस लाख ऋण, दस प्रतिशत ब्याज, दस वर्ष।'],
 ['मासिक किस्ता करिब रु १३,२१५ हुन्छ।','मासिक किस्ता करिब तेह्र हजार दुई सय पन्ध्र रुपैयाँ हुन्छ।'],
 ['१२० किस्तामा जम्मा करिब रु १५ लाख ८६ हजार।','एक सय बीस किस्तामा जम्मा करिब पन्ध्र लाख छयासी हजार रुपैयाँ।'],
 ['यसमा ब्याज मात्र करिब रु ५ लाख ८६ हजार।','यसमा ब्याज मात्र करिब पाँच लाख छयासी हजार रुपैयाँ।'],
 ['५ वर्षमा तिरे ब्याज करिब रु २ लाख ७५ हजार मात्र।','पाँच वर्षमा तिरे, ब्याज करिब दुई लाख पचहत्तर हजार मात्र।'],
 ['किस्ता सानो देखिँदा पनि कुल लागत हेरेर मात्र ऋण लिनुहोस्।','किस्ता सानो देखिँदा पनि, कुल लागत हेरेर मात्र ऋण लिनुहोस्।'],
 ['तपाईं ऋण लिँदा कुल ब्याज हिसाब गर्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ ऋण लिँदा कुल ब्याज हिसाब गर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,100,0,'now','१० लाखको ऋण,<br>तिर्नु ≈ १५.८६ लाख',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">ऋणको</div><div style="${C}font-size:130px;font-weight:800;line-height:1.35">असली लागत</div>`,'','data-float="1"')+
  stamp(240,1060,600,88,1,'ईएमआई हिसाब',Y,I,.3)],
 [2,tx(70,280,940,84,2,'up','ऋण (उदाहरण)',`${C}font-weight:800`)+
  card(70,410,940,170,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">रकम</span><span style="font-size:70px">रु १०,००,०००</span></div>`)+
  card(70,610,940,170,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">वार्षिक ब्याज</span><span style="font-size:70px">१० %</span></div>`,'','data-f=".3"')+
  card(70,810,940,170,2,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">अवधि</span><span style="font-size:70px">१० वर्ष</span></div>`,'','data-f=".6"')+
  stamp(120,1020,840,64,3,'मासिक किस्ता ≈ रु १३,२१५',Y,I,.1)],
 [4,tx(70,280,940,84,4,'up','१० वर्षमा (१२० किस्ता)',`${C}font-weight:800`)+
  card(70,410,940,200,4,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">जम्मा तिर्ने</span><span style="font-size:76px">≈ १५.८६ लाख</span></div>`)+
  card(70,640,940,200,5,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">ब्याज मात्र</span><span style="font-size:76px;color:${R}">≈ ५.८६ लाख</span></div>`)+
  card(70,870,940,200,6,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">५ वर्षमा ब्याज</span><span style="font-size:76px;color:${G}">≈ २.७५ लाख</span></div>`)+
  tx(70,1100,940,44,6,'up','स्थिर ब्याज मानेर गरिएको उदाहरण हिसाब',`${C}font-weight:600;opacity:.9`,'data-f=".5"')],
 [7,tx(70,300,940,96,7,'up','ऋण लिनुअघि',`${C}font-weight:800`)+
  card(120,480,840,380,7,'pop',`<div style="${C}font-size:56px;font-weight:700;color:${S};padding-top:60px">किस्ता मात्र होइन</div><div style="${C}font-size:110px;font-weight:800;line-height:1.4">कुल लागत</div>`)+
  stamp(190,960,700,84,7,'हेरेर निर्णय गर्नुहोस्',Y,I,.5)],
 end(8,'कुल ब्याज<br>हिसाब गर्नुहुन्छ?',Y,I)]},

{file:'payout-ratio',bg:'#1E40AF',fg:W,title:'भुक्तानी अनुपात',beats:[
 ['नाफाको कति भाग लाभांशमा गयो? एउटा अनुपातले बताउँछ!','नाफाको कति भाग लाभांशमा गयो? एउटा अनुपातले बताउँछ!'],
 ['यसलाई लाभांश भुक्तानी अनुपात भनिन्छ।','यसलाई लाभांश भुक्तानी अनुपात भनिन्छ।'],
 ['सूत्र: प्रति सेयर लाभांश ÷ EPS।','सूत्र, प्रति सेयर लाभांश भाग ई पी एस।'],
 ['उदाहरण: क को EPS रु ४०, लाभांश रु २०।','उदाहरण, क को ई पी एस चालीस, लाभांश बीस रुपैयाँ।'],
 ['२० ÷ ४० = ५०%, आधा नाफा बाँड्यो, आधा राख्यो।','बीस भाग चालीस, पचास प्रतिशत, आधा नाफा बाँड्यो, आधा राख्यो।'],
 ['ख को EPS रु २०, लाभांश पनि रु २०।','ख को ई पी एस बीस, लाभांश पनि बीस।'],
 ['२० ÷ २० = १००%, सबै नाफा बाँड्यो।','बीस भाग बीस, सय प्रतिशत, सबै नाफा बाँड्यो।'],
 ['धेरै बाँड्नु सधैँ राम्रो होइन।','धेरै बाँड्नु सधैँ राम्रो होइन्।'],
 ['राखेको नाफा कहाँ लगायो, त्यो पनि हेर्नुहोस्।','राखेको नाफा कहाँ लगायो, त्यो पनि हेर्नुहोस्।'],
 ['तपाईं लाभांश हेर्दा EPS पनि हेर्नुहुन्छ? कमेन्ट गर्नुहोस्।','तपाईँ लाभांश हेर्दा ई पी एस पनि हेर्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','नाफाको कति भाग<br>लाभांशमा?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">लाभांश</div><div style="${C}font-size:120px;font-weight:800;line-height:1.4">भुक्तानी अनुपात</div>`,'','data-float="1"')+
  stamp(190,1060,700,88,1,'पेआउट रेसियो',Y,I,.4)],
 [2,tx(70,290,940,96,2,'up','सूत्र',`${C}font-weight:800`)+
  card(70,450,940,260,2,'pop',`<div style="${C}font-size:62px;font-weight:800;line-height:1.3;padding-top:50px">प्रति सेयर लाभांश<br>÷ EPS</div>`)+
  tx(70,760,940,56,2,'up','EPS = प्रति सेयर आम्दानी',`${C}font-weight:700`,'data-f=".5"')],
 [3,tx(70,280,940,84,3,'up','दुई कम्पनी (उदाहरण)',`${C}font-weight:800`)+
  card(70,410,940,250,3,'left',`<div style="padding:34px 44px 0;font-weight:800"><div style="font-size:56px">क: EPS ४० · लाभांश २०</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px"><span style="font-size:52px;color:${S}">२० ÷ ४०</span><span style="font-size:80px;color:${G}">५० %</span></div></div>`)+
  card(70,700,940,250,5,'left',`<div style="padding:34px 44px 0;font-weight:800"><div style="font-size:56px">ख: EPS २० · लाभांश २०</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px"><span style="font-size:52px;color:${S}">२० ÷ २०</span><span style="font-size:80px;color:${R}">१०० %</span></div></div>`)+
  tx(70,990,940,48,4,'up','क: आधा बाँड्यो, आधा राख्यो',`${C}font-weight:700`,'data-f=".5"')+
  tx(70,1070,940,48,6,'up','ख: सबै बाँड्यो',`${C}font-weight:700`,'data-f=".3"')],
 [7,tx(70,290,940,96,7,'up','याद राख्नुहोस्',`${C}font-weight:800`)+
  card(70,450,940,230,7,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 44px;justify-content:space-between;font-size:56px;font-weight:800;line-height:1.15"><span>धेरै बाँड्नु<br>सधैँ राम्रो?</span>${cross(R)}</div>`)+
  card(70,720,940,230,7,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 44px;justify-content:space-between;font-size:56px;font-weight:800;line-height:1.15"><span>राखेको नाफा<br>कहाँ लगायो?</span>${tick(G)}</div>`,'','data-f=".5"')+
  stamp(140,1020,800,80,8,'दुवै हेर्नुहोस्',Y,I,.1)],
 end(9,'लाभांशसँगै<br>EPS हेर्नुहुन्छ?',Y,I)]},

{file:'share-buyback',bg:'#7C2D12',fg:W,title:'सेयर बायब्याक',beats:[
 ['नाफा उही, तर प्रति सेयर नाफा बढ्यो! कसरी?','नाफा उही, तर् प्रति सेयर नाफा बढ्यो! कसरी?'],
 ['कम्पनीले आफ्नै सेयर फिर्ता किन्नु बायब्याक हो।','कम्पनीले आफ्नै सेयर फिर्ता किन्नु, बायब्याक् हो।'],
 ['विश्वका धेरै कम्पनीले यस्तो गर्छन्।','विश्वका धेरै कम्पनीले यस्तो गर्छन्।'],
 ['उदाहरण: नाफा $१,०००, सेयर १,०००, EPS $१।','उदाहरण, नाफा एक हजार डलर्, सेयर एक हजार, ई पी एस एक डलर्।'],
 ['कम्पनीले २०० सेयर फिर्ता किन्यो, बाँकी ८०० वटा।','कम्पनीले दुई सय सेयर फिर्ता किन्यो, बाँकी आठ सय वटा।'],
 ['उही नाफा ÷ ८०० = EPS $१.२५, २५% बढी।','उही नाफा भाग आठ सय, ई पी एस सवा डलर्, पच्चीस प्रतिशत बढी।'],
 ['तर सेयर किन्न कम्पनीको नगद खर्च हुन्छ।','तर् सेयर किन्न कम्पनीको नगद खर्च हुन्छ।'],
 ['महँगोमा किने पैसा बर्बाद, भाउको ग्यारेन्टी छैन।','महँगोमा किने पैसा बर्बाद, भाउको ग्यारेन्टी छैन्।'],
 ['तपाईंले बायब्याकबारे पहिले सुन्नुभएको थियो? कमेन्ट गर्नुहोस्।','तपाईँले बायब्याक्बारे पहिले सुन्नुभएको थियो? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','नाफा उही,<br>EPS बढी?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">आफ्नै सेयर फिर्ता</div><div style="${C}font-size:150px;font-weight:800;line-height:1.3">बायब्याक</div>`,'','data-float="1"')+
  stamp(190,1060,700,88,2,'🌍 विश्व बजार',Y,I,.2)],
 [3,tx(70,280,940,84,3,'up','नाफा $१,००० (उदाहरण)',`${C}font-weight:800`)+
  svg(90,410,900,300,3,'pop',Array.from({length:10},(_,i)=>`<rect x="${i*90+6}" y="40" width="78" height="220" rx="14" fill="${i<8?W:R}"/>`).join(''))+
  tx(70,730,940,52,3,'up','१ पट्टी = १०० सेयर',`${C}font-weight:700`,'data-f=".4"')+
  card(70,830,940,180,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">पहिले: १,००० सेयर</span><span style="font-size:70px">EPS $१</span></div>`,'','data-f=".6"')+
  stamp(140,1060,800,80,4,'रातो २०० फिर्ता किन्यो',R,'#fff',.2)],
 [5,tx(70,290,940,96,5,'up','पछि (उदाहरण)',`${C}font-weight:800`)+
  card(90,450,900,200,5,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:56px">$१,००० ÷ ८००</span><span style="font-size:80px;color:${G}">$१.२५</span></div>`)+
  tx(70,680,940,52,5,'up','EPS २५ % बढी',`${C}font-weight:700`,'data-f=".4"')+
  card(90,800,900,230,6,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 44px;justify-content:space-between;font-size:56px;font-weight:800;line-height:1.15"><span>नगद खर्च,<br>भाउको ग्यारेन्टी?</span>${cross(R)}</div>`)+
  stamp(140,1080,800,76,7,'महँगोमा किने बर्बाद',Y,I,.3)],
 end(8,'बायब्याकबारे<br>सुन्नुभएको थियो?',Y,I)]},

{file:'over-diversification',bg:'#4C1D95',fg:W,title:'धेरै कम्पनी, थोरै असर',beats:[
 ['१ लाख ५० कम्पनीमा: एउटा दोब्बर भए पनि २% मात्र!','एक लाख पचास कम्पनीमा, एउटा दोब्बर भए पनि दुई प्रतिशत मात्र!'],
 ['यसलाई अति विविधीकरण भनिन्छ।','यसलाई अति विविधीकरण भनिन्छ।'],
 ['उदाहरण: रु १ लाख, ५० कम्पनीमा रु २,००० का दरले।','उदाहरण, एक लाख, पचास कम्पनीमा दुई दुई हजार।'],
 ['एउटा दोब्बर भयो: नाफा रु २,०००, कुल लगानीको २%।','एउटा दोब्बर भयो, नाफा दुई हजार, कुलको दुई प्रतिशत।'],
 ['१० कम्पनीमा रु १०,००० का दरले भए उही दोब्बरले १०%।','दस कम्पनीमा दस हजारका दरले भए, उही दोब्बरले दस प्रतिशत।'],
 ['५० कम्पनीको निगरानी गर्न पनि गाह्रो।','पचास कम्पनीको निगरानी गर्न पनि गाह्रो।'],
 ['तर थोरै कम्पनीमा घाटाको असर पनि ठूलो हुन्छ।','तर् थोरै कम्पनीमा, घाटाको असर पनि ठूलो हुन्छ।'],
 ['आफूले बुझ्ने र हेर्न सक्ने संख्या मात्र राख्नुहोस्।','आफूले बुझ्ने र हेर्न सक्ने संख्या मात्र राख्नुहोस्।'],
 ['तपाईंसँग कति कम्पनीको सेयर छ? कमेन्ट गर्नुहोस्।','तपाईँसँग कति कम्पनीको सेयर छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','५० कम्पनी,<br>दोब्बरमा २% मात्र?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">धेरै कम्पनी</div><div style="${C}font-size:130px;font-weight:800;line-height:1.35">थोरै असर</div>`,'','data-float="1"')+
  stamp(190,1060,700,88,1,'अति विविधीकरण',Y,I,.3)],
 [2,tx(70,280,940,84,2,'up','रु १ लाख (उदाहरण)',`${C}font-weight:800`)+
  svg(90,410,900,250,2,'pop',Array.from({length:50},(_,i)=>`<rect x="${(i%10)*90+8}" y="${Math.floor(i/10)*50+4}" width="74" height="40" rx="8" fill="${i===0?G:W}"/>`).join(''))+
  card(70,700,940,170,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:52px">५० × रु २,०००</span><span style="font-size:70px;color:${G}">+२ %</span></div>`)+
  card(70,900,940,170,4,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:52px">१० × रु १०,०००</span><span style="font-size:70px;color:${G}">+१० %</span></div>`)+
  tx(70,1110,940,44,3,'up','एउटा कम्पनीको भाउ दोब्बर हुँदा',`${C}font-weight:600;opacity:.9`,'data-f=".5"')],
 [5,tx(70,290,940,96,5,'up','दुवैतिर सोच्नुहोस्',`${C}font-weight:800`)+
  card(70,450,940,230,5,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 44px;justify-content:space-between;font-size:56px;font-weight:800;line-height:1.15"><span>५० कम्पनी:<br>निगरानी गाह्रो</span>${cross(R)}</div>`)+
  card(70,720,940,230,6,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 44px;justify-content:space-between;font-size:56px;font-weight:800;line-height:1.15"><span>थोरै कम्पनी:<br>घाटाको असर ठूलो</span>${cross(R)}</div>`)+
  stamp(90,1020,900,80,7,'बुझ्ने र हेर्न सक्ने संख्या',Y,I,.1)],
 end(8,'कति कम्पनीको<br>सेयर छ?',Y,I)]},

{file:'pyramid-scheme-signs',bg:'#991B1B',fg:W,title:'पिरामिड योजनाको संकेत',beats:[
 ['६ जना थप्दै जाँदा १० तहमै ६ करोडभन्दा बढी मान्छे चाहिन्छ!','छ जना थप्दै जाँदा, दस तहमै छ करोडभन्दा बढी चाहिन्छ!'],
 ['पिरामिड योजनाको गणित यही हो।','पिरामिड योजनाको गणित यही हो।'],
 ['उदाहरण: हरेक सदस्यले ६ नयाँ सदस्य ल्याउनुपर्ने।','उदाहरण, हरेक सदस्यले छ नयाँ सदस्य ल्याउनुपर्ने।'],
 ['तह १ मा ६, तह २ मा ३६, तह ३ मा २१६ जना।','तह एकमा छ, तह दुईमा छत्तीस, तह तीनमा दुई सय सोह्र जना।'],
 ['तह १० मा ६ करोडभन्दा बढी, नेपालको जनसंख्याभन्दा धेरै।','तह दसमा छ करोडभन्दा बढी, नेपालको जनसंख्याभन्दा धेरै।'],
 ['नयाँ मान्छे सकिएपछि पछि जोडिनेको पैसा डुब्न सक्छ।','नयाँ मान्छे सकिएपछि, पछि जोडिनेको पैसा डुब्न सक्छ।'],
 ['संकेत: पहिले शुल्क, अनि मान्छे थपेरै कमाइ।','संकेत, पहिले शुल्क, अनि मान्छे थपेरै कमाइ।'],
 ['"छिटो धनी" को वाचा र "आजै जोडिनुहोस्" को हतार।','छिटो धनीको वाचा, र आजै जोडिन हतार।'],
 ['तपाईंलाई यस्तो योजनामा जोडिन भनिएको छ? कमेन्ट गर्नुहोस्।','तपाईँलाई यस्तो योजनामा जोडिन भनिएको छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,120,0,'now','१० तहमै<br>६ करोड+ मान्छे?',`${C}font-weight:800;line-height:1.12`)+
  card(120,640,840,360,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:46px">ठगीको गणित</div><div style="${C}font-size:150px;font-weight:800;line-height:1.3">पिरामिड</div>`,'','data-float="1"')+
  stamp(250,1060,580,100,1,'सावधान!',Y,I,.3)],
 [2,tx(70,280,940,84,2,'up','हरेकले ६ जना (उदाहरण)',`${C}font-weight:800`)+
  card(70,410,940,150,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">तह १</span><span style="font-size:68px">६</span></div>`)+
  card(70,580,940,150,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">तह २</span><span style="font-size:68px">३६</span></div>`,'','data-f=".3"')+
  card(70,750,940,150,3,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">तह ३</span><span style="font-size:68px">२१६</span></div>`,'','data-f=".6"')+
  card(70,920,940,150,4,'left',`<div style="display:flex;justify-content:space-between;align-items:center;height:100%;padding:10px 44px 0;font-weight:800"><span style="font-size:54px">तह १०</span><span style="font-size:68px;color:${R}">६,०४,६६,१७६</span></div>`)+
  tx(70,1110,940,42,4,'up','नेपालको जनसंख्या: करिब २.९ करोड (जनगणना २०७८)',`${C}font-weight:600;opacity:.9`,'data-f=".4"')],
 [5,tx(70,290,940,96,5,'up','ठगीका संकेत',`${C}font-weight:800`)+ask(430,'१','पछि जोडिनेको पैसा डुब्छ',5)+ask(630,'२','पहिले शुल्क, मान्छे थप्ने',6)+ask(830,'३','"छिटो धनी", "आजै जोडिनुहोस्"',7)+
  stamp(140,1060,800,90,7,'जोडिनुअघि सोच्नुहोस्',Y,I,.5)],
 end(8,'जोडिन भनिएको<br>छ?',Y,I)]}
);
