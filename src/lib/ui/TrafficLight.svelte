<script lang="ts">
  export type Cat = 'allowed' | 'limited' | 'forbidden';
  export let cat: Cat;

  const activeIndex = (c: Cat) => c === 'allowed' ? 0 : c === 'limited' ? 1 : 2;

  const labels: Record<Cat, string> = {
    allowed: 'Разрешено',
    limited: 'Ограничено',
    forbidden: 'Запрещено'
  };
</script>

<div
  class="inline-flex items-center gap-2"
  role="img"
  aria-label={`Статус продукта: ${labels[cat]}`}
>
  <!-- Корпус светофора -->
  <div class="flex items-center gap-1.5 rounded-full border border-line bg-card px-2 py-1">
    {#each [0,1,2] as i}
      {#if i === 0}
        <!-- ЗЕЛЕНЫЙ -->
        <span
          class="h-3.5 w-3.5 rounded-full
                 bg-[rgb(34,197,94)]/30 dark:bg-[rgb(74,222,128)]/25
                 ring-1 ring-[rgb(34,197,94)]/40
                 transition-all duration-300 {activeIndex(cat)===0 ? 'animatepulseGlow' : ''}"
          style={activeIndex(cat)===0
               ? 'background: rgb(34 197 94); box-shadow: 0 0 0 6px rgb(34 197 94 / .18);'
               : ''}
        />
      {:else if i === 1}
        <!-- ЖЕЛТЫЙ -->
        <span
          class="h-3.5 w-3.5 rounded-full
                 bg-[rgb(234,179,8)]/30 dark:bg-[rgb(250,204,21)]/25
                 ring-1 ring-[rgb(234,179,8)]/40
                 transition-all duration-300 {activeIndex(cat)===1 ? 'animatepulseGlow' : ''}"
          style={activeIndex(cat)===1
               ? 'background: rgb(234 179 8); box-shadow: 0 0 0 6px rgb(234 179 8 / .18);'
               : ''}
        />
      {:else}
        <!-- КРАСНЫЙ -->
        <span
          class="h-3.5 w-3.5 rounded-full
                 bg-[rgb(239,68,68)]/30 dark:bg-[rgb(248,113,113)]/25
                 ring-1 ring-[rgb(239,68,68)]/40
                 transition-all duration-300 {activeIndex(cat)===2 ? 'animatepulseGlow' : ''}"
          style={activeIndex(cat)===2
               ? 'background: rgb(239 68 68); box-shadow: 0 0 0 6px rgb(239 68 68 / .18);'
               : ''}
        />
      {/if}
    {/each}
  </div>

  <!-- Текстовый ярлык -->
  <span
    class="text-xs font-medium tracking-tight select-none
           text-[color:var(--mute)] animatebump"
  >
    {labels[cat]}
  </span>
</div>
