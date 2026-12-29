(() => {
  "use strict";

  const { brand, packages, terms, services, steps, faq, tiers, membership } = window.TOUR;
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };
  const icon = id => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS(svg.namespaceURI, "use");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#" + id);
    svg.append(use);
    return svg;
  };
  const pad = n => String(n).padStart(2, "0");
  const duration = p => p.nights + "박 " + (p.nights + 1) + "일";
  const intro = p => p.city + "  ·  " + duration(p);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const preview = brand.preview ? "이 페이지는 시안이며 실제 예약은 받지 않습니다." : "";

  // HTTPS 배포 시에는 jQuery로 접힘 효과를 적용합니다. 로컬 파일과 통신 실패 시에도 즉시 열립니다.
  if (location.protocol === "https:" && !window.jQuery) {
    const script = el("script");
    script.src = "https://code.jquery.com/jquery-3.7.1.min.js";
    script.integrity = "sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=";
    script.crossOrigin = "anonymous";
    document.head.append(script);
  }
  function reveal(element, open) {
    if (window.jQuery && !reduced.matches) {
      window.jQuery(element).stop(true, true)[open ? "slideDown" : "slideUp"](200);
    } else {
      element.style.display = open ? "" : "none";
    }
  }

  const paymentRule = membership.amount.replace("{brand}", brand.name);
  const membershipFAQ = [
    ["회원 등급은 어떻게 정해지나요?", membership.basis + " " + membership.visits],
    ["누적 결제금액은 어떻게 계산하나요?", paymentRule]
  ];

  // 브랜딩 및 내비게이션
  document.title = brand.name + " | " + brand.subtitle;
  one('link[rel="icon"]').href = brand.logo;
  all(".brand").forEach(link => {
    const mark = el("img");
    mark.src = brand.logo;
    mark.alt = "";
    link.append(mark);
    if (brand.showName) link.append(brand.name);
    else link.classList.add("full-logo");
    link.setAttribute("aria-label", brand.name + " 홈");
  });
  one("#footer-info").textContent = brand.subtitle + "  ·  성인 전용  " + (brand.preview ? " ·  테스트 페이지" : "");
  one(".closing-photo").src = packages[packages.length - 1].hero;
  one(".disclaimer").textContent = preview;

  const menu = one("#menu");
  const header = one("#header");
  function toggleMenu(open) {
    header.classList.toggle("expanded", open);
    menu.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }
  menu.addEventListener("click", () => toggleMenu(!header.classList.contains("expanded")));
  document.addEventListener("click", e => {
    if (header.classList.contains("expanded") && !menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && header.classList.contains("expanded")) {
      toggleMenu(false);
      menu.focus();
    }
  });
  const setHeader = () => header.classList.toggle("scrolled", window.scrollY > 35);
  window.addEventListener("scroll", setHeader, { passive: true });
  setHeader();

  // 대표 상품 슬라이드. 사용자가 직접 넘길 때만 바뀝니다.
  let active = 0;
  const hero = one(".hero");
  const heroPhotos = packages.map((p, i) => {
    const img = el("img");
    img.src = p.hero;
    img.alt = "";
    img.fetchPriority = i ? "low" : "high";
    img.style.setProperty("--focus", p.focus || "65%");
    if (p.mobileHeight) img.style.setProperty("--mobile-height", p.mobileHeight);
    one(".hero-images").append(img);
    return img;
  });
  one("#total").textContent = pad(packages.length);
  one(".controls").hidden = packages.length < 2;
  one("#compare-btn").hidden = packages.length < 2;
  function selectSlide(index) {
    const direction = Math.sign(index - active);
    active = (index + packages.length) % packages.length;
    const p = packages[active];
    heroPhotos.forEach((img, i) => img.classList.toggle("active", i === active));
    one("#show-photos span").textContent = "사진 " + p.gallery.length + "장";
    one("#show-photos").setAttribute("aria-label", p.name + " 사진 " + p.gallery.length + "장 보기");
    if (direction && !reduced.matches) {
      const photo = heroPhotos[active];
      photo.getAnimations().forEach(animation => animation.cancel());
      photo.animate([{transform: "translateX(" + (4 * direction) + "%) scale(1.09)", opacity: .15}, {transform:"none", opacity: 1}], {duration: 540, easing:"ease-out"});
    }
    one("h1 span").textContent = p.title[0];
    one("h1 em").textContent = p.title[1];
    one("#slide-text p").textContent = p.headline;
    one("#location span").textContent = p.cityEn;
    one("#location").setAttribute("aria-label", p.name + " 상세 보기");
    one("#current").textContent = pad(active + 1);
    one(".track").style.setProperty("--progress", (active + 1) / packages.length);
    if (!reduced.matches && one("#slide-text").animate) {
      one("#slide-text").animate([{opacity: 0.25, transform: "translateY(9px)"}, {opacity: 1, transform: "none"}], {duration: 450, easing: "ease-out"});
    }
  }
  one("#prev").onclick = () => selectSlide(active - 1);
  one("#next").onclick = () => selectSlide(active + 1);
  one("#location").onclick = () => showDetail(packages[active]);
  one("#show-photos").onclick = () => openPhotos(packages[active]);

  // 데스크톱 드래그, 터치 스와이프, 키보드를 같은 동작에 연결합니다.
  function navigation(area, move) {
    let start = null;
    let blockClick = false;
    area.addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    });
    area.addEventListener("pointerdown", e => {
      blockClick = false;
      if (!e.isPrimary || e.button !== 0 || e.target.closest(".thumbs")) return;
      start = {x:e.clientX, y:e.clientY, id:e.pointerId};
    });
    area.addEventListener("pointermove", e => {
      if (!start || start.id !== e.pointerId) return;
      const dx = Math.abs(e.clientX - start.x);
      const dy = Math.abs(e.clientY - start.y);
      if (dx > 12 && dx > dy && !area.hasPointerCapture(e.pointerId)) area.setPointerCapture(e.pointerId);
    });
    area.addEventListener("pointercancel", () => { start = null; });
    area.addEventListener("pointerup", e => {
      if (!start || start.id !== e.pointerId) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 38 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
        blockClick = true;
        move(dx < 0 ? 1 : -1);
      }
    });
    area.addEventListener("click", e => {
      if (blockClick && e.detail) {
        blockClick = false;
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);
  }
  navigation(hero, delta => selectSlide(active + delta));
  selectSlide(0);

  // 카드, 상세, 확대 화면에서 상품별 사진 위치를 공유합니다.
  const positions = new Map();
  const viewer = one("#viewer");
  const currentPhoto = p => positions.get(p.id) || 0;
  function changePhoto(p, step) {
    const size = p.gallery.length;
    const next = (currentPhoto(p) + step + size) % size;
    if (next === currentPhoto(p)) return;
    positions.set(p.id, next);
    all(".gallery").forEach(group => {
      if (group.dataset.tour === p.id) group.renderPhoto(Math.sign(step));
    });
  }
  function galleryButton(name, symbol, label, click) {
    const button = el("button", name);
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.append(icon(symbol));
    button.onclick = click;
    return button;
  }
  function makeGallery(p, view) {
    const group = el("div", "gallery gallery-" + view);
    group.dataset.tour = p.id;
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", p.name + " 사진");
    const frame = el("div", "frame");
    const stage = el("div", "stage");
    const caption = el("span", "photo-caption");
    const counter = el("span", "photo-count");
    const thumbs = el("div", "thumbs");
    const size = p.gallery.length;
    let image;
    caption.setAttribute("aria-live", "polite");
    group.append(frame);
    frame.append(stage);
    if (view !== "full") {
      frame.append(galleryButton("zoom", "expand", p.name + " 사진 크게 보기", () => openPhotos(p)));
    }
    if (size > 1) {
      frame.append(
        galleryButton("photo-prev", "chevron", p.city + " 이전 사진", () => changePhoto(p, -1)),
        galleryButton("photo-next", "chevron", p.city + " 다음 사진", () => changePhoto(p, 1))
      );
      if (view !== "card") {
        p.gallery.forEach((photo, i) => {
          const button = el("button", "thumb");
          button.type = "button";
          button.setAttribute("aria-label", (i + 1) + "번 사진 " + photo.caption);
          const img = el("img");
          img.src = photo.src;
          img.alt = "";
          img.style.objectPosition = photo.focus || "50%";
          button.append(img);
          button.onclick = () => changePhoto(p, i - currentPhoto(p));
          thumbs.append(button);
        });
        group.append(thumbs);
      }
    }
    frame.append(caption, counter);
    group.renderPhoto = direction => {
      const idx = currentPhoto(p);
      const photo = p.gallery[idx];
      const previous = image;
      image = el("img", "scene");
      image.alt = p.city + " " + photo.caption;
      image.draggable = false;
      image.style.objectPosition = photo.focus || "50%";
      if (view === "card" && !previous) image.loading = "lazy";
      image.src = photo.src;
      stage.replaceChildren(image);
      if (previous && !reduced.matches) {
        const incoming = image;
        stage.prepend(previous);
        const motion = {duration:340, easing:"cubic-bezier(.25,.75,.28,1)"};
        previous.animate([{transform:"translateX(0)"},{transform:"translateX(" + (-100 * direction) + "%)"}], motion);
        const animation = incoming.animate([{transform:"translateX(" + (direction * 100) + "%)"},{transform:"translateX(0)"}], motion);
        animation.onfinish = () => previous.remove();
      }
      caption.textContent = photo.caption;
      counter.textContent = pad(idx + 1) + " / " + pad(size);
      [...thumbs.children].forEach((button, i) => {
        button.setAttribute("aria-pressed", idx === i);
        if (idx === i && group.isConnected) thumbs.scrollLeft = button.offsetLeft - (thumbs.clientWidth - button.offsetWidth) / 2;
      });
    };
    group.renderPhoto(0);
    if (view !== "full") navigation(group, delta => changePhoto(p, delta));
    return group;
  }

  function openPhotos(p) {
    one("#viewer-title").textContent = p.name;
    one(".viewer-body").replaceChildren(makeGallery(p, "full"));
    viewer.dataset.tour = p.id;
    viewer.showModal();
  }
  navigation(viewer, delta => changePhoto(packages.find(p => p.id === viewer.dataset.tour), delta));
  one(".circle", viewer).onclick = () => viewer.close();
  one("#photo-detail").onclick = () => {
    const tour = packages.find(p => p.id === viewer.dataset.tour);
    viewer.close();
    if (!modal.open) showDetail(tour);
    one(".offer-head", modal)?.scrollIntoView({block: "center", behavior: reduced.matches ? "instant" : "smooth"});
  };
  viewer.addEventListener("close", () => one(".viewer-body").replaceChildren());
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

  // 카드
  packages.forEach(p => {
    const card = one("#package-template").content.cloneNode(true);
    const gallery = makeGallery(p, "card");
    one(".card", card).prepend(gallery);
    const badge = el("span", "badge");
    one(".frame", gallery).append(badge);
    if (p.logo) {
      const logo = el("img");
      logo.src = p.logo;
      logo.alt = p.label || "";
      badge.append(logo);
    } else {
      badge.textContent = p.label;
      badge.hidden = !p.label;
    }
    one(".meta", card).textContent = intro(p);
    one(".card-title", card).textContent = p.name;
    one(".amenities", card).textContent = p.highlights;
    one(".card-footer span", card).textContent = "등급별 구성 보기";
    one(".card-link", card).onclick = () => showDetail(p);
    one("#cards").append(card);
  });

  // 공개 구성만 비교합니다. 도시와 등급 선택은 서로 독립적이며 계정 권한에 영향을 주지 않습니다.
  const club = one("#membership");
  const tierList = one(".tier-list", club);
  const cityList = one(".club-cities", club);
  let currentPackage = packages[0];
  let currentTier = tiers[0];
  const features = [
    ["숙소", "stay", "bed"],
    ["전용 차량", "ride", "car"],
    ["클럽 테이블", "table", "lounge"],
    ["다이닝", "dining", "dinner"]
  ];
  function featureList(p, tier) {
    const list = el("dl", "specs");
    const values = p.options[tier.id];
    for (const [label, key, symbol] of features) {
      const term = el("dt");
      term.append(icon(symbol), label);
      list.append(term, el("dd", "", values[key]));
    }
    if (terms.guide) {
      const guide = el("dt");
      guide.append(icon("pin"), "공통 서비스");
      list.append(guide, el("dd", "", terms.guide));
    }
    const service = el("dt");
    service.append(icon("check"), "등급별 서비스");
    list.append(service, el("dd", "", tier.service));
    return list;
  }
  function markActive(group, value) {
    for (const btn of group.children) btn.setAttribute("aria-pressed", btn.value === value.id);
  }
  function setupSwitch(group, items, label, handler, { showVisits = false } = {}) {
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", label);
    items.forEach(item => {
      const btn = el("button", "", item.city || item.name);
      btn.type = "button";
      btn.value = item.id;
      if (showVisits && item.visits) btn.append(el("small", "visits", item.visits));
      btn.onclick = () => {
        if (btn.getAttribute("aria-pressed") !== "true") handler(item);
      };
      group.append(btn);
    });
  }
  function selectOffer(p, tier) {
    currentPackage = p;
    currentTier = tier;
    if (!cityList) return;
    const changed = club.dataset.tone !== tier.id;
    club.dataset.tone = tier.id;
    markActive(tierList, tier);
    markActive(cityList, p);
    one(".pass-tier").textContent = tier.name;
    const pass = one(".club-pass");
    if (changed && !reduced.matches && pass.animate) {
      pass.animate([{opacity:.6,translate:"0 7px"},{opacity:1,translate:"0 0"}], {duration:260,easing:"ease-out"});
    }
    one("#tier-info").replaceChildren(featureList(p, tier));
    one("#club-contact span").textContent = p.city + " " + tier.name + " 문의";
  }
  if (cityList) {
    one(".pass-brand img").src = brand.logo;
    if (brand.showName) one(".pass-brand span").textContent = brand.name;
    const watermark = one(".pass-mark");
    if (watermark) watermark.src = brand.logo;
    one(".club-intro").append(el("p", "club-basis", membership.basis));
    one(".club-policy p").replaceChildren(paymentRule, el("br"), membership.visits);
    setupSwitch(tierList, tiers, "멤버십 등급 선택", tier => selectOffer(currentPackage, tier), { showVisits: true });
    setupSwitch(cityList, packages, "멤버십 도시 선택", p => selectOffer(p, currentTier));
    one("#club-contact").onclick = () => showInquiry(currentPackage, currentTier);
    one("#tier-compare").onclick = () => showComparison("tiers");
    selectOffer(currentPackage, currentTier);
  }

  // 서비스와 FAQ 공통 아코디언
  function accordion(container, items, onSelect) {
    const group = items.map(([title, description], i) => {
      const item = el("div", "row");
      const button = el("button", "row-title");
      const text = el("p", "row-content", description);
      text.id = container.id + "-" + i;
      text.style.display = "none";
      button.type = "button";
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", text.id);
      if (onSelect) button.append(el("span", "row-no", pad(i + 1)));
      button.append(title, icon(onSelect ? "diagonal" : "plus"));
      item.append(button, text);
      container.append(item);
      button.onclick = () => {
        const current = item.classList.contains("selected");
        if (current && onSelect) return;
        group.forEach(({item: row, button: trigger, text: body}) => {
          const chosen = !current && row === item;
          if (chosen === row.classList.contains("selected")) return;
          row.classList.toggle("selected", chosen);
          trigger.setAttribute("aria-expanded", chosen);
          reveal(body, chosen);
        });
        if (onSelect) onSelect(i);
      };
      return {item, button, text};
    });
    if (onSelect && group.length) group[0].button.click();
  }
  accordion(one("#service-list"), services.map(s => [s.title, s.text]), i => {
    const photo = one("#service-image");
    photo.src = services[i].image;
    photo.alt = services[i].title;
    one(".photo-legend").textContent = services[i].en;
    if (!reduced.matches && photo.animate) photo.animate([{opacity: 0.4}, {opacity: 1}], 400);
  });
  accordion(one("#questions"), [...membershipFAQ, ...faq]);
  steps.forEach(([title, text], i) => {
    const li = el("li");
    li.append(el("span", "", pad(i + 1)), el("h3", "", title), el("p", "", text));
    one("#steps").append(li);
  });

  // 비교 · 일정 · 문의. 모달 하나를 재사용하고 닫으면 원래 버튼으로 돌아갑니다.
  const modal = one("#modal");
  const body = one("#modal-body");
  function openModal(view, content) {
    modal.className = view;
    body.replaceChildren(content);
    if (!modal.open) modal.showModal();
    one("#modal-title", modal).focus({preventScroll:true});
    modal.scrollTop = 0;
  }
  function titleBlock(kicker, title) {
    const part = document.createDocumentFragment();
    const h2 = el("h2", "", title);
    h2.id = "modal-title";
    h2.tabIndex = -1;
    part.append(el("div", "eyebrow", kicker), h2);
    return part;
  }
  function action(label, handle, variant = "gold") {
    const btn = el("button", "button " + variant, label);
    btn.type = "button";
    btn.append(icon("arrow"));
    btn.onclick = handle;
    return btn;
  }
  one(".close", modal).onclick = () => modal.close();
  modal.addEventListener("click", e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  function showDetail(p, fromTable = false) {
    const content = document.createDocumentFragment();
    const gallery = makeGallery(p, "detail");
    const panel = el("div", "detail-copy");
    if (p.logo) {
      const logo = el("img", "product-logo");
      logo.src = p.logo;
      logo.alt = p.label || "";
      panel.append(logo);
    }
    panel.append(titleBlock(intro(p), p.name), el("p", "lead", p.summary));
    const tabHead = el("div", "offer-head");
    const compare = el("button", "compare");
    compare.type = "button";
    compare.append(icon("compare"), "등급 비교");
    compare.onclick = () => showComparison("tiers");
    tabHead.append(el("h3", "", "등급별 구성"), compare);
    const tabs = el("div", "tier-list");
    const info = el("div", "offer-info");
    info.setAttribute("aria-live", "polite");
    const note = el("p", "member-note");
    note.append(icon("lock"), "자세한 일정과 회원 혜택은 상담 시 안내해 드립니다.");
    panel.append(tabHead, tabs, info, note, el("p", "muted", terms.notice + " " + terms.excludes));
    if (preview) panel.append(el("p", "muted", preview));
    const actions = el("div", "actions");
    if (fromTable) actions.append(action("비교표", () => showComparison(fromTable), "back"));
    const contact = action("", () => showInquiry(p, currentTier));
    actions.append(contact);
    const renderOffer = tier => {
      selectOffer(p, tier);
      markActive(tabs, tier);
      info.replaceChildren(featureList(p, tier));
      contact.replaceChildren(tier.name + " 일정 문의", icon("arrow"));
    };
    setupSwitch(tabs, tiers, p.city + " 등급 선택", renderOffer);
    renderOffer(currentTier);
    content.append(gallery, panel, actions);
    openModal("detail", content);
  }

  // 등급 비교는 도시를 고정하고, 도시 비교는 등급을 고정합니다.
  function showComparison(mode) {
    const byTier = mode === "tiers";
    const content = titleBlock("Compare", byTier ? "등급별 구성 비교" : "도시별 패키지 비교");
    const switcher = el("div", byTier ? "club-cities" : "tier-list");
    const scroll = el("div", "table-wrap");
    const table = el("table");
    const render = () => {
      const fixed = byTier ? currentPackage : currentTier;
      markActive(switcher, fixed);
      const columns = byTier
        ? tiers.map(tier => ({ p: fixed, tier, title: tier.name }))
        : packages.map(p => ({ p, tier: fixed, title: p.city }));
      table.replaceChildren();
      table.setAttribute("aria-label", byTier ? fixed.city + " 등급별 구성" : fixed.name + " 도시별 구성");
      if (columns.length > 3) table.style.minWidth = (columns.length + 1) * 128 + "px";
      const head = table.createTHead().insertRow();
      head.append(el("th", "", byTier ? "등급" : "도시"));
      columns.forEach(({title, tier}) => {
        const th = el("th", "", title);
        if (byTier) th.append(el("small", "visits", tier.visits));
        th.scope = "col";
        head.append(th);
      });
      const tbody = table.createTBody();
      function row(name, makeCell) {
        const tr = tbody.insertRow();
        const th = el("th", "", name);
        th.scope = "row";
        tr.append(th);
        columns.forEach(col => tr.insertCell().append(makeCell(col)));
      }
      if (!byTier) row("기간", ({p}) => duration(p));
      features.forEach(([label, key]) => {
        row(label, ({p, tier}) => p.options[tier.id][key]);
      });
      row("등급별 서비스", ({tier}) => tier.service);
      row("상품", ({p, tier}) => {
        const link = action("상세", () => {
          selectOffer(p, tier);
          showDetail(p, mode);
        }, "plain");
        link.setAttribute("aria-label", p.city + " " + tier.name + " 상세 보기");
        return link;
      });
    };
    setupSwitch(switcher, byTier ? packages : tiers, byTier ? "비교할 도시 선택" : "비교할 등급 선택", item => {
      if (byTier) selectOffer(item, currentTier);
      else selectOffer(currentPackage, item);
      render();
    }, { showVisits: !byTier });
    render();
    scroll.append(table);
    const toggle = action(byTier ? "도시별로 비교하기" : "등급별로 비교하기",
      () => showComparison(byTier ? "cities" : "tiers"), "plain");
    content.append(switcher, scroll);
    if (terms.guide) content.append(el("p", "guide-note", "전 등급 공통 · " + terms.guide));
    content.append(toggle, el("p", "muted", terms.notice));
    if (preview) content.append(el("p", "muted", preview));
    openModal("comparison", content);
  }
  one("#compare-btn").onclick = () => showComparison("cities");

  // 상담 문구는 기기 안에서만 만듭니다. 수집, 저장 또는 자동 전송하지 않습니다.
  function showInquiry(p, tier) {
    const content = one("#inquiry-template").content.cloneNode(true);
    const form = one("form", content);
    const {tour, level, people, start, memo} = form.elements;
    const chat = /^https:\/\//i.test(brand.chatUrl);
    one(".form-note", content).textContent = chat
      ? "작성한 내용을 복사해 상담 채널에 붙여 넣어 주세요."
      : "문의 내용을 작성해 복사할 수 있습니다. 테스트 페이지에서는 담당자에게 전송되지 않습니다.";
    tour.add(new Option("상담 후 결정", ""));
    packages.forEach(p => tour.add(new Option(p.name + " · " + duration(p), p.id)));
    tour.value = p?.id || "";
    if (level) {
      level.add(new Option("등급 상담 필요", ""));
      tiers.forEach(t => level.add(new Option(t.name + " · " + t.visits, t.id)));
      level.value = tier?.id || "";
    }
    for (let count = 1; count <= 10; count++) people.add(new Option(count + "명"));
    people.add(new Option("11명 이상"));
    people.value = "4명";
    const now = new Date();
    start.min = [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join("-");
    const fallback = one(".copy-fallback", form);
    const status = one(".status", form);
    form.addEventListener("input", () => {
      fallback.hidden = true;
      status.textContent = "";
    });
    form.onsubmit = async e => {
      e.preventDefault();
      const destination = packages.find(item => item.id === tour.value);
      const requested = tiers.find(t => t.id === level?.value);
      const text = [
        "안녕하세요. " + (destination?.name || "베트남 여행") + " 문의드립니다.",
        "인원은 " + people.value + "이고, " + (start.value ? start.value + " 출발 예정입니다." : "출발일은 아직 정하지 않았습니다."),
        requested ? requested.name + " 등급으로 가능한 일정을 안내해 주세요." : "등급별로 어떤 차이가 있는지 궁금합니다.",
        memo.value.trim()
      ].filter(Boolean).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = "문의 내용을 복사했습니다. " + (chat ? "상담 채널에 붙여 넣어 주세요." : "자동 전송되지 않습니다.");
        fallback.hidden = true;
      } catch {
        fallback.hidden = false;
        fallback.value = text;
        fallback.focus();
        fallback.select();
        status.textContent = "아래 내용을 선택해 복사해 주세요.";
      }
    };
    if (chat) {
      const link = el("a", "button outline", "상담 채널 열기");
      link.href = brand.chatUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(icon("diagonal"));
      content.append(link);
    }
    openModal("inquiry", content);
  }
  all("[data-inquiry]").forEach(btn => btn.onclick = () => showInquiry());
})();
