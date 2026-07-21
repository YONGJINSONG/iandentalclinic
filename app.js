const symptomContent = {
  pain: { title: '통증의 원인을 먼저 확인해 보세요.', copy: '통증이 있다고 해서 바로 발치가 필요한 것은 아닙니다. 현재 치아를 보존할 수 있는지 정밀하게 확인하는 것부터 시작합니다.', link: '관련 보존치료 보기' },
  gum: { title: '잇몸의 상태를 함께 살펴보세요.', copy: '잇몸이 붓거나 내려가는 데에는 여러 원인이 있을 수 있습니다. 잇몸과 치아 뿌리의 상태를 함께 확인해 보세요.', link: '잇몸·외과 진료 보기' },
  impacted: { title: '매복치의 위치부터 확인합니다.', copy: '매복된 치아의 위치와 주변 치아와의 관계에 따라 치료 방법이 달라집니다. 보존 가능한 경로를 먼저 검토합니다.', link: '매복치교정 안내 보기' },
  save: { title: '치아를 살릴 수 있는지 먼저 봅니다.', copy: '치아를 뽑기 전, 현재 치아와 염증의 상태를 확인하고 보존할 수 있는 다양한 치료 가능성을 살펴봅니다.', link: '특수 보존치료 보기' },
  implant: { title: '임플란트는 계획이 먼저입니다.', copy: '잇몸과 뼈의 상태, 주변 치아, 전신 건강을 함께 확인한 뒤 오래 사용할 수 있는 치료 계획을 세웁니다.', link: '임플란트 안내 보기' },
  align: { title: '치아 배열과 교합을 함께 봅니다.', copy: '치아의 위치뿐 아니라 교합과 얼굴의 균형까지 확인해 본인에게 맞는 교정 방향을 상담합니다.', link: '교정치료 안내 보기' }
};

const treatmentContent = {
  implant: {
    kicker: 'TREATMENT · IMPLANT',
    title: '임플란트',
    copy: '치아 상실의 원인과 잇몸·뼈 상태를 함께 확인해, 기능과 관리까지 고려한 치료 계획을 세웁니다.',
    href: 'implant.html',
    items: [
      ['발치즉시 임플란트', 'implant.html#immediate'],
      ['네비게이션 임플란트', 'implant.html#navigation'],
      ['뼈이식 임플란트', 'implant.html#bone-graft'],
      ['전체 임플란트', 'implant.html#full'],
      ['임플란트 재수술', 'implant.html#revision']
    ]
  },
  ortho: {
    kicker: 'TREATMENT · ORTHODONTICS',
    title: '교정치료',
    copy: '치아 배열, 교합과 얼굴의 균형을 함께 살펴 본인에게 맞는 교정 방법과 치료 과정을 설명합니다.',
    href: 'orthodontics.html',
    items: [
      ['일반교정', 'orthodontics.html#general'],
      ['설측교정', 'orthodontics.html#lingual'],
      ['투명교정', 'orthodontics.html#clear'],
      ['부분교정', 'orthodontics.html#partial'],
      ['매복치교정', 'orthodontics.html#impacted']
    ]
  },
  special: {
    kicker: 'TREATMENT · SPECIAL CARE',
    title: '특수진료',
    copy: '매복치와 고난도 보존 진료를 포함해, 상태에 맞는 특수진료 선택지를 안내합니다.',
    href: 'special-care.html',
    items: [
      ['매복치교정', 'special-care.html#impacted'],
      ['잇몸이식술', 'special-care.html#gum-graft'],
      ['치아재식술', 'special-care.html#replantation'],
      ['치근단절제술', 'special-care.html#apicoectomy']
    ]
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const menuToggle = $('.menu-toggle');
const siteNav = $('.site-nav');
menuToggle?.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('.site-nav a').forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

$$('.symptom-button').forEach(button => button.addEventListener('click', () => {
  $$('.symptom-button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const content = symptomContent[button.dataset.symptom];
  $('#result-title').textContent = content.title;
  $('#result-copy').textContent = content.copy;
  $('#result-link').firstChild.textContent = `${content.link} `;
}));

const modal = $('#treatment-modal');
const modalList = $('#modal-treatment-list');
$$('.treatment-card').forEach(card => card.addEventListener('click', () => {
  const content = treatmentContent[card.dataset.treatment];
  if (!content) return;
  $('#modal-kicker').textContent = content.kicker;
  $('#modal-title').textContent = content.title;
  $('#modal-copy').textContent = content.copy;
  if (modalList) {
    if (content.items?.length) {
      modalList.hidden = false;
      modalList.innerHTML = content.items.map(([name, href]) => `<a href="${href}">${name} <span>↗</span></a>`).join('');
      modalList.querySelectorAll('a').forEach(link => link.addEventListener('click', () => modal.close()));
    } else {
      modalList.hidden = true;
      modalList.innerHTML = '';
    }
  }
  modal.showModal();
}));
$('.modal-close')?.addEventListener('click', () => modal.close());
modal?.addEventListener('click', event => { if (event.target === modal) modal.close(); });
$$('.treatment-modal a').forEach(link => link.addEventListener('click', () => modal.close()));

function bindCaseFilters() {
  $$('.filter-button').forEach(button => {
    if (button.dataset.bound === 'true') return;
    button.dataset.bound = 'true';
    button.addEventListener('click', () => {
      $$('.filter-button').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      $$('.case-card').forEach(card => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
    });
  });
}
bindCaseFilters();

const toast = $('.toast');
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 3200);
}
$('.contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  showToast('시안 접수가 완료되었습니다. 실제 운영 시 전송 서버를 연결해 주세요.');
  event.currentTarget.reset();
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
$$('.reveal').forEach(element => observer.observe(element));

$('#year').textContent = new Date().getFullYear();

const pageData = {
  about: {
    title: '치과소개',
    kicker: 'ABOUT IAN DENTAL',
    intro: '자연치아를 오래 지키기 위한 이안치과의 진료 원칙과 공간을 안내합니다.',
    faqs: [['진료 예약은 어떻게 하나요?', '전화 또는 온라인 예약 버튼을 통해 상담을 신청할 수 있습니다.'], ['진료 전 준비할 것이 있나요?', '복용 중인 약과 기존 치료 이력을 알려주시면 진료에 도움이 됩니다.']]
  },
  implant: {
    title: '임플란트',
    kicker: 'IMPLANT · TREATMENT GUIDE',
    intro: '상실 치아와 잇몸·뼈 상태를 함께 확인해 기능 회복을 위한 치료 계획을 안내합니다.',
    casesTitle: '임플란트 치료 증례',
    casesCopy: '치료 기간과 결과는 개인의 상태에 따라 달라질 수 있습니다.',
    cases: [['implant', '단일 임플란트', '상실된 치아 한 개의 기능 회복'], ['implant', '뼈이식 동반 임플란트', '잇몸뼈 상태를 확인한 맞춤 계획'], ['implant', '다수 임플란트', '여러 치아의 기능과 교합 회복']],
    steps: [['01', '검진·상담', 'CT 등 필요한 검사를 통해 상태를 확인합니다.'], ['02', '식립 계획', '임플란트 개수와 위치, 보철 계획을 정합니다.'], ['03', '인공치근 식립', '치료 계획에 따라 식립 과정을 진행합니다.'], ['04', '보철·관리', '보철물을 완성하고 유지관리 방법을 안내합니다.']],
    faqs: [['임플란트 치료 기간은 얼마나 걸리나요?', '뼈와 잇몸 상태, 치료 범위에 따라 달라지며 검사 후 안내합니다.'], ['임플란트는 누구나 받을 수 있나요?', '전신질환과 복용약을 포함해 개인 상태를 확인한 뒤 치료 가능 여부를 판단합니다.']]
  },
  orthodontics: {
    title: '교정치료',
    kicker: 'ORTHODONTICS · TREATMENT GUIDE',
    intro: '일반·설측·투명·부분·매복치교정까지, 치아 배열과 교합, 잇몸 상태를 함께 확인한 뒤 본인에게 맞는 교정 방법을 안내합니다.',
    casesTitle: '교정치료 증례',
    casesCopy: '교정 방법과 치료 범위는 개인의 배열·교합·잇몸 상태에 따라 달라지며, 상담 후 계획을 세웁니다.',
    cases: [['ortho', '일반·투명교정', '배열과 교합을 함께 고려한 치료'], ['ortho', '부분·설측교정', '범위와 심미 목표에 맞춘 선택'], ['ortho', '매복치교정', '매복치의 위치와 보존 경로를 검토한 계획']],
    steps: [['01', '정밀 진단', '치아·잇몸·교합 상태와 생활 습관을 확인합니다.'], ['02', '방법 선택', '일반·설측·투명 등 적합한 교정 방법을 비교합니다.'], ['03', '교정 진행', '정기 내원으로 이동과 구강위생을 점검합니다.'], ['04', '유지 관리', '유지장치와 장기 관리 계획을 안내합니다.']],
    faqs: [['어떤 교정 방법이 저에게 맞나요?', '배열·교합·심미 목표와 생활 습관을 함께 확인한 뒤 방법을 안내합니다.'], ['성인도 교정이 가능한가요?', '잇몸과 치아 상태를 확인한 뒤 가능한 치료 방법과 기간을 설명합니다.']]
  },
  laminate: {
    title: '라미네이트',
    kicker: 'LAMINATE · ESTHETIC CARE',
    intro: '치아의 색상과 형태를 최소 삭제로 개선하는 라미네이트 진료를 안내합니다.',
    image: ['images/laminate.png', '라미네이트 보철 이미지'],
    casesTitle: '라미네이트 상담 기록',
    casesCopy: '치아 상태와 심미 목표에 따라 적용 가능 여부와 재료를 상담합니다.',
    cases: [['conservative', '앞니 형태 개선', '모양과 비율을 고려한 계획'], ['conservative', '색상 조화', '주변 치아와 톤을 맞춘 상담'], ['ortho', '배열 확인', '필요 시 교정과 함께 검토']],
    steps: [['01', '상담 및 진단', '원하는 변화와 현재 치아 상태를 확인합니다.'], ['02', '인상 채득', '라미네이트 적용 가능 여부와 대안을 설명합니다.'], ['03', '제작·장착', '계획에 따라 제작과 장착을 진행합니다.'], ['04', '유지 관리', '교합·착색 관리와 정기검진을 안내합니다.']],
    faqs: [['라미네이트는 누구나 가능한가요?', '치아와 잇몸, 교합 상태를 확인한 뒤 적용 여부를 판단합니다.'], ['치아를 많이 깎아야 하나요?', '상태에 따라 삭제량이 달라지며, 필요한 범위만 진행합니다.']]
  },
  special: {
    title: '특수진료',
    kicker: 'SPECIAL CARE · PRESERVATION',
    intro: '일반적인 접근이 어려운 경우에도 자연치아 보존 가능성을 검토합니다.',
    casesTitle: '특수진료 증례',
    casesCopy: '일반적인 접근이 어려운 경우에도 자연치아 보존 가능성을 검토합니다.',
    cases: [['ortho', '매복치교정', '매복치의 위치와 보존 경로 확인'], ['gum', '잇몸이식술', '잇몸 형태와 두께 회복 계획'], ['conservative', '치아재식술', '치아 보존 가능성 검토']],
    steps: [['01', '정밀 검사', '치아와 주변 조직의 상태를 확인합니다.'], ['02', '가능성 검토', '치아를 보존할 수 있는 선택지를 비교합니다.'], ['03', '특수진료 진행', '상태에 맞는 치료 방법을 진행합니다.'], ['04', '경과 관리', '회복 과정과 주의사항을 안내합니다.']],
    faqs: [['특수진료는 누구나 받을 수 있나요?', '치아와 잇몸, 전신 상태를 확인한 뒤 적용 가능성을 판단합니다.'], ['치료 결과를 보장할 수 있나요?', '치료 결과와 예후는 개인 상태에 따라 달라지며 상담 시 설명합니다.']]
  },
  general: {
    title: '일반진료',
    kicker: 'GENERAL DENTISTRY',
    intro: '충치·신경·치주·심미·사랑니·턱관절·소아·미백까지, 일상적인 불편함부터 예방·관리까지 필요한 진료를 안내합니다.',
    casesTitle: '일반진료 기록',
    casesCopy: '증상과 구강 상태에 따라 필요한 치료 범위가 달라지며, 상담 후 계획을 세웁니다.',
    cases: [['conservative', '충치·신경치료', '자연치아 보존을 우선한 치료'], ['gum', '치주·사랑니', '잇몸과 주변 구조를 확인한 계획'], ['ortho', '심미·소아·미백', '생활 단계에 맞춘 진료 선택']],
    steps: [['01', '증상 확인', '현재 불편함과 병력을 확인합니다.'], ['02', '구강 검진', '치아·잇몸·교합 상태를 살펴봅니다.'], ['03', '치료 선택', '충치·치주·심미 등 필요한 진료를 비교합니다.'], ['04', '예방 관리', '치료 후 관리와 정기검진을 안내합니다.']],
    faqs: [['어떤 진료를 받아야 할지 모르겠어요?', '증상 셀프체크 또는 전화 상담으로 필요한 진료를 안내받을 수 있습니다.'], ['아이도 같은 병원에서 진료받을 수 있나요?', '소아치과 진료도 함께 상담하며, 아이 눈높이에 맞춰 안내합니다.']]
  }
};

const sectionGroups = {
  about: [
    {
      id: 'philosophy',
      title: '진료철학',
      kicker: 'ABOUT · PHILOSOPHY',
      lead: '치료의 이유를 이해하고, 함께 결정합니다.',
      leadCopy: '저희는 소중한 자연치아를 최대한 보존하고, 건강한 구강 환경을 조성하는 데 최선을 다하고 있습니다.',
      blocks: [
        ['자연치아 보존을 최우선으로', '자연치아의 가치는 그 무엇과도 바꿀 수 없다고 생각합니다. 가능한 발치 없이 자연치아를 살리는 치료를 우선적으로 고려하며, 다양한 보존 치료를 통해 치아의 수명을 최대한 연장하는 데 집중합니다. 불가피하게 발치가 필요한 경우에도 최소 침습적인 방법으로 환자분의 불편함을 최소화합니다.'],
        ['정직하고 투명한 진료를 약속드립니다', '환자분과의 신뢰를 무엇보다 소중히 생각합니다. 정확한 진단 결과와 치료 계획을 진료 과정 전반에 걸쳐 투명하게 설명드리며, 꼭 필요한 치료만을 합리적인 비용으로 제공할 것을 약속드립니다.']
      ],
      closing: '환자 한 분 한 분의 구강 건강 상태를 정확하게 진단하고 최적의 치료 계획을 수립하여, 건강한 미소와 함께 행복한 삶을 되찾아 드리는 것을 최우선 가치로 삼습니다. 환자분을 먼저 생각하는 따뜻한 마음으로, 여러분의 평생 주치의가 되어 드리겠습니다.',
      thanks: '감사합니다.'
    },
    { id: 'doctor', title: '의료진 소개', kicker: 'ABOUT · DOCTOR', intro: '환자분이 안심할 수 있도록 진료의 이유와 과정을 직접 설명하는 의료진을 소개합니다.', steps: [['01', '초진 상담', '증상과 과거 치료 이력을 듣습니다.'], ['02', '정밀 진단', '필요한 검사를 선택해 상태를 확인합니다.'], ['03', '치료 설명', '가능한 선택지와 예상 과정을 안내합니다.'], ['04', '경과 확인', '치료 단계별 상태를 점검합니다.']], detailsTitle: '의료진 정보', details: [['대표원장', '성명·전문의 자격', '실제 병원 자료로 교체'], ['학력·경력', '학력 및 임상 경력', '증빙 자료 확인 후 입력'], ['학회·연수', '학회 활동 및 교육 이력', '병원 검수 후 게시']], faqs: [['의료진 정보는 어디에서 확인하나요?', '실제 자격과 경력 자료를 확인한 뒤 페이지에 게시합니다.'], ['진료는 대표원장이 직접 하나요?', '실제 진료 운영 방식에 맞춰 최종 문구를 확정합니다.']] },
    {
      id: 'space',
      title: '공간 및 장비',
      kicker: 'ABOUT · SPACE & EQUIPMENT',
      intro: '편안한 상담과 정확한 진료를 위한 공간·장비 정보를 안내합니다.',
      slides: [
        ['images/데스크.png', '데스크'],
        ['images/상담실.png', '상담실'],
        ['images/파우더룸.png', '파우더룸'],
        ['images/진료실.png', '진료실'],
        ['images/수술실.png', '수술실'],
        ['images/방사선실.png', '방사선실']
      ],
      steps: [['01', '상담 공간', '진료 전 궁금한 점을 충분히 상담합니다.'], ['02', '진단 공간', '필요한 검사를 안전하게 진행합니다.'], ['03', '치료 공간', '치료 계획에 맞춰 진료합니다.'], ['04', '회복 안내', '치료 후 주의사항을 안내합니다.']],
      detailsTitle: '장비·공간 안내',
      details: [['진단 시스템', '실제 보유 장비와 용도', '장비명 확인 후 입력'], ['진료 공간', '치료실·상담실·대기공간', '실제 사진으로 교체'], ['위생 관리', '멸균과 소독 운영 기준', '병원 운영 자료로 교체']],
      faqs: [['장비는 모두 실제 보유 장비인가요?', '공개 전 병원 보유 여부를 확인한 장비만 게시합니다.'], ['주차와 접근성은 어떻게 확인하나요?', '주소와 주차 정보가 확정되면 상세 안내를 추가합니다.']]
    },
    {
      id: 'location',
      title: '위치 진료안내',
      kicker: 'ABOUT · LOCATION & HOURS',
      address: '경기 광명시 하안로 112<br>신촌프라자 3층',
      mapQuery: '경기 광명시 하안로 112',
      transitHref: 'https://naver.me/Fw73IHQP',
      hours: [
        ['평일', 'AM 10:00 - PM 7:00'],
        ['수요일', 'AM 10:00 - PM 9:00'],
        ['목요일', '휴무'],
        ['토요일', 'AM 9:30 - PM 2:00']
      ],
      lunch: '점심시간 PM 1:00 - PM 2:00'
    }
  ],
  implant: [
    {
      id: 'immediate',
      title: '발치즉시 임플란트',
      kicker: 'IMPLANT · IMMEDIATE',
      intro: '발치 당일 임플란트를 식립해 치료 기간을 단축할 수 있는 방식입니다. 적용 가능 여부는 염증과 잇몸뼈 상태를 확인한 뒤 결정합니다.',
      stepsTitle: '발치즉시 임플란트 순서',
      steps: [
        ['01', '진단 및 치료계획', 'CT·구강 검사로 치아·뼈·신경 위치를 파악하고 치료 계획을 세웁니다.', 'images/발치즉시임플란트순서_1.png'],
        ['02', '발치 후 즉시 식립', '치조골이 보존되고 염증이 적은 경우 발치 직후 임플란트를 식립합니다.', 'images/발치즉시임플란트순서_2.png'],
        ['03', '소독 및 검진', '시술 부위를 소독하고 식립 상태가 안정적인지 확인합니다.', 'images/발치즉시임플란트순서_3.png'],
        ['04', '최종 보철물 장착', '뼈와 임플란트가 잘 유착되면 인접치와 어울리는 보철을 장착합니다.', 'images/발치즉시임플란트순서_4.png']
      ],
      detailsTitle: '발치즉시 임플란트 장점',
      details: [
        ['치료 기간 단축', '발치와 식립을 함께 진행해 시술 단계를 줄입니다.', '전체 치료 기간 단축에 도움'],
        ['정밀한 시술 계획', '영상 검사로 뼈·신경·각도를 파악해 계획을 세웁니다.', '진단 후 적용 여부 결정'],
        ['잇몸뼈 보존', '발치 직후 빈 공간에 식립해 잇몸뼈 손상을 줄입니다.', '상태에 따라 뼈이식 검토'],
        ['회복 기간 단축', '여러 차례 나뉘던 과정을 줄여 회복 부담을 덜어줍니다.', '개인별 회복 속도는 다를 수 있음']
      ],
      faqs: [['모든 발치에 즉시 식립이 가능한가요?', '염증과 잇몸뼈 상태에 따라 적용되지 않을 수 있습니다.'], ['즉시 식립이면 치료가 빨리 끝나나요?', '최종 보철까지의 기간은 개인 상태와 회복 과정에 따라 달라집니다.']]
    },
    {
      id: 'navigation',
      title: '네비게이션 임플란트',
      kicker: 'IMPLANT · NAVIGATION',
      intro: 'CT·구강 스캔 데이터를 바탕으로 식립 위치와 방향을 미리 계획하는 디지털 임플란트 진료입니다.',
      stepsTitle: '네비게이션 임플란트 순서',
      steps: [
        ['01', '진단 및 데이터 채득', 'CT·구강 스캔으로 뼈·신경·구강 구조를 확인해 치료 계획을 세웁니다.', 'images/네비게이션임플란트순서_1.png'],
        ['02', '3D 시뮬레이션', '식립 위치·각도·깊이를 미리 검토해 시술 방향을 정합니다.', 'images/네비게이션임플란트순서_2.png'],
        ['03', '가이드 제작·식립', '계획에 맞춘 가이드로 필요한 범위만 처치하며 정밀하게 식립합니다.', 'images/네비게이션임플란트순서_3.png'],
        ['04', '보철·유지 관리', '뼈와 임플란트가 잘 유착되면 최종 보철을 장착하고 정기관리를 안내합니다.', 'images/네비게이션임플란트순서_4.png']
      ],
      detailsTitle: '네비게이션 임플란트 장점',
      details: [
        ['정밀한 식립 계획', '3D 자료로 위치·각도·깊이를 미리 설계합니다.', '진단 후 적용 여부 결정'],
        ['절개 부담 감소', '계획된 경로로 식립해 절개 범위를 줄일 수 있습니다.', '상태에 따라 방법 결정'],
        ['위험 부위 고려', '신경·혈관 등 중요 구조를 반영해 계획을 세웁니다.', '개인별 안전 확인'],
        ['회복 부담 완화', '불필요한 처치를 줄여 통증·붓기 부담을 덜어줍니다.', '개인별 회복 속도는 다를 수 있음']
      ],
      faqs: [['네비게이션 방식이 모든 환자에게 필요한가요?', '구강 상태와 치료 범위에 따라 적용 여부를 판단합니다.'], ['일반 임플란트와 어떻게 다른가요?', '진단과 계획 방식의 차이를 상담 시 설명합니다.']]
    },
    {
      id: 'bone-graft',
      title: '뼈이식 임플란트',
      kicker: 'IMPLANT · BONE GRAFT',
      intro: '임플란트 식립에 필요한 잇몸뼈의 상태를 확인하고, 부족한 경우 보완 가능성을 검토합니다.',
      stepsTitle: '뼈이식 임플란트 순서',
      steps: [
        ['01', '뼈 상태 확인', '영상 검사로 잇몸뼈의 폭·높이와 식립 가능 여부를 확인합니다.', 'images/뼈이식임플란트순서_1.png'],
        ['02', '이식 계획', '필요한 범위와 방법, 예상 회복 과정을 설명합니다.', 'images/뼈이식임플란트순서_2.png'],
        ['03', '뼈이식·회복', '계획에 따라 이식을 진행하고 이식 부위의 회복을 확인합니다.', 'images/뼈이식임플란트순서_3.png'],
        ['04', '임플란트 식립', '뼈가 안정되면 상태에 맞춰 임플란트 식립과 보철을 진행합니다.', 'images/뼈이식임플란트순서_4.png']
      ],
      detailsTitle: '뼈이식 임플란트 장점',
      details: [
        ['식립 기반 보완', '부족한 잇몸뼈의 폭·높이를 보완해 식립 조건을 만듭니다.', '진단 후 필요 여부 결정'],
        ['치조골 보존', '발치 후 뼈 형태를 유지하는 데 도움이 될 수 있습니다.', '발치 상태에 따라 적용'],
        ['안정적인 고정', '임플란트가 버틸 수 있는 뼈 조건을 확보합니다.', '이식 범위는 개인별 상이'],
        ['단계별 계획', '회복 상태를 확인하며 다음 단계를 진행합니다.', '기간은 상태에 따라 달라짐']
      ],
      faqs: [['뼈이식은 반드시 필요한가요?', '임플란트 식립 위치와 뼈 상태를 확인한 뒤 결정합니다.'], ['뼈이식 후 바로 임플란트를 하나요?', '이식 범위와 안정성에 따라 순서와 기간이 달라집니다.']]
    },
    {
      id: 'full',
      title: '전체 임플란트',
      kicker: 'IMPLANT · FULL ARCH',
      intro: '여러 치아를 상실했거나 기능 회복이 필요한 경우, 전체 교합과 잇몸 상태를 함께 계획합니다.',
      stepsTitle: '전체 임플란트 순서',
      steps: [
        ['01', '전체 검진', '남은 치아·잇몸·교합 상태를 종합적으로 확인합니다.', 'images/전체임플란트순서_1.png'],
        ['02', '교합·보철 설계', '전체 보철의 형태와 위치, 저작 기능을 함께 계획합니다.', 'images/전체임플란트순서_2.png'],
        ['03', '단계별 식립', '치료 계획에 따라 식립과 임시 보철을 단계적으로 진행합니다.', 'images/전체임플란트순서_3.png'],
        ['04', '최종 보철·관리', '최종 보철을 장착하고 정기검진과 위생관리를 안내합니다.', 'images/전체임플란트순서_4.png']
      ],
      detailsTitle: '전체 임플란트 장점',
      details: [
        ['기능 회복', '저작과 발음까지 고려해 전체적인 기능을 회복합니다.', '개인별 계획 수립'],
        ['교합 균형', '얼굴·교합·치아 형태를 반영해 설계합니다.', '진단 후 범위 결정'],
        ['단계적 진행', '상태에 맞춰 식립과 보철을 나눠 진행할 수 있습니다.', '치료 기간은 개인별 상이'],
        ['장기 유지관리', '정기검진과 위생관리로 결과를 오래 유지합니다.', '병원 관리 기준 적용']
      ],
      faqs: [['전체 임플란트는 누구에게 필요한가요?', '치아 상실 범위와 남은 치아 상태를 종합해 결정합니다.'], ['틀니와 비교하면 어떤 차이가 있나요?', '상태와 선호도에 따라 선택지가 달라지므로 상담이 필요합니다.']]
    },
    {
      id: 'revision',
      title: '임플란트 재수술',
      kicker: 'IMPLANT · REVISION',
      intro: '기존 임플란트의 염증·동요·교합 문제를 확인하고, 제거와 재식립이 필요한지 상태를 검토합니다.',
      stepsTitle: '임플란트 재수술 순서',
      steps: [
        ['01', '원인 진단', '염증·동요·교합 문제의 원인을 영상과 검진으로 확인합니다.', 'images/임플란트재수술순서_1.png'],
        ['02', '조직 평가', '뼈와 잇몸 상태를 살펴 재식립 가능성과 필요 처치를 판단합니다.', 'images/임플란트재수술순서_2.png'],
        ['03', '제거·재식립', '계획에 따라 제거·이식·재식립을 단계적으로 진행합니다.', 'images/임플란트재수술순서_3.png'],
        ['04', '회복·유지 관리', '회복 과정을 점검하고 정기검진 계획을 안내합니다.', 'images/임플란트재수술순서_4.png']
      ],
      detailsTitle: '임플란트 재수술 장점',
      details: [
        ['원인 중심 진단', '실패·염증의 원인을 먼저 확인해 재치료 방향을 잡습니다.', '영상 진단 필요'],
        ['조직 상태 평가', '뼈·잇몸 상태를 기준으로 재식립 시기를 판단합니다.', '뼈이식 동반 여부 검토'],
        ['맞춤 재치료', '제거와 재식립을 개인 상태에 맞춰 계획합니다.', '상담 후 방법 확정'],
        ['장기 안정성', '회복과 정기검진으로 재발 위험을 관리합니다.', '개인별 예후 설명']
      ],
      faqs: [['임플란트 재수술은 언제 필요한가요?', '염증, 동요, 뼈 소실 등 상태를 확인한 뒤 필요 여부를 판단합니다.'], ['재수술 후 바로 새 임플란트를 식립하나요?', '뼈와 잇몸 상태에 따라 즉시 재식립 또는 회복 후 진행으로 달라집니다.']]
    }
  ],
  orthodontics: [
    { id: 'general', title: '일반교정', kicker: 'ORTHODONTICS · GENERAL', intro: '전체 치아의 배열과 교합을 종합적으로 확인해 단계별 교정 계획을 세웁니다.', image: ['images/교정_메탈교정.png', '일반교정'], steps: [['01', '정밀 진단', '치아·잇몸·교합 상태를 확인합니다.'], ['02', '치료 설계', '장치와 목표, 예상 과정을 안내합니다.'], ['03', '정기 조정', '치아 이동과 구강위생을 점검합니다.'], ['04', '유지 장치', '교정 후 유지관리 계획을 세웁니다.']], detailsTitle: '일반교정 안내', details: [['치아 배열', '공간과 위치를 확인', '개인별 목표 설정'], ['교합', '기능적인 맞물림을 검토', '정밀 진단 후 계획'], ['유지관리', '치료 결과를 오래 유지', '유지장치 안내']], faqs: [['교정장치는 어떻게 결정하나요?', '치료 목표와 구강 상태를 확인한 뒤 상담합니다.'], ['정기 내원은 얼마나 자주 하나요?', '치료 단계와 장치에 따라 내원 주기를 안내합니다.']] },
    { id: 'lingual', title: '설측교정', kicker: 'ORTHODONTICS · LINGUAL', intro: '교정 장치를 치아 안쪽에 부착해 바깥에서 잘 보이지 않는 심미 교정을 검토합니다.', image: ['images/교정_설측교정.png', '설측교정'], steps: [['01', '정밀 진단', '치아 배열·교합과 구강 구조를 확인합니다.'], ['02', '맞춤 설계', '안쪽 부착에 맞는 장치와 이동 계획을 세웁니다.'], ['03', '장치 부착', '개인 맞춤 장치를 부착하고 적응 방법을 안내합니다.'], ['04', '정기 조정', '이동 상태와 발음·위생 관리를 점검합니다.']], detailsTitle: '설측교정 안내', details: [['심미성', '장치가 치아 안쪽에 위치', '일상에서 덜 눈에 띔'], ['적응 기간', '초기 발음·씹는 느낌 변화 가능', '단계별 적응 방법 안내'], ['위생 관리', '안쪽 장치 청결 관리 중요', '칫솔·보조용품 사용법 안내']], faqs: [['설측교정은 발음에 영향이 있나요?', '초기에는 일시적인 변화가 있을 수 있으며, 적응 기간 후 대부분 회복됩니다.'], ['설측교정은 누구나 가능한가요?', '치아 크기·교합·구강 구조를 확인한 뒤 적용 가능 여부를 판단합니다.']] },
    { id: 'clear', title: '투명교정', kicker: 'ORTHODONTICS · CLEAR ALIGNERS', intro: '탈착식 투명 장치로 단계별 교체하며 치아를 이동하는 교정 방법을 안내합니다.', image: ['images/교정_투명교정.png', '투명교정'], steps: [['01', '디지털 스캔', '치아 배열과 교합을 정밀하게 기록합니다.'], ['02', '맞춤 제작', '단계별 투명 장치를 계획에 맞게 제작합니다.'], ['03', '단계별 착용', '정해진 시간 동안 장치를 착용하며 이동을 확인합니다.'], ['04', '유지 관리', '교정 완료 후 유지장치와 관리법을 안내합니다.']], detailsTitle: '투명교정 안내', details: [['심미성', '투명 장치로 일상 생활 부담 감소', '탈착이 가능'], ['착용 협조', '하루 권장 착용 시간 준수 중요', '치료 결과에 직접 영향'], ['단계별 교체', '일정에 맞춰 장치를 교체', '정기 내원으로 진행 확인']], faqs: [['투명교정은 식사할 때 빼도 되나요?', '식사·양치 시에는 탈착할 수 있으나, 권장 착용 시간을 지켜야 합니다.'], ['투명교정 기간은 일반교정보다 짧나요?', '이동 범위와 착용 협조도에 따라 달라지며, 상담 시 예상 기간을 안내합니다.']] },
    { id: 'partial', title: '부분교정', kicker: 'ORTHODONTICS · PARTIAL', intro: '전체 교정이 아닌 제한된 범위의 배열 개선이 가능한지 진단합니다.', image: ['images/교정_부분교정.png', '부분교정'], steps: [['01', '범위 확인', '개선이 필요한 치아를 확인합니다.'], ['02', '교합 진단', '부분교정 적용 가능성을 판단합니다.'], ['03', '단계별 이동', '계획된 범위에서 치아를 이동합니다.'], ['04', '유지 관리', '유지장치와 관리법을 안내합니다.']], detailsTitle: '부분교정 확인 항목', details: [['치료 범위', '앞니·부분 배열 확인', '전체 교정이 필요할 수 있음'], ['교합 상태', '부분교정 가능성 확인', '진단 후 결정'], ['치료 후 관리', '이동 결과 유지', '유지장치 안내']], faqs: [['부분교정으로 모든 문제를 해결할 수 있나요?', '교합과 배열 상태에 따라 전체 교정이 필요할 수 있습니다.'], ['부분교정 기간은 짧은가요?', '이동 범위와 목표에 따라 기간이 달라집니다.']] },
    { id: 'impacted', title: '매복치교정', kicker: 'ORTHODONTICS · IMPACTED', intro: '매복된 치아의 위치와 주변 치아와의 관계를 확인해 보존 가능성을 검토합니다.', image: ['images/교정_매복치교정.png', '매복치교정'], steps: [['01', '영상 진단', '매복치의 위치와 방향을 확인합니다.'], ['02', '보존 가능성', '주변 치아와 조직을 함께 살핍니다.'], ['03', '교정 계획', '필요한 처치와 이동 방향을 계획합니다.'], ['04', '경과 관리', '이동과 잇몸 상태를 점검합니다.']], detailsTitle: '매복치교정 안내', details: [['매복 위치', '치아의 깊이와 방향 확인', '영상 진단 필요'], ['주변 구조', '인접 치아와 신경 관계 확인', '개인별 위험 설명'], ['유지 관리', '교정 후 배열 유지', '정기 검진 안내']], faqs: [['매복치는 반드시 발치해야 하나요?', '위치와 상태에 따라 보존 가능성을 먼저 검토합니다.'], ['치료 기간은 얼마나 걸리나요?', '매복 정도와 이동 범위에 따라 개인별로 달라집니다.']] }
  ],
  laminate: [
    { id: 'intro', title: '라미네이트 안내', kicker: 'LAMINATE · INTRO', intro: '얇은 보철로 치아의 색상과 형태를 개선하는 심미 진료입니다.', steps: [['01', '상담', '심미 목표와 불편함을 확인합니다.'], ['02', '검진', '치아·잇몸·교합 상태를 살펴봅니다.'], ['03', '계획', '적용 범위와 재료 선택지를 설명합니다.'], ['04', '동의', '치료 순서와 주의사항을 안내합니다.']], detailsTitle: '라미네이트 확인 항목', details: [['적응 여부', '치아 상태와 교합을 기준으로 판단', '개인별 상담 필요'], ['재료 선택', '색상·투명도·강도를 고려', '병원 검수 후 게시'], ['대안 비교', '레진·교정 등 다른 방법과 비교', '상태에 따라 권장']], faqs: [['라미네이트와 크라운은 어떻게 다른가요?', '삭제 범위와 적용 목적에 차이가 있어 상담 시 비교해 안내합니다.'], ['앞니만 가능한가요?', '주로 앞니에 적용하지만 상태에 따라 범위가 달라질 수 있습니다.']] },
    { id: 'process', title: '치료 과정', kicker: 'LAMINATE · PROCESS', intro: '진단부터 장착까지 단계별로 진행하며, 각 단계에서 결과를 함께 확인합니다.', stepsTitle: '라미네이트 치료과정', steps: [['01', '디자인', '원하는 형태와 색상 방향을 정하고 치료 계획을 함께 확인합니다.', 'images/laminate_process_1.png'], ['02', '치아 준비', '필요한 범위만 섬세하게 준비하고 다음 단계를 안내합니다.', 'images/laminate_process_2.png'], ['03', '시적·조정', '형태와 색상, 교합을 확인하며 자연스럽게 조정합니다.', 'images/laminate_process_3.png'], ['04', '최종 장착', '최종 라미네이트를 장착하고 관리 방법을 안내합니다.', 'images/laminate_tryin.png']], detailsTitle: '치료 과정 안내', details: [['시적 확인', '장착 전 형태와 색을 점검', '조정 가능'], ['교합 점검', '물림과 이갈이 습관을 확인', '개인별 관리'], ['유지 계획', '정기검진과 관리 주기 안내', '병원 기준 적용']], faqs: [['치료 기간은 얼마나 걸리나요?', '제작과 조정 횟수에 따라 개인별로 달라집니다.'], ['임시 치아가 필요한가요?', '상태에 따라 임시 수복이 필요할 수 있습니다.']] },
    { id: 'care', title: '치료 후 관리', kicker: 'LAMINATE · CARE', intro: '장착 후에도 교합·위생·착색 관리가 결과를 오래 유지하는 데 중요합니다.', steps: [['01', '위생 관리', '양치와 치실 사용법을 안내합니다.'], ['02', '착색 주의', '착색 습관과 음료 섭취를 점검합니다.'], ['03', '교합 관리', '이갈이·악물기 여부를 확인합니다.'], ['04', '정기 검진', '상태 변화를 주기적으로 확인합니다.']], detailsTitle: '유지 관리 포인트', details: [['생활 습관', '착색·충격 요인을 줄이기', '개인별 안내'], ['장치 상담', '이갈이가 있으면 보호 장치 검토', '필요 시 제작'], ['재진료', '파절·변색 시 점검', '상태 확인 후 계획']], faqs: [['장착 후 시릴 수 있나요?', '일시적인 시림이 있을 수 있으며 지속되면 상담이 필요합니다.'], ['수명은 얼마나 되나요?', '관리와 교합 상태에 따라 달라지며 정기검진으로 확인합니다.']] }
  ],
  special: [
    { id: 'impacted', title: '매복치교정', kicker: 'SPECIAL CARE · IMPACTED', intro: '매복된 치아의 위치와 주변 치아와의 관계를 확인해 보존 가능성을 검토합니다.', steps: [['01', '영상 진단', '매복치의 위치와 방향을 확인합니다.'], ['02', '보존 가능성', '주변 치아와 조직을 함께 살핍니다.'], ['03', '교정 계획', '필요한 처치와 이동 방향을 계획합니다.'], ['04', '경과 관리', '이동과 잇몸 상태를 점검합니다.']], detailsTitle: '매복치교정 안내', details: [['매복 위치', '치아의 깊이와 방향 확인', '영상 진단 필요'], ['주변 구조', '인접 치아와 신경 관계 확인', '개인별 위험 설명'], ['유지 관리', '교정 후 배열 유지', '정기 검진 안내']], faqs: [['매복치는 반드시 발치해야 하나요?', '위치와 상태에 따라 보존 가능성을 먼저 검토합니다.'], ['치료 기간은 얼마나 걸리나요?', '매복 정도와 이동 범위에 따라 개인별로 달라집니다.']] },
    { id: 'gum-graft', title: '잇몸이식술', kicker: 'SPECIAL CARE · GUM GRAFT', intro: '잇몸의 두께와 형태, 치아 뿌리 노출 상태를 확인해 잇몸을 보완할 수 있는지 상담합니다.', steps: [['01', '잇몸 진단', '퇴축과 두께, 염증 여부를 확인합니다.'], ['02', '이식 계획', '필요한 범위와 방법을 설명합니다.'], ['03', '수술·회복', '계획된 부위의 처치를 진행합니다.'], ['04', '유지 관리', '위생관리와 경과를 확인합니다.']], detailsTitle: '잇몸이식술 확인 항목', details: [['잇몸 퇴축', '치아 뿌리 노출 정도 확인', '원인에 따라 관리'], ['잇몸 두께', '얇은 잇몸의 안정성 검토', '적용 여부는 진단 후 결정'], ['수술 후 관리', '회복과 위생관리 안내', '개인별 주의사항']], faqs: [['잇몸이식술은 왜 필요한가요?', '잇몸 퇴축과 뿌리 노출, 장기 안정성을 고려해 결정합니다.'], ['회복 기간은 얼마나 걸리나요?', '수술 범위와 개인 회복 상태에 따라 달라집니다.']] },
    { id: 'replantation', title: '치아재식술', kicker: 'SPECIAL CARE · REPLANTATION', intro: '일반적인 접근이 어려운 치아를 보존할 수 있는 선택지인지 상태와 예후를 확인합니다.', steps: [['01', '상태 진단', '치아 뿌리와 주변 조직을 확인합니다.'], ['02', '예후 설명', '가능성과 한계를 충분히 설명합니다.'], ['03', '재식술 진행', '계획된 처치를 단계적으로 진행합니다.'], ['04', '경과 점검', '치유와 기능을 정기적으로 확인합니다.']], detailsTitle: '치아재식술 안내', details: [['적용 가능성', '치아 상태와 위치를 검토', '개인별 판단'], ['치료 과정', '치아 외부 처치와 재식', '의료진 설명 후 진행'], ['예후 관리', '잇몸과 치아 상태 확인', '정기 점검 필요']], faqs: [['치아재식술은 언제 고려하나요?', '일반적인 치료가 어렵고 치아 보존 가능성이 있을 때 검토합니다.'], ['치료 결과를 보장할 수 있나요?', '치아와 주변 조직 상태에 따라 예후가 달라집니다.']] },
    { id: 'apicoectomy', title: '치근단절제술', kicker: 'SPECIAL CARE · APICOECTOMY', intro: '신경치료 후에도 염증이 남은 경우 치아를 보존할 수 있는 치료 가능성을 확인합니다.', steps: [['01', '원인 확인', '기존 신경치료와 염증 상태를 확인합니다.'], ['02', '치료 가능성', '치아 보존 가능성과 한계를 설명합니다.'], ['03', '치근단 처치', '계획에 따라 필요한 처치를 진행합니다.'], ['04', '회복 관리', '치유 과정과 정기검진을 안내합니다.']], detailsTitle: '치근단절제술 확인 항목', details: [['염증 범위', '치근단 주변 병소 확인', '영상 진단 필요'], ['기존 치료', '신경치료 상태 검토', '재신경치료 비교'], ['치아 안정성', '치아 보존 가능성 확인', '개인별 예후 설명']], faqs: [['치근단절제술은 신경치료와 다른가요?', '기존 신경치료 후 남은 염증을 외과적으로 접근하는 치료입니다.'], ['수술 후 바로 일상생활이 가능한가요?', '수술 범위와 회복 상태에 따라 주의사항이 달라집니다.']] }
  ],
  general: [
    {
      id: 'cavity',
      title: '충치치료',
      kicker: 'GENERAL CARE · CAVITY',
      intro: '충치의 깊이와 위치를 확인해 필요한 만큼만 치료하고 치아를 오래 쓸 수 있게 수복합니다.',
      image: ['images/laminate.png', '충치치료'],
      forWhom: ['찬 것·단 것에 시린 분', '검거나 구멍 난 부위가 보이는 분', '정기검진에서 충치가 발견된 분'],
      stagesTitle: '충치 진행과정',
      stagesEyebrow: 'CAVITY STAGES',
      stages: [
        ['1단계: 법랑질 충치', '치아 표면의 법랑질에서 시작되는 초기 충치로, 통증이 없어 자각하기 어려운 경우가 많습니다.', 'images/cavityprocess_1.png'],
        ['2단계: 상아질 충치', '충치가 상아질까지 진행되면 차갑거나 뜨거운 자극에 시린 증상이 나타나기 시작합니다.', 'images/cavityprocess_2.png'],
        ['3단계: 치수염', '신경까지 염증이 번지면 자발통이 생기고 통증 강도가 크게 증가할 수 있습니다.', 'images/cavityprocess_3.png'],
        ['4단계: 치수괴사', '신경이 괴사하고 뿌리 끝·잇몸뼈까지 염증이 번질 수 있어 보존 치료가 더 어려워집니다.', 'images/cavityprocess_4.png']
      ],
      cardsTitle: '충치 치료방법',
      cardsEyebrow: 'TREATMENT',
      cards: [
        ['01. 레진', '초기 충치에 적용하며 손상 부위만 최소 삭제 후 치아색 재료로 수복합니다.', 'images/cavitytreatment_1_resin.png'],
        ['02. 인레이', '범위가 넓거나 어금니처럼 저작압이 큰 부위에 맞춤 보철로 강도를 보완합니다.', 'images/cavitytreatment_2_inlay.png'],
        ['03. 크라운', '깊은 충치로 치아 구조가 약해진 경우 전체를 감싸 보호합니다.', 'images/cavitytreatment_3_crown.png'],
        ['04. 브릿지/임플란트', '치아 기능·형태를 잃은 경우 발치 후 대체 수복을 검토합니다.', 'images/cavitytreatment_4_bridge_implant.png']
      ],
      steps: [['01', '검진·진단', '충치 깊이와 치아 상태를 확인합니다.'], ['02', '치료 선택', '레진·인레이·크라운 등을 비교합니다.'], ['03', '치아 보존', '필요한 범위만 치료합니다.'], ['04', '예방 관리', '재발을 줄이는 관리 방법을 안내합니다.']],
      faqs: [['치아가 아프지 않아도 충치치료가 필요한가요?', '초기 충치는 통증이 없는 경우가 많아 정기검진으로 조기 발견이 중요합니다.'], ['레진, 인레이, 크라운은 어떻게 구분하나요?', '충치 크기와 깊이, 남은 치아 양에 따라 상담 후 결정합니다.'], ['충치치료 후 이가 시릴 수 있나요?', '깊은 충치나 삭제 범위가 넓으면 일시적으로 민감할 수 있으며, 지속되면 확인이 필요합니다.']]
    },
    {
      id: 'root-canal',
      title: '신경치료',
      kicker: 'GENERAL CARE · ROOT CANAL',
      intro: '치아 내부의 염증 원인을 확인하고 발치 없이 자연치아를 보존할 수 있는지 검토합니다.',
      image: ['images/hero_image.png', '신경치료'],
      forWhom: ['밤잠을 설치게 하는 치통', '뜨거운 것에 오래 아픈 치아', '깊은 충치·외상 후 통증'],
      stagesTitle: '신경치료 과정',
      stagesEyebrow: 'ROOT CANAL PROCESS',
      stages: [
        ['1단계: 감염 조직 제거', '감염·괴사한 신경과 충치 조직을 제거하고 통증을 줄입니다.', 'images/endotreatment_1.png'],
        ['2단계: 소독·세척', '신경관 내부를 소독액으로 세척하고 필요 시 약제로 소독합니다.', 'images/endotreatment_2.png'],
        ['3단계: 근관 충전', '빈 공간을 생체친화 재료로 밀폐해 재감염을 막습니다.', 'images/endotreatment_3.png'],
        ['4단계: 보철 마무리', '약해진 치아를 크라운 등으로 보호해 저작 기능을 회복합니다.', 'images/endotreatment_4.png']
      ],
      cardsTitle: '신경치료 관련 진료',
      cardsEyebrow: 'TREATMENT',
      cards: [
        ['신경치료', '감염된 근관의 기본 치료로, 상태에 따라 내원 횟수가 달라집니다.', 'images/신경치료.png'],
        ['치근단절제술', '치아 보존을 위한 외과적 접근이 필요할 때 특수진료와 연계합니다.', 'images/치근단절제술.png'],
        ['치아재식술', '일반적인 접근이 어려운 치아의 보존 가능성을 검토하는 특수 보존치료입니다.', 'images/치아재식술.png']
      ],
      steps: [['01', '통증 원인 확인', '치아 내부와 주변 조직을 확인합니다.'], ['02', '근관 치료', '감염된 조직을 정리합니다.'], ['03', '밀폐·수복', '재감염을 줄이고 치아를 보호합니다.'], ['04', '정기 점검', '치료 후 경과를 확인합니다.']],
      faqs: [['신경치료는 몇 번 내원해야 하나요?', '치아의 상태와 감염 범위에 따라 내원 횟수가 달라집니다.'], ['신경치료 후 크라운이 꼭 필요한가요?', '남은 치아 조직과 씹는 힘을 고려해 보철 필요 여부를 안내합니다.'], ['신경치료한 치아에 다시 염증이 생길 수 있나요?', '재감염이 있으면 재신경치료·치근단 수술·발치 등을 검토할 수 있습니다.']]
    },
    {
      id: 'periodontal',
      title: '치주치료',
      kicker: 'GENERAL CARE · PERIODONTAL',
      intro: '잇몸 염증과 치주 상태를 확인해 스케일링부터 유지관리까지 단계별로 안내합니다.',
      forWhom: ['잇몸이 붓거나 피가 나는 분', '구취·시림이 반복되는 분', '스케일링 후에도 불편이 남는 분'],
      stagesTitle: '잇몸염증 과정',
      stagesEyebrow: 'GUM DISEASE STAGES',
      stages: [
        ['1단계: 건강한 잇몸', '연분홍빛으로 단단히 치아를 감싸며, 칫솔질 시 출혈이 거의 없습니다.', 'images/gumprocess_1.png'],
        ['2단계: 치은염', '잇몸만 염증이 생긴 초기 단계로, 출혈·부종·색 변화가 나타날 수 있습니다.', 'images/gumprocess_2.png'],
        ['3단계: 초기 치주염', '염증이 인대·잇몸뼈까지 번지기 시작하며 치석과 구취가 늘 수 있습니다.', 'images/gumprocess_3.png'],
        ['4단계: 진행된 치주염', '고름·잇몸 퇴축·치아 흔들림이 생길 수 있는 심각한 단계입니다.', 'images/gumprocess_4.png']
      ],
      cardsTitle: '치주치료 안내',
      cardsEyebrow: 'TREATMENT',
      cards: [
        ['스케일링', '치아 표면과 잇몸 위 치석을 제거하는 기본 예방·치료입니다.'],
        ['잇몸치료', '잇몸 안쪽 치석·염증을 관리하며 진행 정도에 따라 범위를 정합니다.'],
        ['유지관리', '재발을 줄이기 위한 정기 검진과 위생관리 주기를 안내합니다.']
      ],
      steps: [['01', '치주 검사', '잇몸·치석·출혈 상태를 확인합니다.'], ['02', '기본 치료', '스케일링·치근활택 등 비수술 치료를 진행합니다.'], ['03', '심화 치료', '필요 시 잇몸 치료 범위를 확대합니다.'], ['04', '유지 관리', '정기 검진 주기와 위생관리를 안내합니다.']],
      faqs: [['양치할 때 잇몸에서 피가 나도 괜찮나요?', '반복적인 출혈은 잇몸 염증 신호일 수 있어 검진이 필요합니다.'], ['스케일링과 잇몸치료는 어떻게 다른가요?', '염증 범위와 치석 위치에 따라 필요한 치료가 달라집니다.'], ['잇몸치료 후 내려간 잇몸이 다시 올라가나요?', '염증이 줄면 잇몸이 단단해질 수 있지만, 이미 소실된 조직이 완전히 회복되지는 않을 수 있습니다.']]
    },
    {
      id: 'esthetic',
      title: '심미치료',
      kicker: 'GENERAL CARE · ESTHETIC',
      intro: '치아의 색상·형태·기능과 얼굴의 조화를 함께 고려해 자연스러운 미소를 계획합니다.',
      image: ['images/laminate_01.png', '심미치료'],
      forWhom: ['변색·형태가 마음에 들지 않는 앞니', '깨진 치아를 심미적으로 수복하고 싶은 분', '오래된 보철을 교체하고 싶은 분'],
      cardsTitle: '심미치료 영역',
      cardsEyebrow: 'ESTHETIC OPTIONS',
      cards: [
        ['앞니 레진', '작은 파절·틈·형태를 최소 삭제로 보완하는 보존적 심미치료입니다.', 'images/aesthetic_resin.png'],
        ['라미네이트', '얇은 세라믹으로 색과 형태를 함께 개선하며, 삭제량은 상태에 따라 달라집니다.', 'images/aesthetic_laminate.png'],
        ['앞니 크라운', '손상이 큰 치아를 감싸 기능과 심미를 함께 회복합니다.', 'images/aesthetic_crown.png']
      ],
      steps: [['01', '심미 상담', '원하는 변화와 현재 상태를 확인합니다.'], ['02', '디자인 계획', '치아·얼굴·교합의 조화를 고려합니다.'], ['03', '최소 치료', '필요한 범위의 치료를 진행합니다.'], ['04', '유지 관리', '보철과 자연치아 관리법을 안내합니다.']],
      faqs: [['라미네이트가 항상 필요한가요?', '치아 상태에 따라 레진·교정 등 다른 방법을 먼저 검토할 수 있습니다.'], ['심미치료 전 충치·잇몸 치료가 필요한가요?', '건강한 치아와 잇몸 위에서 보철 계획을 세우는 것이 원칙입니다.'], ['보철 색은 어떻게 맞추나요?', '인접치와 피부톤을 참고해 색을 선정하고 필요 시 제작 과정에서 조율합니다.']]
    },
    {
      id: 'wisdom-tooth',
      title: '사랑니 발치',
      kicker: 'GENERAL CARE · WISDOM TOOTH',
      intro: '사랑니의 위치와 주변 구조를 확인해 발치 여부와 방법을 안내합니다.',
      image: ['images/hero_image_2.png', '사랑니 발치'],
      forWhom: ['사랑니 주변이 붓고 아픈 분', '부분 맹출로 칫솔질이 어려운 분', '교정·보철 전 발치가 필요한 분'],
      stagesTitle: '사랑니 발치 진행',
      stagesEyebrow: 'EXTRACTION PROCESS',
      stages: [
        ['STEP 1 정밀검사', '파노라마·필요 시 CT로 사랑니 위치와 신경 관계를 확인합니다.', 'images/wisdomtoothprocess_1.png'],
        ['STEP 2 발치 계획', '당일 발치 가능 여부와 시술 방법을 설명합니다.', 'images/wisdomtoothprocess_2.png'],
        ['STEP 3 발치 진행', '상태에 따라 필요한 처치를 진행합니다.', 'images/wisdomtoothprocess_3.png'],
        ['STEP 4 회복 안내', '주의사항을 안내하고 필요 시 실밥 제거를 진행합니다.', 'images/wisdomtoothprocess_4.png']
      ],
      cardsTitle: '사랑니 진료 유형',
      cardsEyebrow: 'TREATMENT',
      cards: [
        ['매복 사랑니', '잇몸·뼈 속에 위치한 사랑니로, 영상 진단 후 계획을 세웁니다.'],
        ['부분 맹출', '일부만 나온 경우 염증·음식물 끼임 여부를 확인합니다.'],
        ['발치 후 관리', '출혈·부기·식사 주의사항을 개인 상태에 맞춰 안내합니다.']
      ],
      steps: [['01', '영상 진단', '사랑니와 주변 구조의 관계를 확인합니다.'], ['02', '발치 계획', '발치 여부와 방법을 설명합니다.'], ['03', '발치 진행', '상태에 따라 필요한 처치를 진행합니다.'], ['04', '회복 안내', '출혈·부기·식사 주의사항을 안내합니다.']],
      faqs: [['사랑니는 모두 빼야 하나요?', '정상 맹출·관리 가능하면 발치가 필수는 아닙니다.'], ['발치 후 얼마나 붓나요?', '개인차가 있으나 보통 2~3일 전후로 붓기가 가라앉습니다.'], ['아래 사랑니는 신경 손상이 있나요?', '신경과 가까운 경우 영상으로 위치를 확인한 뒤 계획을 세웁니다.']]
    },
    {
      id: 'tmj',
      title: '턱관절 치료',
      kicker: 'GENERAL CARE · TMJ',
      intro: '턱 소리·통증·개구 제한뿐 아니라 이갈이·악물기와 교합을 함께 확인합니다.',
      image: ['images/doctor.png', '턱관절 치료'],
      forWhom: ['하품할 때 턱에서 소리가 나는 분', '아침에 턱·관자놀이 통증이 있는 분', '입을 크게 벌리기 어려운 분'],
      cardsTitle: '턱관절 치료 방법',
      cardsEyebrow: 'TMJ TREATMENT',
      cards: [
        ['행동조절', '질긴 음식·큰 하품 등 습관을 바꿔 턱관절·근육 부담을 줄입니다.', 'images/TMJ_treatment_1.png'],
        ['물리치료', '온열·초음파 등으로 근육을 이완하고 통증을 완화합니다.', 'images/TMJ_treatment_2.png'],
        ['약물치료', '염증·통증 정도에 맞춰 소염진통제·근육이완제 등을 안내합니다.', 'images/TMJ_treatment_3.png'],
        ['장치치료', '맞춤 구강장치로 이갈이·악물기 부담을 줄입니다.', 'images/TMJ_treatment_4.png'],
        ['주사치료', '염증·조직 회복을 돕는 주사를 상태에 맞게 검토하며, 근육 긴장이 심하면 보톡스도 고려합니다.', 'images/TMJ_treatment_5.png']
      ],
      steps: [['01', '증상 기록', '통증·소리·개구량을 확인합니다.'], ['02', '원인 상담', '생활습관과 교합 상태를 살펴봅니다.'], ['03', '관리 계획', '행동조절·물리치료·장치 등을 안내합니다.'], ['04', '경과 확인', '증상 변화와 기능을 점검합니다.']],
      faqs: [['턱에서 소리만 나도 치료가 필요한가요?', '통증·개구 제한이 동반되는지 함께 확인해야 합니다.'], ['턱관절 장치를 착용하면 완치되나요?', '장치와 생활습관 개선을 함께 진행하는 것이 중요합니다.'], ['턱관절 장애는 왜 생기나요?', '이갈이·악물기·편측 저작·스트레스 등 여러 요인이 복합적으로 작용할 수 있습니다.']]
    },
    {
      id: 'pediatric',
      title: '소아치과',
      kicker: 'GENERAL CARE · PEDIATRIC',
      intro: '처음 치과가 무섭지 않도록, 아이 눈높이에 맞춰 예방·치료·습관 관리를 안내합니다.',
      showcase: {
        eyebrow: 'IAN DENTAL',
        lines: ['아이의 첫 치아 관리부터', '평생 건강한 치아를 위한 약속까지', '바른 방향으로 함께하는 진료', '이안치과가 함께합니다.'],
        image: ['images/pediatric.png', '소아치과'],
        items: [
          ['01', '영유아구강검진', ['구강건강관리교육', '우식위험도에 따른 개별정기검진관리']],
          ['02', '예방치료', ['불소도포', '홈메우기']],
          ['03', '치아우식치료', ['적합한 치료재료추천']],
          ['04', '신경치료', ['유치', '초기영구치']],
          ['05', '치아 공간관리', []],
          ['06', '과잉치 수술', []]
        ]
      },
      faqs: [['아이는 언제 처음 치과에 가야 하나요?', '첫 치아가 나온 뒤, 늦어도 첫돌 전후 첫 검진을 권장합니다.'], ['유치 충치도 치료해야 하나요?', '유치 충치는 진행이 빨라 조기 치료가 중요합니다.'], ['실란트는 어떤 치료인가요?', '어금니의 깊은 홈을 막아 충치 위험을 줄이는 예방치료입니다.']]
    },
    {
      id: 'whitening',
      title: '치아미백',
      kicker: 'GENERAL CARE · WHITENING',
      intro: '치아 색상과 변색 원인을 확인한 뒤 적합한 미백 방법을 안내합니다.',
      image: ['images/laminate_tryin.png', '치아미백'],
      forWhom: ['커피·홍차·와인으로 착색된 분', '예식·면접 전 톤업을 원하는 분', '홈미백과 병행을 원하는 분'],
      cardsTitle: '치아미백 유형',
      cardsEyebrow: 'WHITENING',
      cards: [
        ['전문가 미백', '치과에서 잇몸을 보호한 뒤 미백제를 적용해 톤을 밝힙니다.', 'images/whitening_1.png'],
        ['자가·홈미백', '맞춤 장치로 집에서 일정 기간 미백을 이어갈 수 있습니다.', 'images/whitening_2.png'],
        ['실활치 미백', '신경치료 후 내부 변색이 있는 치아에 대한 상담입니다.', 'images/실활치미백.png'],
        ['유지관리', '착색 습관·위생관리와 정기 점검으로 결과를 유지합니다.', 'images/미백유지관리.png']
      ],
      steps: [['01', '색상 확인', '치아와 잇몸 상태를 확인합니다.'], ['02', '변색 원인', '생활 습관과 치아 상태를 상담합니다.'], ['03', '미백 진행', '적합한 방법을 선택해 진행합니다.'], ['04', '유지 관리', '시림과 착색 예방을 안내합니다.']],
      faqs: [['치아미백은 누구나 받을 수 있나요?', '충치와 잇몸 상태를 먼저 확인한 뒤 진행 여부를 결정합니다.'], ['미백 후 시릴 수 있나요?', '일시적 시림이 있을 수 있으며 증상이 지속되면 상담이 필요합니다.'], ['크라운·레진도 미백이 되나요?', '보철물 색은 변하지 않아 미백 후 색 차이가 생기면 보철 교체를 검토할 수 있습니다.']]
    }
  ]
};

const navMenus = [
  ['치과소개', 'about.html', [['philosophy', '진료철학'], ['doctor', '의료진 소개'], ['space', '공간 및 장비'], ['location', '위치 진료안내']]],
  ['임플란트', 'implant.html', [['immediate', '발치즉시 임플란트'], ['navigation', '네비게이션 임플란트'], ['bone-graft', '뼈이식 임플란트'], ['full', '전체 임플란트'], ['revision', '임플란트 재수술']]],
  ['교정치료', 'orthodontics.html', [['general', '일반교정'], ['lingual', '설측교정'], ['clear', '투명교정'], ['partial', '부분교정'], ['impacted', '매복치교정']]],
  ['라미네이트', 'laminate.html', []],
  ['특수진료', 'special-care.html', [['impacted', '매복치교정'], ['gum-graft', '잇몸이식술'], ['replantation', '치아재식술'], ['apicoectomy', '치근단절제술']]],
  ['일반진료', 'general-care.html', [['cavity', '충치치료'], ['root-canal', '신경치료'], ['periodontal', '치주치료'], ['esthetic', '심미치료'], ['wisdom-tooth', '사랑니 발치'], ['tmj', '턱관절 치료'], ['pediatric', '소아치과'], ['whitening', '치아미백']]]
];

function currentPageKey() {
  const file = decodeURIComponent(window.location.pathname).replaceAll('\\', '/').split('/').pop() || '';
  if (file === 'general-care.html') return 'general';
  if (file === 'special-care.html') return 'special';
  if (file === 'orthodontics.html') return 'orthodontics';
  if (file === 'laminate.html') return 'laminate';
  if (file === 'implant.html') return 'implant';
  if (file === 'about.html') return 'about';
  if (file === 'cases.html') return 'cases';
  if (file === 'columns.html') return 'columns';
  return null;
}

function navGroup(label, file, children) {
  if (!children?.length) return `<a href="${file}">${label}</a>`;
  return `<div class="nav-group"><a class="nav-parent" href="${file}">${label}</a><div class="nav-dropdown">${children.map(([id, name]) => `<a href="${file}#${id}">${name}</a>`).join('')}</div></div>`;
}

function configureSecondaryNav() {
  const nav = $('.site-nav');
  if (!nav || nav.dataset.configured === 'true') return;
  nav.innerHTML = `${navMenus.map(([label, file, children]) => navGroup(label, file, children)).join('')}<a href="cases.html">치료증례</a><a href="columns.html">칼럼</a><a class="nav-call" href="index.html#visit">예약 안내</a>`;
  nav.dataset.configured = 'true';
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));
}

const clinicCaseRecord = {
  kicker: 'IAN DENTAL',
  casesTitle: '이안치과의 진료 기록',
  casesCopy: '치료의 결과뿐 아니라 진단과 설명의 과정까지 기록합니다.',
  cases: [['conservative', '보존치료', '치아를 살리기 위한 진단과 계획'], ['implant', '임플란트', '기능 회복을 위한 맞춤 계획'], ['ortho', '교정', '교합과 배열을 함께 고려한 치료']]
};

function richCaseSection(data) {
  return `<section class="section section-white rich-section"><div class="container"><div class="section-heading split"><div><p class="eyebrow warm">CLINICAL CASES · ${data.kicker}</p><h2>${data.casesTitle}</h2></div><p>${data.casesCopy}</p></div><div class="rich-case-grid">${data.cases.map((item, index) => `<article class="case-card" data-category="${item[0]}"><div class="case-image case-${String.fromCharCode(97 + index)}"><span>BEFORE</span><span>AFTER</span></div><div class="case-meta"><span>${item[1]}</span><strong>${item[2]}</strong><small>치료 기간: 실제 증례 자료 입력 필요</small></div></article>`).join('')}</div><div class="notice-box">※ 현재 사진과 치료 기간은 시안용입니다. 실제 게시 시 환자 동의, 비식별화, 치료 내용 검수를 완료한 자료로 교체합니다.</div></div></section>`;
}

function richProcessSection(data) {
  return `<section class="section detail-process rich-section"><div class="container"><div class="section-heading"><p class="eyebrow warm">TREATMENT FLOW</p><h2>진료 과정</h2></div><div class="process-grid rich-process-grid">${data.steps.map(step => `<div class="process-step"><span>${step[0]}</span><h3>${step[1]}</h3><p>${step[2]}</p></div>`).join('')}</div></div></section>`;
}

function richInfoSection() {
  return `<section class="section section-white rich-section"><div class="container rich-info-grid"><div><p class="eyebrow warm">DIAGNOSIS & NOTICE</p><h2>치료 전 꼭<br><em>확인해 주세요.</em></h2></div><div><table class="page-table"><tbody><tr><th>진료 기준</th><td>현재 상태와 검사 결과를 기준으로 상담</td></tr><tr><th>치료 기간</th><td>개인별 상태에 따라 달라짐</td></tr><tr><th>주의사항</th><td>정확한 내용은 의료진 대면 설명 필요</td></tr><tr><th>게시 정보</th><td>병원 검수 완료 후 최종 공개</td></tr></tbody></table></div></div></section>`;
}

function richFaqSection(data) {
  return `<section class="section section-cream rich-section"><div class="container"><div class="section-heading"><p class="eyebrow warm">FAQ</p><h2>자주 묻는 질문</h2></div><div class="faq-list">${data.faqs.map(item => `<details><summary>${item[0]}<span>+</span></summary><p>${item[1]}</p></details>`).join('')}</div></div></section>`;
}

function richVisitSection() {
  return `<section class="section section-dark rich-section rich-visit"><div class="container rich-visit-grid"><div><p class="eyebrow">VISIT IAN DENTAL</p><h2>진료 전 궁금한 점은<br><em>편하게 문의해 주세요.</em></h2><p>정확한 진단과 치료 계획은 내원 후 안내드립니다.</p></div><div class="rich-visit-info"><div><span>진료시간</span><strong>평일 AM 10:00 - PM 7:00<br>수요일 AM 10:00 - PM 9:00<br>목요일 휴무<br>토요일 AM 9:30 - PM 2:00</strong><small>점심시간 PM 1:00 - PM 2:00</small></div><div><span>오시는 길</span><strong>경기 광명시 하안로 112<br>신촌프라자 3층</strong><small>주차 안내는 병원 확인 후 추가합니다.</small></div><div><span>예약 안내</span><strong>전화 예약 · 온라인 예약</strong><small>전화번호와 예약 링크는 병원 제공 자료 확인 후 연결합니다.</small></div></div></div></section>`;
}

function philosophySectionMarkup(section, tone) {
  return `<section id="${section.id}" class="section ${tone} menu-section"><div class="container"><div class="section-heading"><p class="eyebrow warm">${section.kicker}</p><h2>${section.title}</h2></div><div class="philosophy-letter"><p class="philosophy-lead">${section.lead}</p><p>${section.leadCopy}</p>${section.blocks.map(([title, copy]) => `<div class="philosophy-block"><h3>${title}</h3><p>${copy}</p></div>`).join('')}<p>${section.closing}</p><p class="philosophy-thanks">${section.thanks}</p></div></div></section>`;
}

function locationSectionMarkup(section, tone) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(section.mapQuery)}&hl=ko&z=17&output=embed`;
  return `<section id="${section.id}" class="section ${tone} menu-section"><div class="container"><div class="section-heading"><p class="eyebrow warm">${section.kicker}</p><h2>${section.title}</h2></div><div class="location-guide"><div class="location-guide-col"><h3>오시는 길</h3><p class="location-address">${section.address}</p><div class="location-map"><iframe title="광명 이안치과 지도" src="${mapSrc}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><a class="location-transit-link" href="${section.transitHref}" target="_blank" rel="noopener noreferrer">버스·지하철 길찾기 확인 <span>↗</span></a></div><div class="location-guide-col"><h3>진료시간</h3><dl class="location-hours">${section.hours.map(([day, time]) => `<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}</dl><p class="location-lunch">${section.lunch}</p></div></div></div></section>`;
}

function spaceCarouselMarkup(slides) {
  return `<div class="space-carousel" data-space-carousel>
    <div class="space-carousel-viewport">
      <div class="space-carousel-track">${slides.map(([src, label], index) => `<figure class="space-carousel-slide${index === 0 ? ' is-active' : ''}" data-index="${index}"><img src="${src}" alt="${label}" width="1180" height="720" loading="${index === 0 ? 'eager' : 'lazy'}"><figcaption>${label}</figcaption></figure>`).join('')}</div>
    </div>
    <div class="space-carousel-controls">
      <button class="space-carousel-nav" type="button" data-carousel-prev aria-label="이전 공간">←</button>
      <div class="space-carousel-dots" role="tablist" aria-label="공간 사진">${slides.map(([, label], index) => `<button type="button" class="space-carousel-dot${index === 0 ? ' is-active' : ''}" data-carousel-dot="${index}" aria-label="${label}" aria-selected="${index === 0 ? 'true' : 'false'}"></button>`).join('')}</div>
      <button class="space-carousel-nav" type="button" data-carousel-next aria-label="다음 공간">→</button>
    </div>
  </div>`;
}

function bindSpaceCarousel() {
  $$('[data-space-carousel]').forEach(root => {
    if (root.dataset.bound === 'true') return;
    const slides = $$('.space-carousel-slide', root);
    const dots = $$('[data-carousel-dot]', root);
    const prev = $('[data-carousel-prev]', root);
    const next = $('[data-carousel-next]', root);
    if (!slides.length) return;
    let index = 0;
    let timer = null;

    const show = nextIndex => {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    };

    const restart = () => {
      clearInterval(timer);
      timer = setInterval(() => show(index + 1), 5000);
    };

    prev?.addEventListener('click', () => { show(index - 1); restart(); });
    next?.addEventListener('click', () => { show(index + 1); restart(); });
    dots.forEach(dot => dot.addEventListener('click', () => {
      show(Number(dot.dataset.carouselDot));
      restart();
    }));
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', restart);
    root.dataset.bound = 'true';
    restart();
  });
}

function menuSectionMarkup(section, index) {
  const tone = index % 2 === 0 ? 'section-white' : 'section-cream';
  if (section.id === 'philosophy') return philosophySectionMarkup(section, tone);
  if (section.id === 'location') return locationSectionMarkup(section, tone);
  const doctorProfile = section.id === 'doctor'
    ? `<div class="doctor-profile"><figure class="doctor-portrait"><img src="images/doctor.png" alt="광명 이안치과 대표원장" width="360" height="450" loading="lazy"></figure><div class="doctor-profile-copy"><p class="eyebrow warm">CHIEF DIRECTOR</p><h3>대표원장</h3><p>진단부터 치료 계획까지 직접 설명하며, 환자분이 안심하고 선택할 수 있도록 진료합니다.</p></div></div>`
    : '';
  const spaceCarousel = section.id === 'space' && section.slides ? spaceCarouselMarkup(section.slides) : '';
  const stepsTitle = section.stepsTitle ? `<h3 class="menu-section-subtitle">${section.stepsTitle}</h3>` : '';
  const detailsTitle = section.detailsTitle ? `<h3 class="menu-section-subtitle">${section.detailsTitle}</h3>` : '';
  const hasStepImages = section.steps?.some(step => step[3]);
  const processClass = hasStepImages
    ? 'menu-section-process menu-section-process-images'
    : 'process-grid rich-process-grid menu-section-process';
  const stepsMarkup = section.steps.map(step => {
    const label = step[3] ? `STEP ${step[0]}` : step[0];
    const copy = `<span>${label}</span><h3>${step[1]}</h3><p>${step[2]}</p>`;
    if (!step[3]) return `<div class="process-step">${copy}</div>`;
    return `<div class="process-step process-step-media"><figure class="process-step-figure"><img src="${step[3]}" alt="${step[1]}" width="640" height="480" loading="lazy" onerror="this.remove()"></figure><div class="process-step-copy">${copy}</div></div>`;
  }).join('');
  const headingMarkup = section.image
    ? `<div class="menu-section-hero"><div class="section-heading"><p class="eyebrow warm">${section.kicker}</p><h2>${section.title}</h2><p>${section.intro}</p></div><figure class="menu-section-hero-media"><img src="${section.image[0]}" alt="${section.image[1]}" width="720" height="540" loading="lazy" onerror="this.parentElement.remove()"></figure></div>`
    : `<div class="section-heading"><p class="eyebrow warm">${section.kicker}</p><h2>${section.title}</h2><p>${section.intro}</p></div>`;
  return `<section id="${section.id}" class="section ${tone} menu-section"><div class="container">${headingMarkup}${doctorProfile}${spaceCarousel}${stepsTitle}<div class="${processClass}">${stepsMarkup}</div>${detailsTitle}<div class="rich-detail-grid menu-section-details">${section.details.map((item, detailIndex) => `<article class="rich-detail-card"><span>0${detailIndex + 1}</span><h3>${item[0]}</h3><p>${item[1]}</p><small>${item[2]}</small></article>`).join('')}</div><div class="faq-list menu-section-faq">${section.faqs.map(item => `<details><summary>${item[0]}<span>+</span></summary><p>${item[1]}</p></details>`).join('')}</div></div></section>`;
}

function hubHeroMarkup(data, sections, options = {}) {
  const visual = data.image
    ? `<div class="detail-visual detail-visual-photo"><img src="${data.image[0]}" alt="${data.image[1]}" width="720" height="540" loading="eager"></div>`
    : `<div class="detail-visual"><strong>IAN<br>CARE</strong><span>MENU / DETAIL</span></div>`;
  const jump = options.hideJump
    ? ''
    : `<nav class="section-jump" aria-label="세부 메뉴">${sections.map(section => `<a href="#${section.id}">${section.title}</a>`).join('')}</nav>`;
  return `<section class="detail-hero section-dark"><div class="container detail-hero-grid"><div><p class="eyebrow">${data.kicker}</p><h1>${data.title}</h1><p>${data.intro}</p>${jump}</div>${visual}</div></section>`;
}

function serviceSubnavMarkup(sections, label) {
  return `<nav class="service-subnav" style="--subnav-cols:${sections.length}" aria-label="${label}">${sections.map(section => `<a href="#${section.id}">${section.title}</a>`).join('')}</nav>`;
}

function serviceTabShowcaseMarkup(showcase) {
  if (!showcase) return '';
  const lines = (showcase.lines || []).map((line, index) => {
    const cls = index < 2 ? 'service-tab-showcase-lead' : 'service-tab-showcase-sub';
    return `<p class="${cls}">${line}</p>`;
  }).join('');
  const media = showcase.image
    ? `<figure class="service-tab-showcase-media"><img src="${showcase.image[0]}" alt="${showcase.image[1]}" width="720" height="540" loading="lazy" onerror="this.parentElement.classList.add('is-empty');this.remove()"></figure>`
    : `<figure class="service-tab-showcase-media is-empty"></figure>`;
  const items = (showcase.items || []).map(([num, title, bullets]) => {
    const list = bullets?.length
      ? `<ul>${bullets.map(item => `<li>${item}</li>`).join('')}</ul>`
      : '';
    return `<article class="service-tab-showcase-item"><span>${num}</span><div><h4>${title}</h4>${list}</div></article>`;
  }).join('');
  return `<div class="service-tab-showcase"><div class="service-tab-showcase-left"><div class="service-tab-showcase-copy">${lines}</div>${media}</div><div class="service-tab-showcase-right"><p class="service-tab-showcase-eyebrow">${showcase.eyebrow || ''}</p><div class="service-tab-showcase-grid">${items}</div></div></div>`;
}

function serviceTabCardGridMarkup(title, eyebrow, cards) {
  if (!cards?.length) return '';
  const heading = title
    ? `<div class="service-tab-block-heading">${eyebrow ? `<p class="eyebrow warm">${eyebrow}</p>` : ''}<h3>${title}</h3></div>`
    : '';
  const items = cards.map(card => {
    const [cardTitle, desc, image] = card;
    const media = image
      ? `<div class="service-soft-card-media"><img src="${image}" alt="${cardTitle}" width="640" height="480" loading="lazy" onerror="this.parentElement.classList.add('is-empty');this.remove()"></div>`
      : `<div class="service-soft-card-media is-empty"></div>`;
    return `<article class="service-soft-card">${media}<div class="service-soft-card-copy"><h4>${cardTitle}</h4><p>${desc}</p></div></article>`;
  }).join('');
  const cols = Math.min(Math.max(cards.length, 1), 5);
  return `<div class="service-tab-block">${heading}<div class="service-card-grid" style="--card-cols:${cols}">${items}</div></div>`;
}

function serviceTabPanelMarkup(section, index, active) {
  const num = String(index + 1).padStart(2, '0');
  const media = section.image
    ? `<figure class="service-tab-media"><img src="${section.image[0]}" alt="${section.image[1]}" width="720" height="540" loading="${active ? 'eager' : 'lazy'}" onerror="this.remove()"></figure>`
    : `<figure class="service-tab-media"><div class="service-tab-visual-fallback"><strong>${section.kicker}</strong></div></figure>`;
  const faqs = section.faqs?.length
    ? `<div class="service-tab-faq"><h3>관련 FAQ</h3><div class="faq-list">${section.faqs.map(item => `<details><summary>${item[0]}<span>+</span></summary><p>${item[1]}</p></details>`).join('')}</div></div>`
    : '';

  if (section.showcase) {
    return `<div class="service-tab-panel${active ? ' is-active' : ''}" role="tabpanel" id="panel-${section.id}" aria-labelledby="tab-${section.id}"${active ? '' : ' hidden'}><div class="service-tab-intro"><div class="service-tab-copy"><span class="service-tab-index">${num}</span><h2>${section.title}</h2><p>${section.intro}</p></div></div>${serviceTabShowcaseMarkup(section.showcase)}${faqs ? `<div class="service-tab-lower service-tab-lower-faq">${faqs}</div>` : ''}</div>`;
  }

  const stages = serviceTabCardGridMarkup(section.stagesTitle, section.stagesEyebrow || 'PROCESS', section.stages);
  const cards = serviceTabCardGridMarkup(section.cardsTitle || section.detailsTitle, section.cardsEyebrow || 'TREATMENT', section.cards || section.details?.map(item => [item[0], item[1], item[3]]));
  const forWhom = section.forWhom?.length
    ? `<div class="service-tab-aside-block"><h3>이런 분께 권합니다</h3><ul class="service-tab-checklist">${section.forWhom.map(item => `<li>${item}</li>`).join('')}</ul></div>`
    : '';
  const steps = section.steps?.length
    ? `<div class="service-tab-aside-block"><h3>진료 과정</h3><ol class="service-tab-steps">${section.steps.map(step => `<li><span>${step[0]}</span><div><strong>${step[1]}</strong><p>${step[2]}</p></div></li>`).join('')}</ol></div>`
    : '';
  const aside = (forWhom || steps || faqs)
    ? `<div class="service-tab-lower">${forWhom || steps ? `<div class="service-tab-aside">${forWhom}${steps}</div>` : ''}${faqs}</div>`
    : '';
  return `<div class="service-tab-panel${active ? ' is-active' : ''}" role="tabpanel" id="panel-${section.id}" aria-labelledby="tab-${section.id}"${active ? '' : ' hidden'}><div class="service-tab-intro"><div class="service-tab-copy"><span class="service-tab-index">${num}</span><h2>${section.title}</h2><p>${section.intro}</p></div>${media}</div>${stages}${cards}${aside}</div>`;
}

function serviceTabsMarkup(sections, label) {
  const tabs = sections.map((section, index) => {
    const active = index === 0;
    return `<button type="button" class="service-tab${active ? ' is-active' : ''}" role="tab" id="tab-${section.id}" aria-controls="panel-${section.id}" aria-selected="${active ? 'true' : 'false'}" tabindex="${active ? '0' : '-1'}" data-tab="${section.id}">${section.title}</button>`;
  }).join('');
  const panels = sections.map((section, index) => serviceTabPanelMarkup(section, index, index === 0)).join('');
  return `<nav class="service-subnav service-subnav-tabs" style="--subnav-cols:${sections.length}" role="tablist" aria-label="${label}">${tabs}</nav><section class="section section-white service-tabs-section"><div class="container"><div class="service-tab-panels">${panels}</div></div></section>`;
}

function activateServiceTab(id, { updateHash = true, scroll = false } = {}) {
  const tabs = $$('.service-tab');
  const panels = $$('.service-tab-panel');
  if (!tabs.length) return false;
  const match = tabs.find(tab => tab.dataset.tab === id);
  if (!match) return false;
  const activeId = match.dataset.tab;
  tabs.forEach(tab => {
    const active = tab.dataset.tab === activeId;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
    tab.tabIndex = active ? 0 : -1;
  });
  panels.forEach(panel => {
    const active = panel.id === `panel-${activeId}`;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });
  if (updateHash) {
    const url = `${window.location.pathname}${window.location.search}#${activeId}`;
    history.replaceState(null, '', url);
  }
  if (scroll) {
    const tablist = $('.service-subnav-tabs');
    tablist?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return true;
}

function bindServiceTabs() {
  const tablist = $('.service-subnav-tabs');
  if (!tablist || tablist.dataset.bound === 'true') return;
  tablist.dataset.bound = 'true';
  const tabs = $$('.service-tab', tablist);
  tablist.addEventListener('click', event => {
    const tab = event.target.closest('[data-tab]');
    if (!tab) return;
    activateServiceTab(tab.dataset.tab, { scroll: true });
  });
  tablist.addEventListener('keydown', event => {
    const current = event.target.closest('[data-tab]');
    if (!current) return;
    const index = tabs.indexOf(current);
    if (index < 0) return;
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    tabs[next].focus();
    activateServiceTab(tabs[next].dataset.tab, { scroll: true });
  });
}

function scrollToHash() {
  const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  if (!id) return;
  if (activateServiceTab(id, { updateHash: false })) return;
  const target = document.getElementById(id);
  if (!target) return;
  requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}

function renderServicePage() {
  const key = currentPageKey();
  const data = pageData[key];
  const sections = sectionGroups[key];
  const main = $('.page-main');
  if (!data || !sections || !main || document.body.dataset.enhanced === 'true') return;
  document.title = `${data.title} | 광명 이안치과`;
  const caseMarkup = key === 'about' ? '' : richCaseSection(data);
  const processMarkup = (key === 'about' || key === 'general') ? '' : richProcessSection(data);
  const infoMarkup = key === 'general' ? '' : richInfoSection();
  const subnavPages = {
    implant: '임플란트 세부 메뉴',
    about: '치과소개 세부 메뉴',
    orthodontics: '교정치료 세부 메뉴'
  };
  const useSubnav = key in subnavPages;
  const useTabs = key === 'general';
  const subnavMarkup = useSubnav ? serviceSubnavMarkup(sections, subnavPages[key]) : '';
  const tabsMarkup = useTabs ? serviceTabsMarkup(sections, '일반진료 세부 메뉴') : '';
  const sectionsMarkup = useTabs ? '' : sections.map(menuSectionMarkup).join('');
  main.innerHTML = hubHeroMarkup(data, sections, { hideJump: useSubnav || useTabs }) + subnavMarkup + tabsMarkup + caseMarkup + processMarkup + sectionsMarkup + infoMarkup + richFaqSection(data) + richVisitSection();
  bindCaseFilters();
  bindSpaceCarousel();
  bindServiceTabs();
  document.body.dataset.enhanced = 'true';
  scrollToHash();
}

function renderCollectionPage() {
  const key = currentPageKey();
  const main = $('.page-main');
  if (!main || document.body.dataset.enhanced === 'true' || !['cases', 'columns'].includes(key)) return;
  if (key === 'cases') {
    document.title = '치료증례 | 광명 이안치과';
    main.insertAdjacentHTML('beforeend', `<section class="detail-hero section-dark"><div class="container detail-hero-grid"><div><p class="eyebrow">CASE RECORD</p><h1>치료증례</h1><p>치료 기간과 과정을 함께 기록합니다.</p></div><div class="detail-visual"><strong>IAN<br>CARE</strong><span>CASES</span></div></div></section>${richCaseSection(clinicCaseRecord)}<section class="section section-cream rich-section"><div class="container"><div class="section-heading"><p class="eyebrow warm">CASE RECORD</p><h2>치료 기간과<br><em>과정을 함께 기록합니다.</em></h2><p>실제 사례 게시 시 치료 시작일·종료일과 주요 치료 내용을 함께 제공합니다.</p></div><div class="case-period-grid"><article><span>CASE 01</span><h3>보존치료 증례</h3><p>치료 분야: 보존치료</p><p>시작일·종료일: 실제 자료 입력 필요</p></article><article><span>CASE 02</span><h3>잇몸·외과 증례</h3><p>치료 분야: 잇몸이식술</p><p>시작일·종료일: 실제 자료 입력 필요</p></article><article><span>CASE 03</span><h3>교정·임플란트 증례</h3><p>치료 분야: 교정·임플란트</p><p>시작일·종료일: 실제 자료 입력 필요</p></article></div><div class="notice-box">환자 식별정보가 노출되지 않도록 비식별화하고, 사진 사용 동의 및 병원 검수 완료 후 공개합니다.</div></div></section><section class="section section-white"><div class="container page-cta"><div><h2>내 치료도<br>상담해 보세요.</h2><p>증례는 참고용이며 정확한 진단은 내원 후 안내드립니다.</p></div><a class="button button-outline" href="index.html#visit">예약 문의 <span>↗</span></a></div></section>`);
    bindCaseFilters();
  } else {
    document.title = '칼럼 | 광명 이안치과';
    main.insertAdjacentHTML('beforeend', `<section class="detail-hero section-dark"><div class="container detail-hero-grid"><div><p class="eyebrow">COLUMN ARCHIVE</p><h1>칼럼</h1><p>분야별로 찾아보는 치과 정보입니다.</p></div><div class="detail-visual"><strong>IAN<br>CARE</strong><span>COLUMNS</span></div></div></section><section class="section section-white rich-section"><div class="container"><div class="section-heading"><p class="eyebrow warm">COLUMN ARCHIVE</p><h2>분야별로 찾아보는<br><em>치과 정보</em></h2></div><div class="column-category-row"><span>임플란트</span><span>교정</span><span>보존치료</span><span>잇몸·외과</span><span>치료 후 관리</span></div><div class="article-grid"><article><span>임플란트 · 2026.00.00</span><h3>임플란트 상담 전 확인할 치료 계획</h3><p>검진 결과에 따라 달라지는 치료 순서와 관리 포인트를 정리합니다.</p></article><article><span>보존치료 · 2026.00.00</span><h3>치아를 살릴 수 있는지 확인하는 방법</h3><p>발치 전 확인해야 할 치아와 잇몸의 상태를 설명합니다.</p></article><article><span>교정 · 2026.00.00</span><h3>매복치교정은 어떤 경우에 고려하나요?</h3><p>매복치 위치와 주변 치아의 관계를 기준으로 상담합니다.</p></article><article><span>치료 후 관리 · 2026.00.00</span><h3>치료 후 정기검진이 필요한 이유</h3><p>치료 결과를 오래 유지하기 위한 생활 관리와 검진 주기를 안내합니다.</p></article></div><div class="notice-box">칼럼의 작성일·본문·작성자 정보는 대표원장 검수 후 실제 콘텐츠로 교체합니다.</div></div></section><section class="section section-cream"><div class="container page-cta"><div><h2>궁금한 치과 정보가<br>있으신가요?</h2><p>상담 전 궁금한 내용을 남겨주세요.</p></div><a class="button button-outline" href="index.html#visit">문의하기 <span>↗</span></a></div></section>`);
  }
  main.insertAdjacentHTML('beforeend', richVisitSection());
  document.body.dataset.enhanced = 'true';
}

configureSecondaryNav();
renderServicePage();
renderCollectionPage();
window.addEventListener('hashchange', scrollToHash);
