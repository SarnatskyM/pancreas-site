<script>
  let phase = "remission"; // "flare" | "remission"
  const menus = {
    flare: [
      { meal: "Завтрак", text: "Разваренная рисовая каша на воде, чай" },
      { meal: "Обед", text: "Овощное пюре, паровая котлета из курицы, кисель" },
      { meal: "Ужин", text: "Овсяный кисель, сухарики" }
    ],
    remission: [
      { meal: "Завтрак", text: "Омлет паровой, овсянка, некрепкий чай" },
      { meal: "Обед", text: "Суп-пюре из овощей, отварная курица, рис" },
      { meal: "Ужин", text: "Творожная запеканка, компот" }
    ]
  };
</script>

<div class="mx-auto max-w-6xl px-4 py-10">
  <div class="flex items-center justify-between">
    <h2 class="text-2xl font-semibold">Меню на день</h2>
    <div class="inline-flex rounded-xl border border-line bg-card p-1">
      <button
        class="px-4 py-2 rounded-lg text-sm font-medium"
        class:selected={phase === "flare"}
        on:click={() => phase="flare"}
      >Обострение</button>
      <button
        class="px-4 py-2 rounded-lg text-sm font-medium"
        class:selected={phase === "remission"}
        on:click={() => phase="remission"}
      >Ремиссия</button>
    </div>
  </div>

  <div class="mt-6 grid md:grid-cols-3 gap-6">
    {#each menus[phase] as row}
      <div class="rounded-xl border border-line bg-card p-6">
        <div class="text-sm text-mute">{row.meal}</div>
        <div class="mt-2 font-medium">{row.text}</div>
      </div>
    {/each}
  </div>

  <style>
    .selected { background: #E6F1F0; color: #2F7C7C; }
  </style>
</div>
