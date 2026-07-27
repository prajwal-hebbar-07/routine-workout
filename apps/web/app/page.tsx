'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { getExerciseGuide } from './exercise-guides';
import {
  getDayPlan,
  getProgramWeek,
  getWeek,
  nutritionFocus,
  profile,
  toDateKey,
  type Exercise,
} from './workout-data';
import { useWorkoutProgress } from './use-workout-progress';

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? '/api';

type ChatResponse = {
  message?: string;
  model?: string;
  error?: string;
  detail?: string;
};

function formatLongDate(date: Date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  }).format(date);
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  );
}

function ExerciseRow({
  exercise,
  complete,
  onGuide,
  onToggle,
}: {
  exercise: Exercise;
  complete: boolean;
  onGuide: () => void;
  onToggle: () => void;
}) {
  return (
    <div className={`exercise-row ${complete ? 'is-complete' : ''}`}>
      <button
        aria-label={`${complete ? 'Mark incomplete' : 'Mark complete'}: ${exercise.name}`}
        className="exercise-check"
        onClick={onToggle}
        type="button"
      >
        {complete && <CheckIcon />}
      </button>
      <span className="exercise-copy">
        <strong>{exercise.name}</strong>
        <small>{exercise.cue}</small>
      </span>
      <span className="exercise-dose">
        {exercise.prescription}
        {exercise.rest && <small>{exercise.rest} rest</small>}
      </span>
      <button className="exercise-guide-button" onClick={onGuide} type="button">
        Watch <ArrowIcon />
      </button>
    </div>
  );
}

export default function Home() {
  const [today, setToday] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [workoutOpen, setWorkoutOpen] = useState(false);
  const [activeExercise, setActiveExercise] = useState(0);
  const [restSeconds, setRestSeconds] = useState(0);
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachPrompt, setCoachPrompt] = useState('');
  const [coachAnswer, setCoachAnswer] = useState('');
  const [coachModel, setCoachModel] = useState('');
  const [coachError, setCoachError] = useState('');
  const [coachLoading, setCoachLoading] = useState(false);
  const { logs, stats, updateLog, toggleExercise, finishWorkout } =
    useWorkoutProgress();

  useEffect(() => {
    const timer = window.setInterval(() => setToday(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (restSeconds <= 0) return;
    const timer = window.setInterval(
      () => setRestSeconds((seconds) => Math.max(0, seconds - 1)),
      1_000,
    );
    return () => window.clearInterval(timer);
  }, [restSeconds]);

  const dayPlan = useMemo(() => getDayPlan(selectedDate), [selectedDate]);
  const week = useMemo(() => getWeek(selectedDate), [selectedDate]);
  const weekNumber = getProgramWeek(selectedDate);
  const log = logs[dayPlan.dateKey] ?? {
    completed: false,
    completedExercises: [],
  };
  const completedCount = dayPlan.session.exercises.filter((exercise) =>
    log.completedExercises.includes(exercise.id),
  ).length;
  const totalExercises = dayPlan.session.exercises.length;
  const completion = totalExercises
    ? Math.round((completedCount / totalExercises) * 100)
    : 100;
  const isToday = dayPlan.dateKey === toDateKey(today);
  const currentExercise = dayPlan.session.exercises[activeExercise];
  const currentGuide = currentExercise
    ? getExerciseGuide(currentExercise.id)
    : undefined;

  function chooseDay(date: Date) {
    setSelectedDate(date);
    setActiveExercise(0);
    setWorkoutOpen(false);
  }

  function openWorkout() {
    const firstIncomplete = dayPlan.session.exercises.findIndex(
      (exercise) => !log.completedExercises.includes(exercise.id),
    );
    setActiveExercise(firstIncomplete >= 0 ? firstIncomplete : 0);
    setWorkoutOpen(true);
  }

  function openExerciseGuide(exerciseId: string) {
    const exerciseIndex = dayPlan.session.exercises.findIndex(
      (exercise) => exercise.id === exerciseId,
    );
    if (exerciseIndex < 0) return;
    setActiveExercise(exerciseIndex);
    setWorkoutOpen(true);
  }

  function finishCurrentWorkout() {
    finishWorkout(
      dayPlan.dateKey,
      dayPlan.session.exercises.map((exercise) => exercise.id),
    );
    setWorkoutOpen(false);
    setRestSeconds(0);
  }

  async function askCoach(event?: FormEvent<HTMLFormElement>, preset?: string) {
    event?.preventDefault();
    const question = preset ?? coachPrompt;
    if (!question.trim()) return;

    setCoachOpen(true);
    setCoachLoading(true);
    setCoachError('');
    setCoachAnswer('');
    if (preset) setCoachPrompt(preset);

    const context = [
      `Date: ${dayPlan.dayName}, program week ${weekNumber}.`,
      `Today's session: ${dayPlan.session.label} — ${dayPlan.session.title}.`,
      `Exercises: ${dayPlan.session.exercises.map((exercise) => `${exercise.name} (${exercise.prescription})`).join(', ') || 'rest day'}.`,
      `Completed: ${completedCount}/${totalExercises}.`,
      `Check-in: sleep ${log.sleep ?? 'not logged'} hours, energy ${log.energy ?? 'not logged'}/5, stiffness ${log.stiffness ?? 'not logged'}/5.`,
    ].join('\n');

    try {
      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, context }),
      });
      const data = (await response.json()) as ChatResponse;
      if (!response.ok) {
        throw new Error(
          data.detail ?? data.error ?? 'The coach is unavailable.',
        );
      }
      setCoachAnswer(data.message ?? 'The coach returned an empty response.');
      setCoachModel(data.model ?? '');
    } catch (error) {
      setCoachError(
        error instanceof Error ? error.message : 'Could not reach the coach.',
      );
    } finally {
      setCoachLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <aside className="side-rail" aria-label="Primary navigation">
        <a className="brand-mark" href="#today" aria-label="Routine home">
          R<span>/</span>W
        </a>
        <nav>
          <a className="is-active" href="#today" aria-label="Today">
            <span>01</span> Today
          </a>
          <a href="#week" aria-label="Week">
            <span>02</span> Week
          </a>
          <a href="#fuel" aria-label="Fuel">
            <span>03</span> Fuel
          </a>
        </nav>
        <button
          className="coach-rail-button"
          onClick={() => setCoachOpen(true)}
          type="button"
          aria-label="Open AI coach"
        >
          <BoltIcon />
        </button>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="micro-label">Routine / personal protocol</p>
            <strong>{profile.name}</strong>
          </div>
          <div className="topbar-actions">
            <span className="equipment-pill">2 × 5 kg</span>
            <button
              className="avatar-button"
              onClick={() => setCoachOpen(true)}
              type="button"
              aria-label="Open profile-aware coach"
            >
              PH
            </button>
          </div>
        </header>

        <section className="today-grid" id="today">
          <div className={`today-hero tone-${dayPlan.session.tone}`}>
            <div className="hero-topline">
              <div>
                <p className="micro-label">
                  {isToday ? 'Today' : 'Selected day'} ·{' '}
                  {formatLongDate(selectedDate)}
                </p>
                <span className="program-week">Program week {weekNumber}</span>
              </div>
              <div
                className="progress-ring"
                style={
                  {
                    '--progress': `${completion * 3.6}deg`,
                  } as React.CSSProperties
                }
                aria-label={`${completion}% complete`}
              >
                <span>{completion}%</span>
              </div>
            </div>

            <div className="hero-copy">
              <span className="session-kicker">{dayPlan.session.label}</span>
              <h1>{dayPlan.session.title}</h1>
              <p>{dayPlan.session.subtitle}</p>
            </div>

            <div className="hero-actions">
              {totalExercises > 0 ? (
                <button
                  className="primary-button"
                  onClick={openWorkout}
                  type="button"
                >
                  {log.completed
                    ? 'Review session'
                    : completedCount
                      ? 'Continue session'
                      : 'Start session'}
                  <ArrowIcon />
                </button>
              ) : (
                <span className="rest-message">
                  Your only task: recover well.
                </span>
              )}
              <span className="duration-label">
                <small>Planned</small>
                {dayPlan.session.duration}
              </span>
            </div>

            <span className="hero-index">
              0{Math.min(9, selectedDate.getDay() || 7)}
            </span>
          </div>

          <aside className="checkin-card">
            <div className="card-heading">
              <div>
                <p className="micro-label">Readiness</p>
                <h2>Morning check-in</h2>
              </div>
              <span
                className={
                  log.sleep && log.energy ? 'status-dot complete' : 'status-dot'
                }
              />
            </div>

            <label className="sleep-input">
              <span>
                Sleep
                <small>Target 7+ hours</small>
              </span>
              <span className="number-field">
                <input
                  max="12"
                  min="0"
                  onChange={(event) =>
                    updateLog(dayPlan.dateKey, {
                      sleep: Number(event.target.value),
                    })
                  }
                  step="0.5"
                  type="number"
                  value={log.sleep ?? ''}
                />
                hrs
              </span>
            </label>

            <div className="scale-control">
              <span>
                Energy{' '}
                <small>{log.energy ? `${log.energy}/5` : 'Not logged'}</small>
              </span>
              <div>
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    className={log.energy === value ? 'is-selected' : ''}
                    key={value}
                    onClick={() =>
                      updateLog(dayPlan.dateKey, { energy: value })
                    }
                    type="button"
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="scale-control">
              <span>
                Stiffness{' '}
                <small>
                  {log.stiffness !== undefined
                    ? `${log.stiffness}/5`
                    : 'Not logged'}
                </small>
              </span>
              <div>
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    className={log.stiffness === value ? 'is-selected' : ''}
                    key={value}
                    onClick={() =>
                      updateLog(dayPlan.dateKey, { stiffness: value })
                    }
                    type="button"
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <p className="checkin-note">
              Under 5 hours sleep? Keep the session, remove one set, and skip
              hard conditioning.
            </p>
          </aside>
        </section>

        <section className="week-section" id="week">
          <div className="section-heading">
            <div>
              <p className="micro-label">Your rhythm</p>
              <h2>This week</h2>
            </div>
            <div className="monthly-stat">
              <strong>{stats.completedThisMonth}</strong>
              <span>sessions this month</span>
            </div>
          </div>

          <div className="week-strip">
            {week.map((day) => {
              const selected = day.dateKey === dayPlan.dateKey;
              const completed = logs[day.dateKey]?.completed;
              return (
                <button
                  className={`${selected ? 'is-selected' : ''} ${completed ? 'is-complete' : ''}`}
                  key={day.dateKey}
                  onClick={() => chooseDay(day.date)}
                  type="button"
                >
                  <span>{day.shortDay}</span>
                  <strong>{day.date.getDate()}</strong>
                  <small>
                    {day.session.label.replace('Full body · ', 'Strength ')}
                  </small>
                  <i>{completed && <CheckIcon />}</i>
                </button>
              );
            })}
          </div>
        </section>

        <section className="detail-grid">
          <div className="session-card">
            <div className="card-heading session-card-heading">
              <div>
                <p className="micro-label">Session details</p>
                <h2>{dayPlan.session.label}</h2>
              </div>
              <span>
                {completedCount}/{totalExercises || 0} done
              </span>
            </div>
            {totalExercises ? (
              <div className="exercise-list">
                {dayPlan.session.exercises.map((exercise) => (
                  <ExerciseRow
                    complete={log.completedExercises.includes(exercise.id)}
                    exercise={exercise}
                    key={exercise.id}
                    onGuide={() => openExerciseGuide(exercise.id)}
                    onToggle={() =>
                      toggleExercise(dayPlan.dateKey, exercise.id)
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="empty-session">
                <span>REST</span>
                <p>Easy walking is fine. There is no workout to make up.</p>
              </div>
            )}
          </div>

          <aside className="progress-stack">
            <div className="streak-card">
              <div>
                <p className="micro-label">Consistency</p>
                <strong>{stats.streak}</strong>
                <span>day training streak</span>
              </div>
              <div className="streak-bars" aria-hidden="true">
                {[35, 58, 42, 80, 62, 92, 72].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>

            <div className="goal-card">
              <p className="micro-label">Primary outcome</p>
              <h3>{profile.goal}</h3>
              <div className="goal-meta">
                <span>
                  <small>Protein</small>
                  {profile.proteinTarget}
                </span>
                <span>
                  <small>Starting steps</small>
                  {profile.startingSteps}
                </span>
              </div>
            </div>
          </aside>
        </section>

        <section className="fuel-section" id="fuel">
          <div className="fuel-copy">
            <p className="micro-label">Vegetarian performance</p>
            <h2>
              Keep the rice.
              <br />
              Anchor the protein.
            </h2>
            <p>
              Recomposition works better when the training is supported—not
              starved. Build the meal around a clear dairy, egg, legume or soy
              protein source.
            </p>
          </div>
          <div className="fuel-list">
            {nutritionFocus.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <footer>
          <span>
            Routine Workout · local-first · <a href="/test">Test lab</a>
          </span>
          <button onClick={() => setCoachOpen(true)} type="button">
            Ask your coach <ArrowIcon />
          </button>
        </footer>
      </main>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href="#today">Today</a>
        <a href="#week">Week</a>
        <a href="#fuel">Fuel</a>
        <button onClick={() => setCoachOpen(true)} type="button">
          Coach
        </button>
      </nav>

      {workoutOpen && currentExercise && (
        <div
          className="workout-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Guided workout"
        >
          <div className="workout-player">
            <div className="player-topbar">
              <div>
                <p className="micro-label">{dayPlan.session.label}</p>
                <strong>
                  {activeExercise + 1} of {totalExercises}
                </strong>
              </div>
              <button
                onClick={() => setWorkoutOpen(false)}
                type="button"
                aria-label="Close workout"
              >
                ×
              </button>
            </div>

            <div className="player-progress">
              {dayPlan.session.exercises.map((exercise, index) => (
                <i
                  className={`${index <= activeExercise ? 'is-active' : ''} ${log.completedExercises.includes(exercise.id) ? 'is-complete' : ''}`}
                  key={exercise.id}
                />
              ))}
            </div>

            <div className="player-exercise">
              <span className="player-number">
                {String(activeExercise + 1).padStart(2, '0')}
              </span>
              <p className="micro-label">Current movement</p>
              <h2>{currentExercise.name}</h2>
              <strong>{currentExercise.prescription}</strong>
              <p>{currentExercise.cue}</p>
              {currentExercise.rest && (
                <small>{currentExercise.rest} between sets</small>
              )}
            </div>

            {currentGuide && (
              <section
                className="exercise-learning"
                aria-label="How to perform"
              >
                <div className="exercise-video">
                  <iframe
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={`https://www.youtube-nocookie.com/embed/${currentGuide.videoId}?rel=0&cc_load_policy=1`}
                    title={`${currentExercise.name}: ${currentGuide.videoTitle}`}
                  />
                  <div>
                    <span>{currentGuide.source}</span>
                    <a
                      href={`https://www.youtube.com/watch?v=${currentGuide.videoId}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Open on YouTube <ArrowIcon />
                    </a>
                  </div>
                </div>

                <div className="exercise-instructions">
                  <p className="micro-label">Step by step</p>
                  <ol>
                    {currentGuide.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <div className="form-note">
                    <strong>Watch for</strong>
                    <p>{currentGuide.watchFor}</p>
                  </div>
                  {currentGuide.easier && (
                    <div className="form-note is-easier">
                      <strong>Make it easier</strong>
                      <p>{currentGuide.easier}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            <p className="movement-safety-note">
              Stop if you feel sharp or spreading pain, numbness, dizziness, or
              joint instability. A video cannot assess your individual form.
            </p>

            <div className="player-controls">
              <button
                className="secondary-button"
                disabled={activeExercise === 0}
                onClick={() =>
                  setActiveExercise((index) => Math.max(0, index - 1))
                }
                type="button"
              >
                Previous
              </button>
              <button
                className={`complete-set-button ${log.completedExercises.includes(currentExercise.id) ? 'is-complete' : ''}`}
                onClick={() =>
                  toggleExercise(dayPlan.dateKey, currentExercise.id)
                }
                type="button"
              >
                <span>
                  {log.completedExercises.includes(currentExercise.id) && (
                    <CheckIcon />
                  )}
                </span>
                {log.completedExercises.includes(currentExercise.id)
                  ? 'Movement done'
                  : 'Mark movement done'}
              </button>
              {activeExercise < totalExercises - 1 ? (
                <button
                  className="primary-button"
                  onClick={() =>
                    setActiveExercise((index) =>
                      Math.min(totalExercises - 1, index + 1),
                    )
                  }
                  type="button"
                >
                  Next <ArrowIcon />
                </button>
              ) : (
                <button
                  className="primary-button"
                  onClick={finishCurrentWorkout}
                  type="button"
                >
                  Finish <CheckIcon />
                </button>
              )}
            </div>

            <button
              className={`rest-timer ${restSeconds ? 'is-running' : ''}`}
              onClick={() => setRestSeconds(restSeconds ? 0 : 60)}
              type="button"
            >
              <span>
                {restSeconds
                  ? `${Math.floor(restSeconds / 60)}:${String(restSeconds % 60).padStart(2, '0')}`
                  : '1:00'}
              </span>
              {restSeconds ? 'Tap to stop rest' : 'Start rest timer'}
            </button>
          </div>
        </div>
      )}

      <div
        className={`coach-backdrop ${coachOpen ? 'is-open' : ''}`}
        onClick={() => setCoachOpen(false)}
      />
      <aside
        className={`coach-panel ${coachOpen ? 'is-open' : ''}`}
        aria-label="AI workout coach"
      >
        <div className="coach-header">
          <div>
            <p className="micro-label">Profile-aware AI</p>
            <h2>Routine coach</h2>
          </div>
          <button
            onClick={() => setCoachOpen(false)}
            type="button"
            aria-label="Close coach"
          >
            ×
          </button>
        </div>

        <div className="coach-context">
          <span>
            <i /> Today: {dayPlan.session.label}
          </span>
          <span>Sleep: {log.sleep ?? '—'} h</span>
          <span>Energy: {log.energy ?? '—'}/5</span>
        </div>

        <div className="prompt-chips">
          {[
            'Should I reduce today’s workout?',
            'Explain my next exercise simply.',
            'Give me a vegetarian protein idea.',
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => void askCoach(undefined, prompt)}
              type="button"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div
          className={`coach-response ${coachError ? 'is-error' : ''}`}
          aria-live="polite"
        >
          {coachLoading && (
            <p className="coach-thinking">Reading today’s context…</p>
          )}
          {!coachLoading && !coachAnswer && !coachError && (
            <p>
              Ask about form, recovery, substitutions, mobility or today’s food
              choices.
            </p>
          )}
          {!coachLoading && (coachAnswer || coachError) && (
            <p>{coachError || coachAnswer}</p>
          )}
          {coachModel && <small>{coachModel}</small>}
        </div>

        <form className="coach-form" onSubmit={(event) => void askCoach(event)}>
          <label htmlFor="coach-prompt">Your question</label>
          <textarea
            id="coach-prompt"
            onChange={(event) => setCoachPrompt(event.target.value)}
            placeholder="My lower back feels stiff today…"
            rows={3}
            value={coachPrompt}
          />
          <button disabled={coachLoading || !coachPrompt.trim()} type="submit">
            {coachLoading ? 'Thinking…' : 'Ask coach'} <ArrowIcon />
          </button>
        </form>
      </aside>
    </div>
  );
}
