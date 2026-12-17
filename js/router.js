function renderNav(r){$("#menu").innerHTML=ROUTES.map(function(x){return'<a href="#'+x[0]+'" class="'+(x[0]===r?"on":"")+'">'+x[1]+'</a>'}).join("")+'<a class="ext" href="'+EXT[0][1]+'" target="_blank" rel="noopener noreferrer">← На сайт техникума ↗</a>'}
function route(){var r=(location.hash||"#overview").slice(1);if(!P[r])r="overview";renderNav(r);$("#view").innerHTML=P[r]();if(P[r].after)P[r].after();window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
