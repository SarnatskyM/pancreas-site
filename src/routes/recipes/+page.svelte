<script>
  const recipes = [
    { title: "Паровая котлета из курицы", time: "25 мин", kcal: 180 },
    { title: "Овощной суп-пюре", time: "30 мин", kcal: 160 },
    { title: "Творожная запеканка", time: "35 мин", kcal: 220 }
  ];
</script>

<div class="mx-auto max-w-6xl px-4 py-10">
  <h2 class="text-2xl font-semibold">Рецепты</h2>
  <div class="mt-6 grid md:grid-cols-3 gap-6">
    {#each recipes as r}
      <article class="rounded-xl border border-line bg-card p-6 hover:shadow-soft transition-shadow">
        <div class="h-36 rounded-lg bg-accent-soft border border-line"></div>
        <h3 class="mt-4 font-semibold">{r.title}</h3>
        <p class="mt-1 text-sm text-mute">{r.time} • {r.kcal} ккал</p>
        <a href="#" class="mt-4 inline-flex text-accent">Открыть →</a>
      </article>
    {/each}
  </div>
</div>
