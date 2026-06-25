<script lang="ts">
  import logoBird from "../assets/logo-bird.png";

  let { isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void } =
    $props();
</script>

<nav class="site-nav">
  <div class="nav-inner">
    <!-- Brand -->
    <a href="#top" class="nav-brand">
      <img src={logoBird} alt="" class="nav-logo" />
      <span class="nav-brand-text">PIERO LOKA</span>
    </a>

    <!-- Centre links -->
    <ul class="nav-links">
      <li><a href="#who">About</a></li>
      <li><a href="#work">What We Build</a></li>
      <li><a href="#philosophy">Philosophy</a></li>
      <li><a href="#stack">Stack</a></li>
      <li><a href="#status">Status</a></li>
    </ul>

    <!-- Right actions -->
    <div class="nav-actions">
      <button class="theme-btn" onclick={toggleTheme} aria-label="Toggle theme">
        {#if isDark}
          <svg viewBox="0 0 24 24"
            ><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg
          >
        {:else}
          <svg viewBox="0 0 24 24"
            ><circle cx="12" cy="12" r="4" /><path
              d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
            /></svg
          >
        {/if}
      </button>
      <a
        href="https://github.com/PieroLoka"
        target="_blank"
        rel="noreferrer"
        class="nav-cta">GitHub →</a
      >
    </div>
  </div>
</nav>
