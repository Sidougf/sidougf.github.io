/* Visit and click counter for math.getyaquen.com. No name, phone, cookie or address is sent: page, link key and the utm codes only.
   The endpoint is the owner's own Google Sheet (tools/clicks/Code.gs in the private repository). */
(function(){
var E='https://script.google.com/macros/s/AKfycbzfztu-LSZFJ-_3S95yTTljSQ4mHkD7zf4iMWtJOZ5S45CPf7LOJP4r5FH9xjZfXkPO/exec',q=new URLSearchParams(location.search),U=['utm_source','utm_medium','utm_campaign','utm_content'],keep=[];
U.forEach(function(k){if(q.get(k))keep.push(k+'='+encodeURIComponent(q.get(k).slice(0,80)))});
function send(ev,t){if(!E||!/(^|\.)getyaquen\.com$/.test(location.hostname))return;
var p=location.pathname.replace(/^\/+/,'').replace(/index\.html$/,'')||'index';
var d={ev:ev,page:p.slice(0,60),target:(t||'').slice(0,60),src:q.get('utm_source')||'',med:q.get('utm_medium')||'',camp:q.get('utm_campaign')||'',content:q.get('utm_content')||'',ref:(document.referrer||'').slice(0,120)};
try{navigator.sendBeacon(E,JSON.stringify(d))}catch(e){}}
window.yqSend=send;
function start(){send('view');
if(keep.length)document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');
if(!/^(https:\/\/math\.getyaquen\.com\/|(?!\w+:|#|\/\/))/.test(h)||/\.pdf/.test(h))return;var p=h.split('#');
a.setAttribute('href',p[0]+(p[0].indexOf('?')<0?'?':'&')+keep.join('&')+(p[1]?'#'+p[1]:''))});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-track]');if(a)send('click',a.getAttribute('data-track'))});
document.addEventListener('submit',function(e){send('submit',(e.target&&e.target.id)||'form')},true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
