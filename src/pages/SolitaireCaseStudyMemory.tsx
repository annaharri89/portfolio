import { Show } from 'solid-js'
import type { JSX } from 'solid-js'
import { A } from '@solidjs/router'
import CaseStudyCard from '../components/caseStudy/CaseStudyCard'
import CaseStudyImage from '../components/caseStudy/CaseStudyImage'
import { CaseStudyLightboxProvider } from '../components/caseStudy/CaseStudyLightbox'
import RetentionPathsDiagram from '../components/caseStudy/charts/RetentionPathsDiagram'
import SessionMemoryChart from '../components/caseStudy/charts/SessionMemoryChart'
import Hero from '../components/Hero'
import ProjectDetailMetricGrid from '../components/ProjectDetailMetricGrid'
import ProjectDetailStatTile from '../components/ProjectDetailStatTile'
import { ROUTES } from '../constants/routes'
import { isUpworkMode, UPWORK_PROFILE_URL } from '../constants/upwork'

const IMG_MEMORY = '/work/solitaire-memory'

function InlineCode(props: { children: string }) {
  return <code class="case-study__inline-code">{props.children}</code>
}

function ProblemHeading(props: { title: string; children: JSX.Element }) {
  return (
    <>
      <p class="case-study__kicker">Problem</p>
      <h3 class="case-study__section-title case-study__section-title--accent">{props.title}</h3>
      <p class="case-study__section-lead">{props.children}</p>
    </>
  )
}

/** How the same leak usually looks in a native Android or iOS app. */
function PlatformEquivalent(props: { children: JSX.Element }) {
  return <span class="case-study__platform-equivalent"> {props.children}</span>
}

function MemoryContent() {
  return (
    <>
      <Hero
        title="Why a Kotlin Multiplatform app kept its memory after leaving a screen"
        subtitle="Solitaire & FreeCell (KMP): what held it, and how I fixed it."
        variant="compact"
      />
      <section
        class="project-detail case-study"
        id="solitaire-case-study-memory"
        aria-label="Case study: fixing memory leaks in a Kotlin Multiplatform app"
      >
        <div class="site-container">
          <article class="case-study__doc" id="case-study-memory">
            <div class="case-study__hero-band" style={{ 'border-radius': 'var(--radius-lg)', 'margin-bottom': 0 }}>
              <div class="case-study__hero-band-inner">
                <h3 class="case-study__doc-intro-title">
                  Closed screens now give their memory back,{' '}
                  <span class="case-study__headline-accent">about 1.3 GB down to about 300 MB</span>
                </h3>
                <p class="case-study__section-lead" style={{ 'margin-top': 'var(--spacing-sm)' }}>
                  I am building a Solitaire and FreeCell app to learn Kotlin Multiplatform, with Android and iOS sharing
                  most of their code. The app was leaking memory: each game screen stayed in memory after it closed,
                  along with its large decoded images, so three games in a row took it to about 1.3 GB on a mid-range
                  Android phone. I used heap dumps to find the three references holding those screens, fixed them in
                  the shared Kotlin code, and measured each fix in its own build. Memory now returns to about 300 MB
                  after every game, and the same fixes bring an iPhone and an iPad from about 1.8 GB to about 300 MB.
                </p>
                <div class="case-study__hero-chips">
                  <span class="case-study__chip">Kotlin Multiplatform · Android & iOS</span>
                  <span class="case-study__chip">Release builds on Android, iPhone and iPad</span>
                  <span class="case-study__chip">Heap dumps · Android Studio Profiler</span>
                </div>
              </div>
            </div>

            <section class="case-study__section">
              <ProblemHeading title="Screens that had closed were still in memory">
                In the build before any memory work, every game added 330–380 MB of memory that was still held after
                returning Home, bringing the app to about 590 MB after the first game, 920 MB after the second and
                1,300 MB after the third. The screens that housed the games were gone, but something still referenced
                them, and with them their decoded images. By the end, 907–987 MB had been pushed out to swap. Swap hid
                the problem on my test phone, which has 3.4 GB of RAM. With less headroom it did not: on a 2 GB
                emulator, Android killed the app soon after the player switched away.
              </ProblemHeading>
              <CaseStudyCard
                kicker="Approach"
                title="Three references outlived their screens"
                outcome="With the images already cropped, the leak fixes took memory held one minute after the third game from 909–916 MB to 283–286 MB, and swap from 451–623 MB to about 31 MB."
                takeaway="Find out who is holding the memory before choosing a fix. I had planned to lower the image cache limit, but GPU memory was already coming back on its own, so that would not have helped. The part I would revisit is coverage. Three holders is what I found, not proof that there are no more, and leaving a screen in the middle of a drag is still unchecked."
              >
                <p>
                  GPU memory came back by itself, so the leak was in decoded images on the CPU side. Heap dumps taken
                  after a screen closed showed what still referenced them. In one taken on Home after a single game,
                  256 bitmaps still held 293 MB of native memory (a debug build, so its sizes differ from the release
                  numbers). Following one of those images back showed what was holding it:
                </p>
                <CaseStudyImage
                  src={`${IMG_MEMORY}/heapdump-chain-before-a.png`}
                  caption="One 5.9 MB image traced to its GC root · click to enlarge"
                  enlargedDescription="Android Studio reference tree, read from the bottom up: the coroutine dispatcher's timer queue (GameWindowCoroutineDispatcher, AndroidGameWindowNoActivity) still holds a delay that has already run; that delay holds a coroutine started by the game screen, which holds the board renderer (79 MB retained), which holds FaceCardPuppetAssets and a 5.9 MB bitmap"
                  variant="inline"
                />
                <p>
                  Read from the bottom up, the timer queue still holds a delay that has already run, which holds the
                  game screen’s coroutine, its board renderer (79 MB retained) and the image. Each holder I found was a
                  different object, and each has a familiar Android or iOS counterpart. I built the commits between C
                  and D on their own to see what each fix did:
                </p>
                <ul>
                  <li>
                    <strong>An observer not tied to the screen’s lifecycle.</strong> A screen’s viewport listener only
                    closed on the next viewport change, so a screen cleared without a rotation stayed reachable. I now
                    close the listeners of screens that are no longer attached. This fix alone took the memory held
                    after three games from about 911 MB to about 484 MB. Memory stopped climbing after the first game,
                    but about 230 MB of native memory stayed held, which fits one closed game screen still reachable
                    through the second path below.
                    <PlatformEquivalent>
                      Natively, this is a listener with no cleanup in <InlineCode>onDestroy</InlineCode> or{' '}
                      <InlineCode>DisposableEffect</InlineCode>, or a <InlineCode>NotificationCenter</InlineCode>{' '}
                      observer that is never removed.
                    </PlatformEquivalent>
                  </li>
                  <li>
                    <strong>A library queue that kept finished work.</strong> The UI library’s timer queue does not
                    clear a slot when it removes a finished task, so delayed coroutines that had already run stayed
                    reachable, and so did the screens they referenced. The bug is in the library, so I worked around
                    it in app code: when a screen is cleared, a few short no-op delays overwrite the stale slots. This
                    took the total from about 484 MB to about 282 MB, and native memory on Home from about 230 MB to
                    about 33 MB.
                    <PlatformEquivalent>
                      This is the “obsolete reference” bug from <em>Effective Java</em>: a collection that shrinks
                      without nulling the slot it vacated, so the garbage collector still sees the old object.
                    </PlatformEquivalent>
                  </li>
                  <li>
                    <strong>A coroutine that was never cancelled.</strong> Releasing a drag on the purchase sheet
                    launched a settle animation in a scope that outlives the sheet, and nothing cancelled it when the
                    sheet closed, so it held the sheet and its images. I now keep the job and cancel it on close and
                    before each new drag. This session never opens the sheet, so the fix does not show here (282
                    against 284 MB, inside the run-to-run spread). In a debug build each open had cost about 15 MB,
                    and after the fix it stayed flat over five opens.
                    <PlatformEquivalent>
                      Natively, this is work launched in <InlineCode>GlobalScope</InlineCode> instead of{' '}
                      <InlineCode>lifecycleScope</InlineCode>, or a Swift <InlineCode>Task</InlineCode> that nothing
                      cancels when its view controller goes away.
                    </PlatformEquivalent>
                  </li>
                </ul>
                <RetentionPathsDiagram />
                <p>
                  The screenshot shows the timer-queue path. To check the second one, I wrote a short script that reads
                  the same dump and removes each path in turn. The benchmark fits this: with only the listener fix, the
                  app still held about 230 MB of native memory after each game, about one game screen’s worth. My reading
                  is that the timer queue kept the most recent screen, since later delays overwrite the older stale
                  slots; I have not confirmed that with a heap dump of that build. The Profiler’s “nearest GC root” option was no help here. It pointed at a <InlineCode>WeakHashMap</InlineCode>{' '}
                  entry, which does not keep anything alive, so I followed the strong references by hand.
                </p>
                <p>
                  About 370 MB of the drop came from earlier work, mainly storing images cropped; the leak fixes take it
                  from about 911 to about 300 MB.
                </p>
                <p>
                  All three fixes are in the shared Kotlin code (<InlineCode>commonMain</InlineCode>), so the iOS app
                  gets the same changes; the iPhone and iPad results below confirm it for the first and current builds. A fourth fix, for zoom and pan handlers left on
                  the root view, is only in internal preview screens, so it is not part of these numbers. The current
                  build holds about 30 MB more than D after each game, and it stays level rather than growing. It
                  includes a month of other work, and I have not broken that difference down yet.
                </p>
              </CaseStudyCard>
            </section>

            <section class="case-study__section">
              <h3 class="case-study__block-title">Before and after on an Android phone</h3>
              <p class="case-study__section-lead">
                Memory after each step of three games in a row, on the build with the leak (gray) and on the current
                build, after the fixes (red).
              </p>
              <div style={{ 'margin-top': 'var(--spacing-md)' }}>
                <ProjectDetailMetricGrid columns="4">
                  <ProjectDetailStatTile label="Device" value="Samsung SM-S166V · 3.4 GB RAM · Android 16" metric={false} />
                  <ProjectDetailStatTile label="Method" value="Release builds · 3 runs per build" metric={false} />
                  <ProjectDetailStatTile label="Held after three games" value="1,284 → 314 MB" />
                  <ProjectDetailStatTile label="Peak in one session" value="1,446 → 556 MB" />
                </ProjectDetailMetricGrid>
              </div>
              <SessionMemoryChart />
            </section>

            <section class="case-study__section">
              <h3 class="case-study__block-title">Watching it live in Android Studio’s Profiler</h3>
              <p class="case-study__section-lead">
                I ran the same steps once more on each build with the Profiler attached, to watch memory change over
                time. Before, memory steps up with each game and stays up. After, it rises while each game is open and drops back to about 300 MB
                every time the app returns Home.
              </p>
              <div class="case-study__card" style={{ display: 'flex', 'flex-direction': 'column', gap: 'var(--spacing-md)' }}>
                <CaseStudyImage
                  src={`${IMG_MEMORY}/profiler-before-a.jpg`}
                  caption="Before (build A): one step up per game, ending at 1.3 GB · axis tops out at 2 GB"
                  enlargedDescription="Android Studio Profiler memory timeline for build A, rising in three steps to about 1.3 GB"
                  variant="default"
                />
                <CaseStudyImage
                  src={`${IMG_MEMORY}/profiler-after-e.jpg`}
                  caption="After (current build): back to the same level after every game, ending at 310 MB · axis tops out at 640 MB"
                  enlargedDescription="Android Studio Profiler memory timeline for the current build, rising to about 550 MB during each game and returning to about 300 MB on Home"
                  variant="default"
                />
              </div>
            </section>

            <section class="case-study__section">
              <h3 class="case-study__block-title">On a 2 GB device, switching to another app</h3>
              <p class="case-study__section-lead">
                To see what the leak would mean on a phone with less memory, I ran the first and the current build on
                an Android 16 emulator with 2 GB of RAM. The script played up to the start of the third game, went to
                the launcher, opened Chrome, Maps, Photos and Camera for 15 seconds each, then switched back to the
                game. When the player left, build A was holding about 1.2 GB and the current build about 350 MB.
              </p>
              <div class="case-study__card" style={{ display: 'flex', 'flex-direction': 'column', gap: 'var(--spacing-md)' }}>
                <ul class="case-study__card-prose">
                  <li>
                    <strong>Before (build A):</strong> Android killed the app while Maps was opening, and recorded low
                    memory as the reason. Switching back started the app from scratch, on the Home screen instead of
                    the game. Android’s low-memory killer stopped other processes 45 times during the run.
                  </li>
                  <li>
                    <strong>After (current build):</strong> the app was never killed. Switching back took 362 ms and
                    showed the game where the player left it. The low-memory killer stopped other processes 4 times.
                  </li>
                </ul>
                <p class="text-sm text-neutral-600">
                  One run of each build, on an emulator rather than a real low-end phone, each after a reboot. The
                  script also launched YouTube, which never came to the front in either run. The emulator reports no
                  graphics memory, so its totals are lower than the phone’s and are only compared with each other.
                </p>
              </div>
            </section>

            <section class="case-study__section">
              <h3 class="case-study__block-title">On an iPhone and an iPad</h3>
              <p class="case-study__section-lead">
                The fixes are in shared Kotlin code, so I ran the first and the current build on an iPhone and an iPad,
                with no iOS-specific changes, going through the same steps as on Android.
              </p>
              <ProjectDetailMetricGrid columns="4">
                <ProjectDetailStatTile label="Device" value="iPhone 15 Plus · iOS 27" metric={false} />
                <ProjectDetailStatTile label="Method" value="Release builds · 3 runs per build" metric={false} />
                <ProjectDetailStatTile label="Held after three games" value="1,818 → 335 MB" />
                <ProjectDetailStatTile label="Peak in one session" value="2,226 → 751 MB" />
              </ProjectDetailMetricGrid>
              <div style={{ 'margin-top': 'var(--spacing-md)' }}>
                <ProjectDetailMetricGrid columns="4">
                  <ProjectDetailStatTile label="Device" value="iPad Air 11-inch (M2) · iOS 27" metric={false} />
                  <ProjectDetailStatTile label="Method" value="Release builds · 3 runs per build" metric={false} />
                  <ProjectDetailStatTile label="Held after three games" value="1,827 → 298 MB" />
                  <ProjectDetailStatTile label="Peak in one session" value="2,232 → 748 MB" />
                </ProjectDetailMetricGrid>
              </div>
              <div class="case-study__card" style={{ display: 'flex', 'flex-direction': 'column', gap: 'var(--spacing-md)', 'margin-top': 'var(--spacing-md)' }}>
                <p>
                  Before the fixes, each game added 400–700 MB that was still held after returning Home. About a
                  minute after the third game, the first build held 1,817–1,820 MB on the iPhone and 1,825–1,829 MB on
                  the iPad; the current build held 305–360 MB and 280–330 MB.
                </p>
                <p class="text-sm text-neutral-600">
                  The measure here is the app’s memory footprint, the figure iOS uses when it decides to end an app.
                  It is not the same measure as Android’s PSS, so compare builds within a platform, not across them.
                  Mean of 3 runs, in portrait; measured Dec 5 (iPhone) and Dec 7, 2026 (iPad).
                </p>
              </div>
            </section>

            <section class="case-study__section">
              <div class="case-study__card">
                <p class="case-study__kicker">Method</p>
                <h4 class="case-study__block-title">How I measured it</h4>
                <ul class="case-study__card-prose">
                  <li>
                    I built seven commits as release builds, each in its own git worktree, and installed them on one
                    phone. A script played the same session on each with adb and read{' '}
                    <InlineCode>dumpsys meminfo</InlineCode> after every step: turn on the Monster Mash character pack,
                    then three games (start a nearly finished deal, complete it, watch the celebration screen, go Home),
                    then a minute on Home.
                  </li>
                  <li>
                    The script checked each step from a screenshot: that the pack was equipped, and that the expected
                    screen was showing before it read memory. Like a user, it closed the test ad shown after the third
                    game and any “new character unlocked” dialog first. A run on the wrong screen would have stopped
                    and been retried; none did.
                  </li>
                  <li>
                    Each build ran three times from a fresh launch. The tooltips and tables show the range across runs
                    as well as the mean.
                  </li>
                  <li>
                    Every build carries the same small test patch, which unlocks all packs and deals the same nearly
                    finished game, so the numbers compare builds with each other. They are not the footprint of the
                    shipping app, which is still in development.
                  </li>
                  <li>
                    The Profiler screenshots come from one extra run of the first and the current build with Android
                    Studio attached.
                  </li>
                  <li>
                    The 2 GB test used the same checked script on an Android 16 emulator, rebooted before each build,
                    and read Android’s recorded exit reason and the relaunch time from{' '}
                    <InlineCode>am start -W</InlineCode>.
                  </li>
                  <li>
                    On the iPhone and the iPad, an XCUITest target played the same session by tapping screen positions, checked each
                    screen from a screenshot, and closed ads and dialogs. The app logged its own memory footprint once a
                    second, and each step used the reading taken when that step was checked. The two builds ran three
                    times each, alternating, with Google’s test ads.
                  </li>
                  <li>
                    One Android phone, one Android emulator, one iPhone and one iPad. On iOS, only the first and current
                    builds are measured, and only in portrait.
                  </li>
                </ul>
              </div>
            </section>

            <div class="project-links mt-8">
              <A href={ROUTES.SOLITAIRE} class="project-link">
                Back to Solitaire & FreeCell (KMP)
              </A>
              <Show
                when={isUpworkMode}
                fallback={
                  <A href={ROUTES.CONTACT} class="project-link">
                    Source available on request
                  </A>
                }
              >
                <a href={UPWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" class="project-link">
                  Source available on request
                </a>
              </Show>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

export default function SolitaireCaseStudyMemory() {
  return (
    <CaseStudyLightboxProvider>
      <MemoryContent />
    </CaseStudyLightboxProvider>
  )
}
