<script lang="ts">
  import Summary from "./screens/Summary.svelte";
  import Today from "./screens/Today.svelte";
  import { fakePrescription } from "./state/fake";
  import { appState } from "./state/store";

  type Screen = { name: "today" } | { name: "summary"; sessionId: string };
  let screen = $state<Screen>({ name: "today" });

  const sessions = $derived($appState?.sessions ?? []);
  const next = $derived(sessions.find((s) => s.status === "planned" || s.status === "in progress"));
  const finished = $derived.by(() => {
    const current = screen;
    return current.name === "summary"
      ? sessions.find((s) => s.id === current.sessionId)
      : undefined;
  });
</script>

{#if !$appState}
  <p class="message">Your history couldn't be read.</p>
{:else if finished}
  <Summary
    session={finished}
    sets={$appState.sets.filter((s) => s.sessionId === finished.id)}
    {next}
    ondone={() => (screen = { name: "today" })}
  />
{:else if next}
  {#key next.id}
    <Today
      session={next}
      prescription={fakePrescription(next.lift)}
      sets={$appState.sets}
      onfinish={(sessionId) => (screen = { name: "summary", sessionId })}
    />
  {/key}
{:else}
  <p class="message">That was the last fake session.</p>
{/if}
