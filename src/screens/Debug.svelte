<script lang="ts">
  import { workSets } from "../engine/schemes";
  import type { LoggedSet, Session } from "../engine/types";
  import { stateAsText } from "../state/store";
  import { TRIAL_TEMPLATE, TRIAL_TRAINING_MAXES } from "../state/trial";

  type Props = { sessions: Session[]; sets: LoggedSet[]; onclose: () => void };
  let { sessions, sets, onclose }: Props = $props();

  const rows = $derived(
    sessions.map((session) => ({
      session,
      confirmed: sets.filter((s) => s.sessionId === session.id && s.performedReps !== null).length,
      prescribed: workSets(TRIAL_TEMPLATE, TRIAL_TRAINING_MAXES[session.lift], session.waveWeek)
        .length,
    })),
  );
  const finished = $derived(rows.filter((r) => r.session.status === "done"));
  const skipped = $derived(rows.filter((r) => r.session.status === "skipped"));
  const full = $derived(finished.filter((r) => r.confirmed === r.prescribed));

  const persisted = navigator.storage?.persisted?.() ?? Promise.resolve(false);

  let copied = $state(false);
  let manualCopy = $state("");
  async function copy() {
    const text = stateAsText();
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      manualCopy = text;
    }
  }
</script>

<header>
  <h1>Debug</h1>
</header>

<main>
  <p class="target">Finished {finished.length} · Skipped {skipped.length}</p>
  <p class="target">Every work set confirmed: {full.length}</p>
  {#await persisted then yes}
    <p class="target">Persistent storage: {yes ? "yes" : "no"}</p>
  {/await}
  {#each rows as { session, confirmed, prescribed } (session.id)}
    <div class="set">
      <span>Week {session.waveWeek} · {session.lift}</span>
      <span>{session.status === "planned" ? "–" : `${session.status} · ${confirmed}/${prescribed}`}</span>
    </div>
  {/each}
  {#if manualCopy}
    <p class="target">Copying failed. Select all of this and copy it:</p>
    <textarea readonly rows="8" aria-label="Trial data">{manualCopy}</textarea>
  {/if}
</main>

<footer>
  <button class="menu-item" onclick={copy}>{copied ? "Copied" : "Copy data"}</button>
  <button class="primary" onclick={onclose}>Close</button>
</footer>
