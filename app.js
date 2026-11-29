const pages = {home:'홈', proof:'PROOF 트랙·수료증', courses:'수업 소개', faq:'FAQ'};
const requested = new URLSearchParams(location.search).get('page');
const page = Object.hasOwn(pages, requested) ? requested : 'home';
const href = (name, id='') => (name === 'home' ? './' : '?page='+name) + (id ? '#'+id : '');
const link = (to, label, style='') => `<a class="${style}" href="${to}">${label}<span aria-hidden="true"> ${to.startsWith('https:') ? '↗' : '→'}</span></a>`;
const list = items => `<ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
const paragraphs = items => items.map(item=>`<p>${item}</p>`).join('');
const title = (en,ko,description='') => `<div class="section-heading"><span class="eyebrow">${en}</span><h2>${ko}</h2>${description ? `<p>${description}</p>` : ''}</div>`;
const subhead = (en,ko,description) => `<div class="subhero"><div class="wrap"><span class="eyebrow">${en}</span><h1>${ko}</h1><p>${description}</p></div></div>`;
const jump = items => `<nav class="jump wrap" aria-label="페이지 바로가기">${items.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>`;
const nav = Object.entries(pages).map(([k,label])=>`<a href="${href(k)}"${page===k?' aria-current="page"':''}>${label}</a>`).join('');
document.querySelector('#nav').innerHTML = nav;
document.querySelector('#mobile-nav').innerHTML = nav;
if (page !== 'home') document.title = pages[page] + ' | KAIST AX Deep Tech Bridge Center';

function stageSelector(kind) {
  const rows = kind==='courses' ? [['AI','진입','인공지능 기초','', 'AX 창업가를 위한 인공지능 기초에서 AI 기술과 사업화 사례를 학습하고, 트랙에서는 사업화 후보와 잠재 고객을 구체화합니다.',['ai']],...steps] : steps;
  return `<div class="stage-selector" data-stages>
    <div role="tablist" class="stage-tabs" aria-label="PROOF 단계">
      ${rows.map(([letter,eng],i)=>`<button type="button" id="stage-tab-${i}" role="tab" aria-selected="${i===0}" aria-controls="stage-${i}" tabindex="${i===0?0:-1}"><strong>${letter}</strong><span>${eng}</span></button>`).join('')}
    </div>
    ${rows.map(([,eng,ko,track,course,ids],i)=>`<div class="stage-panel" id="stage-${i}" role="tabpanel" aria-labelledby="stage-tab-${i}" tabindex="0" ${i?'hidden':''}>
      <div><span class="eyebrow">${eng}</span><h3>${ko}</h3></div>
      <div><p>${kind==='courses'?course:track}</p><div class="inline-links">${ids.map(id=>link(href('courses',id),courseData.find(c=>c.id===id).title,'text-link')).join('')}${ids.length?'':link(href('proof','demo'),'Demo Day 및 전환 평가','text-link')}</div></div>
    </div>`).join('')}
  </div>`;
}
function networkItem([id,name,meta,items,url]) {
  const logo = ['hub','sw','ip'].includes(id);
  const thumbnailClass = logo ? ' institution-logo' : id === 'medical' ? ' medical-portrait' : '';
  const extension = id === 'medical' ? 'png' : 'webp';
  return `<details class="network-item"><summary><img class="network-thumb${thumbnailClass}" src="assets/${id}.${extension}" alt="" loading="lazy"><div><span class="small-label">${meta}</span><h3>${name}</h3></div><span class="plus" aria-hidden="true"></span></summary><div>${list(items)}${url?link(url,'기관 홈페이지','text-link'):''}</div></details>`;
}
const heroSlides = ['campus','evening','geese'];
function home() {
  return `<section class="hero"><div class="hero-slides" aria-hidden="true">${heroSlides.map((name,i)=>`<div class="hero-slide hero-${name}${i===0?' is-active':''}"></div>`).join('')}</div><div class="hero-overlay"></div>
    <div class="wrap hero-content"><div class="hero-text">
      <span class="eyebrow hero-kicker">KAIST AX DEEP TECH BRIDGE CENTER</span>
      <h1>연구에서,<br><span>딥테크 창업으로</span></h1>
      <p>KAIST AX선도 창업가형 인재양성센터</p>
      <div class="actions">${link(href('proof'),'PROOF 트랙 살펴보기','button solid')}${link(href('courses'),'교과목 보기','button glass')}</div>
    </div></div>
    <div class="wrap hero-caption"><span></span> KAIST 캠퍼스</div>
  </section>
  <div class="entry-bar"><div class="wrap entry-grid">
    <a href="${href('proof')}"><span>교육 트랙</span><strong>KAIST PROOF</strong><i aria-hidden="true">→</i></a>
    <a href="${href('proof','certificate')}"><span>이수 기준</span><strong>AX 딥테크 창업가 수료증</strong><i aria-hidden="true">→</i></a>
    <a href="${href('courses','catalog')}"><span>교육과정</span><strong>교과목 및 강의계획서</strong><i aria-hidden="true">→</i></a>
  </div></div>
  <section class="wrap section split" id="about">
    ${title('ABOUT THE CENTER','센터 소개')}
    <div class="copy"><p class="lead">${intro[0]}</p>${list(intro.slice(1,4))}<p>${intro[4]}</p>
    </div>
    <details class="line-details director-details">
      <summary>센터장 인사말 <span class="plus" aria-hidden="true"></span></summary>
      <div class="director-message">
        <figure><img src="assets/director.webp" alt="유창동 센터장" loading="lazy"><figcaption>유창동 센터장</figcaption></figure>
        <div>${paragraphs(greeting)}</div>
      </div>
    </details>
  </section>
  <section class="tinted" id="network"><div class="wrap section">
    ${title('RESEARCH & PARTNERS','참여기관과 연구실')}
    <figure class="network-map"><img loading="lazy" src="assets/structure.png" alt="AX선도 창업가형 인재양성센터 구성도"><figcaption><button type="button" class="text-link map-open">구성도 크게 보기 <span aria-hidden="true">↗</span></button></figcaption></figure>
    <dialog class="map-dialog" aria-labelledby="map-title">
      <div class="map-toolbar"><h3 id="map-title">센터 전체 구성도</h3><button type="button" class="map-zoom" aria-pressed="false">확대</button><form method="dialog"><button type="submit">닫기</button></form></div>
      <div class="map-viewport" tabindex="0"><img loading="lazy" src="assets/structure.png" alt="AX선도 창업가형 인재양성센터 구성도 확대 보기"></div>
    </dialog>
    <h3 class="block-heading">참여기관</h3><div class="network-grid">${partners.map(networkItem).join('')}</div>
    <h3 class="block-heading">참여연구실</h3><div class="network-grid">${labs.map(networkItem).join('')}</div>
  </div></section>`;
}
function proof() {
  return subhead('KAIST PROOF TRACK','PROOF 트랙·수료증','연구성과를 시장에서 검증하는 1년') +
    jump([['track','시장 검증 단계'],['certificate','이수 기준 및 수료증'],['demo','Demo Day 및 후속 지원']]) +
    `<section class="wrap section" id="track">
      ${title('THE PROOF FRAMEWORK','PROOF 시장 검증 단계','KAIST PROOF Track은 AX Deep Tech Bridge Course의 KAIST 교육 트랙입니다. 대학원생은 자신의 연구성과를 바탕으로 산업 현장의 문제를 정의하고, 실제 사용자와 수요기업을 만나 사업화 가능성을 검증합니다.')}
      ${stageSelector('proof')}
      <p class="context-note">하나의 연구 프로젝트를 중심으로 고객 문제 발굴, 사업모델 설계, 최소기능제품(MVP) 개발, 현장 실증(PoC)을 단계적으로 진행합니다. 기술 멘토와 창업·투자 전문가가 팀의 검증을 지원합니다. 팀은 징비 리뷰에서 처음 세운 가설과 실제 고객 반응을 비교하고, 결과를 바탕으로 제품과 사업모델을 개선합니다.</p>
    </section>
    <section class="tinted" id="certificate"><div class="wrap section">
      ${title('CERTIFICATE','이수 기준 및 수료증','AX 딥테크 창업가 수료증')}
      <div class="criteria"><div><strong>3개 이상</strong><span>4개 교과목 중 이수</span></div><div><strong>9학점 이상</strong><span>총 이수 학점</span></div><div><strong>전환 평가</strong><span>기술·시장·창업 준비도 판정</span></div></div>
      <p class="lead">세 요건을 충족한 학생에게 AX선도 창업가형 인재양성센터장이 부총장 직인이 날인된 「AX 딥테크 창업가 수료증」을 수여합니다.</p>
      <p>인공지능 기초, 벤처 창업 방법론, 애플리케이션 창업 스튜디오, 융합연구·창업 PBL 캡스톤으로 구성됩니다. 협력대학 학점교류 및 원격 참여는 참여 유형별 운영 기준에 따릅니다.</p>
      ${link(href('courses','catalog'),'수업 소개 보기','button outline')}
    </div></section>
    <section class="wrap section split" id="demo">${title('DEMO DAY & SUPPORT','Demo Day 및 후속 지원')}
      <div class="copy"><p>PROOF Demo Day에서 연구성과와 시장 검증 결과를 발표하고 창업·투자 전문가의 피드백을 받습니다. 전환 평가에서는 기술 검증 결과, 고객과 수요기업의 반응, 팀·지식재산권·자금계획 등 창업 준비도를 검토해 창업 추진, 기술이전 또는 후속 연구와 재검증의 방향을 정합니다.</p>
      <p>수료자는 센터 후속 지원 프로그램 선발 시 우선 고려됩니다. 프로젝트의 진행 단계에 따라 <a href="${links.hub}">KAIST 화성 사이언스 허브 창업보육센터</a> 연계, 기술·사업화 멘토링, 지식재산권·기술이전 자문, MVP·PoC 고도화, 투자기관 연계 등을 지원합니다.</p></div>
    </section>`;
}
function courseCard(c) {
  return `<article class="course-card" id="${c.id}" data-course data-tags="${c.tags.join('|')}" tabindex="-1">
    <div class="course-top"><span class="small-label">${c.code}</span><span class="credit">${c.credits}학점</span></div>
    <h3>${c.title}</h3>
    ${c.subtitle?`<p class="subtitle">${c.subtitle}</p>`:''}
    ${c.english?`<p class="english" lang="en">${c.english}</p>`:''}
    <div class="meta">${[c.term,'선택과목',c.professor,...c.tags].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</div>
    <p>${c.description}</p>
    <div class="course-end">
    ${c.id!=='studio'?link(c.resources[0][1],c.resources[0][0],'text-link'):''}
    <details class="line-details course-detail"><summary>수업 세부 내용 <span class="plus" aria-hidden="true"></span></summary><div>
      ${c.note?`<p class="course-note">${c.note}</p>`:''}
      ${c.sections.map(([heading,body])=>`<h4>${heading}</h4><p>${body}</p>`).join('')}
      ${c.id==='studio'?`<h4>기존 프로그램 참고자료</h4><div class="resource-grid">${c.resources.map(([l,u])=>link(u,l,'text-link')).join('')}</div>`:''}
      ${(c.media||[]).map(([src,alt])=>`<img loading="lazy" class="course-media" src="${src}" alt="${alt}">`).join('')}
    </div></details></div>
  </article>`;
}
function filters(items) {
  return `<div class="filters" aria-label="항목 필터">${items.map((item,i)=>`<button type="button" data-filter="${item}" aria-pressed="${i===0}">${item}</button>`).join('')}</div>`;
}
function courses() {
  return subhead('COURSE CATALOG','수업 소개','PROOF 단계별 교과목, 학점 및 강의계획서') +
    jump([['mapping','PROOF 단계별 교과목'],['catalog','교과목 소개']]) +
    `<section class="wrap section" id="mapping">
      ${title('LEARNING PATH','PROOF 단계별 교과목','하나의 연구 프로젝트를 중심으로 교과목과 후속 검증을 연결합니다. 각 단계는 연간 트랙의 진행 목표입니다.')}
      ${stageSelector('courses')}
      <div class="inline-links stage-end">${link(href('proof'),'KAIST PROOF 트랙·수료증 안내','text-link')}</div>
    </section>
    <section class="tinted" id="catalog"><div class="wrap section">
      <div class="catalog-heading">${title('COURSES','교과목 소개')}${link(links.lookup,'개설교과목 조회','button outline')}</div>
      <p class="course-guidance">개설 여부와 시간표는 <a href="${links.portal}">KAIST 포털</a>에서 로그인 후 학사 → 수업 → 전체개설교과목조회에서 확인해 주세요.</p>
      ${filters(['전체','진입','Prototype','Reaction','On-site','Order'])}
      <div class="course-grid">${courseData.map(courseCard).join('')}</div>
    </div></section>`;
}
function faq() {
  return subhead('FREQUENTLY ASKED QUESTIONS','자주 묻는 질문','수강신청, PROOF 트랙, 수료 요건과 후속 지원 안내') +
    `<section class="wrap section faq-section">
      <label for="faq-search">질문 찾기</label><input id="faq-search" type="search" placeholder="예: 청강, 수료증, PoC">
      ${filters(['전체','수강·참여','트랙·수료','실증·지원'])}
      <p id="faq-count" class="small-label" aria-live="polite"></p>
      <div class="faq-list">${faqData.map(([tag,q,a])=>`<details class="faq-item" data-tags="${tag}"><summary><h2>${q}</h2><span class="plus" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('')}</div>
      <div class="faq-contact"><div><h2>센터 문의</h2><p>교과목 운영, 참여 자격, 학점 인정 및 수료</p><p class="faq-contact-person">실무자 홍지우 · <a href="${links.email}">${links.email.replace('mailto:','')}</a></p></div>${link(links.email,'이메일 보내기','button outline')}</div>
    </section>`;
}
document.querySelector('#main').innerHTML = ({home,proof,courses,faq})[page]();
const slides = [...document.querySelectorAll('.hero-slide')];
if (slides.length > 1) {
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 3000);
}
const stageButtons = [...document.querySelectorAll('[role="tab"]')];
stageButtons.forEach((button,i)=>{
  function select(index) {
    stageButtons.forEach((b,j)=>{
      b.setAttribute('aria-selected',String(index===j));
      b.tabIndex = index===j ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = index!==j;
    });
  }
  button.addEventListener('click',()=>select(i));
  button.addEventListener('keydown',event=>{
    const end=stageButtons.length-1;
    const next=({ArrowRight:(i+1)%(end+1),ArrowLeft:i===0?end:i-1,Home:0,End:end})[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    stageButtons[next].focus();
  });
});
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#faq-search');
let active = '전체';
function updateFilter() {
  const query = (search?.value ?? '').toLowerCase().trim();
  const items = [...document.querySelectorAll('[data-tags]')];
  let count = 0;
  items.forEach(item=>{
    const matches = active==='전체' || item.dataset.tags.split('|').includes(active);
    item.hidden = !(matches && item.textContent.toLowerCase().includes(query));
    if (!item.hidden) count++;
  });
  const status = document.querySelector('#faq-count');
  if (status) status.textContent = count ? `질문 ${count}개` : '일치하는 질문이 없습니다.';
}
filterButtons.forEach(b=>b.addEventListener('click',()=>{
  active = b.dataset.filter;
  filterButtons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  updateFilter();
}));
search?.addEventListener('input',updateFilter);
updateFilter();
function scrollToFragment() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.hidden && target.hasAttribute('data-course')) filterButtons[0]?.click();
  target.scrollIntoView();
}
window.addEventListener('hashchange',scrollToFragment);
if (location.hash) requestAnimationFrame(scrollToFragment);

const mapDialog = document.querySelector('.map-dialog');
if (mapDialog) {
  document.querySelector('.map-open').addEventListener('click', () => mapDialog.showModal());
  mapDialog.querySelector('.map-zoom').addEventListener('click', event => {
    const zoomed = mapDialog.classList.toggle('zoomed');
    event.currentTarget.setAttribute('aria-pressed', String(zoomed));
    event.currentTarget.textContent = zoomed ? '화면에 맞추기' : '확대';
  });
}
for (const anchor of document.querySelectorAll('a[href^="https:"], a[href$=".pdf"]')) {
  anchor.target = '_blank';
  anchor.rel = 'noopener';
}
