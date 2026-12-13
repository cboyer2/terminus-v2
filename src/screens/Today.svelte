<script lang="ts">
  import type { LoggedSet, PrescribedSet, Session } from "../engine/types";
  import { confirmSet, findSet, finishSession } from "../state/store";
  import SetRow from "./SetRow.svelte";

  type Props = {
    session: Session;
    prescription: PrescribedSet[];
    sets: LoggedSet[];
    onfinish: (sessionId: string) => void;
  };
  let { session, prescription, sets, onfinish }: Props = $props();

  const sections = $derived([
    { title: "Main sets", rows: prescription.filter((p) => p.kind !== "supplemental") },
    { title: "Supplemental", rows: prescription.filter((p) => p.kind === "supplemental") },
  ]);

  const isComplete = (index: number) =>
    sections[index].rows.every((row) => findSet(sets, session.id, row));

  // On reopening, start at the first section with something left to do.
  let open = $state(firstIncompleteOnly());
  function firstIncompleteOnly(): boolean[] {
    const first = sections.findIndex((_, i) => !isComplete(i));
    return sections.map((_, i) => i === first);
  }

  let retry = $state<(() => void) | null>(null);
  function attempt(save: () => boolean, then: () => void) {
    if (save()) {
      retry = null;
      then();
    } else {
      retry = () => attempt(save, then);
    }
  }

  function confirm(index: number, row: PrescribedSet, reps: number) {
    attempt(
      () => confirmSet(session, row, reps),
      () => {
        if (!isComplete(index)) return;
        open[index] = false;
        if (index + 1 < sections.length && !isComplete(index + 1)) open[index + 1] = true;
      },
    );
  }

  function finish() {
    // Saving advances the queue, so `session` is already the next one afterwards.
    const finishedId = session.id;
    attempt(
      () => finishSession(session, prescription),
      () => onfinish(finishedId),
    );
  }
</script>

<header>
  <h1>Leader 1 · Week {session.waveWeek} · {session.lift}</h1>
</header>

<main>
  {#each sections as section, index (section.title)}
    <section>
      <h2>
        <button
          class="heading"
          aria-expanded={open[index]}
          onclick={() => (open[index] = !open[index])}
        >
          <span>{section.title}</span>
          <span aria-hidden="true">{isComplete(index) ? "✓" : open[index] ? "−" : "+"}</span>
        </button>
      </h2>
      {#if open[index]}
        {#each section.rows as row (row.kind + row.setNumber)}
          <SetRow
            {row}
            logged={findSet(sets, session.id, row)}
            onconfirm={(reps) => confirm(index, row, reps)}
          />
        {/each}
      {/if}
    </section>
  {/each}
</main>

<footer>
  {#if retry}
    <div role="alert">
      <button class="banner" onclick={retry}>That set didn't save. Tap to retry.</button>
    </div>
  {/if}
  <button class="primary" onclick={finish}>Finish</button>
</footer>
