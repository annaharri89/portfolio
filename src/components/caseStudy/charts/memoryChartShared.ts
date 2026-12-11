import { MEMORY_BENCHMARK, type MemoryBenchmarkBuild, type MemoryStepId, type MemoryStat } from '../../../constants/memoryBenchmark'

export function formatMb(value: number): string {
  return value.toLocaleString('en-US')
}

export function formatRange(stat: MemoryStat): string {
  return stat.min === stat.max ? formatMb(stat.min) : `${formatMb(stat.min)}–${formatMb(stat.max)}`
}

export function commitById(id: MemoryBenchmarkBuild['id']): MemoryBenchmarkBuild {
  const found = MEMORY_BENCHMARK.find((commit) => commit.id === id)
  if (!found) {
    throw new Error(`[memory_chart] no benchmark commit with id ${id}`)
  }
  return found
}

/**
 * The ordered steps of the real-game session that the line chart plots. `axis` is the x-axis label (omitted for steps
 * that only show in the tooltip and table); `short` is the axis label on narrow screens.
 */
export const SESSION_STEPS: { id: MemoryStepId; label: string; axis?: string; short?: string }[] = [
  { id: 'home', label: 'Home', axis: 'Home', short: 'Home' },
  { id: 'equipped_home', label: 'Largest character pack turned on', axis: 'Pack\nequipped' },
  { id: 'play1_start', label: 'Game 1 starts', axis: 'Game 1', short: 'G1' },
  { id: 'win1_early', label: 'Game 1 celebration screen' },
  { id: 'win1_done', label: 'Game 1 celebration ends' },
  { id: 'home1', label: 'Back Home after game 1' },
  { id: 'play2_start', label: 'Game 2 starts', axis: 'Game 2', short: 'G2' },
  { id: 'win2_early', label: 'Game 2 celebration screen' },
  { id: 'win2_done', label: 'Game 2 celebration ends' },
  { id: 'home2', label: 'Back Home after game 2' },
  { id: 'play3_start', label: 'Game 3 starts', axis: 'Game 3', short: 'G3' },
  { id: 'win3_early', label: 'Game 3 celebration screen' },
  { id: 'win3_done', label: 'Game 3 celebration ends' },
  { id: 'home3', label: 'Back Home after game 3' },
  { id: 'home_final', label: 'Home, 60 s later', axis: 'Home\n+60 s', short: '+60 s' },
]
