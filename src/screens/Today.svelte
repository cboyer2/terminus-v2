<script lang="ts">
  import { barbellWarmup, workSets } from "../engine/schemes";
  import type { LoggedSet, PrescribedSet, Session } from "../engine/types";
  import { confirmSet, findSet, finishSession, skip } from "../state/store";
  import { TRIAL_TEMPLATE, TRIAL_TRAINING_MAXES } from "../state/trial";
  import SetRow from "./SetRow.svelte";

  type Props = {
    session: Session;
    sets: LoggedSet[];
    onfinish: (sessionId: string) => void;
    ondebug: () => void;
  };
  let { session, sets, onfinish, ondebug }: Props = $props();

  type Section = {
    title: string;
    text?: string;
    warmup?: PrescribedSet[];
    /** Only these are logged. A section without any is never "complete". */
    work?: PrescribedSet[];
  };

  const trainingMax = $derived(TRIAL_TRAINING_MAXES[session.lift]);
  const prescription = $derived(workSets(TRIAL_TEMPLATE, trainingMax, session.waveWeek));
  const sections = $derived<Section[]>([
    { title: "Jumps/throws", text: `Target: ${TRIAL_TEMPLATE.jumps}` },
    { title: "Barbell warm-up", warmup: barbellWarmup(trainingMax) },
    { title: "Main sets", work: prescription.filter((p) => p.kind === "main") },
    { title: "Supplemental", work: prescription.filter((p) => p.kind === "supplemental") },
    { title: "Assistance", text: TRIAL_TEMPLATE.assistance },
    { title: "Conditioning", text: TRIAL_TEMPLATE.conditioning },
  ]);

  const isComplete = ({ work }: Section) =>
    work !== undefined && work.every((row) => findSet(sets, session.id, row));

  // A fresh session opens at the top. Reopened mid-session, it opens at the first
  // section with sets left, or at Assistance once the barbell work is done.
  let open = $state(initiallyOpen());
  function initiallyOpen(): boolean[] {
    let first = 0;
    if (session.status === "in progress") {
      first = sections.findIndex((s) => s.work && !isComplete(s));
      if (first === -1) first = sections.findIndex((s) => s.title === "Assistance");
    }
    return sections.map((_, i) => i === first);
  }

  let menuOpen = $state(false);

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
        if (!isComplete(sections[index])) return;
        open[index] = false;
        if (!isComplete(sections[index + 1])) open[index + 1] = true;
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
  <h1>Leader 1 · Week {session.waveWeek} · {session.lift} · TM {trainingMax}</h1>
  <button class="menu-button" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
    Menu
  </button>
</header>

<main>
  {#if menuOpen}
    <div class="menu">
      <button
        class="menu-item"
        disabled={session.status !== "planned"}
        onclick={() => attempt(() => skip(session), () => {})}
      >
        Skip this session
      </button>
      <button class="menu-item" onclick={ondebug}>Debug</button>
    </div>
  {/if}
  {#each sections as section, index (section.title)}
    <section>
      <h2>
        <button
          class="heading"
          aria-expanded={open[index]}
          onclick={() => (open[index] = !open[index])}
        >
          <span>{section.title}</span>
          <span aria-hidden="true">{isComplete(section) ? "✓" : open[index] ? "−" : "+"}</span>
        </button>
      </h2>
      {#if open[index]}
        {#if section.text}
          <p class="target">{section.text}</p>
        {/if}
        {#each section.warmup ?? [] as row (row.setNumber)}
          <SetRow {row} />
        {/each}
        {#each section.work ?? [] as row (row.setNumber)}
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
