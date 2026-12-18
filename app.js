(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,r=document.documentElement;
function E(tag,c,h){var e=document.createElement(tag);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
try{var sv=localStorage.getItem('theme');if(sv)r.setAttribute('data-theme',sv)}catch(e){}
$('#th').onclick=function(){var n=(r.getAttribute('data-theme')||'dark')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}};
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
$$('.rv').forEach(function(n){io?io.observe(n):n.classList.add('in')});
var t=$('#t'),tm;
$$('[data-c]').forEach(function(b){b.onclick=function(e){e.preventDefault();e.stopPropagation();var v=b.dataset.c;function d(){t.textContent='Copied '+v;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},1800)}if(navigator.clipboard)navigator.clipboard.writeText(v).then(d,d);else d()}});
var ar=$('#arch');
if(ar){var A=[['Users',[['Web and mobile users','End users, managers and admins reach the platform from web and mobile.']]],
['Frontend',[['Redux state','One central store for client state across the React app.'],['SSR pre-rendering','Pages are rendered on the server first for a faster first load.'],['Dynamic imports','Loadable components keep bundles small so each screen loads only what it needs.'],['Modular UI','Reusable components shared across the product.']]],
['API · Rails',[['Client API','Rails REST API behind the customer-facing product.'],['Admin API','Rails REST API behind the admin panel and client configuration.'],['Request middleware','Shared request handling in front of the services.']]],
['Async',[['Sidekiq jobs','Slow or retry-prone work runs off the request path so APIs stay fast.']]],
['Data',[['PostgreSQL','Primary relational store for orders, users and transactions.'],['MongoDB','Document store for flexible, schema-light data.'],['Redis','Caching, and the queue that backs background jobs.']]],
['External',[['Payment gateway','Third-party payment and payout providers.',1],['Analytics','Tag management and analytics services.',1]]]];
A.forEach(function(l,i){if(i){var a=E('div','ar','↓');a.style.animationDelay=(i*.35)+'s';a.setAttribute('aria-hidden','true');ar.appendChild(a)}
 var row=E('div','ly'),ns=E('div','ns');row.appendChild(E('h3','',l[0]));
 l[1].forEach(function(n){var b=E('button','nd'+(n[2]?' ex':''),n[0]);b.setAttribute('aria-pressed','false');
  b.onclick=function(){$$('.nd').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#det').innerHTML='<b>'+n[0]+'</b><span>'+n[1]+'</span>'};ns.appendChild(b)});
 row.appendChild(ns);ar.appendChild(row)});
var rows=$$('#arch .ly,#arch .ar'),pi=0;
if(!reduce)setInterval(function(){rows.forEach(function(x){x.classList.remove('pulse')});if(pi<rows.length)rows[pi].classList.add('pulse');pi=(pi+1)%(rows.length+2)},560)}
var sv2=$('#erd');
if(sv2){var EN={'Client':[215,20],'Role':[20,120],'User':[215,120],'Product':[605,120],'Recognition':[20,220],'Order':[215,220],'Order item':[410,220],'Nomination':[20,320],'Points ledger':[215,320],'Payment':[410,320],'Shipment':[605,320]};
var RL=[['Client','User','A client has many users','1 : N'],['Client','Product','A client curates a product catalog','1 : N'],['User','Role','Users are assigned roles','N : M'],['User','Order','A user places many orders','1 : N'],['User','Recognition','Users send and receive recognitions','1 : N'],['User','Nomination','Users nominate and get nominated','1 : N'],['Order','Order item','An order contains line items','1 : N'],['Order item','Product','Each line item points to a product','N : 1'],['Order','Payment','An order has payment and refund entries','1 : N'],['Order','Shipment','Physical items ship in shipments','1 : N'],['Order','Points ledger','Redemptions spend points','1 : N'],['Recognition','Points ledger','Recognitions can earn points','1 : N'],['Nomination','Points ledger','Approved nominations award points','1 : N']];
var NS='http://www.w3.org/2000/svg';
function S(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
RL.forEach(function(x){var a=EN[x[0]],b=EN[x[1]];sv2.appendChild(S('line',{'class':'rl','data-a':x[0],'data-b':x[1],x1:a[0]+65,y1:a[1]+22,x2:b[0]+65,y2:b[1]+22}))});
function pick(id){sv2.classList.add('f');var rel={},li='';
 $$('.rl').forEach(function(l){var on=l.dataset.a===id||l.dataset.b===id;l.classList.toggle('on',on);if(on){rel[l.dataset.a]=1;rel[l.dataset.b]=1}});
 $$('.en').forEach(function(g){var n=g.dataset.id;g.classList.toggle('sel',n===id);g.classList.toggle('rel',n!==id&&!!rel[n])});
 RL.forEach(function(x){if(x[0]===id||x[1]===id)li+='<li>'+x[2]+'<b>'+x[3]+'</b></li>'});$('#edet').innerHTML='<b>'+id+'</b><ul>'+li+'</ul>'}
Object.keys(EN).forEach(function(n){var p=EN[n],g=S('g',{'class':'en',tabindex:0,role:'button','data-id':n});
 g.appendChild(S('rect',{x:p[0],y:p[1],width:130,height:44,rx:8}));var tx=S('text',{x:p[0]+65,y:p[1]+27,'text-anchor':'middle'});tx.textContent=n;g.appendChild(tx);
 g.onclick=function(){pick(n)};g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(n)}};sv2.appendChild(g)})}
})();
