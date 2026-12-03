import os,re,sys,html
from urllib.parse import urljoin,urlparse,unquote
root=sys.argv[1]; sub=sys.argv[2]  # public, a
bad={}; n=0
for d,_,fs in os.walk(os.path.join(root,sub)):
    for f in fs:
        if not f.endswith('.html'): continue
        fp=os.path.join(d,f); rel=os.path.relpath(fp,root)
        url='http://x/'+rel.replace('index.html','')
        s=open(fp,encoding='utf8').read()
        if 'http-equiv=refresh' in s[:300]: continue
        s=re.sub(r'<pre\b.*?</pre>|<code\b.*?</code>','',s,flags=re.S)  # code samples aren't links
        refs=re.findall(r'(?:href|src|action)=(?:"([^"]*)"|([^\s>]+))',s)
        urls=[a or b for a,b in refs]
        for ss in re.findall(r'srcset="([^"]*)"',s):
            urls+= [x.strip().split(' ')[0] for x in ss.split(',')]
        for u in urls:
            u=html.unescape(u)
            if not u or u.startswith(('#','mailto:','data:','javascript:')): continue
            full=urljoin(url,u); pr=urlparse(full)
            if pr.netloc!='x': continue
            n+=1
            path=unquote(pr.path)
            t=os.path.join(root,path.lstrip('/'))
            if os.path.isdir(t): t=os.path.join(t,'index.html')
            if not os.path.exists(t) or not path.startswith('/'+sub+'/'):
                bad.setdefault(path,[]).append(rel)
print('checked',n,'bad',len(bad))
for k,v in sorted(bad.items())[:40]: print(k,'<-',v[0],len(v))
