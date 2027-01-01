import re,subprocess,json,os
# بيجمع src في index.html واحد. محتاج: npm i esbuild في SDK
R=os.path.dirname(os.path.abspath(__file__))+'/'; SDK=os.environ.get('SDK','/tmp/claude-0/s/934052339990/scratchpad/sdk')
rd=lambda f:open(R+'src/'+f,encoding='utf-8').read()
js=subprocess.run([SDK+'/node_modules/.bin/esbuild',R+'src/app.js','--bundle','--minify','--format=esm','--target=es2022','--charset=utf8','--loader:.csv=text','--legal-comments=none'],capture_output=True,text=True,check=True).stdout
js=re.sub(r'</(script)',r'<\\/\1',js,flags=re.I)
h=rd('index.html'); assert h.count('<!--CSS-->')==1==h.count('<!--JS-->')
h=h.replace('<!--CSS-->','<style>'+rd('style.css')+'</style>').replace('<!--JS-->','<script type="module">'+js+'</script>')
open(R+'index.html','w',encoding='utf-8').write(h)
json.dump({'name':'آسية وفريق التسويق','short_name':'آسية','lang':'ar','dir':'rtl','start_url':'./','scope':'./','display':'standalone','background_color':'#0f0c16','theme_color':'#0f0c16','icons':[{'src':'icon.png','sizes':'512x512','type':'image/png','purpose':'any'}]},open(R+'manifest.webmanifest','w'),ensure_ascii=False)
