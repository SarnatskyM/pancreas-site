<script>
  import "../app.css";
  let mobileOpen = false;

  const links = [
    { href: "/products", text: "Продукты" },
    { href: "/menu", text: "Меню дня" },
    { href: "/recipes", text: "Рецепты" },
    { href: "/contact", text: "Контакты" },
  ];

  const toggleMobile = () => (mobileOpen = !mobileOpen);
  const closeMobile = () => (mobileOpen = false);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };
</script>

<div class="min-h-screen flex flex-col bg-bg text-ink">

  <header
    class="border-b border-line bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/60"
  >
    <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">

      <a href="/" class="flex items-center gap-3">
        <div class="h-8 w-8 rounded-lg bg-accent"></div>
        <span class="font-semibold tracking-tight">Панкреато</span>
      </a>


      <nav class="hidden md:flex items-center gap-6 text-sm text-mute">
        {#each links as link}
          <a class="hover:text-ink transition-colors" href={link.href}
            >{link.text}</a
          >
        {/each}
        <button
          on:click={toggleTheme}
          aria-label="Переключить тему"
          class="ml-2 inline-flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm font-medium hover:shadow-soft transition-all"
        >
          <span class="hidden sm:inline">Тема</span>
          <span class="relative inline-block h-5 w-5">
            <span
              class="absolute inset-0 grid place-items-center dark:opacity-0 transition-opacity"
              aria-hidden="true">☀️</span
            >

            <span
              class="absolute inset-0 grid place-items-center opacity-0 dark:opacity-100 transition-opacity"
              aria-hidden="true">🌙</span
            >
          </span>
        </button>
      </nav>

      <button
        on:click={toggleMobile}
        class="md:hidden bg-card color-white flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-accent-soft transition"
        aria-label="Открыть меню"
      >
        <span
          class="w-6 h-0.5 bg-accent rounded-full transition-all"
          style={`transform:${mobileOpen ? "rotate(45deg) translate(5px,5px)" : "none"}`}
        ></span>
        <span
          class="w-6 h-0.5 bg-accent rounded-full mt-1 transition-all"
          style={`opacity:${mobileOpen ? 0 : 1}`}
        ></span>
        <span
          class="w-6 h-0.5 bg-accent rounded-full mt-1 transition-all"
          style={`transform:${mobileOpen ? "rotate(-45deg) translate(5px,-5px)" : "none"}`}
        ></span>
      </button>
    </div>

    {#if mobileOpen}
      <nav class="md:hidden border-t border-line bg-card">
        <ul class="flex flex-col">
          {#each links as link}
            <li>
              <a
                href={link.href}
                on:click={closeMobile}
                class="block px-4 py-3 text-sm hover:bg-accent-soft hover:text-accent transition"
              >
                {link.text}
              </a>
            </li>
          {/each}
          <button
            on:click={toggleTheme}
            aria-label="Переключить тему"
            class="ml-2 inline-flex w-[50px] items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm font-medium hover:shadow-soft transition-all"
          >
            <span class="hidden sm:inline">Тема</span>
            <span class="relative inline-block h-5 w-5">
              <span
                class="absolute inset-0 grid place-items-center dark:opacity-0 transition-opacity"
                aria-hidden="true">☀️</span
              >

              <span
                class="absolute inset-0 grid place-items-center opacity-0 dark:opacity-100 transition-opacity"
                aria-hidden="true">🌙</span
              >
            </span>
          </button>
        </ul>
      </nav>
    {/if}
  </header>

  <main class="flex-1">
    <slot />
  </main>

  <footer class="border-t border-line mt-14 bg-card/50">
    <div class="mx-auto max-w-6xl px-4 py-8 text-sm text-mute">
      © {new Date().getFullYear()} Панкреато. Советы не заменяют консультацию врача.
    </div>
  </footer>
</div>
