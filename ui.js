const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem('svf-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('svf-'+k,JSON.stringify(v))}catch(e){}}};
let G=store.get('lang',/^zh/i.test(navigator.language||'')?'zh':'en');const t=o=>o==null?'':typeof o==='object'&&!Array.isArray(o)&&('en'in o)?o[G]:o;
const defs=T=>Object.fromEntries(T.P.map(p=>[p[0],p[5]]));
let ST=store.get('p',{});const par=T=>{const d=defs(T),s=ST[T.id]||{};for(const q of T.P){const v=+s[q[0]];if(Number.isFinite(v)&&s[q[0]]!=null)d[q[0]]=Math.min(q[3],Math.max(q[2],v))}return d};
const setp=(T,k,v)=>{ST[T.id]={...par(T),[k]:+v};store.set('p',ST)};
document.documentElement.classList.add(Math.random()<.5?'x010':'x011');const XN=document.documentElement.classList.contains('x010')?'010':'011';
const IC={nx:'<path d="M5 12h14M13 6l6 6-6 6"/>',pv:'<path d="M19 12H5M11 6l-6 6 6 6"/>',cp:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 011-1h9"/>',fs:'<path d="M13 11l7-7M14 4h6v6M11 13l-7 7M4 14v6h6"/>',sh:'<path d="M20 4l-7 7M13 6v5h5M4 20l7-7M6 13h5v5"/>'};
const btn=(id,ic,x,lab)=>`<span class="bw"><button type="button" class="bx" id="${id}" aria-label="${esc(lab||x)}"><span><svg viewBox="0 0 24 24" aria-hidden="true">${IC[ic]}</svg>${x?`<b>${esc(x)}</b>`:''}</span></button><a class="bn" href="https://button-code.github.io/" target="_blank" rel="noopener" title="Button Codes">${XN}</a></span>`;
const langs=()=>`<div class="lang" role="group" aria-label="Language"><button data-l="en" aria-pressed="${G==='en'}">EN</button><button data-l="zh" aria-pressed="${G==='zh'}">中文</button></div>`;
const bindLang=f=>$$('.lang button').forEach(b=>b.onclick=()=>{G=b.dataset.l;store.set('lang',G);document.documentElement.lang=G==='zh'?'zh-Hant':'en';f()});document.documentElement.lang=G==='zh'?'zh-Hant':'en';
const val=(q,v)=>Array.isArray(q[6])?t(q[6][v]):v+(q[6]?(q[6]==='%'?'%':' '+(v===1&&t(q[6])==='days'?'day':t(q[6]))):'');
const slider=(q,v,pre)=>`<label class="sl"><span>${esc(t(q[1]))}<output id="${pre}o${q[0]}">${esc(val(q,v))}</output></span><input type="range" data-k="${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${v}" style="--p:${100*(v-q[2])/(q[3]-q[2])}%"></label>`;
async function copy(x,el){let ok=true;try{await navigator.clipboard.writeText(x)}catch(e){ok=false;const a=document.createElement('textarea');a.value=x;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(_){}a.remove()}const b=$('b',el);if(b){const o=b.textContent;b.textContent=ok?t(L('Copied','已複製')):t(L('Copy failed','複製失敗'));setTimeout(()=>b.textContent=o,1500)}}
const SUBS=[L('Try','試算'),L('Why','原因'),L('Fix','改法')];
const FK='<svg class="fk" id="fk" viewBox="0 0 44 22" aria-hidden="true"><path d="M34 0v19h9" fill="none" stroke="#f4f6f5" stroke-width="3"/><path d="M4 8h9l4-7h9l3 9v7H4z" fill="#ff7a1f"/><path d="M18 3h7l2 7h-12z" fill="#17191b"/><circle cx="10" cy="18" r="4" fill="#fff" stroke="#17191b" stroke-width="2"/><circle cx="25" cy="18" r="4" fill="#fff" stroke="#17191b" stroke-width="2"/></svg>';
const url=(x,y)=>TOOLS[x-1].page?`${TOOLS[x-1].page}#r${y}`:`tool.html#p${x}-${y}`;
const small=()=>matchMedia('(max-width:820px) and (orientation:portrait),(max-width:960px) and (min-height:501px),(max-height:500px) and (orientation:landscape),(max-height:600px) and (min-width:961px)').matches;
const navs=(a,b)=>{$('#nv').innerHTML=TOOLS.map((z,k)=>`<div class="st${k+1===a?' on':''}"><a href="${url(k+1,1)}">${esc(t(small()?z.sn:z.n))}</a><div class="sb">${(z.sub||SUBS).map((s,j)=>`<a href="${url(k+1,j+1)}" class="${k+1===a&&j+1===b?'on':''}" aria-label="${esc(t(z.n))} ${esc(t(s))}">${esc(t(s))}</a>`).join('')}</div></div>`).join('')+FK;const s=$('.st.on');const two=$$('.st').at(-1).offsetTop>$('.st').offsetTop+9;$('#fk').style.transform=`translateX(${two?(a-.5)/TOOLS.length*$('#nv').clientWidth-22:s.offsetLeft+s.offsetWidth/2-22}px)`};
const step=(a,b,d)=>{const n=TOOLS.length*3,k=((a-1)*3+b-1+d+n)%n;location.href=url(Math.floor(k/3)+1,k%3+1)};
/* Contact: the author page he already has online (e-mail is on it). Empty = the button stays hidden. */
const CONTACT="https://opsprooflab.github.io/author.html";
