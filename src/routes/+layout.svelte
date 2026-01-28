<script lang="ts">
  import "./layout.css";
  import "./../themes.css";
  import favicon from "$lib/assets/favicon.svg";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>ArcPost</title>
</svelte:head>

{@render children()}
