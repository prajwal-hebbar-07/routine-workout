'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  getExerciseGuide,
  getExerciseGuideId,
  type ExerciseGuide,
} from '../exercise-guides';
import { getSessionForDate } from '../workout-data';
import styles from './test.module.css';

type TestStatus = 'pending' | 'pass' | 'fail';

type TestExercise = {
  guideId: string;
  name: string;
  prescription: string;
  group: string;
  guide: ExerciseGuide;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? '/api';
const storageKey = 'routine-workout-qa-v1';

function buildExerciseCatalog() {
  const start = new Date(2026, 6, 13);
  const seen = new Set<string>();
  const catalog: TestExercise[] = [];

  for (let offset = 0; offset < 14; offset += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + offset);
    const session = getSessionForDate(date);

    for (const exercise of session.exercises) {
      const guideId = getExerciseGuideId(exercise.id);
      const guide = getExerciseGuide(exercise.id);
      if (seen.has(guideId) || !guide) continue;

      seen.add(guideId);
      catalog.push({
        guideId,
        name: exercise.name,
        prescription: exercise.prescription,
        group: session.label,
        guide,
      });
    }
  }

  return catalog;
}

const exerciseCatalog = buildExerciseCatalog();

const smokeTests = [
  {
    id: 'app-checkin',
    title: 'Readiness persists',
    instruction:
      'Enter sleep, energy and stiffness, refresh, and confirm they remain.',
  },
  {
    id: 'app-progress',
    title: 'Progress updates',
    instruction:
      'Complete two exercises and confirm the count and percentage change.',
  },
  {
    id: 'app-history',
    title: 'Workout history persists',
    instruction:
      'Finish a workout, refresh, and confirm the day stays complete.',
  },
  {
    id: 'app-days',
    title: 'Weekly navigation',
    instruction: 'Select different days and confirm the correct plan appears.',
  },
  {
    id: 'app-player',
    title: 'Guided workout sequence',
    instruction:
      'Start a session and check Next, Previous and completion controls.',
  },
  {
    id: 'app-timer',
    title: 'Rest timer',
    instruction:
      'Start and stop the timer and confirm it counts once per second.',
  },
  {
    id: 'app-coach',
    title: 'Routine Coach',
    instruction:
      'Ask a question and confirm today’s workout context is included.',
  },
  {
    id: 'app-mobile',
    title: 'Mobile layout',
    instruction:
      'Test around 390 px wide and confirm there is no horizontal overflow.',
  },
];

function ResultButtons({
  value,
  onChange,
}: {
  value: TestStatus;
  onChange: (status: TestStatus) => void;
}) {
  return (
    <div className={styles.resultButtons} aria-label="Test result">
      <button
        aria-pressed={value === 'pass'}
        className={value === 'pass' ? styles.pass : ''}
        onClick={() => onChange(value === 'pass' ? 'pending' : 'pass')}
        type="button"
      >
        Pass
      </button>
      <button
        aria-pressed={value === 'fail'}
        className={value === 'fail' ? styles.fail : ''}
        onClick={() => onChange(value === 'fail' ? 'pending' : 'fail')}
        type="button"
      >
        Fail
      </button>
    </div>
  );
}

function ProgressRing({
  label,
  passed,
  total,
}: {
  label: string;
  passed: number;
  total: number;
}) {
  const percentage = total ? Math.round((passed / total) * 100) : 0;

  return (
    <div className={styles.progressRing}>
      <div>
        <svg aria-hidden="true" viewBox="0 0 120 120">
          <circle className={styles.ringTrack} cx="60" cy="60" r="52" />
          <circle
            className={styles.ringValue}
            cx="60"
            cy="60"
            pathLength="100"
            r="52"
            strokeDasharray={`${percentage} ${100 - percentage}`}
          />
        </svg>
        <strong>{percentage}%</strong>
      </div>
      <span>{label}</span>
      <small>
        {passed} / {total} passed
      </small>
    </div>
  );
}

export default function TestPage() {
  const [videoResults, setVideoResults] = useState<Record<string, TestStatus>>(
    {},
  );
  const [appResults, setAppResults] = useState<Record<string, TestStatus>>({});
  const [activeGuideId, setActiveGuideId] = useState(
    exerciseCatalog[0]?.guideId ?? '',
  );
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [apiState, setApiState] = useState<
    'idle' | 'checking' | 'online' | 'offline'
  >('idle');
  const [reportCopied, setReportCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          videoResults?: Record<string, TestStatus>;
          appResults?: Record<string, TestStatus>;
          notes?: string;
        };
        setVideoResults(parsed.videoResults ?? {});
        setAppResults(parsed.appResults ?? {});
        setNotes(parsed.notes ?? '');
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ videoResults, appResults, notes }),
    );
  }, [appResults, hydrated, notes, videoResults]);

  const activeExercise =
    exerciseCatalog.find(({ guideId }) => guideId === activeGuideId) ??
    exerciseCatalog[0];
  const filteredExercises = exerciseCatalog.filter((exercise) =>
    `${exercise.name} ${exercise.group}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const videoSummary = useMemo(
    () => ({
      pass: exerciseCatalog.filter(
        ({ guideId }) => videoResults[guideId] === 'pass',
      ).length,
      fail: exerciseCatalog.filter(
        ({ guideId }) => videoResults[guideId] === 'fail',
      ).length,
    }),
    [videoResults],
  );
  const appSummary = useMemo(
    () => ({
      pass: smokeTests.filter(({ id }) => appResults[id] === 'pass').length,
      fail: smokeTests.filter(({ id }) => appResults[id] === 'fail').length,
    }),
    [appResults],
  );
  const groupSummaries = useMemo(() => {
    const groups = new Map<
      string,
      { label: string; total: number; pass: number; fail: number }
    >();

    for (const exercise of exerciseCatalog) {
      const current = groups.get(exercise.group) ?? {
        label: exercise.group,
        total: 0,
        pass: 0,
        fail: 0,
      };
      current.total += 1;
      if (videoResults[exercise.guideId] === 'pass') current.pass += 1;
      if (videoResults[exercise.guideId] === 'fail') current.fail += 1;
      groups.set(exercise.group, current);
    }

    return [...groups.values()];
  }, [videoResults]);
  const videoReviewed = videoSummary.pass + videoSummary.fail;
  const appReviewed = appSummary.pass + appSummary.fail;
  const overallPassed = videoSummary.pass + appSummary.pass;
  const overallTotal = exerciseCatalog.length + smokeTests.length;
  const releaseSteps: Array<{
    label: string;
    detail: string;
    status: TestStatus | 'progress';
  }> = [
    {
      label: 'Services',
      detail:
        apiState === 'online'
          ? 'Web and API available'
          : apiState === 'offline'
            ? 'API needs attention'
            : 'Run the API check',
      status:
        apiState === 'online'
          ? 'pass'
          : apiState === 'offline'
            ? 'fail'
            : apiState === 'checking'
              ? 'progress'
              : 'pending',
    },
    {
      label: 'Videos',
      detail: `${videoReviewed} of ${exerciseCatalog.length} reviewed`,
      status: videoSummary.fail
        ? 'fail'
        : videoSummary.pass === exerciseCatalog.length
          ? 'pass'
          : videoReviewed
            ? 'progress'
            : 'pending',
    },
    {
      label: 'Application',
      detail: `${appReviewed} of ${smokeTests.length} reviewed`,
      status: appSummary.fail
        ? 'fail'
        : appSummary.pass === smokeTests.length
          ? 'pass'
          : appReviewed
            ? 'progress'
            : 'pending',
    },
    {
      label: 'Evidence',
      detail: notes.trim() ? 'Notes recorded' : 'Add notes if needed',
      status: notes.trim() ? 'progress' : 'pending',
    },
    {
      label: 'Release',
      detail:
        overallPassed === overallTotal && apiState === 'online'
          ? 'Ready to copy report'
          : 'Complete checks first',
      status:
        overallPassed === overallTotal && apiState === 'online'
          ? 'pass'
          : videoSummary.fail + appSummary.fail
            ? 'fail'
            : 'pending',
    },
  ];

  function updateVideoResult(guideId: string, status: TestStatus) {
    setVideoResults((current) => ({ ...current, [guideId]: status }));
  }

  function updateAppResult(testId: string, status: TestStatus) {
    setAppResults((current) => ({ ...current, [testId]: status }));
  }

  async function checkApi() {
    setApiState('checking');
    try {
      const response = await fetch(`${apiUrl}/health`);
      setApiState(response.ok ? 'online' : 'offline');
    } catch {
      setApiState('offline');
    }
  }

  async function copyReport() {
    const lines = [
      'Routine Workout QA report',
      `Generated: ${new Date().toLocaleString('en-IN')}`,
      `Browser: ${window.navigator.userAgent}`,
      `API: ${apiState}`,
      '',
      `Videos: ${videoSummary.pass}/${exerciseCatalog.length} passed; ${videoSummary.fail} failed`,
      ...exerciseCatalog.map(
        ({ guideId, name }) =>
          `- ${name}: ${videoResults[guideId] ?? 'pending'}`,
      ),
      '',
      `Application: ${appSummary.pass}/${smokeTests.length} passed; ${appSummary.fail} failed`,
      ...smokeTests.map(
        ({ id, title }) => `- ${title}: ${appResults[id] ?? 'pending'}`,
      ),
      '',
      'Notes:',
      notes || 'None',
    ];

    await window.navigator.clipboard.writeText(lines.join('\n'));
    setReportCopied(true);
    window.setTimeout(() => setReportCopied(false), 2_000);
  }

  function resetResults() {
    if (!window.confirm('Clear all test results and notes?')) return;
    setVideoResults({});
    setAppResults({});
    setNotes('');
    setApiState('idle');
  }

  return (
    <main className={styles.testPage}>
      <header className={styles.header}>
        <a className={styles.brand} href="/">
          R<span>/</span>W
        </a>
        <div>
          <span>Internal route</span>
          <strong>Application test lab</strong>
        </div>
        <a className={styles.backLink} href="/">
          Back to workout
        </a>
      </header>

      <section className={styles.hero}>
        <div>
          <p>Quality assurance / local only</p>
          <h1>Test every movement before you train.</h1>
          <span>
            Video results, smoke tests and notes are saved only in this browser.
          </span>
        </div>
        <div className={styles.scoreboard}>
          <div>
            <strong>{videoSummary.pass}</strong>
            <span>of {exerciseCatalog.length} videos passed</span>
          </div>
          <div>
            <strong>{appSummary.pass}</strong>
            <span>of {smokeTests.length} app tests passed</span>
          </div>
          <div
            className={
              videoSummary.fail + appSummary.fail ? styles.hasFailures : ''
            }
          >
            <strong>{videoSummary.fail + appSummary.fail}</strong>
            <span>failures</span>
          </div>
        </div>
      </section>

      <section className={styles.healthBar}>
        <div>
          <span>Web</span>
          <strong>routine.hebbars.in</strong>
        </div>
        <div>
          <span>API</span>
          <strong>routine.hebbars.in/api</strong>
        </div>
        <div>
          <span>Status</span>
          <strong className={styles[apiState]}>{apiState}</strong>
        </div>
        <button
          disabled={apiState === 'checking'}
          onClick={() => void checkApi()}
          type="button"
        >
          {apiState === 'checking' ? 'Checking…' : 'Check API'}
        </button>
      </section>

      <section className={styles.visualSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p>01 / Visual overview</p>
            <h2>Testing document, visualized</h2>
          </div>
          <span className={styles.visualLegend}>
            <i className={styles.pass} /> Passed
            <i className={styles.fail} /> Failed
            <i className={styles.pending} /> Pending
          </span>
        </div>

        <div className={styles.visualGrid}>
          <div className={styles.ringPanel}>
            <ProgressRing
              label="Video coverage"
              passed={videoSummary.pass}
              total={exerciseCatalog.length}
            />
            <ProgressRing
              label="Application"
              passed={appSummary.pass}
              total={smokeTests.length}
            />
            <ProgressRing
              label="Overall release"
              passed={overallPassed}
              total={overallTotal}
            />
          </div>

          <div className={styles.coveragePanel}>
            <div className={styles.visualPanelHeading}>
              <div>
                <span>Coverage by routine</span>
                <strong>Where testing stands</strong>
              </div>
              <small>{videoReviewed} reviewed</small>
            </div>
            <div className={styles.coverageBars}>
              {groupSummaries.map((group) => {
                const passWidth = (group.pass / group.total) * 100;
                const failWidth = (group.fail / group.total) * 100;
                return (
                  <div className={styles.coverageRow} key={group.label}>
                    <div>
                      <span>{group.label}</span>
                      <small>
                        {group.pass} pass · {group.fail} fail · {group.total}{' '}
                        total
                      </small>
                    </div>
                    <div className={styles.barTrack}>
                      <i
                        className={styles.barPass}
                        style={{ width: `${passWidth}%` }}
                      />
                      <i
                        className={styles.barFail}
                        style={{
                          left: `${passWidth}%`,
                          width: `${failWidth}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.visualLowerGrid}>
          <div className={styles.heatmapPanel}>
            <div className={styles.visualPanelHeading}>
              <div>
                <span>Exercise matrix</span>
                <strong>26-video status map</strong>
              </div>
              <small>Tap a cell to inspect it</small>
            </div>
            <div className={styles.heatmap}>
              {exerciseCatalog.map((exercise, index) => {
                const status = videoResults[exercise.guideId] ?? 'pending';
                return (
                  <button
                    aria-label={`${exercise.name}: ${status}`}
                    className={`${styles.heatCell} ${styles[status]} ${activeGuideId === exercise.guideId ? styles.selected : ''}`}
                    key={exercise.guideId}
                    onClick={() => setActiveGuideId(exercise.guideId)}
                    title={`${String(index + 1).padStart(2, '0')} · ${exercise.name} · ${status}`}
                    type="button"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.flowPanel}>
            <div className={styles.visualPanelHeading}>
              <div>
                <span>Release flow</span>
                <strong>From startup to report</strong>
              </div>
            </div>
            <div className={styles.releaseFlow}>
              {releaseSteps.map((step, index) => (
                <div
                  className={`${styles.flowStep} ${styles[step.status]}`}
                  key={step.label}
                >
                  <i>{index + 1}</i>
                  <div>
                    <strong>{step.label}</strong>
                    <span>{step.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.videoSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p>02 / Demonstrations</p>
            <h2>Exercise video tests</h2>
          </div>
          <code>pnpm test:videos</code>
        </div>

        <div className={styles.videoWorkspace}>
          <aside className={styles.exerciseIndex}>
            <label>
              <span>Find an exercise</span>
              <input
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Squat, shoulder, mobility…"
                type="search"
                value={search}
              />
            </label>
            <div className={styles.exerciseList}>
              {filteredExercises.map((exercise, index) => {
                const result = videoResults[exercise.guideId] ?? 'pending';
                return (
                  <div
                    className={`${styles.exerciseItem} ${activeGuideId === exercise.guideId ? styles.active : ''}`}
                    key={exercise.guideId}
                  >
                    <button
                      className={styles.exerciseSelect}
                      onClick={() => setActiveGuideId(exercise.guideId)}
                      type="button"
                    >
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <strong>{exercise.name}</strong>
                        <small>{exercise.group}</small>
                      </div>
                      <i className={styles[result]} />
                    </button>
                    <ResultButtons
                      onChange={(status) =>
                        updateVideoResult(exercise.guideId, status)
                      }
                      value={result}
                    />
                  </div>
                );
              })}
            </div>
          </aside>

          {activeExercise && (
            <article className={styles.videoTester}>
              <div className={styles.videoFrame}>
                <iframe
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={`https://www.youtube-nocookie.com/embed/${activeExercise.guide.videoId}?rel=0&cc_load_policy=1`}
                  title={`${activeExercise.name}: ${activeExercise.guide.videoTitle}`}
                />
              </div>
              <div className={styles.videoMeta}>
                <div>
                  <p>{activeExercise.group}</p>
                  <h3>{activeExercise.name}</h3>
                  <span>{activeExercise.prescription}</span>
                </div>
                <ResultButtons
                  onChange={(status) =>
                    updateVideoResult(activeExercise.guideId, status)
                  }
                  value={videoResults[activeExercise.guideId] ?? 'pending'}
                />
              </div>
              <div className={styles.guideReview}>
                <div>
                  <p>Compare these steps to the video</p>
                  <ol>
                    {activeExercise.guide.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div className={styles.reviewNotes}>
                  <div>
                    <strong>Watch for</strong>
                    <p>{activeExercise.guide.watchFor}</p>
                  </div>
                  <div>
                    <strong>Make it easier</strong>
                    <p>{activeExercise.guide.easier}</p>
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeExercise.guide.videoId}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open source video ↗
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className={styles.appSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p>03 / Regression</p>
            <h2>Application smoke tests</h2>
          </div>
          <a href="/">Open daily application ↗</a>
        </div>
        <div className={styles.smokeGrid}>
          {smokeTests.map((test, index) => (
            <article key={test.id}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{test.title}</h3>
              <p>{test.instruction}</p>
              <ResultButtons
                onChange={(status) => updateAppResult(test.id, status)}
                value={appResults[test.id] ?? 'pending'}
              />
            </article>
          ))}
        </div>
      </section>

      <section className={styles.reportSection}>
        <div>
          <p>04 / Evidence</p>
          <h2>Test notes and report</h2>
          <span>
            Record the failed exercise, expected behaviour, actual behaviour and
            any screenshot filename.
          </span>
        </div>
        <div>
          <textarea
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Example: VID-03 — Wall slide video did not load in Safari…"
            rows={7}
            value={notes}
          />
          <div className={styles.reportActions}>
            <button onClick={() => void copyReport()} type="button">
              {reportCopied ? 'Report copied' : 'Copy test report'}
            </button>
            <button onClick={resetResults} type="button">
              Reset results
            </button>
            <code>docs/TESTING.md</code>
          </div>
        </div>
      </section>
    </main>
  );
}
