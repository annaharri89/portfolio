import { For } from 'solid-js'

/** Two independent GC-root paths that kept the closed game screen's images alive (build A heap dump). */
const PATHS = [
  { root: 'Root view’s event listeners', via: 'Viewport listener that was never closed', fix: 'Fix 1 cuts this' },
  { root: 'Library timer queue', via: 'Finished delay() coroutine left in its slot', fix: 'Fix 3 cuts this' },
]

export default function RetentionPathsDiagram() {
  return (
    <figure class="memory-chart retention-paths" aria-labelledby="retention-paths-title">
      <h4 class="memory-chart__title" id="retention-paths-title">Two separate paths held the closed screen</h4>
      <p class="memory-chart__subtitle">Each path reached the same objects on its own</p>

      <div class="retention-paths__flow">
        <ul class="retention-paths__roots">
          <For each={PATHS}>
            {(path) => (
              <li class="retention-paths__box">
                <span class="retention-paths__kicker">GC root</span>
                <strong>{path.root}</strong>
                <span class="retention-paths__via">→ {path.via}</span>
                <span class="retention-paths__fix">{path.fix}</span>
              </li>
            )}
          </For>
        </ul>
        <div class="retention-paths__join" aria-hidden="true" />
        <div class="retention-paths__box retention-paths__box--center">
          <strong>Closed game screen’s board renderer</strong>
          <span class="retention-paths__via">79 MB retained</span>
        </div>
        <div class="retention-paths__arrow" aria-hidden="true" />
        <div class="retention-paths__box retention-paths__box--target">
          <strong>256 bitmaps</strong>
          <span class="retention-paths__via">293 MB of native memory</span>
        </div>
      </div>

      <figcaption class="memory-chart__caption">
        From the heap dump above. Removing either path alone left the images reachable; they became garbage only once
        both were gone.
      </figcaption>
    </figure>
  )
}
