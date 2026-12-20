V.push({file:'rule-of-72',bg:'#7A1F5C',fg:W,title:'७२ को नियम',beats:[
 ['तपाईंको पैसा दोब्बर हुन कति वर्ष लाग्छ?'],
 ['७२ को नियमले तुरुन्तै बताउँछ।','बहत्तरको नियमले तुरुन्तै बताउँछ।'],
 ['७२ लाई वार्षिक प्रतिफलले भाग गर्नुहोस्।','बहत्तरलाई वार्षिक प्रतिफलले भाग गर्नुहोस्।'],
 ['१२% प्रतिफल भए, करिब ६ वर्ष।','बाह्र प्रतिशत प्रतिफल भए, करिब छ वर्ष।'],
 ['६% भए, करिब १२ वर्ष।','छ प्रतिशत भए, करिब बाह्र वर्ष।'],
 ['महँगी ८% भए, ९ वर्षमा सामानको मूल्य दोब्बर!','महँगी आठ प्रतिशत भए, नौ वर्षमा सामानको मूल्य दोब्बर!'],
 ['त्यसैले त्यत्तिकै राखेको पैसाको मोल घट्दै जान्छ।'],
 ['तपाईं बचत कहाँ राख्नुहुन्छ? कमेन्ट गर्नुहोस्।'],
 ['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,290,940,124,0,'now','पैसा दोब्बर<br>कहिले हुन्छ?',`${C}font-weight:800;line-height:1.12`)+el(290,620,500,400,0,'now',`<div style="${C}font-size:320px;font-weight:800;line-height:440px">७२</div>`,`background:${Y};color:${I};border-radius:60px`,'data-float="1"')+stamp(190,1080,700,88,1,'७२ को नियम',I,Y)],
 [2,tx(70,280,940,84,2,'up','कसरी निकाल्ने?',`${C}font-weight:800`)+card(90,430,900,220,2,'pop',`<div style="${C}font-size:82px;font-weight:800;line-height:236px">७२ ÷ प्रतिफल = वर्ष</div>`)+
  card(90,700,900,200,3,'left',`<div style="display:flex;align-items:center;height:100%;padding:10px 50px 0;justify-content:space-between;font-weight:800"><span style="font-size:72px">७२ ÷ १२</span><span style="font-size:96px;color:${G}">६ वर्ष</span></div>`)+
  card(90,940,900,200,4,'left',`<div style="display:flex;align-items:center;height:100%;padding:10px 50px 0;justify-content:space-between;font-weight:800"><span style="font-size:72px">७२ ÷ ६</span><span style="font-size:96px;color:${R}">१२ वर्ष</span></div>`)],
 [5,tx(70,280,940,84,5,'up','महँगीमा पनि उही नियम',`${C}font-weight:800`)+card(70,420,940,620,5,'pop')+el(210,790,240,200,5,'growY','',`background:${I};border-radius:16px 16px 0 0`,'data-f=".2"')+tx(180,690,300,76,5,'up','रु १००',`${C}color:${I};font-weight:800`,'data-f=".3"')+tx(210,920,240,50,5,'up','आज',`${C}color:#fff;font-weight:700`,'data-f=".3"')+el(630,590,240,400,5,'growY','',`background:${R};border-radius:16px 16px 0 0`,'data-f=".6"')+tx(600,490,300,76,5,'up','रु २००',`${C}color:${R};font-weight:800`,'data-f=".7"')+tx(630,920,240,50,5,'up','९ वर्षपछि',`${C}color:#fff;font-weight:700`,'data-f=".7"')+stamp(170,1090,740,84,6,'पैसाको मोल घट्छ',Y,I,.2)],
 end(7,'बचत कहाँ<br>राख्नुहुन्छ?',Y,I)]});
