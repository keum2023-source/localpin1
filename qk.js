/* 로컬핀 빠른 문의: 오른쪽 작은 판(PC) + 카카오톡 제작 문의 연결
   오픈채팅 주소가 생기면 아래 KAKAO 한 줄만 바꾸면 모든 버튼이 연결됩니다. */
(function(){
 var KAKAO='https://open.kakao.com/o/sSNeXw1i';                       // 예: 'https://open.kakao.com/o/xxxxxxx'
 var BLOG='https://blog.naver.com/saimdangcare_suwon';
 var k=KAKAO||'#contact', kt=KAKAO?' target="_blank" rel="noopener"':'';
 document.querySelectorAll('[data-kakao]').forEach(function(a){a.href=k;if(KAKAO){a.target='_blank';a.rel='noopener';}});
 var ic='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.5C6.8 3.5 2.6 6.8 2.6 10.9c0 2.6 1.7 4.9 4.3 6.2l-.9 3.4c-.1.3.3.6.6.4l4-2.7c.5.1.9.1 1.4.1 5.2 0 9.4-3.3 9.4-7.4S17.2 3.5 12 3.5z"/></svg>';
 var css='.qk{position:fixed;right:22px;top:50%;z-index:40;width:92px;transform:translate(140%,-50%);opacity:0;transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .4s;font-family:inherit}'+
 '.qk.on{transform:translate(0,-50%);opacity:1}'+
 '.qk-in{background:#fff;border:1px solid rgba(23,96,60,.14);border-radius:22px;box-shadow:0 18px 44px rgba(16,40,28,.16);overflow:hidden;text-align:center}'+
 '.qk-h{background:#17402C;color:#fff;padding:13px 6px 11px;font-size:14px;font-weight:800;line-height:1.35;letter-spacing:-.02em}.qk-h b{display:block;color:#7FE0A6;font-size:10px;letter-spacing:.12em;margin-bottom:3px}'+
 '.qk a{border-radius:0!important;box-shadow:none!important;border-left:0!important;border-right:0!important;border-bottom:0!important;background:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:13px 4px 12px;font-size:12px;font-weight:700;color:#24302A;text-decoration:none;border-top:1px solid #EEF1EE;transition:background .2s}'+
 '.qk a:hover{background:#F3F8F5}.qk a:first-of-type{border-top:0}'+
 '.qk i{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-style:normal}'+
 '.qk .kk i{background:#FEE500;color:#191600}.qk .kk svg{width:22px;height:22px}'+
 '.qk .bl i{background:#03C75A;color:#fff;font-weight:900;font-size:17px;font-family:Arial,sans-serif}'+
 '.qk .pk i{background:#EAF4EE;color:#17603C}.qk .pk svg{width:20px;height:20px}'+
 '.qk .tp{flex-direction:row;justify-content:center;gap:4px;padding:10px 4px;font-size:11px;color:#6B7770;background:#FAFBFA}'+
 '@media(max-width:1279px){.qk{display:none}}'+
 '.fl-cta .kk,.mbar .kk{display:inline-flex;align-items:center;justify-content:center;gap:6px}.fl-cta .kk svg,.mbar .kk svg{width:18px;height:18px}'+
 '.mbar a.kk{background:#FEE500!important;color:#191600!important;border:0!important}'+
 '.fl-cta a.kk{background:#FEE500!important;color:#191600!important;border-color:#FEE500!important}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 document.querySelectorAll('.fl-cta .kk,.mbar .kk').forEach(function(a){a.insertAdjacentHTML('afterbegin',ic);});
 if(document.querySelector('.rail'))return;
 var d=document.createElement('aside');d.className='qk';d.setAttribute('aria-label','빠른 문의');
 d.innerHTML='<div class="qk-in"><div class="qk-h"><b>CONTACT</b>무료 상담</div>'+
 '<a class="kk" href="'+k+'"'+kt+'><i>'+ic+'</i>카톡 문의</a>'+
 '<a class="bl" href="'+BLOG+'" target="_blank" rel="noopener"><i>b</i>블로그</a>'+
 '<a class="pk" href="cart.html"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16l-1.5 12h-13z"/><path d="M9 7a3 3 0 016 0"/></svg></i>상품 안내</a>'+
 '<a class="tp" href="#top" onclick="scrollTo({top:0,behavior:\'smooth\'});return false">TOP ↑</a></div>';
 document.body.appendChild(d);
 function f(){d.classList.toggle('on',scrollY>innerHeight*.6);}
 addEventListener('scroll',f,{passive:true});f();
})();
