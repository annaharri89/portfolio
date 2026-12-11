import { createSignal, For, onCleanup, Show } from 'solid-js'
import { commitById, formatMb, formatRange, SESSION_STEPS } from './memoryChartShared'

const CHART_HEIGHT = 300
const MARGIN = { top: 16, right: 112, bottom: 44, left: 52 }
const Y_MAX = 1500
const Y_TICKS = [0, 250, 500, 750, 1000, 1250, 1500]
const NARROW_WIDTH = 560
const KEYBOARD_LOG_TAG = '[memory_chart]'

const before = commitById('A')
const after = commitById('E')

type SeriesView = {
  key: 'before' | 'after'
  name: string
  legend: string
  commit: typeof before
}

const SERIES: SeriesView[] = [
  { key: 'before', name: 'Before', legend: 'Before: no memory work yet (build A)', commit: before },
  { key: 'after', name: 'After', legend: 'After: the current build', commit: after },
]

export default function SessionMemoryChart() {
  let frame: HTMLDivElement | undefined
  const [width, setWidth] = createSignal(640)
  const [activeIndex, setActiveIndex] = createSignal<number | null>(null)
  const [tableView, setTableView] = createSignal(false)

  // The frame is recreated each time the chart view is shown again, so observe whichever frame is current.
  // Width is only set from the observer callback, which runs after hydration: a signal set while hydrating
  // is not written to the server-rendered SVG. A detached frame reports 0 width; ignore that.
  let observer: ResizeObserver | undefined
  onCleanup(() => observer?.disconnect())
  const attachFrame = (element: HTMLDivElement) => {
    frame = element
    if (typeof ResizeObserver === 'undefined') return
    observer ??= new ResizeObserver(() => {
      if (frame && frame.clientWidth > 0) setWidth(frame.clientWidth)
    })
    observer.disconnect()
    observer.observe(element)
  }

  const narrow = () => width() < NARROW_WIDTH
  const marginRight = () => (narrow() ? 20 : MARGIN.right)
  const plotWidth = () => Math.max(width() - MARGIN.left - marginRight(), 1)
  const plotHeight = CHART_HEIGHT - MARGIN.top - MARGIN.bottom
  const xAt = (index: number) => MARGIN.left + (plotWidth() * index) / (SESSION_STEPS.length - 1)
  const yAt = (value: number) => MARGIN.top + plotHeight * (1 - value / Y_MAX)
  const valueOf = (series: SeriesView, index: number) =>
    series.commit.steps[SESSION_STEPS[index].id].totalPss

  const linePath = (series: SeriesView) =>
    SESSION_STEPS.map((_, index) => `${index === 0 ? 'M' : 'L'}${xAt(index)},${yAt(valueOf(series, index).mean)}`).join(' ')

  const nearestIndex = (clientX: number) => {
    const rect = frame!.getBoundingClientRect()
    const ratio = (clientX - rect.left - MARGIN.left) / plotWidth()
    return Math.min(Math.max(Math.round(ratio * (SESSION_STEPS.length - 1)), 0), SESSION_STEPS.length - 1)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const current = activeIndex() ?? -1
    if (event.key === 'ArrowRight') {
      setActiveIndex(Math.min(current + 1, SESSION_STEPS.length - 1))
    } else if (event.key === 'ArrowLeft') {
      setActiveIndex(Math.max(current - 1, 0))
    } else if (event.key === 'Escape') {
      setActiveIndex(null)
    } else {
      return
    }
    event.preventDefault()
    console.debug(`${KEYBOARD_LOG_TAG} keyboard index=${activeIndex()}`)
  }

  const tooltipOnRight = () => (activeIndex() ?? 0) < SESSION_STEPS.length / 2

  return (
    <figure class="memory-chart" aria-labelledby="session-memory-title">
      <div class="memory-chart__header">
        <div>
          <h4 class="memory-chart__title" id="session-memory-title">Memory across three games in a row</h4>
          <p class="memory-chart__subtitle">
            Memory after each step, in MB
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

      <ul class="memory-chart__legend" aria-label="Series">
        <For each={SERIES}>
          {(series) => (
            <li>
              <span class={`memory-chart__line-key memory-chart__line-key--${series.key}`} aria-hidden="true" />
              {series.legend}
            </li>
          )}
        </For>
      </ul>

      <Show
        when={!tableView()}
        fallback={
          <table class="memory-chart__table">
            <caption class="memory-chart__sr-only">Total memory by step, before and after</caption>
            <thead>
              <tr>
                <th scope="col">Step</th>
                <th scope="col">Before (MB)</th>
                <th scope="col">After (MB)</th>
              </tr>
            </thead>
            <tbody>
              <For each={SESSION_STEPS}>
                {(step, index) => (
                  <tr>
                    <th scope="row">{step.label}</th>
                    <td>{formatMb(valueOf(SERIES[0], index()).mean)} ({formatRange(valueOf(SERIES[0], index()))})</td>
                    <td>{formatMb(valueOf(SERIES[1], index()).mean)} ({formatRange(valueOf(SERIES[1], index()))})</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        }
      >
        <div
          class="memory-chart__frame"
          ref={attachFrame}
          tabindex="0"
          role="group"
          aria-label="Line chart. Use the left and right arrow keys to read each step."
          onKeyDown={onKeyDown}
          onBlur={() => setActiveIndex(null)}
          onPointerMove={(event) => setActiveIndex(nearestIndex(event.clientX))}
          onPointerLeave={() => setActiveIndex(null)}
        >
          <svg width={width()} height={CHART_HEIGHT} role="img" aria-hidden="true">
            <For each={Y_TICKS}>
              {(tick) => (
                <g>
                  <line class="memory-chart__grid" x1={MARGIN.left} x2={MARGIN.left + plotWidth()} y1={yAt(tick)} y2={yAt(tick)} />
                  <text class="memory-chart__axis-label" x={MARGIN.left - 8} y={yAt(tick)} text-anchor="end" dominant-baseline="middle">
                    {formatMb(tick)}
                  </text>
                </g>
              )}
            </For>
            <For each={SESSION_STEPS}>
              {(step, index) => (
                <Show when={step.axis}>
                  <text
                    class="memory-chart__axis-label"
                    x={xAt(index())}
                    y={CHART_HEIGHT - MARGIN.bottom + 20}
                    text-anchor="middle"
                  >
                    <For each={((narrow() ? step.short : step.axis) ?? '').split('\n')}>
                      {(line, lineIndex) => (
                        <tspan x={xAt(index())} dy={lineIndex() === 0 ? 0 : 13}>{line}</tspan>
                      )}
                    </For>
                  </text>
                </Show>
              )}
            </For>

            <Show when={activeIndex() !== null}>
              <line class="memory-chart__crosshair" x1={xAt(activeIndex()!)} x2={xAt(activeIndex()!)} y1={MARGIN.top} y2={MARGIN.top + plotHeight} />
            </Show>

            <For each={SERIES}>
              {(series) => (
                <g class={`memory-chart__series memory-chart__series--${series.key}`}>
                  <path d={linePath(series)} fill="none" />
                  <For each={SESSION_STEPS}>
                    {(_, index) => (
                      <circle cx={xAt(index())} cy={yAt(valueOf(series, index()).mean)} r="4" />
                    )}
                  </For>
                </g>
              )}
            </For>

            <Show when={!narrow()}>
              <For each={SERIES}>
                {(series) => {
                  const last = SESSION_STEPS.length - 1
                  return (
                    <text class="memory-chart__end-label" x={xAt(last) + 12} y={yAt(valueOf(series, last).mean)} dominant-baseline="middle">
                      {series.name} {formatMb(valueOf(series, last).mean)}
                    </text>
                  )
                }}
              </For>
            </Show>
          </svg>

          <Show when={activeIndex() !== null}>
            <div
              class="memory-chart__tooltip"
              role="status"
              style={{
                left: `${xAt(activeIndex()!)}px`,
                transform: tooltipOnRight() ? 'translateX(14px)' : 'translateX(calc(-100% - 14px))',
              }}
            >
              <p class="memory-chart__tooltip-step">{SESSION_STEPS[activeIndex()!].label}</p>
              <For each={SERIES}>
                {(series) => (
                  <p class="memory-chart__tooltip-row">
                    <span class={`memory-chart__line-key memory-chart__line-key--${series.key}`} aria-hidden="true" />
                    <strong>{formatMb(valueOf(series, activeIndex()!).mean)} MB</strong>
                    <span class="memory-chart__tooltip-name">
                      {series.name} ({formatRange(valueOf(series, activeIndex()!))})
                    </span>
                  </p>
                )}
              </For>
            </div>
          </Show>
        </div>
      </Show>

      <figcaption class="memory-chart__caption">
        Memory is PSS, the share of the phone’s RAM that Android attributes to the app. Each line is the mean of 3 runs
        of a release build on a Samsung SM-S166V, measured Dec 3, 2026; ranges are in the tooltip and table.
      </figcaption>
    </figure>
  )
}
