<script>
  const cards = [
    {
      title: "Разрешённые продукты",
      desc: "Проверенный список с комментариями и порциями.",
      href: "/products",
      icon: "✅",
    },
    {
      title: "Меню на день",
      desc: "Готовые варианты для обострения и ремиссии.",
      href: "/menu",
      icon: "📅",
    },
    {
      title: "Рецепты",
      desc: "Простые блюда без лишнего жира и жарки.",
      href: "/recipes",
      icon: "🍲",
    },
  ];
</script>

<section class="relative">
  <div class="mx-auto max-w-6xl px-4 py-16">
    <div class="max-w-2xl">
      <h1
        class="text-4xl md:text-5xl font-semibold leading-tight tracking-tight"
      >
        Помощник питания при панкреатите
      </h1>
      <p class="mt-4 text-mute max-w-xl">
        Подберите безопасный рацион на каждый день: продукты, меню и рецепты — в
        одном месте.
      </p>
      <div class="mt-8 flex gap-3">
        <a
          href="/menu"
          class="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-white font-medium transition-all hover:bg-accent-hover hover:translate-y-[-1px]"
          >Начать подбор меню →</a
        >
        <a
          href="/products"
          class="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 font-medium hover:shadow-soft transition-shadow"
          >Список продуктов</a
        >
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-6 mt-14">
      {#each cards as c}
        <a
          href={c.href}
          class="group block rounded-xl border border-line bg-card p-6 hover:shadow-soft transition-all"
        >
          <div class="text-2xl">{c.icon}</div>
          <div class="mt-3 text-lg font-semibold">{c.title}</div>
          <div class="mt-2 text-mute">{c.desc}</div>
          <div
            class="mt-4 inline-flex items-center gap-2 text-accent group-hover:translate-x-0.5 transition-transform"
          >
            Перейти →
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>
