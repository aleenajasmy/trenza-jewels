#!/usr/bin/env python3
"""Bundle every *.html page into ONE clickable preview file (lune-jewels-preview.html).
Run from the project folder:  python3 tools/preview.py [out.html]"""
import re,glob,json,base64,os,sys
R=lambda f:open(f,encoding='utf-8').read()
S=re.S;pages={};assets={}
def asset(s):
    for p in re.findall(r'(?:images|videos)/[\w.-]+',s):
        if p not in assets and os.path.exists(p):
            m={'webp':'image/webp','png':'image/png','jpg':'image/jpeg','mp4':'video/mp4'}[p.rsplit('.',1)[1]]
            assets[p]=f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
for f in sorted(glob.glob('*.html')):
    h=R(f);k=f[:-5];b=re.search(r'<body([^>]*)>(.*)</body>',h,S);body=b.group(2);js=''
    for m in re.finditer(r'<script([^>]*)>(.*?)</script>',body,S):
        src=re.search(r'src="([^"]+)"',m.group(1));js+=(R(src.group(1)) if src else m.group(2))+'\n;'
    body=re.sub(r'<script[^>]*>.*?</script>','',body,flags=S)
    css=''.join(R(c) for c in re.findall(r'href="([\w.-]+\.css)"',h))+''.join(re.findall(r'<style[^>]*>(.*?)</style>',h,S))
    cl=re.search(r'class="([^"]*)"',b.group(1))
    pages[k]={'t':re.search(r'<title>(.*?)</title>',h,S).group(1),'css':css,'body':body,'js':js,'cls':cl.group(1) if cl else ''}
    asset(body+js)
fonts=re.search(r'<link href="(https://fonts[^"]+)"',R('index.html')).group(1)
J=lambda o:json.dumps(o,ensure_ascii=False).replace('</','<\\/')
shell='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lune Jewels</title>
<meta name="claude:search" content="Lune Jewels jewelry store preview. Browse new arrivals, bestsellers, shop by the look reels, product pages, wishlist, bag and checkout. Gold and pearl jewelry, cream and burgundy look.">
<link href="FONTS" rel="stylesheet"><style id="pc"></style></head><body></body><script>
const PAGES=PJ,A=AJ;let cur='index',G=0;const L=[];
const fix=n=>{if(n.nodeType!==1)return;for(const a of['src','poster']){const v=n.getAttribute(a);if(v&&A[v])n.setAttribute(a,A[v])}n.querySelectorAll('[src],[poster]').forEach(fix)};
new MutationObserver(ms=>ms.forEach(m=>m.type=='attributes'?fix(m.target):m.addedNodes.forEach(fix))).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['src','poster']});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(/^(https?:|mailto:|tel:|javascript:)/.test(h))return;e.preventDefault();
 if(h[0]=='#'){const t=document.getElementById(h.slice(1));t&&t.scrollIntoView();return}go(h)});
for(const t of[document,window]){const o=t.addEventListener;t.addEventListener=function(a,b,c){L.push([t,a,b,c]);return o.call(t,a,b,c)}}
const raf=requestAnimationFrame;requestAnimationFrame=f=>{const g=G;return raf(t=>g==G&&f(t))};
function go(u){const x=new URL(u,'http://l/'),k=x.pathname.split('/').pop().replace('.html','')||'index',P=PAGES[k];if(!P)return;
 G++;L.forEach(([t,a,b,c])=>t.removeEventListener(a,b,c));L.length=0;
 document.title=P.t;pc.textContent=P.css;document.body.className=P.cls;document.body.id='top';document.body.innerHTML=P.body;
 const loc={search:x.search,hash:x.hash,pathname:'/'+k+'.html',set href(v){go(v)},assign:go,replace:go};
 try{new Function('location',P.js)(loc)}catch(e){console.error(e)}
 cur=k;scrollTo(0,0);if(x.hash){const t=document.getElementById(x.hash.slice(1));t&&setTimeout(()=>t.scrollIntoView(),50)}}
go('index.html');
</script></html>'''
out=shell.replace('FONTS',fonts).replace('PJ',J(pages)).replace('AJ',J(assets))
dst=sys.argv[1] if len(sys.argv)>1 else '/mnt/user-data/outputs/lune-jewels-preview.html'
open(dst,'w',encoding='utf-8').write(out);print(f'{dst}: {len(out)/1e6:.1f} MB, pages: {", ".join(pages)}')
