const bars=(b,f)=>svg(170,495,740,470,b,'pop',Array.from({length:100},(_,i)=>{const c=i%10,r=Math.floor(i/10);return `<rect x="${c*74}" y="${r*47}" width="64" height="36" rx="7" fill="${Y}" stroke="#B97E00" stroke-width="4"/>`}).join(''),`data-f="${f}"`);
const side=(x,b,lot,from,to,col,f)=>card(x,560,440,420,b,'now',`<div style="${C}font-size:56px;font-weight:800;color:${S};padding-top:46px">${lot} lot</div><div style="${C}font-size:130px;font-weight:800;line-height:1.35;color:${col}">${cnt(from,to,'','-$')}</div>`,'',`data-float="1" data-f="${f}"`);
V.push({file:'fx10-gold-lot-size',bg:'#2B1D05',fg:W,title:'Gold Fact',beats:[
 ['उही $१ gold move: -$१ कि -$१००? 😳','उही एक डलर्को गोल्ड् मुभ्, एक डलर् घाटा कि सय डलर्?'],
 ['धेरै broker मा gold को १ lot = १०० ounce।','धेरै ब्रोकरमा, गोल्ड्को एक लट भनेको सय आउन्स्।'],
 ['Gold $१ हल्लिँदा १ lot मा $१०० फरक।','गोल्ड् एक डलर् हल्लिँदा, एक लटमा सय डलर् फरक्।'],
 ['०.०१ lot मा भने $१ मात्र।','शून्य दशमलव शून्य एक लटमा भने, एक डलर् मात्र।'],
 ['Gold एकै दिनमा धेरै dollar हल्लिन सक्छ।','गोल्ड् एकै दिनमा, धेरै डलर् हल्लिन सक्छ।'],
 ['$१० हल्लिए: १ lot मा $१,०००, ०.०१ lot मा $१०।','दस डलर् हल्लिए, एक लटमा एक हजार डलर्, शून्य दशमलव शून्य एक लटमा दस डलर्।'],
 ['Lot size आफ्नो broker मा check गर्नुहोस्।','लट साइज, आफ्नो ब्रोकरमा चेक् गर्नुहोस्।'],
 ['अनि account अनुसार lot सानो राख्नुहोस्।','अनि अकाउन्ट् अनुसार, लट सानो राख्नुहोस्।'],
 ['तपाईं कति lot चलाउनुहुन्छ? नम्बर लेख्नुहोस्।','तपाईँ कति लट चलाउनुहुन्छ? नम्बर् लेख्नुहोस्।'],
 ['Gold Fact #३ का लागि फलो गर्नुहोस्।','गोल्ड् फ्याक्ट् तीनका लागि, फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,104,0,'now','उही <span style="color:'+Y+'">$१</span> move<br>घाटा कति? 😳',`${C}font-weight:800;line-height:1.12`)+
  side(70,0,'०.०१',0,1,G,'0.001')+side(570,0,'१',0,100,R,'0.001')+
  stamp(190,1060,700,80,0,'Lot ले फरक पार्छ',Y,I,.5)],
 [1,tx(70,280,940,96,1,'up','१ lot = १०० oz',`${C}font-weight:800`)+
  tx(70,388,940,46,1,'up','(धेरै broker मा, contract size)',`${C}font-weight:600;opacity:.9`)+
  bars(1,'.2')+
  stamp(140,1005,800,70,2,'$१ move = $१००',R,W,.1)+
  stamp(140,1150,800,64,3,'०.०१ lot: $१ मात्र',G,W,.1)],
 [4,tx(70,280,940,96,4,'up','Gold धेरै हल्लिन्छ',`${C}font-weight:800`)+
  tx(70,395,940,44,4,'up','काल्पनिक chart, $१० move को उदाहरण',`${C}font-weight:600;opacity:.9`)+
  card(70,480,940,330,4,'now')+
  svg(70,480,940,330,4,'draw',`<path class="dr" d="M40 250L120 180L190 230L270 120L340 200L420 90L500 170L580 60L650 150L730 70L820 200L900 110" stroke="${Y}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'data-f=".1"')+
  card(70,860,450,300,5,'left',`<div style="${C}font-size:48px;font-weight:800;color:${S};padding-top:36px">०.०१ lot</div><div style="${C}font-size:110px;font-weight:800;line-height:1.4;color:${G}">${cnt(0,10,'','$')}</div>`)+
  card(560,860,450,300,5,'left',`<div style="${C}font-size:48px;font-weight:800;color:${S};padding-top:36px">१ lot</div><div style="${C}font-size:110px;font-weight:800;line-height:1.4;color:${R}">${cnt(0,1000,'','$')}</div>`,'','data-f=".35"')],
 [6,tx(70,290,940,104,6,'up','उपाय',`${C}font-weight:800`)+
  ask(470,'१','Contract size check',6)+
  ask(680,'२','Account अनुसार सानो lot',7)+
  stamp(140,960,800,80,7,'ठूलो lot = ठूलो जोखिम',Y,I,.5)],
 end(8,'तपाईं कति<br>lot चलाउनुहुन्छ?',Y,I)]});
