<script lang="ts">
  import Navbar from "./lib/Navbar.svelte";
  import Hero from "./lib/Hero.svelte";
  import WhoSection from "./lib/WhoSection.svelte";
  import WorkSection from "./lib/WorkSection.svelte";
  import PhilosophySection from "./lib/PhilosophySection.svelte";
  import StatusSection from "./lib/StatusSection.svelte";
  import Footer from "./lib/Footer.svelte";

  import { philosophy } from "./lib/philosophy";
  import { workAreas } from "./lib/workAreas";

  let isDark = $state(true);

  function toggleTheme() {
    isDark = !isDark;
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }
</script>

<Navbar {isDark} {toggleTheme} />

<Hero />

<hr class="divider" />

<WhoSection />

<hr class="divider" />

<WorkSection areas={workAreas} />

<hr class="divider" />

<PhilosophySection items={philosophy} />

<hr class="divider" />

<StatusSection />

<Footer />
