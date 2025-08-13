<script lang="ts">
  import type { Category } from "$lib/types";
  import { products } from "$lib/data/products";
  import TrafficLight from "$lib/ui/TrafficLight.svelte";

  let query = "";
  let cat: Category | "all" = "all";
  let phase: "both" | "flare" | "remission" | "all" = "all";

  const dict: Record<Category, string> = {
    allowed: "✅ Разрешено",
    limited: "⚠️ Ограничено",
    forbidden: "❌ Запрещено",
  };

  $: list = products
    .filter((p) => (cat === "all" ? true : p.cat === cat))
    .filter((p) =>
      phase === "all"
        ? true
        : (p.phase ?? "both") === phase ||
          (p.phase === "both" && phase !== "all")
    )
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  $: counts = {
    total: products.length,
    allowed: products.filter((p) => p.cat === "allowed").length,
    limited: products.filter((p) => p.cat === "limited").length,
    forbidden: products.filter((p) => p.cat === "forbidden").length,
  };
</script>

<div class="mx-auto max-w-6xl px-4 py-10">
  <h2 class="text-2xl font-semibold">Список продуктов</h2>

  <div class="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
    <input
      bind:value={query}
      placeholder="Поиск по названию…"
      class="w-full md:w-80 rounded-xl border border-line bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-accent/30"
    />

    <div class="flex gap-2">
      <select
        bind:value={cat}
        class="rounded-xl border border-line bg-card px-3 py-3"
      >
        <option value="all">Все категории</option>
        <option value="allowed">✅ Разрешено</option>
        <option value="limited">⚠️ Ограничено</option>
        <option value="forbidden">❌ Запрещено</option>
      </select>

      <select
        bind:value={phase}
        class="rounded-xl border border-line bg-card px-3 py-3"
      >
        <option value="all">Все фазы</option>
        <option value="flare">Обострение</option>
        <option value="remission">Ремиссия</option>
        <option value="both">Подходит всегда</option>
      </select>
    </div>
  </div>

  <div class="mt-3 text-sm text-mute">
    Всего: {counts.total} • ✅ {counts.allowed} • ⚠️ {counts.limited} • ❌ {counts.forbidden}
  </div>

  <div class="mt-6 grid gap-3">
    {#each list as i}
       <div class="rounded-xl border border-line bg-card p-4 animatebump">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="font-medium">{i.name}</div>
            {#if i.note}<div class="text-sm text-mute mt-1">{i.note}</div>{/if}
          </div>

          <TrafficLight cat={i.cat} />
        </div>

        {#if i.phase && i.phase !== "both"}
          <div class="mt-2 text-xs text-mute">
            Фаза: {i.phase === "flare" ? "обострение" : "ремиссия"}
          </div>
        {/if}
      </div>
    {/each}
  </div>

  {#if list.length === 0}
    <div class="mt-10 text-mute">
      Ничего не найдено. Попробуйте изменить фильтры.
    </div>
  {/if}
</div>
