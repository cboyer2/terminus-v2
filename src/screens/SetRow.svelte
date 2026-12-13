<script lang="ts">
  import type { LoggedSet, PrescribedSet } from "../engine/types";

  type Props = {
    row: PrescribedSet;
    logged: LoggedSet | undefined;
    onconfirm: (reps: number) => void;
  };
  let { row, logged, onconfirm }: Props = $props();

  // Fires on the keypad's Done, or when the field loses focus.
  function enterReps(event: Event & { currentTarget: HTMLInputElement }) {
    const text = event.currentTarget.value.trim();
    if (/^\d+$/.test(text)) onconfirm(Number(text));
  }
</script>

{#if logged}
  <div class="set confirmed">
    <span class="load">{row.loadLb} lb × {logged.performedReps}</span>
    <span aria-label="Confirmed">✓</span>
  </div>
{:else if row.openEnded}
  <label class="set">
    <span class="load">{row.loadLb} lb × {row.prescribedReps}+</span>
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
    <span class="load">{row.loadLb} lb × {row.prescribedReps}</span>
    <span class="circle" aria-hidden="true"></span>
  </button>
{/if}
