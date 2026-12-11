var RV=RATE_VERSION;try{var sv=JSON.parse(localStorage.getItem("fxrates"));if(sv&&sv.v===RV)for(var kk in sv.r)if(sv.r[kk]>0)rates[kk]=sv.r[kk]}catch(e){}
var cur="money",tabs=document.getElementById("tabs"),val=document.getElementById("val"),unit=document.getElementById("unit"),res=document.getElementById("res");
function fmt(n){if(!isFinite(n))return"-";var a=Math.abs(n);var d=a>=1000?0:a>=10?2:a>=1?3:5;return n.toLocaleString("ko-KR",{maximumFractionDigits:d})}
function factor(c,u){if(c==="money"){return u==="KRW"?1:rates[u]}return u[2]}
function render(){
 var c=cats[cur],sel=unit.value,v=parseFloat(val.value),out="";
 c.units.forEach(function(u){
  var r;
  if(isNaN(v)){r=NaN}
  else if(cur==="temp"){var cc=sel==="C"?v:(v-32)*5/9;r=u[0]==="C"?cc:cc*9/5+32}
  else if(cur==="money"){var base=v*(sel==="KRW"?1:rates[sel]);r=u[0]==="KRW"?base:base/rates[u[0]]}
  else{var f=function(k){return c.units.filter(function(x){return x[0]===k})[0][2]};r=v*f(sel)/u[2]}
  if(u[0]===sel)return;
  out+='<li class="'+(u[0]===c.kr?"kr":"")+'"><span class="u">'+u[1]+'</span><span class="v">'+fmt(r)+'</span></li>';
 });
 if(cur==="cook"&&ing.value&&!isNaN(v)){var mlv=v*c.units.filter(function(x){return x[0]===sel})[0][2];out='<li class="kr"><span class="u">'+ing.options[ing.selectedIndex].text+' 무게</span><span class="v">'+fmt(mlv*parseFloat(ing.value))+' g</span></li>'+out}
 res.innerHTML=out;
 document.getElementById("note").textContent=c.note;
}
function setCat(k){
 cur=k;var c=cats[k];
 Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-selected",b.dataset.k===k)});
 document.getElementById("main").hidden=!!c.special;document.getElementById("sizep").hidden=k!=="size";document.getElementById("taxp").hidden=k!=="tax";
 if(c.special){document.getElementById("note").textContent=c.note;if(k==="size")sizeRender();else taxRender();return}
 ing.hidden=k!=="cook";
 unit.innerHTML=c.units.map(function(u,i){return '<option value="'+u[0]+'">'+u[1]+'</option>'}).join("");
 unit.value=k==="money"?"USD":k==="len"?"in":k==="wt"?"oz":k==="vol"?"floz":k==="area"?"m2":k==="cook"?"cup":"F";
 val.value=k==="money"?100:k==="temp"?350:1;
 document.getElementById("rates").hidden=k!=="money";
 Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-selected",b.dataset.k===k)});
 render();
}
["money","len","wt","area","cook","size","tax","vol","temp"].forEach(function(k){var b=document.createElement("button");b.textContent=cats[k].name;b.dataset.k=k;b.setAttribute("role","tab");b.onclick=function(){setCat(k)};tabs.appendChild(b)});
var rg=document.getElementById("rgrid");
[["USD","1달러당 원"],["GBP","1파운드당 원"],["EUR","1유로당 원"],["JPY","1엔당 원"],["CNY","1위안당 원"]].forEach(function(p){
 var l=document.createElement("label");l.textContent=p[1];
 var i=document.createElement("input");i.type="number";i.step="any";i.inputMode="decimal";i.value=rates[p[0]];
 i.oninput=function(){var n=parseFloat(i.value);if(n>0){rates[p[0]]=n;try{localStorage.setItem("fxrates",JSON.stringify({v:RV,r:rates}))}catch(e){}render()}};
 l.appendChild(i);rg.appendChild(l);
});
val.oninput=render;unit.onchange=render;
var T={};
function add(ks,c,u){ks.forEach(function(k){T[k]=[c,u]})}
add(["in","inch","inches",'"',"″"],"len","in");add(["ft","foot","feet","'"],"len","ft");add(["yd","yard","yards"],"len","yd");add(["mm"],"len","mm");add(["cm"],"len","cm");add(["m"],"len","m");
add(["oz","ounce","ounces"],"wt","oz");add(["lb","lbs","pound","pounds"],"wt","lb");add(["g"],"wt","g");add(["kg"],"wt","kg");
add(["floz"],"vol","floz");add(["ml"],"vol","ml");add(["l","liter","liters","litre","litres"],"vol","l");add(["gal","gallon","gallons"],"vol","gal");add(["cup","cups"],"vol","cup");
add(["sqft","squarefeet","ft2"],"area","ft2");add(["m2","㎡","sqm"],"area","m2");add(["평"],"area","py");add(["acre","acres"],"area","ac");
add(["tbsp","tablespoon","tablespoons"],"cook","tbsp");add(["tsp","teaspoon","teaspoons"],"cook","tsp");
add(["°f","℉"],"temp","F");add(["°c","℃"],"temp","C");
var S={"$":"USD","£":"GBP","€":"EUR","¥":"JPY","￥":"JPY","₩":"KRW"};
var W={usd:"USD",gbp:"GBP",eur:"EUR",jpy:"JPY",cny:"CNY",rmb:"CNY",krw:"KRW","원":"KRW","달러":"USD","엔":"JPY","위안":"CNY","유로":"EUR"};
var NUM="(\\d[\\d,]*(?:\\.\\d+)?|\\.\\d+)";
var reSym=new RegExp("([£$€¥￥₩])\\s*"+NUM,"g");
var reUnit=new RegExp(NUM+"\\s*(fl\\.?\\s?oz|sq\\.?\\s?ft|sq\\.?\\s?m|square\\s?feet|inches|inch|in|feet|foot|ft2|ft|yards|yard|yd|mm|cm|ml|m2|㎡|m|ounces|ounce|oz|pounds|pound|lbs|lb|kg|g|liters|liter|litres|litre|l|gallons|gallon|gal|cups|cup|tablespoons|tablespoon|tbsp|teaspoons|teaspoon|tsp|acres|acre|평|°\\s?[FfCc]|℉|℃|\"|″|'|usd|gbp|eur|jpy|cny|rmb|krw|원|달러|엔|위안|유로)(?![A-Za-z])","gi");
var paste=document.getElementById("paste"),hits=document.getElementById("hits"),hint=document.getElementById("hint");
function key(s){return s.toLowerCase().replace(/[\s.]/g,"")}
function pn(s){return parseFloat(s.replace(/,/g,""))}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function lab(u){if(u[0]==="KRW")return"원";var m=u[1].match(/\((.+)\)/);return m?m[1]:u[1]}
function conv(c,from,to,v){
 if(c==="temp"){var cc=from==="C"?v:(v-32)*5/9;return to==="C"?cc:cc*9/5+32}
 if(c==="money"){var b=v*(from==="KRW"?1:rates[from]);return to==="KRW"?b:b/rates[to]}
 var us=cats[c].units,ff=us.filter(function(x){return x[0]===from})[0][2],tf=us.filter(function(x){return x[0]===to})[0][2];return v*ff/tf}
function smart(){
 var t=paste.value,f=[],m;
 reSym.lastIndex=0;while((m=reSym.exec(t))){f.push({i:m.index,o:m[0],c:"money",u:S[m[1]],v:pn(m[2])})}
 reUnit.lastIndex=0;while((m=reUnit.exec(t))){var k=key(m[2]),d=W[k]?["money",W[k]]:T[k];if(d)f.push({i:m.index,o:m[0],c:d[0],u:d[1],v:pn(m[1])})}
 f.sort(function(a,b){return a.i-b.i});f=f.slice(0,20);
 if(!t.trim()){hits.innerHTML="";hint.textContent="통화 기호나 단위가 붙은 숫자를 찾아 한국 단위로 바꿔요. 여러 개를 한꺼번에 넣어도 돼요.";return}
 if(!f.length){hits.innerHTML="";hint.textContent="단위가 붙은 숫자를 찾지 못했어요. 예: 9.7oz, £129.99, 31.5 in";return}
 hint.textContent=f.length+"개를 찾았어요.";
 hits.innerHTML=f.map(function(x){
  var us=cats[x.c].units.filter(function(u){return u[0]!==x.u});
  var p=us.filter(function(u){return u[0]===cats[x.c].kr})[0]||us[0];
  var rest=us.filter(function(u){return u!==p}).map(function(u){return fmt(conv(x.c,x.u,u[0],x.v))+" "+lab(u)}).join(" · ");
  return '<li><div class="o">'+esc(x.o.trim())+'</div><div class="p">≈ '+fmt(conv(x.c,x.u,p[0],x.v))+' '+lab(p)+'</div><div class="s">'+rest+'</div></li>'}).join("");
}
paste.oninput=smart;rg.addEventListener("input",smart);
var ing=document.getElementById("ing");ing.onchange=render;
var szt=document.getElementById("sztype"),szi=document.getElementById("szin"),szb=document.getElementById("sztab");
function sizeRender(){
 var d=SZ[szt.value],n=parseFloat(szi.value),best=-1,bd=1e9;
 if(n>0)d.rows.forEach(function(r,i){var x=Math.abs(r.k-n);if(x<bd){bd=x;best=i}});
 szb.innerHTML="<tr>"+d.h.map(function(h){return"<th>"+h+"</th>"}).join("")+"</tr>"+d.rows.map(function(r,i){return"<tr"+(i===best?' class="on"':"")+">"+r.c.map(function(x){return"<td>"+x+"</td>"}).join("")+"</tr>"}).join("");
}
szt.onchange=sizeRender;szi.oninput=sizeRender;
var tp=document.getElementById("tp"),tc=document.getElementById("tc"),tf=document.getElementById("tf"),tcn=document.getElementById("tcn"),ti=document.getElementById("ti"),tr=document.getElementById("tr"),tres=document.getElementById("taxres");
ti.innerHTML=TI.map(function(x){return'<option value="'+x[1]+'">'+x[0]+'</option>'}).join("");
ti.onchange=function(){tr.value=ti.value;taxRender()};
[tp,tc,tf,tcn,tr].forEach(function(e){e.oninput=taxRender;e.onchange=taxRender});
rg.addEventListener("input",function(){if(cur==="tax")taxRender()});
function taxRender(){
 var fx=tc.value==="KRW"?1:rates[tc.value],p=parseFloat(tp.value)||0,fr=parseFloat(tf.value)||0,lim=parseFloat(tcn.value),lk=lim*rates.USD,pk=p*fx,r=(parseFloat(tr.value)||0)/100;
 var base=(p+fr)*fx,duty=base*r,vat=(base+duty)*0.1,free=pk<=lk,tax=free?0:duty+vat;
 var rows=[["물품 가격",fmt(pk)+" 원"],["면세 한도",fmt(lk)+" 원 ("+lim+"달러)"],["판정",free?"면세 (세금 없음)":"과세 (한도 초과)",1]];
 if(free&&pk>lk*0.9)rows.push(["주의","한도 근처예요"]);
 if(!free)rows.push(["과세 가격 (물품+운임)",fmt(base)+" 원"],["관세 "+(r*100)+"%",fmt(duty)+" 원"],["부가세 10%",fmt(vat)+" 원"]);
 rows.push(["예상 세금 합계",fmt(tax)+" 원",1],["총 예상 비용 (운임·세금 포함)",fmt(pk+fr*fx+tax)+" 원",1]);
 tres.innerHTML=rows.map(function(x){return'<li class="'+(x[2]?"kr":"")+'"><span class="u">'+x[0]+'</span><span class="v">'+x[1]+'</span></li>'}).join("");
}
(function(){
 var ord=["USD","GBP","EUR","JPY","CNY"];
 fetch("https://open.er-api.com/v6/latest/USD").then(function(r){return r.json()}).then(function(d){
  var q=d&&d.rates;if(!q||!q.KRW)return;q.USD=q.USD||1;
  ord.forEach(function(c){if(q[c])rates[c]=q.KRW/q[c]});
  var ins=rg.querySelectorAll("input");
  ord.forEach(function(c,i){if(ins[i])ins[i].value=+rates[c].toFixed(c==="JPY"||c==="CNY"?3:1)});
  var ds=(d.time_last_update_utc||"").slice(5,16);
  document.querySelector(".rates p").textContent="자동으로 불러온 환율이에요"+(ds?" ("+ds+" UTC 기준)":"")+". 은행·카드사 환율과 조금 다를 수 있어요. 직접 고쳐도 돼요.";
  render();smart();if(cur==="tax")taxRender();
 }).catch(function(){});
})();
setCat("money");
