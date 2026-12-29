(() => {
  "use strict";

  const { brand, packages, terms, services, steps, faq, tiers = [] } = window.TOUR;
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
  const tierOf = p => tiers.find(t => t.id === p.minTier);
  const tierLabel = p => {
    const tier = tierOf(p);
    if (!tier) return "등급 문의";
    return tier.name + (tier === tiers.at(-1) ? " 전용" : " 이상");
  };
  const price = p => p.price == null ? "개별 견적" : p.price.toLocaleString("ko-KR") + "원~";
  const intro = p => p.city + "  ·  " + duration(p);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const preview = brand.preview ? "테스트용 예시 상품입니다. 실제 예약과 결제는 진행되지 않습니다." : "";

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
  one("#pricing-note").textContent = [terms.basis, preview].filter(Boolean).join("  |  ");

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
    one(".member-gate", modal)?.scrollIntoView({block: "center", behavior: reduced.matches ? "instant" : "smooth"});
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
    const tag = el("span", "tier-tag");
    tag.append(icon("lock"), tierLabel(p));
    one(".meta", card).append(tag);
    one(".card-title", card).textContent = p.name;
    one(".amenities", card).textContent = p.stay + " · " + p.nightlife;
    one(".price", card).textContent = price(p);
    one(".card-link", card).onclick = () => showDetail(p);
    one("#cards").append(card);
  });

  // 등급 선택은 공개 안내만 바꿉니다. 회원용 일정표와 개별 혜택은 배포 파일에 포함하지 않습니다.
  const club = one("#membership");
  const tierButtons = [];
  function showTier(tier) {
    if (!club || !tier) return;
    club.dataset.tone = tier.id;
    tierButtons.forEach((btn, i) => btn.setAttribute("aria-pressed", tiers[i] === tier));
    one(".pass-tier").textContent = tier.name;
    const pass = one(".club-pass");
    if (!reduced.matches && pass.animate) {
      pass.animate([{opacity:.6,translate:"0 7px"},{opacity:1,translate:"0 0"}], {duration:260,easing:"ease-out"});
    }
    const list = el("ul");
    tier.benefits.forEach(line => {
      const item = el("li");
      item.append(icon("check"), line);
      list.append(item);
    });
    const links = el("div", "club-links");
    links.append(el("span", "", "이용 패키지"));
    const included = tiers.slice(0, tiers.indexOf(tier) + 1);
    included.forEach(level => {
      packages.filter(p => tierOf(p) === level).forEach(p => {
        const link = action(p.city, () => showDetail(p), "plain");
        link.setAttribute("aria-label", p.name + " 상품 안내");
        link.replaceChildren(p.city, icon("diagonal"));
        links.append(link);
      });
    });
    one("#tier-info").replaceChildren(el("h3", "", tier.headline), list, links);
    one("#club-contact span").textContent = tier.name + " 멤버십 문의";
    one("#club-contact").onclick = () => showInquiry("", tier);
  }
  if (club && tiers.length) {
    one(".pass-brand img").src = brand.logo;
    if (brand.showName) one(".pass-brand span").textContent = brand.name;
    // 멤버십 카드에 가는 타원 선을 겹쳐 새깁니다.
    const ns = "http://www.w3.org/2000/svg";
    const engraving = document.createElementNS(ns, "svg");
    engraving.setAttribute("viewBox", "-200 -200 400 400");
    engraving.setAttribute("class", "pass-engraving");
    engraving.setAttribute("fill", "none");
    engraving.setAttribute("stroke", "currentColor");
    engraving.setAttribute("stroke-width", ".65");
    for (let i = 0; i < 60; i++) {
      const ring = document.createElementNS(ns, "ellipse");
      ring.setAttribute("rx", 191);
      ring.setAttribute("ry", 79);
      ring.setAttribute("transform", "rotate(" + (i * 3) + ")");
      engraving.append(ring);
    }
    one(".club-pass").append(engraving);
    tiers.forEach(tier => {
      const btn = el("button", "", tier.name);
      btn.type = "button";
      btn.setAttribute("aria-controls", "tier-info");
      btn.onclick = () => showTier(tier);
      tierButtons.push(btn);
      one(".tier-list").append(btn);
    });
    showTier(tiers[0]);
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
  accordion(one("#questions"), faq);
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
  const inclusions = [["숙박", "stay"], ["나이트라이프", "nightlife"], ["이동", "ride"], ["다이닝", "extra"]];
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
    const fee = el("div", "fee");
    fee.append(el("strong", "", price(p)), el("span", "", terms.basis));
    panel.append(fee, el("h3", "", "포함 서비스"));
    const list = el("ul", "include");
    inclusions.forEach(([,key]) => {
      const item = el("li");
      item.append(icon("check"), p[key]);
      list.append(item);
    });
    const gate = el("div", "member-gate");
    const level = tierOf(p);
    const gateTitle = el("strong");
    gateTitle.append(icon("lock"), "이용 등급 · " + tierLabel(p));
    gate.append(gateTitle, el("p", "muted", "일자별 상세 일정과 회원 전용 혜택은 등급 확인 후 개별 안내합니다."));
    if (club && level) {
      gate.append(action(level.name + " 등급 알아보기", () => {
        modal.close();
        showTier(level);
        tierButtons[tiers.indexOf(level)].focus({preventScroll:true});
        club.scrollIntoView({block:"start"});
      }, "plain"));
    }
    panel.append(list, gate);
    panel.append(el("h3", "", "별도 비용"), el("p", "muted", terms.excludes + " " + terms.notice));
    if (preview) panel.append(el("p", "muted", preview));
    const actions = el("div", "actions");
    if (fromTable) actions.append(action("비교표", showComparison, "back"));
    actions.append(action("이 패키지 문의하기", () => showInquiry(p.id)));
    content.append(gallery, panel, actions);
    openModal("detail", content);
  }
  function showComparison() {
    const content = titleBlock("Compare", "패키지 비교");
    const scroll = el("div", "table-wrap");
    const table = el("table");
    if (packages.length > 3) table.style.minWidth = (packages.length + 1) * 128 + "px";
    table.setAttribute("aria-label", "상품별 일정 및 포함 서비스 비교");
    const head = table.createTHead().insertRow();
    head.append(el("th", "", "도시"));
    packages.forEach(p => head.append(el("th", "", p.city)));
    const tbody = table.createTBody();
    const fields = [["회원 등급", tierLabel], ["기간", duration], ...inclusions, ["1인 예상가", price]];
    fields.forEach(([name, key]) => {
      const tr = tbody.insertRow();
      tr.append(el("th", "", name === "나이트라이프" ? "파티" : name));
      packages.forEach(p => { tr.insertCell().textContent = typeof key === "function" ? key(p) : p[key]; });
    });
    const links = tbody.insertRow();
    links.append(el("th", "", "상품"));
    packages.forEach(p => {
      const link = action("상세", () => showDetail(p, true), "plain");
      link.setAttribute("aria-label", p.name + " 상세 보기");
      links.insertCell().append(link);
    });
    scroll.append(table);
    content.append(scroll, el("p", "muted", terms.basis + ". " + terms.excludes));
    if (preview) content.append(el("p", "muted", preview));
    openModal("comparison", content);
  }
  one("#compare-btn").onclick = showComparison;

  // 상담 문구는 기기 안에서만 만듭니다. 수집, 저장 또는 자동 전송하지 않습니다.
  function showInquiry(id, tier) {
    const content = one("#inquiry-template").content.cloneNode(true);
    const form = one("form", content);
    const {tour, people, start, memo} = form.elements;
    const chat = /^https:\/\//i.test(brand.chatUrl);
    one(".form-note", content).textContent = chat
      ? "문의를 복사한 후 상담 채널에 붙여 넣어 주세요. 이곳에서 자동 전송되지는 않습니다."
      : "상담용 문구를 만들어 복사할 수 있습니다. 실제 전송이나 예약은 이루어지지 않습니다.";
    tour.add(new Option("맞춤 일정 상담", ""));
    packages.forEach(p => tour.add(new Option(p.name + " · " + duration(p), p.id)));
    tiers.forEach(t => tour.add(new Option(t.name + " 멤버십", "club-" + t.id)));
    tour.value = tier ? "club-" + tier.id : id || "";
    const heading = one("#modal-title", content);
    const syncInquiry = () => {
      const member = tiers.find(t => "club-" + t.id === tour.value);
      heading.textContent = member ? "멤버십 문의" : "1:1 상담 문의";
      one(".fields", form).hidden = !!member;
      start.disabled = people.disabled = !!member;
      memo.placeholder = member ? "가입 조건이나 등급별 혜택 등 궁금한 점을 적어 주세요." : "예) 침실 3개, 늦은 밤 공항 픽업 희망";
    };
    tour.onchange = syncInquiry;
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
      const selected = packages.find(p => p.id === tour.value);
      const isClub = one(".fields", form).hidden;
      const text = [
        "[" + brand.name + "] " + tour.selectedOptions[0].text + " 문의드립니다.",
        isClub ? "가입 조건과 이용 가능한 패키지, 회원 혜택을 알고 싶습니다." : "",
        selected ? tierLabel(selected) + " 상품의 상세 일정과 회원 혜택 안내를 부탁드립니다." : "",
        isClub ? "" : "출발일 " + (start.value || "미정"),
        isClub ? "" : "인원 " + people.value, memo.value.trim()
      ].filter(Boolean).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = "문의 문구를 복사했습니다. " + (chat ? "상담 채널에 붙여 넣어 주세요." : "자동 전송되지 않습니다.");
        fallback.hidden = true;
      } catch {
        fallback.hidden = false;
        fallback.value = text;
        fallback.focus();
        fallback.select();
        status.textContent = "아래 문구를 선택해 직접 복사해 주세요.";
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
    syncInquiry();
    openModal("inquiry", content);
  }
  all("[data-inquiry]").forEach(btn => btn.onclick = () => showInquiry());
})();
