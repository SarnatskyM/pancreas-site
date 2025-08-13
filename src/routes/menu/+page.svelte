<script lang="ts">
  import type { Phase } from "$lib/data/meals";
  import { buildMenu } from "$lib/logic/menu";
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";

  let phase: Phase = "remission"; // 'flare' | 'remission'
  let withSnacks = true;
  let seed = Date.now();
  let menu = buildMenu(phase, withSnacks, seed);

  function syncUrl() {
    const params = new URLSearchParams();
    params.set("phase", phase);
    if (withSnacks) params.set("snacks", "1");
    params.set("seed", String(seed));
    goto(`/menu?${params.toString()}`, {
      replaceState: true,
      keepfocus: true,
      noScroll: true,
    });
  }

  onMount(() => {
    const url = new URL(window.location.href);
    const p = url.searchParams.get("phase");
    const sn = url.searchParams.get("snacks");
    const sd = url.searchParams.get("seed");

    if (p === "flare" || p === "remission") phase = p;
    if (sn === "1" || sn === "true") withSnacks = true;
    else if (sn === "0") withSnacks = false;
    if (sd && !Number.isNaN(Number(sd))) seed = Number(sd);

    menu = buildMenu(phase, withSnacks, seed);
    syncUrl();
  });

  function regen(all = true) {
    seed = Math.floor(Math.random() * 1e9);
    menu = buildMenu(phase, withSnacks, seed);
    syncUrl();
  }

  function swap(slot: "breakfast" | "lunch" | "dinner" | "snack1" | "snack2") {
    seed = (seed + (slot.charCodeAt(0) << 2)) >>> 0;
    const withS = !!menu.snack?.length && withSnacks;
    const m = buildMenu(phase, withS, seed);
    if (slot === "breakfast") menu.breakfast = m.breakfast;
    if (slot === "lunch") menu.lunch = m.lunch;
    if (slot === "dinner") menu.dinner = m.dinner;
    if (slot === "snack1" && m.snack) menu.snack![0] = m.snack[0];
    if (slot === "snack2" && m.snack && m.snack[1]) menu.snack![1] = m.snack[1];
    menu.kcal = [menu.breakfast, menu.lunch, menu.dinner, ...(menu.snack ?? [])]
      .map((i) => i.kcal ?? 0)
      .reduce((a, b) => a + b, 0);
    syncUrl();
  }

  function copyMenu() {
    const lines = [
      `Меню (${phase === "flare" ? "обострение" : "ремиссия"})`,
      `Ккал ориентир: ${menu.kcal || "—"}`,
      `Завтрак: ${menu.breakfast.title}${menu.breakfast.note ? " — " + menu.breakfast.note : ""}`,
      `Обед: ${menu.lunch.title}${menu.lunch.note ? " — " + menu.lunch.note : ""}`,
      `Ужин: ${menu.dinner.title}${menu.dinner.note ? " — " + menu.dinner.note : ""}`,
      ...(withSnacks && menu.snack
        ? menu.snack.map(
            (s, i) =>
              `Перекус ${i + 1}: ${s.title}${s.note ? " — " + s.note : ""}`
          )
        : []),
    ];
    navigator.clipboard?.writeText(lines.join("\n"));
  }

  function printMenu() {
    window.print();
  }
</script>

<div class="mx-auto max-w-6xl px-4 py-10">
  <div
    class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
  >
    <h2 class="text-2xl font-semibold">Меню на день</h2>
    <div class="flex gap-2 flex-wrap md:gap-3">
      <div class="inline-flex rounded-xl border border-line bg-card p-1">
        <button
          class="px-4 py-2 rounded-lg text-sm font-medium"
          class:selected={phase === "flare"}
          on:click={() => {
            phase = "flare";
            regen();
          }}>Обострение</button
        >
        <button
          class="px-4 py-2 rounded-lg text-sm font-medium"
          class:selected={phase === "remission"}
          on:click={() => {
            phase = "remission";
            regen();
          }}>Ремиссия</button
        >
      </div>

      <label
        class="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm"
      >
        <input
          type="checkbox"
          bind:checked={withSnacks}
          on:change={() => regen()}
        />
        Перекусы
      </label>

      <button
        class="rounded-xl bg-accent hover:bg-white text-white  font-medium px-4"
        on:click={() => regen()}
      >
        Сгенерировать
      </button>
      <button
        class="rounded-xl border border-line bg-card px-4"
        on:click={copyMenu}>Скопировать</button
      >
      <button
        class="rounded-xl border border-line bg-card px-4"
        on:click={printMenu}>Печать</button
      >
    </div>
  </div>

  <div class="mt-6 grid gap-6 md:grid-cols-3 print:grid-cols-3">
    <div class="rounded-xl border border-line bg-card p-6">
      <div class="text-sm text-mute">Завтрак</div>
      <div class="mt-2 font-medium">{menu.breakfast.title}</div>
      {#if menu.breakfast.note}<div class="mt-1 text-sm text-mute">
          {menu.breakfast.note}
        </div>{/if}
      <div class="mt-4 flex items-center justify-between text-sm">
        <span class="text-mute">~ {menu.breakfast.kcal ?? "—"} ккал</span>
        <button
          class="rounded-lg border border-line px-3 py-1"
          on:click={() => swap("breakfast")}>Поменять</button
        >
      </div>
    </div>

    <div class="rounded-xl border border-line bg-card p-6">
      <div class="text-sm text-mute">Обед</div>
      <div class="mt-2 font-medium">{menu.lunch.title}</div>
      {#if menu.lunch.note}<div class="mt-1 text-sm text-mute">
          {menu.lunch.note}
        </div>{/if}
      <div class="mt-4 flex items-center justify-between text-sm">
        <span class="text-mute">~ {menu.lunch.kcal ?? "—"} ккал</span>
        <button
          class="rounded-lg border border-line px-3 py-1"
          on:click={() => swap("lunch")}>Поменять</button
        >
      </div>
    </div>

    <div class="rounded-xl border border-line bg-card p-6">
      <div class="text-sm text-mute">Ужин</div>
      <div class="mt-2 font-medium">{menu.dinner.title}</div>
      {#if menu.dinner.note}<div class="mt-1 text-sm text-mute">
          {menu.dinner.note}
        </div>{/if}
      <div class="mt-4 flex items-center justify-between text-sm">
        <span class="text-mute">~ {menu.dinner.kcal ?? "—"} ккал</span>
        <button
          class="rounded-lg border border-line px-3 py-1"
          on:click={() => swap("dinner")}>Поменять</button
        >
      </div>
    </div>
  </div>

  {#if withSnacks && menu.snack}
    <div class="mt-6 grid gap-6 md:grid-cols-2">
      {#each menu.snack as s, i}
        <div class="rounded-xl border border-line bg-card p-6">
          <div class="text-sm text-mute">Перекус {i + 1}</div>
          <div class="mt-2 font-medium">{s.title}</div>
          {#if s.note}<div class="mt-1 text-sm text-mute">{s.note}</div>{/if}
          <div class="mt-4 flex items-center justify-between text-sm">
            <span class="text-mute">~ {s.kcal ?? "—"} ккал</span>
            <button
              class="rounded-lg border border-line px-3 py-1"
              on:click={() => swap(i === 0 ? "snack1" : "snack2")}
              >Поменять</button
            >
          </div>
        </div>
      {/each}
    </div>
  {/if}

  <div
    class="mt-6 rounded-xl border border-line bg-card p-4 flex items-center justify-between"
  >
    <div class="text-sm text-mute">Ориентировочная калорийность за день</div>
    <div class="font-semibold">{menu.kcal || "—"} ккал</div>
  </div>

  <style>
    @media print {
      header,
      nav,
      footer,
      .no-print {
        display: none !important;
      }
      body {
        background: #fff;
      }
    }
  </style>
</div>
