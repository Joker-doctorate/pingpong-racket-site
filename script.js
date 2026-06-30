const homeSlides = [
  {
    title: "世界赛场上的速度与旋转",
    text: "高水平赛事把底板支撑、胶皮抓球和运动员步法放在同一张桌上观察。看懂器材，比赛会更好看。",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/2012_Summer_Olympics_Men%27s_Team_Table_Tennis_Final_2.jpg",
    position: "center center"
  },
  {
    title: "强强对抗里的前三板",
    text: "发球、接发球和第一板上手，往往决定一分球的节奏。胶皮摩擦、底板反馈和落点控制都在这里体现。",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/88/Mondial_Ping_-_Men%27s_Doubles_-_Semifinals_-_34.jpg",
    position: "center center"
  },
  {
    title: "从第一支拍到进阶配置",
    text: "预算、手感、训练频率和技术阶段都会影响选择。合适的配置不只看贵不贵，更看是不是让你敢发力。",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Table_Tennis_racquet_and_ball_on_table_-_top_view.jpg",
    position: "center center"
  },
  {
    title: "弧圈、快攻与相持能力",
    text: "弧圈型选手重视持球和旋转，快攻型选手看重速度与直接感，相持能力则来自底板支撑和胶皮稳定性。",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Wang_Hao_OQ_2012.jpg",
    position: "center 18%"
  },
  {
    title: "职业选手的器材语言",
    text: "同样是反胶，两面配置也可能完全不同。正手常追求旋转上限，反手更看重速度、借力和连续衔接。",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/AG_23_Table_Tennis_39.jpg",
    position: "center center"
  },
  {
    title: "球拍护理决定手感寿命",
    text: "清洁、保护膜、避热避潮和正确换胶，会让底板与胶皮保持更稳定的训练状态。",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Table_tennis_sandwich_rubber.jpg",
    position: "center center"
  }
];

const blades = [
  {
    name: "Butterfly Viscaria",
    price: 1280,
    bounce: "高",
    material: "外置芳碳",
    fit: "弧圈结合快攻",
    desc: "经典外置 ALC 结构，出球干脆，支撑强，适合主动发力和中近台快速衔接。",
    image: "https://revspin.net/assets/table-tennis-images/blades/butterfly-viscaria.jpg"
  },
  {
    name: "DHS Hurricane Long 5 / 狂飚龙5",
    price: 1680,
    bounce: "较高",
    material: "内置芳碳",
    fit: "强旋转弧圈",
    desc: "内置纤维结构，持球更深，底劲充足，适合重视旋转、连续拉冲和发力质量的打法。",
    image: "https://revspin.net/assets/table-tennis-images/blades/dhs-hurricane-long-5.jpg"
  },
  {
    name: "Stiga Clipper Wood",
    price: 620,
    bounce: "中等",
    material: "纯木",
    fit: "快攻弧圈",
    desc: "七层纯木代表，手感扎实、反馈清楚，适合作为进阶纯木和稳定训练选择。",
    image: "https://revspin.net/assets/table-tennis-images/blades/stiga-clipper.jpg"
  },
  {
    name: "Yasaka Ma Lin Extra Offensive",
    price: 380,
    bounce: "中等",
    material: "纯木",
    fit: "控制型弧圈",
    desc: "五层纯木，手感清晰，容易上手，适合练基本功和需要稳定控制的球友。",
    image: "https://revspin.net/assets/table-tennis-images/blades/yasaka-ma-lin-extra-offensive.jpg"
  },
  {
    name: "Tibhar Samsonov Force Pro Black Edition",
    price: 980,
    bounce: "较高",
    material: "纯木",
    fit: "力量型进攻",
    desc: "七层纯木但支撑感强，适合喜欢厚实击球、连续压迫和中台对拉的打法。",
    image: "https://revspin.net/assets/table-tennis-images/blades/tibhar-samsonov-force-pro-black-edition.jpg"
  },
  {
    name: "Butterfly Zhang Jike ALC",
    price: 1350,
    bounce: "高",
    material: "外置芳碳",
    fit: "爆发式两面攻",
    desc: "外置 ALC 代表之一，速度直接，甜区大，适合正反手都具备主动进攻能力的球友。",
    image: "https://revspin.net/assets/table-tennis-images/blades/butterfly-zhang-jike-alc.jpg"
  },
  {
    name: "Butterfly Timo Boll ALC",
    price: 1280,
    bounce: "高",
    material: "外置芳碳",
    fit: "均衡进攻",
    desc: "速度、旋转和稳定性平衡，适合弧圈结合快攻，也适合想从纯木升级到纤维板的球友。",
    image: "https://revspin.net/assets/table-tennis-images/blades/butterfly-timo-boll-alc.jpg"
  },
  {
    name: "Stiga Offensive Classic",
    price: 330,
    bounce: "中等",
    material: "纯木",
    fit: "入门进攻",
    desc: "经典五层纯木，重量和手感亲和，适合打磨正反手动作和落点控制。",
    image: "https://revspin.net/assets/table-tennis-images/blades/stiga-offensive-classic.jpg"
  },
  {
    name: "Yasaka Sweden Extra",
    price: 320,
    bounce: "中等",
    material: "纯木",
    fit: "控制与旋转",
    desc: "控制感出色，形变柔和，适合练习拉球、摆短和台内小球。",
    image: "https://revspin.net/assets/table-tennis-images/blades/yasaka-sweden-extra.jpg"
  },
  {
    name: "Nittaku Acoustic",
    price: 980,
    bounce: "较高",
    material: "纯木",
    fit: "手感型弧圈",
    desc: "以清晰手感和稳定弧线著称，适合重视吃球、落点和连续性的弧圈打法。",
    image: "https://revspin.net/assets/table-tennis-images/blades/nittaku-acoustic.jpg"
  },
  {
    name: "Donic Waldner Senso Carbon",
    price: 560,
    bounce: "较高",
    material: "碳素",
    fit: "轻快进攻",
    desc: "碳素加持带来更快回弹，适合希望提升速度但又不想过度牺牲控制的进攻型打法。",
    image: "https://revspin.net/assets/table-tennis-images/blades/donic-waldner-senso-carbon.jpg"
  }
];

const rubbers = [
  {
    name: "DHS Hurricane 3 / 狂飚3",
    price: 230,
    bounce: "中等",
    friction: "极强",
    side: "正手",
    desc: "粘性强，旋转上限高，适合主动发力制造弧线和质量。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/dhs-hurricane-3.jpg"
  },
  {
    name: "Butterfly Dignics 05",
    price: 620,
    bounce: "高",
    friction: "很强",
    side: "正反手皆可",
    desc: "速度、咬球和弧线兼顾，适合高强度相持和进攻转换。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/butterfly-dignics-05.jpg"
  },
  {
    name: "Butterfly Tenergy 05",
    price: 540,
    bounce: "高",
    friction: "很强",
    side: "正反手皆可",
    desc: "经典涩套，弹性明显，拉冲稳定，适合追求速度和旋转平衡的球友。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/butterfly-tenergy-05.jpg"
  },
  {
    name: "Nittaku Fastarc G-1",
    price: 320,
    bounce: "较高",
    friction: "强",
    side: "反手",
    desc: "支撑稳定，容错好，反手拧拉、快撕和相持都比较均衡。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/nittaku-fastarc-g-1.jpg"
  },
  {
    name: "Yasaka Rakza 7",
    price: 260,
    bounce: "较高",
    friction: "强",
    side: "反手",
    desc: "手感亲和，弹性适中，适合作为反手进阶或双面均衡配置。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/yasaka-rakza-7.jpg"
  },
  {
    name: "DHS Hurricane 8 / 狂飚8",
    price: 260,
    bounce: "较高",
    friction: "极强",
    side: "正手",
    desc: "比传统狂飚更容易借力，保留粘性旋转，适合想要更省力正手的进攻球友。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/dhs-hurricane-8.jpg"
  },
  {
    name: "Tibhar Evolution MX-P",
    price: 360,
    bounce: "高",
    friction: "强",
    side: "正反手皆可",
    desc: "德套代表，出球速度快，力量释放直接，适合主动进攻和连续压迫。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/tibhar-evolution-mx-p.jpg"
  },
  {
    name: "XIOM Vega Pro",
    price: 260,
    bounce: "较高",
    friction: "强",
    side: "正反手皆可",
    desc: "性价比高，弧线稳定，适合从入门套胶升级到进攻套胶的阶段。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/xiom-vega-pro.jpg"
  },
  {
    name: "Butterfly Dignics 09C",
    price: 650,
    bounce: "较高",
    friction: "极强",
    side: "正反手皆可",
    desc: "粘性混合型高端套胶，兼顾摩擦、持球和反拉稳定性。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/butterfly-dignics-09c.jpg"
  },
  {
    name: "Donic Bluefire M1",
    price: 300,
    bounce: "高",
    friction: "强",
    side: "反手",
    desc: "弹性突出，速度感强，适合快撕、弹击和反手主动发力。",
    image: "https://revspin.net/assets/table-tennis-images/rubbers/donic-bluefire-m1.jpg"
  }
];

const players = [
  {
    name: "马龙",
    style: "右手横板，两面反胶，力量与旋转型正手主导。",
    blade: "DHS W968 / Hurricane Long 5 National（横板 FL）",
    forehand: "DHS Hurricane 3 National Blue Sponge（常见为黑色正手）",
    backhand: "DHS Hurricane 3 / Hurricane 系列反手配置，公开资料存在版本差异",
    note: "常见公开配置参考，职业版本和硬度会随阶段调整。"
  },
  {
    name: "樊振东",
    style: "右手横板，两面进攻，相持质量和反手能力突出。",
    blade: "Butterfly Fan Zhendong ALC（横板 FL）",
    forehand: "DHS Hurricane 3 National Blue Sponge",
    backhand: "Butterfly Dignics 09C",
    note: "公开资料近年常见配置，具体专业板和套胶批次可能不同。"
  },
  {
    name: "王楚钦",
    style: "左手横板，爆发力强，前三板和衔接速度快。",
    blade: "DHS Hurricane King / 王楚钦个人版 Q968（横板 FL）",
    forehand: "DHS Hurricane 3 National Blue Sponge",
    backhand: "DHS Hurricane 8",
    note: "TableTennis Reference 列为 Hurricane King + 正手蓝海绵狂飚3 + 反手狂飚8。"
  },
  {
    name: "孙颖莎",
    style: "右手横板，近台快速衔接，正反手转换紧凑。",
    blade: "DHS Hurricane Sun / S968（横板 FL）",
    forehand: "DHS Hurricane 3 National Blue Sponge",
    backhand: "DHS Hurricane 3 National Blue Sponge",
    note: "以 DHS Hurricane 系列为核心的公开配置参考。"
  },
  {
    name: "Timo Boll",
    style: "左手横板，欧洲弧圈代表，重视旋转、线路和连续性。",
    blade: "Butterfly Timo Boll ALC",
    forehand: "Butterfly Dignics 09C",
    backhand: "Butterfly Dignics 09C",
    note: "退役前后公开资料常见搭配为 Timo Boll ALC + Dignics 系列。"
  },
  {
    name: "张本智和",
    style: "右手横板，近台速度快，反手衔接和压迫性强。",
    blade: "Butterfly Harimoto Tomokazu Innerforce Super ALC",
    forehand: "Butterfly Dignics 05",
    backhand: "Butterfly Zyre 03",
    note: "TableTennis Reference 与近期资料均列出 Butterfly 体系配置。"
  },
  {
    name: "Hugo Calderano",
    style: "右手横板，力量型两面攻，中远台反拉能力强。",
    blade: "JOOLA HUGO CALDERANO SAL",
    forehand: "JOOLA Trinity Hugo Calderano Charge",
    backhand: "JOOLA Trinity Hugo Calderano Dynamic",
    note: "JOOLA 官方页面列出 Charged 正手与 Dynamic 反手。"
  },
  {
    name: "伊藤美诚",
    style: "右手横板，反手生胶/短颗粒快攻，前三板变化多。",
    blade: "Nittaku Mima Ito Carbon",
    forehand: "Nittaku Fastarc G-1",
    backhand: "Nittaku Moristo SP（短颗粒）",
    note: "公开器材资料常见配置，反手短颗粒是其打法标志。"
  }
];

const state = {
  home: 0,
  blade: 0,
  rubber: 0,
  filteredBlades: blades,
  filteredRubbers: rubbers,
  homeTimer: null
};

function init() {
  renderHome();
  renderPlayers();
  bindNavigation();
  bindCarouselButtons();
  bindFilters();
  startHomeAutoPlay();
  applyBladeFilters();
  applyRubberFilters();
}

function renderHome() {
  const carousel = document.querySelector("#homeCarousel");
  const dots = document.querySelector("#homeDots");
  carousel.innerHTML = homeSlides.map((slide, index) => `
    <article class="hero-slide" data-slide="${index}">
      <img class="hero-photo" src="${slide.image}" alt="${slide.title}" style="object-position: ${slide.position}" />
      <div class="hero-copy">
        <p class="eyebrow">Table Tennis</p>
        <h2>${slide.title}</h2>
        <p>${slide.text}</p>
      </div>
    </article>
  `).join("");
  dots.innerHTML = homeSlides.map((_, index) => `
    <button class="dot" type="button" data-home-dot="${index}" aria-label="第 ${index + 1} 张"></button>
  `).join("");
  dots.querySelectorAll("[data-home-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.home = Number(dot.dataset.homeDot);
      updateHomeCarousel();
      restartHomeAutoPlay();
    });
  });
  updateHomeCarousel();
}

function updateHomeCarousel() {
  document.querySelectorAll(".hero-slide").forEach((slide) => {
    const index = Number(slide.dataset.slide);
    const offset = index - state.home;
    slide.classList.toggle("active", index === state.home);
    slide.classList.toggle("before", offset < 0 || (state.home === 0 && index === homeSlides.length - 1));
    slide.classList.toggle("after", offset > 0 || (state.home === homeSlides.length - 1 && index === 0));
  });
  document.querySelectorAll("[data-home-dot]").forEach((dot) => {
    dot.classList.toggle("active", Number(dot.dataset.homeDot) === state.home);
  });
}

function startHomeAutoPlay() {
  stopHomeAutoPlay();
  state.homeTimer = window.setInterval(() => {
    state.home = wrap(state.home + 1, homeSlides.length);
    updateHomeCarousel();
  }, 4200);
}

function stopHomeAutoPlay() {
  if (state.homeTimer) {
    window.clearInterval(state.homeTimer);
    state.homeTimer = null;
  }
}

function restartHomeAutoPlay() {
  startHomeAutoPlay();
}

function bindNavigation() {
  document.querySelectorAll("[data-view-link]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.viewLink));
  });
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.viewLink === viewId));
  window.location.hash = viewId;
}

function bindCarouselButtons() {
  document.querySelectorAll("[data-carousel]").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.carousel;
      const dir = Number(button.dataset.dir);
      if (name === "home") {
        state.home = wrap(state.home + dir, homeSlides.length);
        updateHomeCarousel();
        restartHomeAutoPlay();
      }
      if (name === "blade") {
        state.blade = wrap(state.blade + dir, state.filteredBlades.length);
        renderProducts("blade", state.filteredBlades);
      }
      if (name === "rubber") {
        state.rubber = wrap(state.rubber + dir, state.filteredRubbers.length);
        renderProducts("rubber", state.filteredRubbers);
      }
    });
  });
}

function bindFilters() {
  ["bladePrice", "bladeBounce", "bladeMaterial"].forEach((id) => {
    document.querySelector(`#${id}`).addEventListener("input", applyBladeFilters);
  });
  ["rubberPrice", "rubberBounce", "rubberFriction", "rubberSide"].forEach((id) => {
    document.querySelector(`#${id}`).addEventListener("input", applyRubberFilters);
  });
}

function applyBladeFilters() {
  const price = Number(document.querySelector("#bladePrice").value);
  const bounce = document.querySelector("#bladeBounce").value;
  const material = document.querySelector("#bladeMaterial").value;
  document.querySelector("#bladePriceValue").textContent = `¥${price}`;
  state.filteredBlades = blades.filter((item) => {
    return item.price <= price
      && (bounce === "all" || item.bounce === bounce)
      && (material === "all" || item.material === material);
  });
  state.blade = 0;
  document.querySelector("#bladeCount").textContent = `筛选到 ${state.filteredBlades.length} 款底板`;
  renderProducts("blade", state.filteredBlades);
}

function applyRubberFilters() {
  const price = Number(document.querySelector("#rubberPrice").value);
  const bounce = document.querySelector("#rubberBounce").value;
  const friction = document.querySelector("#rubberFriction").value;
  const side = document.querySelector("#rubberSide").value;
  document.querySelector("#rubberPriceValue").textContent = `¥${price}`;
  state.filteredRubbers = rubbers.filter((item) => {
    return item.price <= price
      && (bounce === "all" || item.bounce === bounce)
      && (friction === "all" || item.friction === friction)
      && (side === "all" || item.side === side);
  });
  state.rubber = 0;
  document.querySelector("#rubberCount").textContent = `筛选到 ${state.filteredRubbers.length} 款胶皮`;
  renderProducts("rubber", state.filteredRubbers);
}

function renderProducts(type, items) {
  const carousel = document.querySelector(`#${type}Carousel`);
  if (items.length === 0) {
    carousel.innerHTML = `<div class="empty-state">没有符合条件的内容，可以放宽价格或属性筛选。</div>`;
    return;
  }
  const activeIndex = state[type];
  carousel.innerHTML = items.map((item, index) => {
    const tags = type === "blade"
      ? [`弹力：${item.bounce}`, `材质：${item.material}`, item.fit]
      : [`弹力：${item.bounce}`, `摩擦力：${item.friction}`, item.side];
    return `
      <article class="product-card ${type === "rubber" ? "rubber-card" : ""} ${index === activeIndex ? "active" : ""}">
        <div class="product-visual">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="product-body">
          <p class="eyebrow">${type === "blade" ? "Blade" : "Rubber"}</p>
          <h2>${item.name}</h2>
          <span class="price">参考价 ¥${item.price}</span>
          <p>${item.desc}</p>
          <div class="tags">${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        </div>
      </article>
    `;
  }).join("");
}

function renderPlayers() {
  document.querySelector("#playerGrid").innerHTML = players.map((player) => `
    <article class="player-card">
      <strong>${player.name}</strong>
      <p>${player.style}</p>
      <dl class="setup-list">
        <div><dt>底板</dt><dd>${player.blade}</dd></div>
        <div><dt>正手</dt><dd>${player.forehand}</dd></div>
        <div><dt>反手</dt><dd>${player.backhand}</dd></div>
      </dl>
      <p class="setup-line">${player.note}</p>
    </article>
  `).join("");
}

function wrap(index, length) {
  if (length <= 0) return 0;
  return (index + length) % length;
}

const hashView = window.location.hash.replace("#", "");
if (hashView && document.querySelector(`#${hashView}`)) {
  document.addEventListener("DOMContentLoaded", () => {
    init();
    showView(hashView);
  });
} else {
  document.addEventListener("DOMContentLoaded", init);
}
