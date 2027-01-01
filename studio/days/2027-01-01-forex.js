const ORD=[1,0,0,1,0,1,0,0,1,0];
const barsW=b=>svg(70,470,940,520,b,'pop',ORD.map((w,i)=>w?`<rect x="${34+i*90}" y="90" width="66" height="200" rx="10" fill="${G}"/>`:'').join(''),'data-f=".05"');
const barsL=b=>svg(70,470,940,520,b,'pop',`<path d="M20 290L920 290" stroke="${W}" stroke-width="5"/>`+ORD.map((w,i)=>w?'':`<rect x="${34+i*90}" y="290" width="66" height="100" rx="10" fill="${R}"/>`).join(''),'data-f=".45"');
const lblW=b=>svg(70,470,940,520,b,'pop',ORD.map((w,i)=>w?`<text x="${67+i*90}" y="70" font-size="34" font-weight="800" fill="${W}" text-anchor="middle">+२R</text>`:'').join(''));
const lblL=b=>svg(70,470,940,520,b,'pop',ORD.map((w,i)=>w?'':`<text x="${67+i*90}" y="436" font-size="34" font-weight="800" fill="${W}" text-anchor="middle">-१R</text>`).join(''),'data-f=".4"');
const mf=(y,b,icon,lab,txt,col)=>card(70,y,940,300,b,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 40px;gap:36px"><div style="flex:none">${icon}</div><div><div style="font-size:46px;font-weight:800;color:${col}">${lab}</div><div style="font-size:60px;font-weight:800;line-height:1.15">${txt}</div></div></div>`);
V.push({file:'fx11-win-rate-rr',bg:'#062C30',fg:W,title:'Myth vs Fact',beats:[
 ['६ ट्रेड हारे, तैपनि +२R! 😳','छ ट्रेड् हारे, तैपनि प्लस् दुई आर्!'],
 ['Myth: नाफाका लागि धेरै जित्नुपर्छ।','मिथ्, नाफाका लागि धेरै जित्नुपर्छ।'],
 ['Fact: risk-reward ले फरक पार्छ।','फ्याक्ट्, रिस्क् रिवार्डले फरक् पार्छ।'],
 ['१० ट्रेड: ४ जित, ६ हार।','दस ट्रेड्, चार जित, छ हार्।'],
 ['R = एक ट्रेडको जोखिम। जितमा २R, हारमा १R।','आर् भनेको एक ट्रेड्को जोखिम। जितमा दुई आर्, हारमा एक आर्।'],
 ['४ × २R = +८R, ६ × १R = -६R।','चार गुणा दुई, आठ आर्। छ गुणा एक, माइनस् छ आर्।'],
 ['बाँकी +२R, तर spread र खर्चअघिको हिसाब।','बाँकी प्लस् दुई आर्, तर स्प्रेड् र खर्च अघिको हिसाब।'],
 ['Win rate मात्र सबै होइन।','विन् रेट् मात्र सबै होइन।'],
 ['तपाईंको win rate कति? नम्बर लेख्नुहोस्।','तपाईँको विन् रेट् कति? नम्बर् लेख्नुहोस्।'],
 ['Myth vs Fact का लागि फलो गर्नुहोस्।','मिथ् भर्सेस् फ्याक्ट्का लागि, फलो गर्नुहोस्।']],
 scenes:[
 [0,tx(70,280,940,104,0,'now','६ हार, तैपनि<br><span style="color:'+Y+'">+२R</span>? 😳',`${C}font-weight:800;line-height:1.12`)+
  card(70,580,440,400,0,'now',`<div style="${C}font-size:60px;font-weight:800;color:${S};padding-top:50px">जित (W)</div><div style="${C}font-size:170px;font-weight:800;line-height:1.3;color:${G}">${cnt(0,4)}</div>`,'','data-float="1" data-f="0.001"')+
  card(570,580,440,400,0,'now',`<div style="${C}font-size:60px;font-weight:800;color:${S};padding-top:50px">हार (L)</div><div style="${C}font-size:170px;font-weight:800;line-height:1.3;color:${R}">${cnt(0,6)}</div>`,'','data-float="1" data-f="0.001"')+
  stamp(190,1060,700,80,0,'Myth vs Fact',Y,I,.5)],
 [1,tx(70,280,940,96,1,'up','धेरैले यस्तो सोच्छन्...',`${C}font-weight:800`)+
  mf(460,1,cross(R),'MYTH','धेरै जित्नुपर्छ',R)+
  mf(820,2,tick(G),'FACT','Risk-reward ले फरक',G)],
 [3,tx(70,280,940,96,3,'up','१० ट्रेड: ४ W, ६ L',`${C}font-weight:800`)+
  tx(70,412,940,40,3,'up','काल्पनिक उदाहरण',`${C}font-weight:600;opacity:.9`)+
  barsW(3)+barsL(3)+lblW(4)+lblL(4)+
  stamp(70,1020,460,70,5,'४ × २R = +८R',G,W,.05)+
  stamp(550,1020,460,70,5,'६ × १R = -६R',R,W,.5)],
 [6,tx(70,280,940,96,6,'up','बाँकी हिसाब',`${C}font-weight:800`)+
  card(170,440,740,420,6,'pop',`<div style="${C}font-size:54px;font-weight:800;color:${S};padding-top:46px">८R - ६R =</div><div style="${C}font-size:190px;font-weight:800;line-height:1.25;color:${G}">${cnt(0,2,'R','+')}</div>`,'','data-float="1"')+
  stamp(140,920,800,64,6,'Spread र खर्चअघि',Y,I,.5)+
  stamp(140,1080,800,76,7,'Win rate मात्र सबै होइन',W,I,.1)],
 end(8,'तपाईंको<br>win rate कति?',Y,I)]});
