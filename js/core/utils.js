/* Утилиты */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return String(s).toLowerCase().replace(/ё/g,"е")}
function words(q){return norm(q).split(/[^a-zа-я0-9-]+/).filter(function(w){return w.length>2})}
function stem(w){return w.length>5?w.slice(0,w.length-2):w.length>3?w.slice(0,w.length-1):w}
function score(text,ws){var t=norm(text),n=0;ws.forEach(function(w){if(t.indexOf(stem(w))>-1)n++});return n}
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var done=[];try{done=JSON.parse(store.get("tg-done")||"[]")}catch(e){done=[]}

