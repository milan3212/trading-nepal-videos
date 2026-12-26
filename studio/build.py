"""python3 build.py check DAY   -> voice + contact sheets in work/DAY/sheetN.png, lists layout problems
python3 build.py render DAY  -> ../reels/DAY/<file>.mp4 (run check first)
DAY is the name of days/DAY.js (or 'examples')."""
import sys,json,subprocess,os,re,base64
import numpy as np,cv2
from scipy.io import wavfile
from scipy.signal import resample_poly
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H)
mode,day=sys.argv[1:3];W=f'work/{day}';os.makedirs(W,exist_ok=True);SR=48000
src='examples.js' if day=='examples' else f'days/{day}.js'
js="const f=require('fs');const V=new Function(f.readFileSync('lib.js','utf8')+'\\n'+f.readFileSync(process.argv[1],'utf8')+';return V')();console.log(JSON.stringify(V.map(v=>({file:v.file,beats:v.beats,sc:v.scenes.map(s=>s[0])}))))"
VV=json.loads(subprocess.check_output(['node','-e',js,src]))
FIX=[('तपाईं','तपाईँ'),('तपाईँसँग','तपाईँ सँग'),('बोनसपछि','बोनस् पछि'),('एकछिन','एक्छिन'),('सेयर','सेयर्'),('हजारको','हजार्को'),('हजारबाट','हजार् बाट'),('हजार','हजार्'),('सयको','सय्को'),('सयमा','सय्मा'),('दोब्बर','दोब्बर्'),('कमजोर','कम्जोर्'),('उत्तर','उत्तर्'),('उसले','उस्ले'),('पचहत्तर','पचहत्तर्'),('निर्णय','निर्णय्'),('ग्रुपमा','ग्रुप्मा'),('स्टक','स्टक्'),('सेयर्को','सेयर् को'),('राइट','राइट्'),('कमेन्ट','कमेन्ट्'),('बजारको','बजार्को'),('बजारमा','बजार्मा'),('झर्‍यो','झर्यो'),('जोखिम','जोखिम्'),('ट्रेडर','ट्रेडर्'),('पिटर','पिटर्'),('इन्भेस्टर','इन्भेस्टर्'),('उसको','उस्को'),('यसको','यस्को'),('उनको','उन्को'),('उनले','उन्ले')]
def fix(s):
    for a,b in FIX:s=s.replace(a,b)
    s=s.replace('््','्')
    return re.sub(r'(?<![\u0900-\u097F])(एक|सय|चार|समय|बजार)(?![\u0900-\u097F])',r'\1्',s)
def chrome(p):
    for e in('/usr/bin/google-chrome','/usr/bin/chromium'):
        if os.path.exists(e):return p.chromium.launch(executable_path=e)
    return p.chromium.launch()
def openpage(p):
    b=chrome(p);pg=b.new_page(viewport=dict(width=1080,height=1920));pg.on('pageerror',lambda e:print('PAGE ERROR',e))
    pg.goto(f'file://{H}/page.html');pg.add_script_tag(path=src);return b,pg
def load(pg,i,d):
    ev=pg.evaluate('([i,t,d])=>load(i,t,d)',[i,d['T'],d['D']]);pg.evaluate('setT(0)');pg.wait_for_timeout(400);pg.evaluate('document.fonts.ready.then(()=>1)');return ev
SERIOUS=('घाटा','ठगी','सावधान','डुब','गायब','जोखिम','धम्की','पक्राउ','हार','गल्ती','नोक्सान','खतरा')
def moodfx(x,s,hook):
    import tempfile,os
    e=s.rstrip()
    if hook or e.endswith('!'):p,t,g=1.10,1.06,3.0
    elif any(w in s for w in SERIOUS):p,t,g=0.94,0.95,0.5
    elif e.endswith('?'):p,t,g=1.06,1.0,1.5
    else:return x
    d=tempfile.mkdtemp();a=os.path.join(d,'a.wav');b=os.path.join(d,'b.wav')
    wavfile.write(a,22050,(np.clip(x,-1,1)*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-af',f'rubberband=pitch={p}:tempo={t},volume={g}dB','-ar','22050','-ac','1',b],check=True)
    sr,y=wavfile.read(b);return np.tanh(y.astype(np.float32)/32767*1.2)/np.tanh(1.2)
def check():
    from piper_tts import PiperVoice,SynthesisConfig
    m=PiperVoice.load('assets/voice/ne_NP-chitwan-medium.onnx','assets/voice/ne_NP-chitwan-medium.onnx.json')
    tm=[]
    for n,v in enumerate(VV):
        t=.05;T=[];buf=[]
        for k,b in enumerate(v['beats']):
            raw=b[-1];s=fix(raw)
            if re.search(r'[0-9०-९A-Za-z%/]',s):print(f'PROBLEM video {n} beat {k}: digits or Latin letters in the voice text: {raw}')
            print(n,k,s,'|',' '.join(''.join(x) for x in m.phonemize(s)))
            hook=k==0
            if hook and not s.rstrip().endswith(('?','!','?!')):print(f'PROBLEM video {n} beat 0: end the hook line with ? or ! so it sounds confident: {raw}')
            cf=SynthesisConfig(length_scale=.92,noise_scale=.85,noise_w_scale=.9) if hook else SynthesisConfig(length_scale=1.03,noise_scale=.6,noise_w_scale=.7)
            x=np.concatenate([c.audio_float_array for c in m.synthesize(s,cf)])
            if hook:x=np.tanh(x*1.6)/np.tanh(1.6)
            x=moodfx(x,s,hook)
            e=np.where(np.abs(x)>.015)[0];x=x[max(0,e[0]-400):e[-1]+1800]
            gap=.42 if k+1 in v['sc'] else(.12 if s.endswith(',') else .25)
            L=len(x)/22050;T.append([round(t,3),round(t+L,3)]);buf.append((t,x));t+=L+gap
        D=round((t+1)*30)/30;a=np.zeros(int(D*22050)+1,np.float32)
        for q,x in buf:i=int(q*22050);a[i:i+len(x)]+=x[:len(a)-i]
        wavfile.write(f'{W}/v{n}.wav',SR,resample_poly(a,320,147).astype(np.float32));tm.append(dict(T=T,D=D))
        print('DURATION',n,v['file'],round(D,1),'' if 12<=D<=60 else 'PROBLEM: keep 15-45 s')
    with sync_playwright() as p:
        b,pg=openpage(p)
        for n,v in enumerate(VV):
            d=tm[n];d['ev']=load(pg,n,d);ims=[]
            for k in range(len(v['sc'])):
                t=d['T'][v['sc'][k+1]][0]-.36 if k+1<len(v['sc']) else d['D']-.1
                pg.evaluate('t=>setT(t)',t);pg.wait_for_timeout(120)
                ims.append(cv2.resize(cv2.imdecode(np.frombuffer(pg.screenshot(),np.uint8),1),(432,768),interpolation=cv2.INTER_AREA))
                bad=pg.evaluate("""()=>{const o=[];document.querySelectorAll('.scene').forEach(s=>{if(s.style.display=='none')return;s.querySelectorAll('.i').forEach(e=>{const r=e.getBoundingClientRect();if(e.scrollWidth>e.clientWidth+2)o.push('too wide: '+e.textContent);if(r.left<-5||r.right>1085)o.push('off screen: '+e.textContent);if(r.bottom>1312)o.push('covers caption: '+e.textContent)})});const c=document.querySelector('#cap');if(c.scrollHeight>c.clientHeight+2)o.push('caption too long: '+c.textContent);return o}""")
                for x in bad:print(f'PROBLEM video {n} scene {k}:',x)
            cv2.imwrite(f'{W}/sheet{n}.png',np.hstack(ims))
        b.close()
    json.dump(tm,open(f'{W}/tm.json','w'));print('Look at every',W+'/sheetN.png')
def pluck(f,d,h=.35):
    t=np.arange(int(d*SR))/SR;return(np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t)*np.exp(-9*t))*np.exp(-5*t)*np.minimum(1,t*300)
def bed(D,k):
    a=np.zeros(int(D*SR)+SR*4);b=.3;root=220*2**([0,2,-2,3,-3,1][k%6]/12)
    ch=[(0,[0,4,7,12]),(-3,[0,3,7,12]),(-7,[0,4,7,12]),(-5,[0,4,7,12])];pat=[0,2,3,2,1,2,3,1]
    for n in range(int(D/b)+1):
        r,c=ch[(n//8)%4];i=int(n*b*SR);x=pluck(root*2**((r+c[pat[n%8]]+12)/12),.9)*.1;a[i:i+len(x)]+=x
        if n%8 in(0,3,6):x=pluck(root/2*2**(r/12),1.1,.6)*.22;a[i:i+len(x)]+=x
    a=a[:int(D*SR)];a[-SR:]*=np.linspace(1,0,SR);return a
def render():
    tm=json.load(open(f'{W}/tm.json'));out=f'../reels/{day}';os.makedirs(out,exist_ok=True)
    assert len(tm)==len(VV),'run check first'
    with sync_playwright() as p:
        b,pg=openpage(p)
        for i,v in enumerate(VV):
            final=f"{out}/{v['file']}.mp4"
            if os.path.exists(final):continue
            d=tm[i];D=d['D'];N=round(D*30);n=int(D*SR);_,a=wavfile.read(f'{W}/v{i}.wav')
            a=np.pad(a,(0,max(0,n-len(a))))[:n].astype(float);a*=.16/np.sqrt((a[np.abs(a)>.02]**2).mean());fx=np.zeros(n+SR);last=-1
            for t,k in sorted(d['ev']):
                if t-last<.15:continue
                last=t;q=np.arange(int(.12*SR))/SR;st=k=='stamp'
                x=np.sin(2*np.pi*(150 if st else 520)*q*(1+(-1.5 if st else 2.5)*q))*np.exp(-q*32)*(.3 if st else .07)*np.minimum(1,q*600);z=int(t*SR);fx[z:z+len(x)]+=x
            mus=bed(D,i);mus=np.pad(mus,(0,max(0,n-len(mus))))[:n];wavfile.write(f'{W}/m{i}.wav',SR,(a+fx[:n]+mus*.3).astype(np.float32))
            load(pg,i,d);cd=pg.context.new_cdp_session(pg);tmp=f'{W}/tmp{i}.mp4'
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-i',f'{W}/m{i}.wav','-map','0:v','-map','1:a','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
            for k in range(N):
                pg.evaluate('t=>setT(t)',k/30);ff.stdin.write(base64.b64decode(cd.send('Page.captureScreenshot',dict(format='jpeg',quality=92,optimizeForSpeed=True))['data']))
            ff.stdin.close();assert ff.wait()==0;os.rename(tmp,final);print('DONE',final,round(D,1),flush=True)
        b.close()
{'check':check,'render':render}[mode]()
