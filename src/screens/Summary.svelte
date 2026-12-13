<script lang="ts">
  import { loadText } from "../engine/rounding";
  import type { LoggedSet, Session } from "../engine/types";

  type Props = {
    session: Session;
    sets: LoggedSet[];
    next: Session | undefined;
    ondone: () => void;
  };
  let { session, sets, next, ondone }: Props = $props();

  // The log is in the order sets were confirmed; show the session's order.
  const KIND_ORDER = ["main", "PR", "supplemental"];
  const ordered = $derived(
    [...sets].sort(
      (a, b) =>
        KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.setNumber - b.setNumber,
    ),
  );
</script>

<header>
  <h1>{session.lift} · Week {session.waveWeek}</h1>
</header>

<main>
  {#each ordered as set (set.kind + set.setNumber)}
    <div class="set" class:not-done={set.performedReps === null}>
      <span class="load">{loadText(set.loadLb)} × {set.performedReps ?? set.prescribedReps}</span>
      <span>{set.performedReps === null ? "Not done" : "✓"}</span>
    </div>
  {/each}
  <p class="next">
    {next ? `Next: ${next.lift} · Week ${next.waveWeek}` : "That was the last trial session."}
  </p>
</main>

<footer>
  <button class="primary" onclick={ondone}>Done</button>
</footer>
