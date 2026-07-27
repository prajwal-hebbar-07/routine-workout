export type SessionTone = 'strength' | 'cardio' | 'mobility' | 'recovery';

export type Exercise = {
  id: string;
  name: string;
  prescription: string;
  cue: string;
  rest?: string;
};

export type WorkoutSession = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  duration: string;
  tone: SessionTone;
  exercises: Exercise[];
  optional?: boolean;
};

export type DayPlan = {
  date: Date;
  dateKey: string;
  dayName: string;
  shortDay: string;
  session: WorkoutSession;
};

const strengthA: WorkoutSession = {
  id: 'strength-a',
  label: 'Full body · A',
  title: 'Build the base',
  subtitle: 'Squat, push, pull, hinge and brace with clean, repeatable reps.',
  duration: '40–55 min',
  tone: 'strength',
  exercises: [
    {
      id: 'goblet-squat',
      name: 'Goblet squat',
      prescription: '2 × 8–12',
      cue: 'Hold one dumbbell at your chest. Sit between your hips and keep your whole foot planted.',
      rest: '90 sec',
    },
    {
      id: 'push-up',
      name: 'Push-up',
      prescription: '3 × 5–7',
      cue: 'Keep one straight line from head to heel. Stop before your hips sag or shoulders shrug.',
      rest: '90–120 sec',
    },
    {
      id: 'one-arm-row',
      name: 'One-arm dumbbell row',
      prescription: '2 × 10–15 / side',
      cue: 'Brace your free hand on your thigh. Pull the dumbbell toward your back pocket without twisting.',
      rest: '60–90 sec',
    },
    {
      id: 'romanian-deadlift',
      name: 'Dumbbell Romanian deadlift',
      prescription: '2 × 10–15',
      cue: 'Push your hips back with soft knees. Keep the weights close and stop before your back rounds.',
      rest: '90 sec',
    },
    {
      id: 'dead-bug',
      name: 'Dead bug',
      prescription: '2 × 6 / side',
      cue: 'Press your lower back gently into the floor and move only as far as you can keep it there.',
      rest: '45–60 sec',
    },
    {
      id: 'ytw-raise',
      name: 'Prone Y–T–W raise',
      prescription: '1 × 5 / shape',
      cue: 'Use no weight. Reach long, keep your neck relaxed and move through a comfortable shoulder range.',
      rest: '45 sec',
    },
  ],
};

const strengthB: WorkoutSession = {
  id: 'strength-b',
  label: 'Full body · B',
  title: 'Strength in motion',
  subtitle:
    'Single-leg control, chest and back work, glutes and side-core stability.',
  duration: '40–55 min',
  tone: 'strength',
  exercises: [
    {
      id: 'reverse-lunge',
      name: 'Reverse lunge',
      prescription: '2 × 6–8 / side',
      cue: 'Step back quietly, lower only as far as you control and drive through the whole front foot.',
      rest: '90 sec',
    },
    {
      id: 'floor-press',
      name: 'Dumbbell floor press',
      prescription: '2 × 10–15',
      cue: 'Keep your ribs down. Let your upper arms meet the floor softly before pressing up.',
      rest: '60–90 sec',
    },
    {
      id: 'bent-row',
      name: 'Bent-over dumbbell row',
      prescription: '2 × 10–15',
      cue: 'Hinge and hold a long spine. Pull both elbows toward your ribs without bouncing.',
      rest: '60–90 sec',
    },
    {
      id: 'single-glute-bridge',
      name: 'Single-leg glute bridge',
      prescription: '2 × 8–12 / side',
      cue: 'Keep the pelvis level and squeeze the working glute instead of arching your lower back.',
      rest: '60 sec',
    },
    {
      id: 'side-plank',
      name: 'Side plank',
      prescription: '2 × 15–25 sec / side',
      cue: 'Use knees or feet. Stack your ribs over your pelvis and keep breathing.',
      rest: '45–60 sec',
    },
    {
      id: 'lateral-raise',
      name: 'Dumbbell lateral raise',
      prescription: '1 × 8–12',
      cue: 'Lift only through a pain-free range. Stop the set before you need to swing the weights.',
      rest: '45–60 sec',
    },
  ],
};

const walkMobility: WorkoutSession = {
  id: 'walk-mobility',
  label: 'Cardio + mobility',
  title: 'Move and restore',
  subtitle:
    'Build a knee-friendly aerobic base, then release the shoulders, hips and back.',
  duration: '30–45 min',
  tone: 'cardio',
  exercises: [
    {
      id: 'brisk-walk',
      name: 'Easy-to-moderate walk',
      prescription: '20–30 min',
      cue: 'Choose flat terrain. Walk fast enough to breathe more deeply while keeping conversation possible.',
    },
    {
      id: 'cat-cow',
      name: 'Cat–cow',
      prescription: '6 slow reps',
      cue: 'Move one spinal segment at a time without forcing either end position.',
    },
    {
      id: 'open-book',
      name: 'Open-book rotation',
      prescription: '6 / side',
      cue: 'Keep your knees stacked and follow the moving hand with your eyes.',
    },
    {
      id: 'wall-slide',
      name: 'Wall slide',
      prescription: '8 reps',
      cue: 'Keep ribs quiet and move only through a comfortable shoulder range.',
    },
    {
      id: 'hip-switch',
      name: '90/90 hip switch',
      prescription: '6 / side',
      cue: 'Stay tall and rotate from the hips with control.',
    },
    {
      id: 'hip-flexor-stretch',
      name: 'Half-kneeling hip flexor stretch',
      prescription: '30 sec / side',
      cue: 'Tuck the pelvis gently before shifting forward. Do not create the stretch by arching your back.',
    },
    {
      id: 'figure-four-stretch',
      name: 'Figure-four glute stretch',
      prescription: '30 sec / side',
      cue: 'Keep the crossed foot gently flexed and use only a mild, comfortable stretch.',
    },
    {
      id: 'hamstring-stretch',
      name: 'Supine hamstring stretch',
      prescription: '30 sec / side',
      cue: 'Hold behind your thigh and slowly straighten the knee without forcing the range.',
    },
  ],
};

const recovery: WorkoutSession = {
  id: 'recovery',
  label: 'Recovery',
  title: 'Give the work room',
  subtitle:
    'Rest is part of the plan. Use this short reset only if it makes you feel better.',
  duration: '0–12 min',
  tone: 'recovery',
  optional: true,
  exercises: [
    {
      id: 'easy-breath',
      name: 'Slow breathing',
      prescription: '60 sec',
      cue: 'Relax your jaw and shoulders. Let the exhale be unhurried.',
    },
    {
      id: 'recovery-cat-cow',
      name: 'Cat–cow',
      prescription: '6 reps',
      cue: 'Move gently and stay well inside a pain-free range.',
    },
    {
      id: 'recovery-open-book',
      name: 'Open-book rotation',
      prescription: '5 / side',
      cue: 'Keep your lower body still while the upper back rotates.',
    },
    {
      id: 'child-pose',
      name: "Child's pose with side reach",
      prescription: '30 sec / side',
      cue: 'Breathe into the side ribs and avoid forcing the lower back.',
    },
  ],
};

const optionalConditioning: WorkoutSession = {
  id: 'optional-conditioning',
  label: 'Optional conditioning',
  title: 'Easy engine work',
  subtitle:
    'Choose the walk after a tiring week. The circuit is optional, never a debt.',
  duration: '30–45 min',
  tone: 'cardio',
  optional: true,
  exercises: [
    {
      id: 'saturday-walk',
      name: 'Comfortable walk',
      prescription: '30–45 min',
      cue: 'Keep the pace easy and finish feeling like you could have continued.',
    },
    {
      id: 'march',
      name: 'March in place',
      prescription: '45 sec × 2–3',
      cue: 'Stand tall and keep the rhythm smooth.',
    },
    {
      id: 'step-jack',
      name: 'Step-out jumping jack',
      prescription: '45 sec × 2–3',
      cue: 'Step rather than jump to keep impact low.',
    },
    {
      id: 'easy-squat',
      name: 'Bodyweight squat',
      prescription: '8–12 × 2–3',
      cue: 'Use a comfortable depth and leave several good reps in reserve.',
    },
    {
      id: 'slow-climber',
      name: 'Slow mountain climber',
      prescription: '20 total × 2–3',
      cue: 'Keep your hips quiet and bring one knee forward at a time.',
    },
  ],
};

const fullRest: WorkoutSession = {
  id: 'full-rest',
  label: 'Full recovery',
  title: 'Reset for the week',
  subtitle:
    'No workout to earn today. Walk gently if you want, eat well and protect your sleep.',
  duration: 'Rest',
  tone: 'recovery',
  optional: true,
  exercises: [],
};

export const profile = {
  name: 'Prajwal',
  goal: 'Visible abs · flexible strength',
  equipment: 'Bodyweight + pair of 5 kg dumbbells',
  proteinTarget: '100–110 g',
  startingSteps: '3,000–4,000',
};

export const nutritionFocus = [
  'Keep the protein oats and verify the serving on the label.',
  'Pair rice with eggs, dal, rajma, chana, tofu, soy or paneer.',
  'Use curd and rasam as additions—not the only protein anchor.',
];

const anchorMonday = new Date(2026, 6, 27);

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getMonday(date: Date) {
  const result = new Date(date);
  const day = result.getDay();
  const distance = day === 0 ? -6 : 1 - day;
  result.setDate(result.getDate() + distance);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function getProgramWeek(date: Date) {
  const monday = getMonday(date);
  const difference = monday.getTime() - anchorMonday.getTime();
  return Math.max(1, Math.floor(difference / 604_800_000) + 1);
}

function strengthForDay(day: number, week: number) {
  const isOddWeek = week % 2 === 1;
  const session =
    day === 1 || day === 5
      ? isOddWeek
        ? strengthA
        : strengthB
      : isOddWeek
        ? strengthB
        : strengthA;
  return progressStrengthSession(session, week);
}

const buildPhase: Record<string, Partial<Exercise>> = {
  'goblet-squat': { prescription: '3 × 10–15' },
  'push-up': { prescription: '3 × 6–9' },
  'one-arm-row': { prescription: '3 × 12–20 / side' },
  'romanian-deadlift': { prescription: '3 × 12–20' },
  'dead-bug': { prescription: '3 × 6–10 / side' },
  'ytw-raise': { prescription: '2 × 5 / shape' },
  'reverse-lunge': { prescription: '3 × 8–12 / side' },
  'floor-press': { prescription: '3 × 12–20' },
  'bent-row': { prescription: '3 × 12–20' },
  'single-glute-bridge': { prescription: '3 × 10–15 / side' },
  'side-plank': { prescription: '3 × 20–35 sec / side' },
  'lateral-raise': { prescription: '2 × 8–15' },
};

const definitionPhase: Record<string, Partial<Exercise>> = {
  'goblet-squat': {
    name: 'Tempo goblet squat',
    prescription: '3 × 10–15',
    cue: 'Lower for three seconds and pause briefly. Keep your whole foot planted before standing smoothly.',
  },
  'push-up': {
    name: 'Paused push-up',
    prescription: '3 × 6–12',
    cue: 'Pause just above the floor while your body stays in one line. Use standard reps when the pause breaks down.',
  },
  'one-arm-row': {
    name: 'Paused one-arm row',
    prescription: '3 × 15–25 / side',
    cue: 'Hold the dumbbell at your ribs for two seconds and lower it slowly without twisting.',
  },
  'romanian-deadlift': {
    name: 'Staggered-stance Romanian deadlift',
    prescription: '3 × 10–15 / side',
    cue: 'Use the back toes as a kickstand. Load the front hip while keeping both dumbbells close.',
  },
  'dead-bug': { prescription: '3 × 8–12 / side' },
  'ytw-raise': { prescription: '2 × 6–8 / shape' },
  'reverse-lunge': {
    name: 'Dumbbell reverse lunge',
    prescription: '3 × 10–15 / side',
  },
  'floor-press': {
    name: 'Slow dumbbell floor press',
    prescription: '3 × 15–25',
    cue: 'Lower for three seconds, touch the upper arms down softly and press without losing rib position.',
  },
  'bent-row': {
    name: 'Paused bent-over row',
    prescription: '3 × 15–25',
    cue: 'Hold both dumbbells near the ribs for two seconds. Keep your torso still throughout the set.',
  },
  'single-glute-bridge': { prescription: '3 × 12–20 / side' },
  'side-plank': { prescription: '3 × 30–45 sec / side' },
  'lateral-raise': { prescription: '2 × 10–15' },
};

function progressStrengthSession(session: WorkoutSession, week: number) {
  if (week <= 2) return session;
  const progression = week <= 12 ? buildPhase : definitionPhase;
  return {
    ...session,
    subtitle:
      week <= 12
        ? `${session.subtitle} Build volume only while form and recovery stay solid.`
        : `${session.subtitle} Slow tempo and unilateral work keep the 5 kg load challenging.`,
    exercises: session.exercises.map((exercise) => ({
      ...exercise,
      ...progression[exercise.id],
    })),
  };
}

export function getSessionForDate(date: Date): WorkoutSession {
  const day = date.getDay();
  const week = getProgramWeek(date);

  if (day === 1 || day === 3 || day === 5) {
    return strengthForDay(day, week);
  }
  if (day === 2) return walkMobility;
  if (day === 4) return recovery;
  if (day === 6) return optionalConditioning;
  return fullRest;
}

export function getDayPlan(date: Date): DayPlan {
  return {
    date,
    dateKey: toDateKey(date),
    dayName: new Intl.DateTimeFormat('en-IN', { weekday: 'long' }).format(date),
    shortDay: new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(
      date,
    ),
    session: getSessionForDate(date),
  };
}

export function getWeek(date: Date) {
  const monday = getMonday(date);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    return getDayPlan(day);
  });
}
