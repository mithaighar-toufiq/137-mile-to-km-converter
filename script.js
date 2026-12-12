"use strict";
var F={miles:1609.344,km:1000,meters:1,yards:0.9144,feet:0.3048};
var ids=["miles","km","meters","yards","feet"];
function el(id){return document.getElementById(id)}
function fmt(n){if(!isFinite(n))return "";return Number(n.toPrecision(10)).toLocaleString(undefined,{maximumFractionDigits:6})}
function setDistance(source){
  var raw=el(source).value.trim(),err=el("err");
  if(raw===""){ids.forEach(function(i){if(i!==source)el(i).value=""});el("summary").textContent="";err.textContent="";return}
  var v=Number(raw);
  if(!isFinite(v)||v<0){err.textContent="Enter a number that is 0 or greater.";return}
  err.textContent="";var meters=v*F[source];
  ids.forEach(function(i){if(i!==source)el(i).value=fmt(meters/F[i]).replace(/,/g,"")});
  el("summary").textContent=fmt(Number(el("miles").value))+" miles = "+fmt(Number(el("km").value))+" km";
}
ids.forEach(function(i){el(i).addEventListener("input",function(){setDistance(i)})});
function pace(mins){if(!isFinite(mins)||mins<=0)return "-";var m=Math.floor(mins),s=Math.round((mins-m)*60);if(s===60){m++;s=0}return m+":"+(s<10?"0":"")+s}
function setSpeed(source){
  var v=Number(el(source).value);
  if(el(source).value.trim()===""||!isFinite(v)||v<0){el("speedOut").textContent="Enter a speed of 0 or greater.";return}
  var mph=source==="mph"?v:v/1.609344, kmh=mph*1.609344;
  if(source!=="mph")el("mph").value=fmt(mph).replace(/,/g,"");
  if(source!=="kmh")el("kmh").value=fmt(kmh).replace(/,/g,"");
  el("paceMi").value=mph>0?fmt(60/mph).replace(/,/g,""):"";
  el("paceKm").value=kmh>0?fmt(60/kmh).replace(/,/g,""):"";
  el("speedOut").textContent=fmt(mph)+" mph = "+fmt(kmh)+" km/h. Pace: "+pace(60/mph)+" per mile, "+pace(60/kmh)+" per km.";
}
function setPace(source){
  var v=Number(el(source).value);
  if(!isFinite(v)||v<=0){el("speedOut").textContent="Pace must be greater than 0.";return}
  var mph=source==="paceMi"?60/v:(60/v)*1.609344;
  el("mph").value=fmt(mph).replace(/,/g,"");setSpeed("mph");
  el(source).value=v;
}
el("mph").addEventListener("input",function(){setSpeed("mph")});
el("kmh").addEventListener("input",function(){setSpeed("kmh")});
el("paceMi").addEventListener("input",function(){setPace("paceMi")});
el("paceKm").addEventListener("input",function(){setPace("paceKm")});
[0.5,1,2,3,5,10,13.1,26.2,50,100].forEach(function(m){
  var tr=document.createElement("tr");
  [m,m*1.609344,m*1609.344,m*5280].forEach(function(x){var td=document.createElement("td");td.textContent=fmt(x);tr.appendChild(td)});
  el("ref").appendChild(tr);
});
function loadHist(){try{return JSON.parse(localStorage.getItem("tousi137")||"[]")}catch(e){return[]}}
function renderHist(){
  var h=loadHist(),ul=el("history");ul.innerHTML="";
  if(!h.length){ul.innerHTML="<li>No saved conversions yet.</li>";return}
  h.forEach(function(x){var li=document.createElement("li");li.textContent=x;ul.appendChild(li)});
}
el("save").onclick=function(){
  if(el("miles").value===""){el("err").textContent="Enter a distance first.";return}
  var h=loadHist();h.unshift(el("summary").textContent+"  ("+new Date().toLocaleString()+")");
  localStorage.setItem("tousi137",JSON.stringify(h.slice(0,20)));renderHist();
};
el("swap").onclick=function(){var m=el("miles").value;el("miles").value=el("km").value;setDistance("miles");if(m==="")el("err").textContent="Enter a distance first."};
el("clear").onclick=function(){ids.forEach(function(i){el(i).value=""});el("summary").textContent="";el("err").textContent="";el("miles").focus()};
el("clearHist").onclick=function(){localStorage.removeItem("tousi137");renderHist()};
setDistance("miles");setSpeed("mph");renderHist();
