const nav = [
  { href: "#story", label: "이야기" },
  { href: "#process", label: "만드는 과정" },
  { href: "#products", label: "상품" },
  { href: "#howto", label: "맛있게 먹기" },
  { href: "#faq", label: "자주 묻는 질문" },
];

const features = [
  {
    title: "구룡포 해풍 건조",
    desc: "영하의  밤과 영상의 낮이 반복되는 12월 구룡포. 사흘 밤낮 얼었다 녹기를 거듭하며 쫀득한 식감이 완성됩니다.",
    icon: "🌬️",
  },
  {
    title: "그날 잡은 원물만",
    desc: "구룡포 위판장에서 당일 들어온 꽁치와 청어만 씁니다. 기름이 제대로 오른 씨알 굵은 것으로 고릅니다.",
    icon: "🐟",
  },
  {
    title: "손질까지 끝내서",
    desc: "껍질과 뼈를 손으로 하나하나 발라 보냅니다. 받으시면 바로 썰어 상에 올리기만 하세요.",
    icon: "🔪",
  },
];

const steps = [
  { no: "01", title: "선별", desc: "새벽 위판장에서 기름진 꽁치·청어를 고릅니다." },
  { no: "02", title: "손질", desc: "배를 갈라 내장을 빼고 바닷물로 깨끗이 씻습니다." },
  { no: "03", title: "해풍 건조", desc: "덕장에 걸어 3~4일, 얼고 녹기를 반복합니다." },
  { no: "04", title: "포장·발송", desc: "껍질을 벗겨 진공 포장 후 아이스박스로 보냅니다." },
];

const products = [
  {
    name: "꽁치 과메기 반손질",
    unit: "20미 (약 500g)",
    price: "29,000",
    note: "과메기가 처음이라면",
    items: ["손질 꽁치 과메기 20미", "초장 1팩"],
    best: false,
  },
  {
    name: "꽁치 과메기 야채세트",
    unit: "20미 + 야채 2~3인분",
    price: "39,000",
    note: "가장 많이 찾는 구성",
    items: ["손질 꽁치 과메기 20미", "배추·쪽파·마늘·고추", "김·미역·초장"],
    best: true,
  },
  {
    name: "청어 과메기 야채세트",
    unit: "10미 + 야채 2~3인분",
    price: "45,000",
    note: "옛 방식 그대로, 더 진한 맛",
    items: ["손질 청어 과메기 10미", "배추·쪽파·마늘·고추", "김·미역·초장"],
    best: false,
  },
];

const howto = [
  "배추 한 장을 손바닥에 펼칩니다.",
  "김, 미역을 차례로 올립니다.",
  "과메기 한 점을 초장에 푹 찍어 얹습니다.",
  "쪽파·마늘·고추를 곁들여 한입에 싸 먹습니다.",
];

const reviews = [
  {
    text: "비린내 걱정했는데 하나도 없어요. 쫀득하고 고소해서 아이들도 잘 먹네요.",
    who: "서울 · 김○○ 님",
  },
  {
    text: "야채까지 다 들어 있어서 박스만 열면 바로 한 상이 차려집니다. 매년 겨울 주문해요.",
    who: "대전 · 박○○ 님",
  },
  {
    text: "청어 과메기는 처음 먹어봤는데 꽁치보다 진하고 기름져요. 술안주로 최고입니다.",
    who: "부산 · 이○○ 님",
  },
];

const faqs = [
  {
    q: "언제 받아볼 수 있나요?",
    a: "평일 오후 2시 이전 주문은 당일 발송되어 다음 날 도착합니다. 금요일 오후·주말 주문은 월요일에 발송합니다.",
  },
  {
    q: "보관은 어떻게 하나요?",
    a: "받으신 즉시 냉장 보관하시고 3일 안에 드시는 것이 가장 맛있습니다. 오래 두실 경우 냉동 보관 후 냉장 해동해 주세요.",
  },
  {
    q: "비린 맛이 나지 않을까요?",
    a: "당일 원물만 사용하고 해풍에 충분히 말려 비린 맛이 적습니다. 김·미역과 초장을 곁들이면 더 깔끔하게 즐길 수 있습니다.",
  },
  {
    q: "판매 기간이 따로 있나요?",
    a: "과메기는 찬바람이 부는 11월 말부터 이듬해 2월까지만 만듭니다. 기간 외에는 주문이 마감됩니다.",
  },
];

function Fish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 160" className={className} aria-hidden="true">
      <line x1="20" y1="0" x2="20" y2="14" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M20 14 C32 30 32 110 22 140 L28 158 L20 150 L12 158 L18 140 C8 110 8 30 20 14 Z"
        fill="url(#g)"
      />
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0" stopColor="#7a3f1d" />
          <stop offset="0.5" stopColor="#c8743a" />
          <stop offset="1" stopColor="#7a3f1d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 bg-sea/90 text-cream backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="font-serif text-xl font-black tracking-tight">
            바닷바람 <span className="text-amber-soft">과메기</span>
          </a>
          <nav className="hidden gap-7 text-sm text-cream/80 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-amber-soft">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#products"
            className="rounded-full bg-amber px-4 py-2 text-sm font-bold text-white hover:bg-amber/90"
          >
            주문하기
          </a>
        </div>
      </header>

      <main>
        {/* 히어로 */}
        <section className="relative overflow-hidden bg-sea text-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
            <div>
              <p className="mb-5 inline-block rounded-full border border-amber-soft/40 px-3 py-1 text-xs tracking-widest text-amber-soft">
                2026 겨울 한정 · 포항 구룡포 산지 직송
              </p>
              <h1 className="font-serif text-4xl font-black leading-tight md:text-6xl">
                찬 바람이 불면,
                <br />
                <span className="text-amber-soft">과메기</span>가 익어갑니다
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-cream/75">
                구룡포 바닷바람에 사흘 밤낮을 얼고 녹으며 쫀득하게 말린 겨울 별미.
                손질부터 야채 구성까지 끝내, 박스를 열면 바로 한 상입니다.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#products"
                  className="rounded-full bg-amber px-7 py-3.5 font-bold text-white shadow-lg shadow-amber/30 hover:bg-amber/90"
                >
                  지금 주문하기
                </a>
                <a
                  href="#story"
                  className="rounded-full border border-cream/30 px-7 py-3.5 font-medium hover:bg-cream/10"
                >
                  더 알아보기
                </a>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-8">
                {[
                  ["3일", "해풍 건조"],
                  ["당일", "손질·발송"],
                  ["4.9★", "구매 만족도"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="font-serif text-2xl font-black text-amber-soft">{v}</dt>
                    <dd className="mt-1 text-sm text-cream/60">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 덕장 일러스트 */}
            <div className="relative mx-auto h-80 w-full max-w-sm md:h-[26rem]">
              <div className="absolute inset-x-0 top-6 h-1.5 rounded-full bg-[#5b4632]" />
              <div className="absolute inset-x-6 top-7 flex justify-between text-cream/40">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="sway" style={{ animationDelay: `${i * 0.4}s` }}>
                    <Fish className="h-44 w-9 md:h-56 md:w-11" />
                  </div>
                ))}
              </div>
              <svg
                viewBox="0 0 400 80"
                className="absolute bottom-0 left-0 w-full text-sea-2"
                aria-hidden="true"
              >
                <path
                  d="M0 40 Q50 20 100 40 T200 40 T300 40 T400 40 V80 H0 Z"
                  fill="currentColor"
                />
                <path
                  d="M0 55 Q50 35 100 55 T200 55 T300 55 T400 55 V80 H0 Z"
                  fill="#1f3a52"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* 이야기 / 특징 */}
        <section id="story" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest text-amber">OUR STORY</p>
            <h2 className="mt-3 font-serif text-3xl font-black leading-snug md:text-4xl">
              바람과 시간, 그리고 사람의 손이
              <br />
              만드는 맛
            </h2>
            <p className="mt-5 leading-8 text-foreground/70">
              과메기는 기계로 서두를 수 없는 음식입니다. 구룡포 바닷가 덕장에서
              3대째 겨울마다 과메기를 말려온 저희는, 바람이 허락하는 만큼만
              만들고 손이 닿는 만큼만 보냅니다.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-sand bg-white p-8 shadow-sm"
              >
                <div className="text-4xl" aria-hidden="true">{f.icon}</div>
                <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
                <p className="mt-3 leading-7 text-foreground/70">{f.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 과정 */}
        <section id="process" className="scroll-mt-20 bg-sand/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-bold tracking-widest text-amber">PROCESS</p>
            <h2 className="mt-3 font-serif text-3xl font-black md:text-4xl">
              덕장에서 식탁까지
            </h2>
            <ol className="mt-14 grid gap-8 md:grid-cols-4">
              {steps.map((s) => (
                <li key={s.no} className="relative border-t-2 border-amber pt-6">
                  <span className="font-serif text-4xl font-black text-amber/30">{s.no}</span>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 leading-7 text-foreground/70">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 상품 */}
        <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
          <div className="text-center">
            <p className="text-sm font-bold tracking-widest text-amber">PRODUCTS</p>
            <h2 className="mt-3 font-serif text-3xl font-black md:text-4xl">
              올겨울, 어떤 과메기로 할까요?
            </h2>
            <p className="mt-4 text-foreground/60">전 상품 무료배송 · 오후 2시 이전 주문 당일 발송</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.name}
                className={`relative flex flex-col rounded-2xl p-8 ${
                  p.best
                    ? "bg-sea text-cream shadow-xl md:-translate-y-3"
                    : "border border-sand bg-white"
                }`}
              >
                {p.best && (
                  <span className="absolute -top-3 left-8 rounded-full bg-amber px-3 py-1 text-xs font-bold text-white">
                    BEST
                  </span>
                )}
                <p className={`text-sm ${p.best ? "text-amber-soft" : "text-amber"}`}>{p.note}</p>
                <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
                <p className={`mt-1 text-sm ${p.best ? "text-cream/60" : "text-foreground/50"}`}>
                  {p.unit}
                </p>
                <p className="mt-6 font-serif text-4xl font-black">
                  {p.price}
                  <span className="ml-1 font-sans text-base font-medium">원</span>
                </p>
                <ul className={`mt-6 flex-1 space-y-2 text-sm ${p.best ? "text-cream/80" : "text-foreground/70"}`}>
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-amber">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
                <a
                  href="#order"
                  className={`mt-8 rounded-full py-3 text-center font-bold ${
                    p.best
                      ? "bg-amber text-white hover:bg-amber/90"
                      : "border border-foreground/20 hover:bg-foreground/5"
                  }`}
                >
                  주문하기
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 먹는 법 */}
        <section id="howto" className="scroll-mt-20 bg-sea py-24 text-cream">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-bold tracking-widest text-amber-soft">HOW TO EAT</p>
              <h2 className="mt-3 font-serif text-3xl font-black md:text-4xl">
                과메기, 이렇게 싸 드세요
              </h2>
              <p className="mt-5 leading-8 text-cream/70">
                구룡포 사람들이 먹는 방법 그대로. 고소한 과메기와 아삭한 야채,
                바다 내음 김과 미역이 한입에 어우러집니다.
              </p>
            </div>
            <ol className="space-y-4">
              {howto.map((h, i) => (
                <li
                  key={h}
                  className="flex items-center gap-5 rounded-xl bg-sea-2 px-6 py-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber font-bold">
                    {i + 1}
                  </span>
                  <span className="text-cream/90">{h}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 후기 */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <p className="text-sm font-bold tracking-widest text-amber">REVIEWS</p>
          <h2 className="mt-3 font-serif text-3xl font-black md:text-4xl">
            매년 겨울, 다시 찾아주십니다
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.who} className="rounded-2xl bg-white p-8 shadow-sm">
                <div className="text-amber" aria-label="별점 5점">★★★★★</div>
                <blockquote className="mt-4 leading-7 text-foreground/80">“{r.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-foreground/50">{r.who}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-sand/60 py-24">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-center font-serif text-3xl font-black md:text-4xl">
              자주 묻는 질문
            </h2>
            <div className="mt-12 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl bg-white px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
                    {f.q}
                    <span className="text-xl text-amber transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-7 text-foreground/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="order" className="scroll-mt-20 px-5 py-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-amber px-8 py-16 text-center text-white md:px-16">
            <h2 className="font-serif text-3xl font-black md:text-4xl">
              이번 겨울, 구룡포의 바람을 식탁으로
            </h2>
            <p className="mt-4 text-white/85">
              과메기는 2월까지만 만듭니다. 바람이 좋은 지금이 가장 맛있을 때예요.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="tel:000-0000-0000"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-amber hover:bg-cream"
              >
                📞 전화 주문
              </a>
              <a
                href="#products"
                className="rounded-full border border-white/60 px-7 py-3.5 font-bold hover:bg-white/10"
              >
                상품 다시 보기
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-sea py-12 text-sm text-cream/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:justify-between">
          <div>
            <p className="font-serif text-lg font-black text-cream">
              바닷바람 <span className="text-amber-soft">과메기</span>
            </p>
            <p className="mt-2">경상북도 포항시 남구 구룡포읍 (예시 주소)</p>
          </div>
          <p className="md:self-end">© 2026 바닷바람 과메기. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
