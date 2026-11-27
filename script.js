const years=[2016,2017,2018,2019,2020,2021,2022,2023,2024,2025];
const data={
 gdp:[0.0,1.5,2.1,2.3,-9.2,8.7,5.5,2.0,2.1,2.1],
 inflation:[-0.8,1.1,0.6,0.3,-1.2,1.2,9.6,3.5,2.7,2.5],
 unemployment:[23.5,21.5,19.3,17.3,16.3,14.7,12.4,11.1,10.1,8.9],
 debt:[183.1,182.1,189.0,183.2,209.4,197.3,177.8,164.3,154.2,145.9]
};
const labels={gdp:"Реальне зростання ВВП",inflation:"Інфляція CPI",unemployment:"Безробіття",debt:"Державний борг / ВВП"};
const units={gdp:"%",inflation:"%",unemployment:"%",debt:"% ВВП"};
const notes={
 gdp:"Після скорочення на 9,2% у 2020 році відбулося відновлення. У 2023–2025 роках темпи зростання стабілізувалися близько 2%.",
 inflation:"Найбільший стрибок за період припав на 2022 рік — 9,6%. Надалі середньорічна інфляція сповільнилася.",
 unemployment:"Рівень безробіття знизився з 23,5% у 2016 році до 8,9% у 2025 році, але залишається важливим соціально-економічним показником.",
 debt:"Боргова частка різко зросла у 2020 році, після чого поступово скорочувалася. Значення за 2025 рік є попередньою оцінкою Банку Греції."
};
function drawChart(key){
 const canvas=document.getElementById('trendChart'); if(!canvas)return;
 const ctx=canvas.getContext('2d'); const rect=canvas.getBoundingClientRect(); const dpr=window.devicePixelRatio||1;
 canvas.width=rect.width*dpr;canvas.height=rect.height*dpr;ctx.scale(dpr,dpr);
 const w=rect.width,h=rect.height,p={l:48,r:18,t:20,b:38};const vals=data[key];
 const min=Math.min(0,...vals),max=Math.max(...vals),pad=(max-min)*.14||1,lo=min-pad,hi=max+pad;
 const x=i=>p.l+i*(w-p.l-p.r)/(years.length-1),y=v=>p.t+(hi-v)*(h-p.t-p.b)/(hi-lo);
 ctx.clearRect(0,0,w,h);ctx.font='11px DM Sans, sans-serif';ctx.fillStyle='#738596';ctx.strokeStyle='#e3ebef';ctx.lineWidth=1;
 for(let j=0;j<5;j++){let v=lo+(hi-lo)*j/4,yy=y(v);ctx.beginPath();ctx.moveTo(p.l,yy);ctx.lineTo(w-p.r,yy);ctx.stroke();ctx.fillText(v.toFixed(1),4,yy+4);}
 ctx.fillStyle='#738596';years.forEach((yr,i)=>ctx.fillText(yr,x(i)-13,h-10));
 const grad=ctx.createLinearGradient(0,p.t,0,h-p.b);grad.addColorStop(0,'rgba(52,145,169,.24)');grad.addColorStop(1,'rgba(52,145,169,0)');
 ctx.beginPath();vals.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.lineTo(x(vals.length-1),h-p.b);ctx.lineTo(x(0),h-p.b);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
 ctx.beginPath();vals.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.strokeStyle='#1e7897';ctx.lineWidth=3;ctx.lineJoin='round';ctx.stroke();
 vals.forEach((v,i)=>{ctx.beginPath();ctx.arc(x(i),y(v),4,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#1e7897';ctx.lineWidth=2;ctx.stroke();});
 document.getElementById('chartNote').textContent=notes[key];
}
function renderTable(){const body=document.querySelector('#dataTable tbody');if(!body)return;body.innerHTML=years.map((yr,i)=>`<tr><td><strong>${yr}</strong></td><td>${data.gdp[i].toFixed(1)}</td><td>${data.inflation[i].toFixed(1)}</td><td>${data.unemployment[i].toFixed(1)}</td><td>${data.debt[i].toFixed(1)}*</td></tr>`).join('');}
function renderCards(){const el=document.getElementById('latestCards');if(!el)return;const last=years.length-1;const cards=[['Зростання ВВП',data.gdp[last].toFixed(1)+'%','реальна зміна за рік'],['Інфляція CPI',data.inflation[last].toFixed(1)+'%','середньорічний показник'],['Безробіття',data.unemployment[last].toFixed(1)+'%','середньорічний рівень'],['Державний борг',data.debt[last].toFixed(1)+'%','до ВВП · попередня оцінка']];el.innerHTML=cards.map(c=>`<article class="metric"><small>${c[0]}</small><strong>${c[1]}</strong><span>${c[2]}</span></article>`).join('');}
function downloadCSV(){const rows=[['Рік','Реальне зростання ВВП (%)','Інфляція CPI (%)','Безробіття (%)','Державний борг (% ВВП)'],...years.map((y,i)=>[y,data.gdp[i],data.inflation[i],data.unemployment[i],data.debt[i]])];const csv='\\ufeff'+rows.map(r=>r.join(';')).join('\\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));a.download='greece_economic_indicators_2016-2025.csv';a.click();URL.revokeObjectURL(a.href);}
document.addEventListener('DOMContentLoaded',()=>{renderTable();renderCards();const sel=document.getElementById('indicatorSelect');if(sel){drawChart(sel.value);sel.addEventListener('change',()=>drawChart(sel.value));window.addEventListener('resize',()=>drawChart(sel.value));}document.getElementById('downloadCsv')?.addEventListener('click',downloadCSV);});
