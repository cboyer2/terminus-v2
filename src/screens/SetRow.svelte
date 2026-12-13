<script lang="ts">
  import { loadText, platesPerSide } from "../engine/rounding";
  import type { LoggedSet, PrescribedSet } from "../engine/types";

  type Props = {
    row: PrescribedSet;
    logged?: LoggedSet;
    /** Left out for warm-up rows, which are shown but never logged. */
    onconfirm?: (reps: number) => void;
  };
  let { row, logged, onconfirm }: Props = $props();

  const plates = $derived(platesPerSide(row.loadLb));

  // Fires on the keypad's Done, or when the field loses focus.
  function enterReps(event: Event & { currentTarget: HTMLInputElement }) {
    const text = event.currentTarget.value.trim();
    if (/^\d+$/.test(text)) onconfirm?.(Number(text));
  }
</script>

{#snippet load(reps: string)}
  <span>
    <span class="load">{loadText(row.loadLb)} × {reps}</span>
    {#if plates.length > 0}
      <span class="plates">{plates.join(", ")} per side</span>
    {/if}
  </span>
{/snippet}

{#if !onconfirm}
  <div class="set">{@render load(String(row.prescribedReps))}</div>
{:else if logged}
  <div class="set confirmed">
    {@render load(String(logged.performedReps))}
    <span aria-label="Confirmed">✓</span>
  </div>
{:else if row.openEnded}
  <label class="set">
    {@render load(`${row.prescribedReps}+`)}
    <input
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      autocomplete="off"
      placeholder="Reps"
      aria-label="Reps at {row.loadLb} lb"
      onchange={enterReps}
    />
  </label>
{:else}
  <button class="set" onclick={() => onconfirm(row.prescribedReps)}>
    {@render load(String(row.prescribedReps))}
    <span class="circle" aria-hidden="true"></span>
  </button>
{/if}
