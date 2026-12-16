/* 로컬핀 장바구니 바 (시안) — 어느 페이지에서든 data-cart="상품키" 버튼을 누르면 아래 바에 담깁니다 */
(function(){
const P={brand:99,basic:49,light:99,std:149,prem:275,master:390,blog:39,ad:29,plus:49.9};const r1=x=>Math.round(x*10)/10;
const N={brand:'플레이스 BRANDING',basic:'플레이스 BASIC',light:'홈페이지 LIGHT',std:'홈페이지 STANDARD',prem:'홈페이지 PREMIUM',master:'홈페이지 MASTER',plus:'초기 글 4건 추가 + 첫 달 관리',blog:'블로그 초기 구축',ad:'검색광고 세팅'};
const G={brand:'place',basic:'place',light:'home',std:'home',prem:'home',master:'home',plus:'plus',blog:'blog',ad:'ad'};
const KEY='lp_cart_v1'; let sel={place:null,home:null,blog:null,ad:null,plus:null};
try{Object.assign(sel,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const q=new URLSearchParams(location.search).get('s'); if(q){sel={place:null,home:null,blog:null,ad:null,plus:null};q.split(',').forEach(k=>{if(G[k])sel[G[k]]=k})}
const always=!!document.querySelector('[data-cart-page]');
const css=`
.lpc{position:fixed;left:0;right:0;bottom:0;z-index:90;color:#C7D3CC;font-family:"Pretendard Variable",Pretendard,"Noto Sans KR",sans-serif;letter-spacing:-.025em;transition:transform .3s}
.lpc.hide{transform:translateY(120%)}
.lpc-in{max-width:1160px;margin:0 auto 14px;background:rgba(8,18,13,.96);backdrop-filter:blur(14px);border:1px solid rgba(95,227,154,.35);border-radius:24px;box-shadow:0 20px 60px rgba(0,0,0,.4);overflow:hidden}
.lpc ul{list-style:none;margin:0;padding:0}
.lpc-sheet{display:none;padding:22px 28px 6px;border-bottom:1px solid rgba(255,255,255,.1)}
.lpc.open .lpc-sheet{display:grid;grid-template-columns:1.1fr .9fr;gap:36px}
.lpc-sheet h5{margin:0 0 10px;font-size:13px;letter-spacing:.1em;color:#8FF0B9}
.lpc-list li{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(255,255,255,.08);font-size:15px}.lpc-list li b{color:#fff;font-weight:600;margin-right:auto}
.lpc-list button{background:rgba(255,255,255,.08);border:0;color:#B4C2BA;cursor:pointer;font-size:12.5px;padding:4px 10px;border-radius:999px}
.lpc-calc li{display:flex;justify-content:space-between;padding:7px 0;font-size:15px}.lpc-calc .d{color:#FFB199}.lpc-calc .t{border-top:1px solid rgba(255,255,255,.14);margin-top:6px;padding-top:12px;color:#fff;font-weight:700;font-size:17px}
.lpc-more{display:inline-block;margin:8px 0 12px;font-size:13.5px;color:#8FF0B9;text-decoration:underline}
.lpc-bar{display:flex;align-items:center;gap:18px;padding:10px 12px 10px 24px}
.lpc-chips{display:flex;gap:6px;flex-wrap:wrap;flex:1;min-width:0;align-items:center}
.lpc-chips span{font-size:13px;font-weight:600;background:rgba(255,255,255,.09);padding:6px 12px;border-radius:999px;color:#E6EFEA;white-space:nowrap}
.lpc-chips em{font-style:normal;font-size:14.5px;color:#8C9D94}.lpc-chips .pk{background:#2DBE74;color:#fff}
.lpc-nudge{font-size:13.5px;color:#D8F56A;white-space:nowrap}
.lpc-sum{text-align:right;white-space:nowrap}.lpc-sum s{font-size:13.5px;color:#8C9D94;margin-right:6px}.lpc-sum .off{font-size:13px;font-weight:800;background:#FF6B4A;color:#fff;padding:3px 9px;border-radius:999px}
.lpc-sum b{display:block;font-size:26px;color:#fff;letter-spacing:-.04em;line-height:1.15}.lpc-sum b small{font-size:13px;font-weight:500;color:#8C9D94}
.lpc-btn{background:linear-gradient(180deg,#2DBE74,#17874F);color:#fff!important;font-weight:700;font-size:16px;padding:14px 24px;border-radius:999px;white-space:nowrap;text-decoration:none}
.lpc-tog{background:rgba(255,255,255,.08);border:0;color:#fff;width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:15px;flex-shrink:0}.lpc.open .lpc-tog{transform:rotate(180deg)}
.lpc-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px;align-items:center}.lpc-row>span{font-size:13.5px;font-weight:700;color:var(--accent,#17603C);margin-right:4px}
.lpc-add{font:700 14.5px/1 inherit;font-family:inherit;letter-spacing:-.02em;padding:13px 18px;border-radius:999px;border:1.5px solid rgba(95,227,154,.55);background:rgba(95,227,154,.1);color:#B9F5D3;cursor:pointer;white-space:nowrap}
.lpc-add.light{border-color:#17603C;background:#fff;color:#17603C;width:100%;padding:16px}
.lpc-add.on{background:#2DBE74;border-color:#2DBE74;color:#fff}
body.lpc-has{padding-bottom:100px}
@media(max-width:900px){
 body.lpc-has{padding-bottom:150px}body.lpc-has .x-mbar,body.lpc-has .mbar{display:none}
 .lpc-in{margin:0;border-radius:20px 20px 0 0;border-width:1px 0 0}
 .lpc-bar{flex-wrap:wrap;gap:8px 10px;padding:10px 14px calc(12px + env(safe-area-inset-bottom))}
 .lpc-chips{flex-basis:calc(100% - 50px);flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;order:1}.lpc-tog{order:2;width:34px;height:34px}
 .lpc-nudge{order:3;flex-basis:100%;white-space:normal;font-size:12.5px}
 .lpc-sum{order:4;text-align:left;flex:1}.lpc-sum b{font-size:22px}.lpc-btn{order:5;padding:14px 18px;font-size:14.5px}
 .lpc.open .lpc-sheet{grid-template-columns:1fr;gap:14px;padding:16px 16px 4px;max-height:50vh;overflow:auto}
 .lpc-add{padding:12px 14px;font-size:13.5px}
}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.body.insertAdjacentHTML('beforeend','<div class="lpc" id="lpc"><div class="lpc-in"><div class="lpc-sheet"><div><h5>담은 상품</h5><ul class="lpc-list" id="lpc-l"></ul><a class="lpc-more" href="cart.html">다른 상품도 담아 보기 →</a></div><div><h5>금액 정리</h5><ul class="lpc-calc" id="lpc-c"></ul></div></div><div class="lpc-bar"><div class="lpc-chips" id="lpc-chips"></div><button class="lpc-tog" id="lpc-t" aria-label="담은 상품 자세히 보기">▲</button><span class="lpc-nudge" id="lpc-n"></span><div class="lpc-sum" id="lpc-s"></div><a class="lpc-btn" href="./#contact">이 구성으로 무료 진단 신청</a></div></div></div>');
function calc(s){
  if(s.place==='brand'&&(s.home==='master'||s.home==='prem')&&s.blog&&!s.ad)s=Object.assign({},s,{ad:'ad'});
  const ks=[s.place,s.home,s.blog,s.ad,s.plus].filter(Boolean); const sum=r1(ks.reduce((a,k)=>a+P[k],0));const pl=s.plus?49.9:0;
  const ok=s.home==='std'||s.home==='prem'||s.home==='master', d=ok?P[s.home]-149:0, light=s.home==='light'?99:0;
  let t=sum,name='';
  if(s.place==='brand'&&s.home==='master'&&s.blog){t=469+pl;name='ALL-IN-ONE MASTER';}
  else if(s.place==='brand'&&s.home==='prem'&&s.blog){t=375+pl;name='ALL-IN-ONE PREMIUM';}
  else if(s.place==='brand'&&ok&&s.blog){t=249+d+(s.ad?24:0)+pl;name=s.ad?'ALL-IN-ONE PLUS':'ALL-IN-ONE';}
  else if(s.place==='brand'&&ok){t=199+d+(s.ad?24:0)+pl;name=s.ad?'SIGNATURE PLUS':'SIGNATURE';}
  else if(s.place==='basic'&&ok){t=179+d+(s.blog?39:0)+(s.ad?29:0)+pl;name='홈페이지 + 플레이스 BASIC';}
  else if(s.place==='brand'&&s.blog&&s.ad&&s.plus&&!s.home){t=189;name='LOCAL PREMIUM';}
  else if(s.place==='brand'&&s.blog){t=119+light+(s.ad?29:0)+pl;name='BRANDING + 블로그';}
  else if(s.place==='brand'&&s.ad){t=115+light+pl;name='BRANDING + 검색광고';}
  t=r1(t);return {ks,sum,t,name,save:r1(sum-t)};
}
const LK={brand:'place',basic:'placeBasic',light:'homeLight',std:'homeStd',prem:'homePremium',master:'homeMaster',blog:'blogBuild',ad:'searchAd'};
function listOf(ks){const L=window.LP_LIST||{};return r1(ks.reduce((a,k)=>a+(k==='plus'?70:(L[LK[k]]||P[k])),0));}
function nudge(){const cur=calc(sel);let best=null;
  for(const k of ['brand','std','blog','ad']){const g=G[k]; if(sel[g]===k) continue; if(g==='home'&&(sel.home==='prem'||sel.home==='master')) continue;
    const n=calc(Object.assign({},sel,{[g]:k})); const extra=r1(n.save-cur.save); if(extra>0&&(!best||extra>best.extra)) best={k,extra};}
  return best;}
const RAIL={'플레이스 BASIC':'basic','플레이스 BRANDING':'brand','플레이스 BRANDING + 블로그':'brand,blog','플레이스 BRANDING + 검색광고':'brand,ad','홈페이지 + 플레이스 BASIC':'basic,std','SIGNATURE · 홈페이지 + 플레이스 BRANDING':'brand,std','ALL-IN-ONE · 홈페이지 + 플레이스 BRANDING + 블로그':'brand,std,blog','SIGNATURE PLUS · SIGNATURE + 검색광고':'brand,std,ad','ALL-IN-ONE PLUS · ALL-IN-ONE + 검색광고':'brand,std,blog,ad','블로그 초기 구축':'blog','홈페이지 제작':'std'};const E=()=>({place:null,home:null,blog:null,ad:null,plus:null});
function setOf(str){const o={place:null,home:null,blog:null,ad:null,plus:null};str.split(',').forEach(k=>o[G[k]]=k);return o;}
function sameSet(str){const o=setOf(str);return ['place','home','blog','ad','plus'].every(g=>o[g]===sel[g]);}
function railBtn(){const p=document.getElementById('rail-panel');if(!p)return;const h=p.querySelector('h2');const set=p.dataset.railSet||(h&&RAIL[h.textContent.trim()])||'';
  let b=document.getElementById('lpc-rail');
  if(!b){p.insertAdjacentHTML('afterend','<button type="button" id="lpc-rail" class="lpc-add light" data-cart-set="" style="display:none;box-sizing:border-box;width:calc(100% - 40px);margin:10px 20px 0;flex:0 0 auto;padding:13px"></button>');b=document.getElementById('lpc-rail');}
  if(b.dataset.cartSet===set)return; b.dataset.cartSet=set; b.style.display=set?"block":"none"; if(set)render();}
new MutationObserver(railBtn).observe(document.body,{childList:true,subtree:true});
window.lpCartPlan=function(){const c=calc(sel);if(!c.ks.length)return '';const items=c.ks.map(k=>N[k]).join(' + ');return (c.name?c.name+' ('+items+')':items)+' ('+c.t+'만원'+(sel.home&&sel.home!=='light'?'부터':'')+')';};
function render(){
  try{localStorage.setItem(KEY,JSON.stringify(sel))}catch(e){}
  document.querySelectorAll('[data-cart]').forEach(b=>{const k=b.dataset.cart,on=sel[G[k]]===k;b.classList.toggle('on',on);
    const t=b.querySelector('.add')||b; if(!t.dataset.label)t.dataset.label=t.textContent; t.textContent=on?'✓ 담았어요':t.dataset.label;});
  document.querySelectorAll('[data-cart-set]').forEach(b=>{if(!b.dataset.cartSet)return;const on=sameSet(b.dataset.cartSet);b.classList.toggle('on',on);const t=b.classList.contains('it')?b.querySelector('.add'):b;if(t)t.textContent=on?'✓ 이 구성을 담았어요':'이 구성 담기';});
  const c=calc(sel),has=c.ks.length>0,el=document.getElementById('lpc');
  el.classList.toggle('hide',!has&&!always); document.body.classList.toggle('lpc-has',has||always);
  const rate=c.save?Math.round(c.save/c.sum*1000)/10:0; const was=listOf(c.ks), off=was>c.t?Math.round((1-c.t/was)*100):0;
  document.getElementById('lpc-chips').innerHTML=has?((c.name?'<span class="pk">'+c.name+'</span>':'')+c.ks.map(k=>'<span>'+N[k]+'</span>').join('')):'<em>상품을 담으면 합계와 묶음 할인이 여기에 보입니다</em>';
  document.getElementById('lpc-s').innerHTML=has?((off?'<s>정가 '+was+'만원</s><span class="off">'+off+'% 할인</span>':'')+'<b>'+c.t+'<small> 만원'+(sel.home&&sel.home!=='light'?'부터':'')+' · 부가세 별도</small></b>'):'<b>0<small> 만원</small></b>';
  try{document.dispatchEvent(new CustomEvent('lpcart'))}catch(e){}
  const n=nudge(); document.getElementById('lpc-n').textContent=((c.name==='ALL-IN-ONE MASTER'||c.name==='ALL-IN-ONE PREMIUM')&&!sel.ad)?'✓ '+c.name+'에는 검색광고 세팅이 기본으로 들어 있어요':n?('＋ '+N[n.k]+' 담으면 '+n.extra+'만원 더 할인'):(c.save?'✓ 받을 수 있는 묶음 할인을 모두 받았어요':'');
  document.getElementById('lpc-l').innerHTML=c.ks.map(k=>'<li><b>'+N[k]+'</b><span>'+((window.LP_LIST||{})[LK[k]]?'<s>'+window.LP_LIST[LK[k]]+'</s> ':'')+P[k]+'만원</span><button data-rm="'+k+'">빼기</button></li>').join('')||'<li>아직 담은 상품이 없습니다</li>';
  document.getElementById('lpc-c').innerHTML='<li><span>정가 합계</span><span>'+was+'만원</span></li><li class="d"><span>정가에서 로컬핀 할인</span><span>−'+r1(was-c.sum)+'만원</span></li><li><span>따로 진행할 때 합계</span><span>'+c.sum+'만원</span></li>'+(c.save?'<li class="d"><span>'+c.name+' 묶음 할인 ('+rate+'%)</span><span>−'+c.save+'만원</span></li>':'<li><span>묶음 할인</span><span>없음</span></li>')+'<li class="t"><span>견적 금액 (정가에서 '+off+'% 할인)</span><span>'+c.t+'만원</span></li>';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cart]'); if(b){e.preventDefault();const k=b.dataset.cart,g=G[k];sel[g]=sel[g]===k?null:k;render();return;}
  const cs=e.target.closest('[data-cart-set]'); if(cs){e.preventDefault();sel=sameSet(cs.dataset.cartSet)?{place:null,home:null,blog:null,ad:null,plus:null}:setOf(cs.dataset.cartSet);render();return;}
  const r=e.target.closest('[data-rm]'); if(r){sel[G[r.dataset.rm]]=null;render();return;}
  if(e.target.closest('#lpc-t'))document.getElementById('lpc').classList.toggle('open');
});
if(new URLSearchParams(location.search).get('open'))document.getElementById('lpc').classList.add('open');
render();railBtn();
// 카드 가격 위에 정가(패키지는 구성 정가의 합, 기간 패키지는 따로 할 때 합계) 취소선
(function(){const L=window.LP_LIST||{},PR=window.LP_PRICES||{};
  document.querySelectorAll('.it .pr').forEach(pr=>{if(pr.querySelector('s'))return;const it=pr.closest('.it');let was=0,now=parseFloat(pr.textContent);
    const lk=pr.dataset.lk; if(lk&&/^aio/.test(lk)&&PR[lk])was=PR[lk].sum; else if(lk&&L[lk])was=L[lk];
    else if(it.dataset.cart)was=L[LK[it.dataset.cart]]||0; else if(it.dataset.cartSet)was=listOf(it.dataset.cartSet.split(','));
    if(!was||was<=now)return; pr.insertAdjacentHTML('afterbegin','<s>'+(/^aio/.test(lk||'')?'따로 ':'정가 ')+was+'만원</s>'); pr.insertAdjacentHTML('beforeend','<em>'+Math.round((1-now/was)*100)+'%↓</em>');});
})();
})();
