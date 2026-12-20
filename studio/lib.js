// Shared helpers. Day files only call V.push({...}).
const V=[];
const I='#1B1530',W='#FFFDF6',R='#D7263D',G='#0C8A52',Y='#FFC42E',S='#6A6380';
const el=(x,y,w,h,b,a,inner,css='',extra='')=>`<div class="i" style="left:${x}px;top:${y}px;width:${w}px;${h?`height:${h}px;`:''}${css}" data-b="${b}" data-a="${a}" ${extra}>${inner}</div>`;
const tx=(x,y,w,size,b,a,s,css='',extra='')=>el(x,y,w,0,b,a,s,`font-size:${size}px;${css}`,extra);
const C='text-align:center;';
const card=(x,y,w,h,b,a,inner='',css='',extra='')=>el(x,y,w,h,b,a,inner,`background:${W};color:${I};border-radius:28px;${css}`,extra);
const svg=(x,y,w,h,b,a,s,extra='')=>el(x,y,w,h,b,a,`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="overflow:visible">${s}</svg>`,'',extra);
const cnt=(f,t,suf='',pre='')=>`<span data-cf="${f}" data-ct="${t}" data-suf="${suf}" data-pre="${pre}"></span>`;
const stamp=(x,y,w,size,b,s,bg,fg,f=0)=>tx(x,y,w,size,b,'stamp',s,`${C}background:${bg};color:${fg};border-radius:22px;padding:14px 0 6px;font-weight:800;`,`data-f="${f}"`);
const tick=c=>`<svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="45" fill="${c}"/><path d="M24 47l15 15 28-32" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross=c=>`<svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="45" fill="${c}"/><path d="M29 29l32 32M61 29l-32 32" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const gift=`<rect x="40" y="170" width="380" height="290" rx="18" fill="${R}"/><rect x="15" y="110" width="430" height="95" rx="18" fill="#B01A30"/><rect x="195" y="110" width="70" height="350" fill="${W}"/><path d="M230 110C120 110 90 0 165 5c45 4 62 60 65 105zM230 110c110 0 140-110 65-105-45 4-62 60-65 105z" fill="none" stroke="${W}" stroke-width="26"/>`;
function pizza(n,r){let s=`<circle cx="${r}" cy="${r}" r="${r}" fill="#C9772B"/><circle cx="${r}" cy="${r}" r="${r*.87}" fill="#FFD56B"/>`;
 for(let i=0;i<n;i++){const a=i*2*Math.PI/n-Math.PI/2,m=a+Math.PI/n;s+=`<circle cx="${r+Math.cos(m)*r*.58}" cy="${r+Math.sin(m)*r*.58}" r="${r*.13}" fill="${R}"/><path d="M${r} ${r}L${r+Math.cos(a)*r} ${r+Math.sin(a)*r}" stroke="${I}" stroke-width="9"/>`}return s}
const row=(l,v,b,f)=>`<div style="display:flex;justify-content:space-between;align-items:baseline;padding:0 34px;"><span style="font-size:42px;color:${S};font-weight:600">${l}</span><span style="font-size:72px;font-weight:800">${v}</span></div>`;
const ask=(y,n,q,b,ic)=>card(70,y,940,168,b,'left',`<div style="display:flex;align-items:center;height:100%;padding:0 30px;gap:30px"><div style="width:104px;height:104px;border-radius:24px;background:${Y};font-size:74px;font-weight:800;text-align:center;line-height:122px;flex:none">${n}</div><div style="font-size:56px;font-weight:700;line-height:1.15;padding-top:8px">${q}</div></div>`);
const coins=(n,w)=>{let s='';for(let i=0;i<n;i++){const c=i%10,r=Math.floor(i/10);s+=`<circle cx="${40+c*88}" cy="${40+r*90}" r="38" fill="${Y}" stroke="#B97E00" stroke-width="5"/><text x="${40+c*88}" y="${56+r*90}" font-size="42" font-weight="800" text-anchor="middle" fill="${I}">१</text>`}return s};
const end=(b,q,c1,c2)=>[b,tx(70,300,940,60,b,'up','तपाईंको विचार?',`${C}font-weight:700;opacity:.9`)+tx(70,400,940,104,b,'up',q,`${C}font-weight:800;line-height:1.15`)+svg(370,700,340,270,b,'pop',`<rect x="0" y="0" width="340" height="210" rx="50" fill="${W}"/><path d="M80 200L80 270L160 205z" fill="${W}"/><circle cx="90" cy="105" r="22" fill="${I}"/><circle cx="170" cy="105" r="22" fill="${I}"/><circle cx="250" cy="105" r="22" fill="${I}"/>`,'data-float="1"')+stamp(140,1040,800,104,b+1,'फलो गर्नुहोस्',c1,c2,.1)];
