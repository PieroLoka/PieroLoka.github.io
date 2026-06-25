<script lang="ts">
  let { areas }: { areas: Array<{ icon: string; color: string; name: string; desc: string }> } = $props();
</script>

<section id="work" class="bg-alt">
  <div class="container">
    <div class="s-head">
      <div class="s-label">Areas of Exploration</div>
      <h2 class="s-title">What we focus on</h2>
      <p class="s-sub">
        Our current focus is <strong style="color:var(--text)">PIERO LOKA</strong> — a Linux security platform built in Rust exploring kernel-level telemetry, eBPF-based detection, automated response, and security operations workflows. Beyond that, we regularly work across several areas.
      </p>
    </div>

    <div class="svc-grid">
      {#each areas as area}
        <div class="svc-card">
          <div class="svc-icon {area.color}">{@html area.icon}</div>
          <h3>{area.name}</h3>
          <p>{area.desc}</p>
        </div>
      {/each}
    </div>

    <p class="work-footnote">Some projects move forward. Some get replaced by better ideas. That's a normal part of the process.</p>
  </div>
</section>
