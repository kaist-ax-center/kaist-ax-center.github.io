const pages = {home:'홈', center:'센터 소개', proof:'PROOF 트랙·수료증', courses:'수업 소개', news:'소식', faq:'FAQ'};
const requested = new URLSearchParams(location.search).get('page');
const page = Object.hasOwn(pages, requested) ? requested : 'home';
const href = (name, id='') => (name === 'home' ? './' : '?page='+name) + (id ? '#'+id : '');
const link = (to, label, style='') => `<a class="${style}" href="${to}">${label}<span aria-hidden="true"> ${to.startsWith('https:') ? '↗' : '→'}</span></a>`;
const list = items => `<ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
const paragraphs = items => items.map(item=>`<p>${item}</p>`).join('');
const title = (en,ko,description='') => `<div class="section-heading"><span class="eyebrow">${en}</span><h2>${ko}</h2>${description ? `<p>${description}</p>` : ''}</div>`;
const subhead = (en,ko,description) => `<div class="subhero"><div class="wrap"><span class="eyebrow">${en}</span><h1>${ko}</h1><p>${description}</p></div></div>`;
const jump = items => `<div class="jump-bar"><nav class="jump wrap" aria-label="페이지 바로가기">${items.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav></div>`;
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
  <section class="wrap section home-news" id="news">
    <div class="home-news-head">${title('NEWS','최근 소식')}${link(href('news'),'소식 전체 보기','text-link')}</div>
    ${newsList(newsSorted.slice(0,3))}
  </section>
  <section class="wrap section split" id="about">
    ${title('ABOUT THE CENTER','센터 소개')}
    <div class="copy"><p class="lead">${intro[0]}</p>${list(intro.slice(1,4))}<p>${intro[4]}</p>
      ${link(href('center'),'4개 센터 공통 소개 보기','button outline')}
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
    <figure class="network-map"><img loading="lazy" src="assets/structure-proof.webp" alt="AX선도 창업가형 인재양성센터 구성도"><figcaption><button type="button" class="text-link map-open">구성도 크게 보기 <span aria-hidden="true">↗</span></button></figcaption></figure>
    <dialog class="map-dialog" aria-labelledby="map-title">
      <div class="map-toolbar"><h3 id="map-title">센터 전체 구성도</h3><button type="button" class="map-zoom" aria-pressed="false">확대</button><form method="dialog"><button type="submit">닫기</button></form></div>
      <div class="map-viewport" tabindex="0"><img loading="lazy" src="assets/structure-proof.webp" alt="AX선도 창업가형 인재양성센터 구성도 확대 보기"></div>
    </dialog>
    <h3 class="block-heading">참여기관</h3><div class="network-grid">${partners.map(networkItem).join('')}</div>
    <h3 class="block-heading">참여연구실</h3><div class="network-grid">${labs.map(networkItem).join('')}</div>
  </div></section>`;
}
const linkIcon = '<svg class="bc-link-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';
const bcIcon = body => `<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
const bcIcons = {
  nova:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  proof:'<path d="M9 3h6M10 3v6.2L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3"/><path d="M7.2 15h9.6"/>',
  nexus:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/>',
  anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',
  discover:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1V16h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>',
  design:'<path d="M12 3 3 7.5l9 4.5 9-4.5L12 3z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>',
  experiment:'<path d="M9 3h6M10 3v6.2L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3"/><path d="M7.2 15h9.6"/>',
  showcase:'<path d="M4 20h16M7 16v-4M12 16V8M17 16V5"/>',
  grad:'<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11v5c0 1.4 2.7 3 6 3s6-1.6 6-3v-5M22 9v6"/>',
  building:'<path d="M4 21V4h10v17M14 9h6v12M3 21h18M7 8h3M7 12h3M7 16h3M17 13h0M17 17h0"/>',
  coins:'<ellipse cx="9" cy="7" rx="6" ry="2.8"/><path d="M3 7v4c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8V7"/><path d="M9 14v3c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8v-3c0-1.5-2.7-2.8-6-2.8"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  institution:'<path d="M3 21h18M4 10h16M12 3 3 8h18L12 3zM6 10v8M10 10v8M14 10v8M18 10v8"/>'
};
function center() {
  const byKey = Object.fromEntries(bridge.tracks.map(t=>[t.key,t]));
  const ours = t => t.ours ? '<span class="bc-ours">본 센터</span>' : '';
  const trackCard = t => `<li class="bc-track school-${t.key}${t.ours?' is-ours':''}">${ours(t)}
      <p class="bc-track-org"><b>${t.org}</b><span>${t.orgName}</span></p>
      <p class="bc-track-name"><span class="bc-track-ic">${bcIcon(bcIcons[t.icon])}</span><b>${t.track}</b></p>
      ${t.ours?`<a class="text-link" href="${href('proof')}">PROOF 트랙 보기 <span aria-hidden="true">→</span></a>`:''}
    </li>`;
  const campusCard = t => `<li class="bc-campus-card school-${t.key}${t.ours?' is-ours':''}"><div class="cp">
      <img class="ph" src="assets/bridge/${t.key}-photo.webp" alt="" width="1131" height="516" loading="lazy">
      <span class="rg">${t.region}</span>${ours(t)}
      <div class="cp-logo${t.logoRow?' row':''}">${t.logos.map(([file,alt,cls])=>`<img class="${cls}" src="assets/bridge/${file}" alt="${alt}">`).join('')}${t.nameText?`<b>${t.nameText}</b>`:''}</div>
    </div></li>`;
  const checks = items => `<ul class="bc-checks">${items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
  const tierHead = t => `<div class="bc-tier-head"><span class="bc-tier-no">${t.no}</span><h4>${t.title}</h4><p>${t.desc}</p></div>`;
  const [t1,t2,t3] = bridge.tiers;
  const spoke = s => `<div class="bc-spoke"><b>${s}</b><small>참여 연구실</small></div>`;
  const quarter = (q,i) => `<li class="bc-q q${i+1}"><div class="bc-qc">${bcIcon(bcIcons[q.icon])}<b>${q.name}</b><em>(${q.en})</em></div>${list(q.items)}</li>`;
  const core = `<li class="bc-core"><div>${linkIcon}<b>LINCHPIN</b><span>연구와 창업을 연결하는<br>핵심 전환 축</span></div></li>`;
  return subhead('AX DEEP TECH BRIDGE CENTER','센터 소개','POSTECH · KAIST · UNIST · 조선대학교 4개 센터가 함께 운영하는 AX Deep Tech Bridge Course') +
    jump([['biz','<i>1</i>AI·디지털기반 창업인재양성 사업 안내'],['centers','<i>2</i>AX Deep Tech Bridge Center 운영'],['course','<i>3</i>AX Deep Tech Bridge Course 소개']]) + `
    <section class="tinted" id="biz"><div class="wrap section">
      ${title('OVERVIEW','AI·디지털기반 창업인재양성 사업 안내')}
      <div class="bc-map">
        <div class="bc-map-head"><div><h3>AI·디지털기반 창업인재양성 사업 개념도</h3><p>Hub–Spoke–Linchpin 구조를 통한 연구프로젝트 <b>기반</b> 창업 전환</p></div>
          <p class="bc-motto">연구에서 시작하는,<br><b>AI와 함께 여는<br>더 큰 혁신의 미래</b></p></div>
        <div class="bc-tier">${tierHead(t1)}
          <div class="bc-tier-body">
            <div class="bc-hubspoke">
              <div class="bc-spokes">${bridge.spokes.slice(0,2).map(spoke).join('')}</div>
              <div class="bc-hub"><b>${bridge.hub.name}</b><em>${bridge.hub.role}</em>${list(bridge.hub.items)}</div>
              <div class="bc-spokes">${bridge.spokes.slice(2).map(spoke).join('')}</div>
            </div>
            <p class="bc-pill">${t1.pill}</p>
          </div>
          ${checks(t1.checks)}
        </div>
        <div class="bc-tier">${tierHead(t2)}
          <div class="bc-tier-body">
            <div class="bc-linchpin-bar small">${linkIcon}<b>LINCHPIN</b><span>연구를 창업으로 연결하는 핵심축</span></div>
            <ol class="bc-steps">${bridge.linchpin.map(([name,desc],i)=>`<li><span>${i+1}</span><b>${name}</b><p>${desc}</p></li>`).join('')}</ol>
            <p class="bc-pill">${t2.pill}</p>
          </div>
          ${checks(t2.checks)}
        </div>
        <div class="bc-tier">${tierHead(t3)}
          <div class="bc-tier-body"><ul class="bc-outcomes">${bridge.outcomes.map(([name,items])=>`<li><b>${name}</b>${list(items)}</li>`).join('')}</ul></div>
          <div class="bc-goal"><span>최종 지향점</span><b>${bridge.goal}</b></div>
        </div>
        <p class="bc-logic"><b>운영 논리</b><span><em>Hub</em>가 <em>Spoke</em>를 연결하고, <em>Linchpin</em>이 연구·교육·창업 전환을 묶어 실제 창업성과로 이어지게 함</span></p>
      </div>
    </div></section>
    <section class="wrap section" id="centers">
      ${title('CENTERS','AX Deep Tech Bridge Center 운영','권역별 4개 센터가 각자의 특화 트랙을 운영하며 하나의 Bridge Course로 연결됩니다.')}
      <div class="bc-net">
        <div class="bc-net-center">${bcIcon(bcIcons.institution)}<b>AX Deep Tech Bridge Center</b></div>
        <div class="bc-net-course"><b class="bc-brand">AX Deep Tech Bridge Course</b><span>연구에서 창업으로, 1년을 주기로 반복하는 창업가형 인재 양성 플랫폼</span></div>
        <ul class="bc-campus">${bridge.centerOrder.map(k=>campusCard(byKey[k])).join('')}</ul>
      </div>
    </section>
    <section class="tinted" id="course"><div class="wrap section">
      ${title('BRIDGE COURSE','AX Deep Tech Bridge Course 소개')}
      <div class="bc-intro">
        <p class="lead">연구창업 교육과정(AX Deep Tech Bridge Course)은 일반적인 창업강의의 묶음이 아니라, 대학원생이 자신의 연구프로젝트를 들고 들어와 1년 동안 <b>BM·PoC·시장검증·투자자 검증</b>을 반복하면서 창업 가능성을 실제로 확인하는 <b>연구창업 전환 시스템</b>입니다.</p>
        <div class="bc-shift"><span>핵심 방향</span><p class="from">창업을 가르치는 교육</p><i aria-hidden="true">→</i><p class="to">연구를 시장에서 검증하며 창업가로 성장하는 과정</p></div>
        <p>교육 이후에도 추가 실증·공동연구·창업 준비를 연계하여 연구성과의 창업 전환과 창업가형 인재 성장을 지원합니다.</p>
      </div>
      <div class="bc-struct">
        <div class="bc-course-head">
          <div><h3>AX Deep Tech Bridge Course</h3><p>연구에서 창업으로, 1년을 주기로 반복하는 창업가형 인재 양성 플랫폼</p></div>
          <blockquote>4개 센터의 특화 창업교육이 Linchpin을 중심으로 연결되어 대학원생의 연구프로젝트가 창업으로 전환되는 전 주기를 매년 반복·고도화하는 <b>AX 창업 인재 양성 생태계</b></blockquote>
        </div>
        <ol class="bc-tracks">${bridge.tracks.map(trackCard).join('')}</ol>
        <p class="bc-cap">AX Deep Tech Bridge Center가 운영하는 공통 교육 플랫폼과 4개 센터 특화 트랙의 구조</p>
        <div class="bc-vc">
          <p class="bc-vc-t"><b>1년 주기<br>반복 순환</b><span>Venture Cycle</span></p>
          <div class="bc-grad">${bcIcon(bcIcons.grad)}<b>대학원생</b><small>(연구프로젝트)</small></div>
          <p class="bc-in"><b>진입</b><i aria-hidden="true"></i></p>
          <div class="bc-loop"><span class="bc-ring" aria-hidden="true"></span>
            <ol class="bc-vc-row">${bridge.cycle.slice(0,2).map(quarter).join('')}${core}${bridge.cycle.slice(2).map((q,i)=>quarter(q,i+2)).join('')}</ol>
            <p class="bc-fb"><b>피드백·고도화</b><span>(다음 연도 연구/교육에 반영)</span></p>
          </div>
          <i class="bc-oar" aria-hidden="true"></i>
          <div class="bc-after"><p class="bc-after-h">수료 후 창업 전환 성과</p><ul>${bridge.after.map(([text,ic])=>`<li>${bcIcon(bcIcons[ic])}<span>${text}</span></li>`).join('')}</ul></div>
        </div>
      </div>
      <div class="bc-gov"><p><img class="l-msit" src="assets/bridge/logo-msit.png" alt="과학기술정보통신부"><img class="l-iitp" src="assets/bridge/logo-iitp.png" alt="정보통신기획평가원(IITP)"></p></div>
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
      <div class="criteria"><div><strong>3개 이상</strong><span>4개 교과목 중 이수</span></div><div><strong>전환 평가</strong><span>기술·시장·창업 준비도 판정</span></div></div>
      <p class="lead">두 요건을 충족하면 AX선도 창업가형 인재양성센터장 직인이 날인된 「AX 딥테크 창업가 수료증」을 수여합니다.</p>
      <p>인공지능 기초, 벤처 창업 방법론, 애플리케이션 창업 스튜디오, 융합연구·창업 PBL 캡스톤으로 구성됩니다. 협력대학 학점교류 및 원격 참여는 참여 유형별 운영 기준에 따릅니다.</p>
      ${link(href('courses','catalog'),'수업 소개 보기','button outline')}
    </div></section>
    <section class="wrap section split" id="demo">${title('DEMO DAY & SUPPORT','Demo Day 및 후속 지원')}
      <div class="copy"><p>PROOF Demo Day에서 연구성과와 시장 검증 결과를 발표하고 창업·투자 전문가의 피드백을 받습니다. 전환 평가에서는 기술 검증 결과, 고객과 수요기업의 반응, 팀·지식재산권·자금계획 등 창업 준비도를 검토해 창업 추진, 기술이전 또는 후속 연구와 재검증의 방향을 정합니다.</p>
      <p>수료자는 센터 후속 지원 프로그램 선발 시 우선 고려됩니다. 프로젝트의 진행 단계에 따라 <a href="${links.hub}">KAIST 화성 사이언스 허브</a> 연계, 기술·사업화 멘토링, 지식재산권·기술이전 자문, MVP·PoC 고도화, 투자기관 연계 등을 지원합니다.</p></div>
    </section>`;
}
function courseCard(c) {
  return `<article class="course-card" id="${c.id}" data-course data-tags="${c.tags.join('|')}" tabindex="-1">
    <div class="course-top"><span class="small-label">${c.code}</span><span class="credit">${c.credits}학점</span></div>
    <h3>${c.title}</h3>
    ${c.subtitle?`<p class="subtitle">${c.subtitle}</p>`:''}
    ${c.english?`<p class="english" lang="en">${c.english}</p>`:''}
    <div class="meta">${[c.term,'선택과목',...c.tags].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</div>
    <p>${c.description}</p>
    <div class="course-end">
    ${c.id!=='studio'?link(c.resources[0][1],c.resources[0][0],'text-link'):''}
    <details class="line-details course-detail"><summary>수업 세부 내용 <span class="plus" aria-hidden="true"></span></summary><div>
      ${c.note?`<p class="course-note">${c.note}</p>`:''}
      ${c.sections.map(([heading,body])=>`<h4>${heading}</h4><p>${body}</p>`).join('')}
      ${c.id==='studio'?`<h4>기존 프로그램 참고자료</h4><div class="resource-grid">${c.resources.map(([l,u])=>link(u,l,'text-link')).join('')}</div>`:''}
      ${(media=>(c.media||[]).length>1?`<div class="course-media-pair">${media}</div>`:media)((c.media||[]).map(([src,alt])=>`<img loading="lazy" class="course-media" src="${src}" alt="${alt}">`).join(''))}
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
const newsSorted = [...newsData].sort((a,b) => b.date.localeCompare(a.date));
const newsHref = post => '?page=news&post=' + encodeURIComponent(post.id);
const newsDate = post => `<time datetime="${post.date}">${post.date.replaceAll('-','.')}</time>`;
const newsList = posts => `<ul class="news-list">${posts.map(post=>`<li><a href="${newsHref(post)}">${newsDate(post)}<span class="news-tag">${post.tag}</span><strong>${post.title}</strong><i aria-hidden="true">→</i></a></li>`).join('')}</ul>`;
function news() {
  const id = new URLSearchParams(location.search).get('post');
  if (id === null) return subhead('NEWS','소식','센터의 행사와 공지 사항을 전합니다.') +
    `<section class="wrap section news-section"><p class="small-label">전체 ${newsSorted.length}건</p>${newsList(newsSorted)}</section>`;
  const index = newsSorted.findIndex(post => post.id === id);
  if (index < 0) return subhead('NEWS','소식','요청하신 글을 찾을 수 없습니다.') +
    `<section class="wrap section"><p>주소가 바뀌었거나 삭제된 글입니다.</p>${link(href('news'),'소식 목록 보기','button outline')}</section>`;
  const post = newsSorted[index];
  document.title = post.title + ' | KAIST AX Deep Tech Bridge Center';
  const neighbor = (item,label) => item ? `<a href="${newsHref(item)}"><span>${label}</span><strong>${item.title}</strong>${newsDate(item)}</a>` : '';
  const around = neighbor(newsSorted[index-1],'다음 글') + neighbor(newsSorted[index+1],'이전 글');
  return `<div class="subhero news-hero"><div class="wrap"><span class="eyebrow">NEWS</span><h1>${post.title}</h1><p>${newsDate(post)}<span class="news-tag">${post.tag}</span></p></div></div>
    <article class="wrap section news-article">
      <div class="news-body">${paragraphs(post.body)}</div>
      ${post.images.map(([src,alt,width,height])=>`<figure><img src="${src}" alt="${alt}" width="${width}" height="${height}"></figure>`).join('')}
      ${post.links?.length?`<div class="news-links"><h2>관련 링크</h2><ul>${post.links.map(([label,url])=>`<li>${link(url,label,'text-link')}</li>`).join('')}</ul></div>`:''}
      ${around?`<nav class="news-around" aria-label="다른 소식">${around}</nav>`:''}
      ${link(href('news'),'소식 목록 보기','button outline')}
    </article>`;
}
function faq() {
  return subhead('FREQUENTLY ASKED QUESTIONS','자주 묻는 질문','수강신청, PROOF 트랙, 수료 요건과 후속 지원 안내') +
    `<section class="wrap section faq-section">
      <label for="faq-search">질문 찾기</label><input id="faq-search" type="search" placeholder="예: 청강, 수료증, PoC">
      ${filters(['전체','수강·참여','트랙·수료','실증·지원'])}
      <p id="faq-count" class="small-label" aria-live="polite"></p>
      <div class="faq-list">${faqData.map(([tag,q,a])=>`<details class="faq-item" data-tags="${tag}"><summary><h2>${q}</h2><span class="plus" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('')}</div>
      <div class="faq-contact"><div><h2>센터 문의</h2><p>교과목 운영, 참여 자격, 학점 인정 및 수료</p></div>${link(links.email,'이메일 보내기','button outline')}</div>
    </section>`;
}
document.querySelector('#main').innerHTML = ({home,center,proof,courses,news,faq})[page]();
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
const escapeHtml = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function updateFilter() {
  const query = (search?.value ?? '').toLowerCase().trim();
  const items = [...document.querySelectorAll('[data-tags]')];
  let count = 0;
  items.forEach(item=>{
    const matches = active==='전체' || item.dataset.tags.split('|').includes(active);
    item.hidden = !(matches && item.textContent.toLowerCase().includes(query));
    if (!item.hidden) count++;
    const heading = item.querySelector('summary h2');
    if (heading) {
      heading.dataset.text ??= heading.textContent;
      const text = heading.dataset.text, at = query ? text.toLowerCase().indexOf(query) : -1;
      if (at < 0) heading.textContent = text;
      else heading.innerHTML = escapeHtml(text.slice(0,at)) + '<mark>' + escapeHtml(text.slice(at,at+query.length)) + '</mark>' + escapeHtml(text.slice(at+query.length));
    }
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
const revealSelector = '.section-heading,.entry-grid a,.network-map,.network-item,.criteria>div,.stage-selector,.course-card,.faq-contact,.news-list>li,.bc-track,.bc-tier,.bc-net-center,.bc-net-course,.bc-campus>li,.bc-steps>li,.bc-outcomes>li,.bc-vc,.bc-gov';
const revealTargets = document.querySelectorAll(revealSelector);
if (revealTargets.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('reveal-ready');
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    io.unobserve(entry.target);
  }), {threshold: 0.15, rootMargin: '0px 0px -40px 0px'});
  revealTargets.forEach(el => {
    el.style.setProperty('--i', [...el.parentElement.children].indexOf(el));
    io.observe(el);
  });
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('.site-header');
const backTop = document.createElement('button');
backTop.type = 'button'; backTop.className = 'back-top'; backTop.setAttribute('aria-label','맨 위로'); backTop.innerHTML = '<span aria-hidden="true">↑</span>';
backTop.addEventListener('click', () => scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'}));
document.body.append(backTop);
const onScroll = () => {
  header.classList.toggle('is-scrolled', scrollY > 8);
  backTop.classList.toggle('is-visible', scrollY > 700);
};
addEventListener('scroll', onScroll, {passive:true});
onScroll();
const jumpBar = document.querySelector('.jump-bar');
const fitScrollPadding = () => {
  if (!jumpBar) return;
  const sticky = getComputedStyle(jumpBar).position === 'sticky';
  document.documentElement.style.scrollPaddingTop = sticky ? (header.offsetHeight + jumpBar.offsetHeight) + 'px' : '';
};
fitScrollPadding();
addEventListener('resize', fitScrollPadding);
const jumpLinks = [...document.querySelectorAll('.jump a[href^="#"]')];
if (jumpLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(jumpLinks.map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    jumpLinks.forEach(a => a.classList.toggle('is-current', a === byId.get(entry.target.id)));
  }), {rootMargin: '-35% 0px -60% 0px'});
  byId.forEach((a, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
}
for (const anchor of document.querySelectorAll('a[href^="https:"], a[href$=".pdf"]')) {
  anchor.target = '_blank';
  anchor.rel = 'noopener';
}
