<script lang="ts">
  import { recipes } from "$lib/data/recipes";
  import type { PageData } from "./$types";
  import { page } from "$app/stores";
  import { goto } from "$app/navigation";

  export let data: PageData;

  let q = data.q;
  let pageIndex = Math.max(1, data.page);
  let pageSize = [6, 9, 12].includes(data.size) ? data.size : 9;
  let tag = data.tag;
  let phase: "all" | "flare" | "remission" | "both" = (
    ["all", "flare", "remission", "both"].includes(data.phase)
      ? data.phase
      : "all"
  ) as any;

  const tagsAll = Array.from(new Set(recipes.flatMap((r) => r.tags))).sort();

  $: filtered = recipes
    .filter((r) => (phase === "all" ? true : r.phase === phase))
    .filter((r) => (tag ? r.tags.includes(tag) : true))
    .filter((r) =>
      q
        ? (r.title + " " + r.tags.join(" ") + " " + r.ingredients.join(" "))
            .toLowerCase()
            .includes(q.toLowerCase())
        : true
    )
    .sort((a, b) => a.title.localeCompare(b.title));

  $: total = filtered.length;
  $: pages = Math.max(1, Math.ceil(total / pageSize));
  $: pageIndex = Math.min(pageIndex, pages);
  $: start = (pageIndex - 1) * pageSize;
  $: current = filtered.slice(start, start + pageSize);

  function syncUrl() {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (pageIndex !== 1) params.set("page", String(pageIndex));
    if (pageSize !== 9) params.set("size", String(pageSize));
    if (tag) params.set("tag", tag);
    if (phase !== "all") params.set("phase", phase);
    goto(`/recipes?${params.toString()}`, {
      replaceState: true,
      keepfocus: true,
      noScroll: true,
    });
  }

  $: syncUrl();
</script>

<div class="mx-auto max-w-6xl px-4 py-10">
  <h2 class="text-2xl font-semibold">Рецепты</h2>

  <div
    class="mt-6 grid gap-3 md:grid-cols-[1fr_auto_auto_auto] md:items-center"
  >
    <input
      class="rounded-xl border border-line bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-accent/30"
      placeholder="Поиск по названию, ингредиентам, тегам…"
      bind:value={q}
      on:input={() => (pageIndex = 1)}
    />

    <select
      bind:value={phase}
      on:change={() => (pageIndex = 1)}
      class="rounded-xl border border-line bg-card px-3 py-3"
    >
      <option value="all">Все фазы</option>
      <option value="flare">Обострение</option>
      <option value="remission">Ремиссия</option>
      <option value="both">Подходит всегда</option>
    </select>

    <select
      bind:value={tag}
      on:change={() => (pageIndex = 1)}
      class="rounded-xl border border-line bg-card px-3 py-3"
    >
      <option value="">Все теги</option>
      {#each tagsAll as t}
        <option value={t}>{t}</option>
      {/each}
    </select>
  </div>

  <div class="mt-3 text-sm text-mute">
    Найдено: {total}{#if q}&nbsp;по запросу “{q}”{/if}{#if tag}&nbsp;• тег: {tag}{/if}
  </div>

  <div class="mt-6 grid gap-6 md:grid-cols-3">
    {#each current as r}
      <article
        class="rounded-xl border border-line bg-card p-6 hover:shadow-soft transition-shadow"
      >
        <div class="h-36 rounded-lg bg-accent-soft border border-line"></div>
        <h3 class="mt-4 font-semibold">{r.title}</h3>
        <p class="mt-1 text-sm text-mute">
          {r.time} мин • {r.kcal} ккал • {r.phase === "flare"
            ? "обострение"
            : r.phase === "remission"
              ? "ремиссия"
              : "всегда"}
        </p>
        <div class="mt-2 flex gap-2 flex-wrap">
          {#each r.tags.slice(0, 3) as t}
            <span
              class="text-xs px-2 py-1 rounded-lg border border-line bg-card"
              >{t}</span
            >
          {/each}
        </div>
        <a href={`/recipes/${r.slug}`} class="mt-4 inline-flex text-accent"
          >Открыть →</a
        >
      </article>
    {/each}
  </div>

  {#if total === 0}
    <div class="mt-10 text-mute">
      Ничего не найдено. Попробуйте изменить запрос или фильтры.
    </div>
  {/if}

  {#if pages > 1}
    <div class="mt-8 flex items-center justify-center gap-2">
      <button
        class="rounded-lg border border-line px-3 py-2 bg-card disabled:opacity-50"
        on:click={() => (pageIndex = Math.max(1, pageIndex - 1))}
        disabled={pageIndex === 1}
        aria-label="Предыдущая страница">‹</button
      >

      {#each Array(pages) as _, i}
        <button
          class="rounded-lg border border-line px-3 py-2 bg-card"
          class:selected={i + 1 === pageIndex}
          on:click={() => (pageIndex = i + 1)}>{i + 1}</button
        >
      {/each}

      <button
        class="rounded-lg border border-line px-3 py-2 bg-card disabled:opacity-50"
        on:click={() => (pageIndex = Math.min(pages, pageIndex + 1))}
        disabled={pageIndex === pages}
        aria-label="Следующая страница">›</button
      >
    </div>
    <style>
      .selected {
        background: rgb(var(--accent-soft));
        color: rgb(var(--accent));
      }
    </style>
  {/if}
</div>
