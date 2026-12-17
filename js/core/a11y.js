(function(){var h=document.documentElement,st={fs:100,sc:"",im:1};try{st=JSON.parse(store.get("tg-a11y"))||st}catch(e){}
function apply(){h.style.fontSize=st.fs+"%";if(st.sc)h.setAttribute("data-scheme",st.sc);else h.removeAttribute("data-scheme");h.classList.toggle("noimg",!st.im);
[].forEach.call(document.querySelectorAll("[data-fs]"),function(b){b.classList.toggle("on",+b.dataset.fs===st.fs)});
[].forEach.call(document.querySelectorAll("[data-sc]"),function(b){b.classList.toggle("on",b.dataset.sc===(st.sc||"default"))});
$("#imgs").textContent=st.im?"Отключить":"Включить";store.set("tg-a11y",JSON.stringify(st))}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-fs],[data-sc],#imgs,#lv");if(!b)return;
if(b.dataset.fs)st.fs=+b.dataset.fs;else if(b.dataset.sc)st.sc=b.dataset.sc;else if(b.id==="imgs")st.im=st.im?0:1;
else{var lv=st.fs===140&&st.sc==="bw";st.fs=lv?100:140;st.sc=lv?"":"bw"}apply()});apply()})();
