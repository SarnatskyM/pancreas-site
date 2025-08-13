<script lang="ts">
  import type { PageData } from "./$types";
  
  export let data: PageData;

  const r = data.recipe;
</script>

<article class="mx-auto max-w-3xl px-4 py-10">
  <a href="/recipes" class="text-accent">← Назад к рецептам</a>
  <h1 class="mt-3 text-3xl font-semibold">{r.title}</h1>
  <p class="mt-2 text-mute">
    {r.time} мин • {r.kcal} ккал • {r.phase === "flare"
      ? "обострение"
      : r.phase === "remission"
        ? "ремиссия"
        : "всегда"}
  </p>

  <div class="mt-6 h-56 rounded-xl border border-line bg-accent-soft"></div>

  <section class="mt-8 grid md:grid-cols-2 gap-6">
    <div>
      <h2 class="text-xl font-semibold">Ингредиенты</h2>
      <ul class="mt-3 list-disc pl-5 space-y-1">
        {#each r.ingredients as it}<li>{it}</li>{/each}
      </ul>
    </div>
    <div>
      <h2 class="text-xl font-semibold">Шаги</h2>
      <ol class="mt-3 list-decimal pl-5 space-y-2">
        {#each r.steps as s}<li>{s}</li>{/each}
      </ol>
    </div>
  </section>

  {#if r.note}
    <div
      class="mt-6 rounded-xl border border-line bg-card p-4 text-sm text-mute"
    >
      {r.note}
    </div>
  {/if}
</article>
