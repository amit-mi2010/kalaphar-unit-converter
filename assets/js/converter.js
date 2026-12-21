const $=id=>document.getElementById(id);
let selected=1;
let current=()=>data[selected];
function size(){const n=Number($("bighaSize").value);return Number.isFinite(n)&&n>0?n:NaN}
function factor(u){return u.factor==="custom"?size():u.factor==="biswa"?size()/20:u.factor}
function convert(v,a,b){if(a===b)return v;return (v*factor(a)+a.offset-b.offset)/factor(b)}
function fmt(n){if(!Number.isFinite(n))return "—";if(n===0)return "0";if(Math.abs(n)>=1e12||Math.abs(n)<1e-7)return n.toExponential(9).replace(/\.?0+e/,"e");return new Intl.NumberFormat("en-IN",{maximumSignificantDigits:12,useGrouping:true}).format(n)}
function opt(t,v){const o=document.createElement("option");o.value=v;o.textContent=t;return o}
function nav(){
  const el=$("categories");el.replaceChildren();
  for(const i of [1,0,2,3,4,5,6,16]){
    const c=data[i],b=document.createElement("button");
    b.type="button";b.className="category"+(i===selected?" active":"");
    b.setAttribute("aria-pressed",String(i===selected));
    b.innerHTML='<span class="cat-symbol" aria-hidden="true"></span><span></span>';
    b.children[0].textContent=c.icon;b.children[1].textContent=c.name==="Weight / Mass"?"Weight":c.name;
    b.onclick=()=>choose(i);el.append(b);
  }
}
function choose(i){selected=i;const c=current();$("catName").textContent=c.name+" Converter";$("catDesc").textContent=c.desc;$("bigIcon").textContent=c.icon;$("mobileCat").value=i;for(const id of ["from","to"]){const el=$(id);el.replaceChildren(...c.units.map((u,j)=>opt(u.name+" ("+u.symbol+")",j)));el.value=id==="from"?c.from:c.to}$("amount").value="1";nav();update()}
function update()
{const c=current(),a=c.units[+$("from").value],b=c.units[+$("to").value],raw=$("amount").value,v=Number(raw),n=raw.trim()===""?NaN:convert(v,a,b);
const custom=[a,b].some(u=>typeof u.factor==="string");$("customArea").classList.toggle("hide",c.name!=="Area"||!custom);$("fromLabel").textContent=a.name+" ("+a.symbol+")";$("toLabel").textContent=b.name+" ("+b.symbol+")";$("result").textContent=fmt(n);$("rate").textContent="1 "+a.symbol+" = "+fmt(convert(1,a,b))+" "+b.symbol;$("rev").textContent="1 "+b.symbol+" = "+fmt(convert(1,b,a))+" "+a.symbol;
const slope=factor(a)/factor(b),offset=(a.offset-b.offset)/factor(b);$("formula").textContent=c.name==="Temperature"?"Different temperature scales include an offset.":"Multiply quantity by "+fmt(slope);$("note").textContent=c.name==="Area"?"Bigha and biswa vary by region. Custom reference values use the example size (2,500 m²) or your entered local size. Biswa is assumed to be 1/20 bigha.":c.name==="Temperature"?"Results use the full scale-conversion formula, not simply multiplication.":c.name==="Data storage"?"Decimal units use powers of 1,000; binary units use powers of 1,024.":c.name==="Time"?"Months and calendar years vary in length; the year listed here is fixed at 365.25 days.":"";
if(custom&&!Number.isFinite(size()))$("note").textContent="Enter a positive local bigha size to calculate this conversion.";$("copy").disabled=!Number.isFinite(n);$("refSub").textContent="How 1 "+a.name.toLowerCase()+" converts to each unit";$("refCount").textContent=c.units.length+" units";
const rows=c.units.map((u,j)=>{const tr=document.createElement("tr");
const td=document.createElement("td");td.textContent=u.name;
const code=document.createElement("span");code.className="unit-code";code.textContent=u.symbol;td.append(code);
const val=document.createElement("td");val.textContent=fmt(convert(1,a,u))+" "+u.symbol;tr.append(td,val);
return tr});$("rows").replaceChildren(...rows)}
$("total").textContent=data.length;$("unitCount").textContent=data.reduce((n,c)=>n+c.units.length,0);$("mobileCat").replaceChildren(...data.map((c,i)=>opt(c.name,i)));$("mobileCat").onchange=e=>choose(+e.target.value);
for(const id of ["from","to","amount","bighaSize"])$(id).oninput=update;$("swap").onclick=()=>{const a=$("from").value;$("from").value=$("to").value;$("to").value=a;update()};$("reset").onclick=()=>choose(selected);$("copy").onclick=async()=>{const a=current().units[+$("from").value],b=current().units[+$("to").value],v=Number($("amount").value);const str=fmt(v)+" "+a.symbol+" = "+fmt(convert(v,a,b))+" "+b.symbol;try{await navigator.clipboard.writeText(str);$("copy").textContent="Copied!";setTimeout(()=>$("copy").textContent="Copy result",1400)}catch(e){prompt("Copy this result:",str)}};choose(selected);