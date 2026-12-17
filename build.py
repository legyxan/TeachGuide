# Собирает один самодостаточный HTML-файл: python3 build.py teachguide-bundle.html
import re,sys,os
r=os.path.dirname(os.path.abspath(__file__));rd=lambda p:open(os.path.join(r,p),encoding="utf-8").read()
h=rd("index.html")
h=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:"<style>\n"+rd(m.group(1))+"\n</style>",h)
h=re.sub(r'<script src="([^"]+)"></script>',lambda m:"<script>\n"+rd(m.group(1))+"\n</script>",h)
open(sys.argv[1] if len(sys.argv)>1 else "bundle.html","w",encoding="utf-8").write(h)
