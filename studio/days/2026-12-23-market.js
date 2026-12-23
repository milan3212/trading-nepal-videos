// Daily "आज NEPSE मा के भयो" video. A day file = this file's text, then V.push(marketVideo({...})).
// d = {date:'२०८३ पुस ८', index:'2,578.02', points:'9.26', pct:'0.36', up:true, turnoverRs:3456789012, adv:131, dec:113, unch:21,
//      turnover:[['NIMB','रु 45.2 करोड'],...3], volume:[['NIMB','4,49,561'],...3], gainers:[['ABC','9.98%'],...3], losers:[['XYZ','-8.1%'],...3]}
// Copy every figure exactly from nepalstock.com. Symbols are read out letter by letter.
const NW='शून्य एक दुई तीन चार पाँच छ सात आठ नौ दस एघार बाह्र तेह्र चौध पन्ध्र सोह्र सत्र अठार उन्नाइस बीस एक्काइस बाइस तेइस चौबीस पच्चीस छब्बीस सत्ताइस अट्ठाइस उनन्तीस तीस एकतीस बत्तीस तेत्तीस चौँतीस पैँतीस छत्तीस सैँतीस अठतीस उनन्चालीस चालीस एकचालीस बयालीस त्रिचालीस चवालीस पैँतालीस छयालीस सत्चालीस अठचालीस उनन्चास पचास एकाउन्न बाउन्न त्रिपन्न चउन्न पचपन्न छपन्न सन्ताउन्न अन्ठाउन्न उनन्साठी साठी एकसट्ठी बयसट्ठी त्रिसट्ठी चौसट्ठी पैँसट्ठी छयसट्ठी सतसट्ठी अठसट्ठी उनन्सत्तरी सत्तरी एकहत्तर बहत्तर त्रिहत्तर चौहत्तर पचहत्तर छयहत्तर सतहत्तर अठहत्तर उनासी असी एकासी बयासी त्रियासी चौरासी पचासी छयासी सतासी अठासी उनान्नब्बे नब्बे एकानब्बे बयानब्बे त्रियानब्बे चौरानब्बे पन्चानब्बे छयानब्बे सन्तानब्बे अन्ठानब्बे उनान्सय'.split(' ');
function nInt(n){n=Math.floor(n);if(n<100)return NW[n];const parts=[];for(const[u,w]of[[1e7,'करोड'],[1e5,'लाख'],[1e3,'हजार'],[100,'सय']]){const q=Math.floor(n/u);if(q){parts.push(nInt(q)+' '+w);n-=q*u}}if(n)parts.push(NW[n]);return parts.join(' ')}
function nNum(s){s=String(s).replace(/,/g,'');const[a,b]=s.split('.');return nInt(+a)+(b?' दशमलव '+[...b].map(c=>NW[+c]).join(' '):'')}
const LET={A:'ए',B:'बी',C:'सी',D:'डी',E:'ई',F:'एफ',G:'जी',H:'एच',I:'आई',J:'जे',K:'के',L:'एल',M:'एम',N:'एन',O:'ओ',P:'पी',Q:'क्यू',R:'आर',S:'एस',T:'टी',U:'यू',V:'भी',W:'डब्लु',X:'एक्स',Y:'वाई',Z:'जेड'};
const sym=s=>[...s.toUpperCase()].map(c=>LET[c]||'').filter(Boolean).join(' ');
const top3=(y,b,rows,col,head)=>card(70,y,940,560,b,'pop',`<div style="${C}font-size:46px;font-weight:700;color:${S};padding-top:26px">${head}</div>`+rows.map((r,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 50px 4px;border-top:${i?'3px solid #E4DDCC':'0'};margin-top:${i?0:10}px"><span style="font-size:${i?66:84}px;font-weight:800">${i+1}. ${r[0]}</span><span style="font-size:${i?52:64}px;font-weight:800;color:${col}">${r[1]}</span></div>`).join(''));
function marketVideo(d){
 const dir=d.up?'बढ्यो':'घट्यo'.replace('o','ो'),sg=d.up?'+':'-',col=d.up?G:R,cr=Math.round(d.turnoverRs/1e7);
 return {file:'nepse-today',bg:d.up?'#0B5D3B':'#7F1D1D',fg:W,title:'आज NEPSE',beats:[
  [`आज NEPSE ${d.points} अंकले ${dir}: ${d.index}`,`आज नेप्से ${nNum(d.points)} अंकले ${dir}, सूचक ${nNum(d.index)} मा बन्द भयो।`],
  [`कारोबार करिब रु ${cr} करोड, ${d.adv} बढे, ${d.dec} घटे`,`कारोबार करिब ${nInt(cr)} करोड रुपैयाँ, ${nInt(d.adv)} कम्पनी बढे, ${nInt(d.dec)} घटे।`],
  [`सबैभन्दा धेरै कारोबार: ${d.turnover[0][0]}`,`सबैभन्दा धेरै कारोबार ${sym(d.turnover[0][0])} मा भयो।`],
  [`सबैभन्दा धेरै कित्ता: ${d.volume[0][0]}`,`सबैभन्दा धेरै कित्ता ${sym(d.volume[0][0])} को किनबेच भयो।`],
  [`सबैभन्दा धेरै बढ्यो: ${d.gainers[0][0]} (${d.gainers[0][1]})`,`सबैभन्दा धेरै ${sym(d.gainers[0][0])} बढ्यो।`],
  [`सबैभन्दा धेरै घट्यो: ${d.losers[0][0]} (${d.losers[0][1]})`,`सबैभन्दा धेरै ${sym(d.losers[0][0])} घट्यो।`],
  ['एक दिन बढेको देखेर मात्र किन्न नदौडिनुहोस्।'],
  ['तपाईंको सेयर आज बढ्यो कि घट्यो? कमेन्ट गर्नुहोस्।'],['यस्तै जानकारीका लागि फलो गर्नुहोस्।']],
 scenes:[
  [0,tx(70,280,940,60,0,'now',d.date,`${C}font-weight:700;opacity:.9`)+card(90,390,900,430,0,'now',`<div style="${C}font-size:54px;font-weight:700;color:${S};padding-top:40px">NEPSE सूचक</div><div style="${C}font-size:150px;font-weight:800;line-height:1.2">${d.index}</div><div style="${C}font-size:76px;font-weight:800;color:${col}">${sg}${d.points} (${sg}${d.pct}%)</div>`,'','data-float="1"')+
   card(90,880,900,200,1,'left',`<div style="display:flex;justify-content:space-around;align-items:center;height:100%;font-weight:800;font-size:58px;padding-top:10px"><span style="color:${G}">▲ ${d.adv}</span><span style="color:${R}">▼ ${d.dec}</span><span style="color:${S}">■ ${d.unch}</span></div>`)+tx(70,1110,940,54,1,'up',`कारोबार: रु ${cr} करोड`,`${C}font-weight:800`,'data-f=".4"')],
  [2,tx(70,290,940,90,2,'up','💰 धेरै कारोबार',`${C}font-weight:800`)+top3(450,2,d.turnover,I,'रकम')],
  [3,tx(70,290,940,90,3,'up','📦 धेरै कित्ता',`${C}font-weight:800`)+top3(450,3,d.volume,I,'कित्ता')],
  [4,tx(70,290,940,90,4,'up','🚀 धेरै बढे',`${C}font-weight:800`)+top3(450,4,d.gainers,G,'प्रतिशत')],
  [5,tx(70,290,940,90,5,'up','📉 धेरै घटे',`${C}font-weight:800`)+top3(450,5,d.losers,R,'प्रतिशत')+stamp(110,1070,860,80,6,'देखेर मात्र नकिन्नुहोस्',Y,I)],
  end(7,'तपाईंको सेयर<br>आज?',Y,I)]};
}
V.push(marketVideo({date:'२०८३ पुस ८ (२३ डिसेम्बर)',index:'2,573.58',points:'4.82',pct:'0.18',up:true,turnoverRs:4313789305,adv:105,dec:162,unch:13,
turnover:[['NIMB','रु 27.12 करोड'],['SAHAS','रु 24.59 करोड'],['GBIME','रु 22.42 करोड']],
volume:[['NIMB','1,216,975'],['GBIME','762,173'],['KBL','708,279']],
gainers:[['BGWT','+6.16%'],['LSH12','+3.65%'],['GBILD86/87','+3.00%']],
losers:[['SINDU','-15.00%'],['JFL','-10.99%'],['SMB','-5.73%']]}));
