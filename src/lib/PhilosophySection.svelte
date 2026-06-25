<script lang="ts">
  import type { PhilosophyItem } from "./philosophy";

  let { items }: { items: PhilosophyItem[] } = $props();
</script>

<section id="philosophy">
  <div class="container">
    <div class="s-head">
      <div class="s-label">How We Think</div>
      <h2 class="s-title">How we think about engineering</h2>
      <p class="s-sub">
        These aren't values we're claiming to live up to. They're tensions we're actively
        navigating — principles that shape every decision, from kernel modules to document pipelines.
      </p>
    </div>

    <div class="philosophy-grid">
      {#each items as p}
        <div class="phil-card">
          <div class="phil-num">{p.num}</div>
          <div class="phil-card-icon">{p.icon}</div>
          <h3>{p.title}</h3>
          <div class="phil-asum">{p.asum}</div>
          <p>{p.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
