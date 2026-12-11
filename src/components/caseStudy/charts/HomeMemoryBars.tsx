import { createSignal, For, Show } from 'solid-js'
import { MEMORY_BENCHMARK, type MemoryBenchmarkBuild } from '../../../constants/memoryBenchmark'
import { formatMb, formatRange } from './memoryChartShared'

const AXIS_MAX = 1500
const LOG_TAG = '[memory_chart]'

/** Builds from fix 1 onward carry the leak fixes; the bars before them are the "before" half. */
const FIXED_FROM_INDEX = MEMORY_BENCHMARK.findIndex((build) => build.id === '316fdd0')

const ROWS: Record<MemoryBenchmarkBuild['id'], { badge: string; label: string }> = {
  A: { badge: 'A', label: 'Before any memory work' },
  B: { badge: 'B', label: 'Gallery frees images' },
  C: { badge: 'C', label: 'Images cropped + other' },
  '316fdd0': { badge: '+1', label: 'Lifecycle observer' },
  ab8ff58: { badge: '+2', label: 'Library timer queue' },
  D: { badge: 'D', label: 'Coroutine cancelled' },
  E: { badge: 'E', label: 'Current build' },
}

function formatDelta(value: number): string {
  if (value === 0) return '±0'
  return `${value > 0 ? '+' : '−'}${formatMb(Math.abs(value))}`
}

export default function HomeMemoryBars() {
  const [activeIndex, setActiveIndex] = createSignal<number | null>(null)
  const [tableView, setTableView] = createSignal(false)

  const reading = (index: number) => MEMORY_BENCHMARK[index].steps.home_final
  const isFixed = (index: number) => index >= FIXED_FROM_INDEX
  const delta = (index: number) =>
    index === 0 ? null : reading(index).totalPss.mean - reading(index - 1).totalPss.mean
  const rowName = (build: MemoryBenchmarkBuild) => `${ROWS[build.id].badge}. ${ROWS[build.id].label}`

  const activate = (index: number | null) => {
    setActiveIndex(index)
    if (index !== null) console.debug(`${LOG_TAG} bars active=${MEMORY_BENCHMARK[index].id}`)
  }

  return (
    <figure class="memory-chart" aria-labelledby="home-memory-title">
      <div class="memory-chart__header">
        <div>
          <h4 class="memory-chart__title" id="home-memory-title">What each change did to memory held after the session</h4>
          <p class="memory-chart__subtitle">
            Total memory held (PSS, MB) one minute after the third game, one build per row, in commit order
          </p>
        </div>
        <button
          type="button"
          class="memory-chart__toggle"
          aria-pressed={tableView()}
          onClick={() => setTableView(!tableView())}
        >
          {tableView() ? 'View chart' : 'View as table'}
        </button>
      </div>

      <ul class="memory-chart__legend" aria-label="Legend">
        <li><span class="memory-chart__swatch memory-chart__swatch--before" aria-hidden="true" />Before the leak fixes</li>
        <li><span class="memory-chart__swatch memory-chart__swatch--after" aria-hidden="true" />With the leak fixes</li>
      </ul>

      <Show
        when={!tableView()}
        fallback={
          <table class="memory-chart__table">
            <caption class="memory-chart__sr-only">Memory held one minute after the third game, by build</caption>
            <thead>
              <tr>
                <th scope="col">Build</th>
                <th scope="col">Total (MB)</th>
                <th scope="col">Change (MB)</th>
                <th scope="col">Native heap (MB)</th>
                <th scope="col">Swapped out (MB)</th>
              </tr>
            </thead>
            <tbody>
              <For each={MEMORY_BENCHMARK}>
                {(build, index) => (
                  <tr>
                    <th scope="row">{rowName(build)} <span class="memory-chart__tooltip-name">({build.commit})</span></th>
                    <td>{formatMb(reading(index()).totalPss.mean)} ({formatRange(reading(index()).totalPss)})</td>
                    <td>{delta(index()) === null ? '—' : formatDelta(delta(index())!)}</td>
                    <td>{formatRange(reading(index()).native)}</td>
                    <td>{formatRange(reading(index()).swap)}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        }
      >
        <div class="memory-bars" role="group" aria-label="Bar chart. Tab to a bar to read its numbers.">
          <For each={MEMORY_BENCHMARK}>
            {(build, index) => (
              <div
                class="memory-bars__row"
                classList={{ 'memory-bars__row--active': activeIndex() === index() }}
                tabindex="0"
                onPointerEnter={() => activate(index())}
                onPointerLeave={() => activate(null)}
                onFocus={() => activate(index())}
                onBlur={() => activate(null)}
              >
                <div class="memory-bars__label">
                  <span class="memory-bars__letter">{ROWS[build.id].badge}</span>
                  <span>{ROWS[build.id].label}</span>
                </div>
                <div class="memory-bars__track">
                  <div
                    class="memory-bars__bar"
                    classList={{ 'memory-bars__bar--after': isFixed(index()) }}
                    style={{ width: `${(reading(index()).totalPss.mean / AXIS_MAX) * 100}%` }}
                  />
                  <span class="memory-bars__value">{formatMb(reading(index()).totalPss.mean)}</span>
                </div>
                <Show when={activeIndex() === index()}>
                  <div class="memory-chart__tooltip memory-bars__tooltip" role="status">
                    <p class="memory-chart__tooltip-step">{rowName(build)} ({build.commit})</p>
                    <p class="memory-chart__tooltip-row">
                      <strong>{formatMb(reading(index()).totalPss.mean)} MB</strong>
                      <span class="memory-chart__tooltip-name">total ({formatRange(reading(index()).totalPss)})</span>
                    </p>
                    <Show when={delta(index()) !== null}>
                      <p class="memory-chart__tooltip-row">
                        <strong>{formatDelta(delta(index())!)} MB</strong>
                        <span class="memory-chart__tooltip-name">vs the row above</span>
                      </p>
                    </Show>
                    <p class="memory-chart__tooltip-row">
                      <strong>{formatRange(reading(index()).native)} MB</strong>
                      <span class="memory-chart__tooltip-name">native heap</span>
                    </p>
                    <p class="memory-chart__tooltip-row">
                      <strong>{formatRange(reading(index()).swap)} MB</strong>
                      <span class="memory-chart__tooltip-name">swapped out</span>
                    </p>
                  </div>
                </Show>
              </div>
            )}
          </For>
          <div class="memory-bars__axis" aria-hidden="true">
            <For each={[0, 500, 1000, 1500]}>
              {(tick) => <span style={{ left: `${(tick / AXIS_MAX) * 100}%` }}>{formatMb(tick)}</span>}
            </For>
          </div>
        </div>
      </Show>

      <figcaption class="memory-chart__caption">
        Samsung SM-S166V, release builds, mean of 3 runs. Rows +1 and +2 are the commits between C and D, built and
        measured on their own. C to D changes no images, so that drop comes from the fixes alone.
      </figcaption>
    </figure>
  )
}
