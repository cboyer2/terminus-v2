<script lang="ts">
  import { nextSession } from "./engine/queue";
  import Debug from "./screens/Debug.svelte";
  import Summary from "./screens/Summary.svelte";
  import Today from "./screens/Today.svelte";
  import { appState } from "./state/store";

  type Screen = { name: "today" } | { name: "debug" } | { name: "summary"; sessionId: string };
  let screen = $state<Screen>({ name: "today" });

  const sessions = $derived($appState?.sessions ?? []);
  const next = $derived(nextSession(sessions));
  const finished = $derived.by(() => {
    const current = screen;
    return current.name === "summary"
      ? sessions.find((s) => s.id === current.sessionId)
      : undefined;
  });

  const showToday = () => (screen = { name: "today" });
  const showDebug = () => (screen = { name: "debug" });
</script>

{#if !$appState}
  <p class="message">Your history couldn't be read.</p>
{:else if screen.name === "debug"}
  <Debug {sessions} sets={$appState.sets} onclose={showToday} />
{:else if finished}
  <Summary
    session={finished}
    sets={$appState.sets.filter((s) => s.sessionId === finished.id)}
    {next}
    ondone={showToday}
  />
{:else if next}
  {#key next.id}
    <Today
      session={next}
      sets={$appState.sets}
      onfinish={(sessionId) => (screen = { name: "summary", sessionId })}
      ondebug={showDebug}
    />
  {/key}
{:else}
  <p class="message">That was the last trial session.</p>
  <footer>
    <button class="menu-item" onclick={showDebug}>Debug</button>
  </footer>
{/if}
