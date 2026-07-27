export type ExerciseGuide = {
  videoId: string;
  videoTitle: string;
  source: string;
  steps: string[];
  watchFor: string;
  easier?: string;
};

const guides: Record<string, ExerciseGuide> = {
  'goblet-squat': {
    videoId: '_oZYSM-5ZEs',
    videoTitle: 'Dumbbell Goblet Squat',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Stand with feet around shoulder-width apart and hold one dumbbell vertically against your chest.',
      'Brace gently, then sit your hips down between your feet while your knees track in the same direction as your toes.',
      'Keep your whole foot planted and stand by pushing the floor away. Exhale as you rise.',
    ],
    watchFor:
      'Do not force depth, let the knees collapse inward, or lift the heels.',
    easier: 'Squat to a sturdy chair or do the movement without the dumbbell.',
  },
  'push-up': {
    videoId: 'WDIpL0pjun0',
    videoTitle: 'Push-Up',
    source: 'National Academy of Sports Medicine (NASM)',
    steps: [
      'Place hands slightly wider than shoulders and make a straight line from head to heels.',
      'Brace your abdomen and lower your chest by bending the elbows roughly 30–45 degrees from your body.',
      'Stop before your hips sag, then press the floor away and exhale to return to the top.',
    ],
    watchFor:
      'Avoid a dropped lower back, shrugged shoulders, or elbows flared straight sideways.',
    easier:
      'Put your hands on a stable desk or countertop; use a higher surface to make it easier.',
  },
  'one-arm-row': {
    videoId: 'POCA0KYRVwY',
    videoTitle: 'Single Arm Dumbbell Bent Over Row',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Use a split stance and support your free hand on your front thigh. Hinge until your torso is comfortable and long.',
      'Let the dumbbell hang beneath the shoulder, then pull your elbow toward your back pocket.',
      'Pause without twisting your torso, then lower the weight slowly until the arm is straight.',
    ],
    watchFor:
      'Do not yank the weight, rotate the chest open, or round the lower back.',
    easier: 'Stand more upright and brace the free hand firmly on your thigh.',
  },
  'romanian-deadlift': {
    videoId: 'avzr877Cyb4',
    videoTitle: 'Dumbbell Romanian Deadlift',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Stand tall with a dumbbell in each hand, feet hip-width apart, and knees softly bent.',
      'Push your hips backward as the dumbbells slide close to your thighs and shins.',
      'Stop when you feel the hamstrings stretch without the back rounding, then squeeze the glutes to stand.',
    ],
    watchFor:
      'This is a hip hinge, not a squat. Do not chase the floor or lean backward at the top.',
    easier:
      'Practise the hinge without weights while reaching your hips toward a wall behind you.',
  },
  'dead-bug': {
    videoId: 'BZYaCzbP09M',
    videoTitle: 'Dead Bug',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Lie on your back with hips and knees bent to 90 degrees and arms pointing upward.',
      'Exhale and gently press your lower back toward the floor without holding your breath.',
      'Slowly extend the opposite arm and leg only as far as you can keep the back quiet, then switch sides.',
    ],
    watchFor:
      'Shorten the reach if your ribs flare, lower back lifts, or neck tenses.',
    easier: 'Move only one heel at a time while keeping both arms still.',
  },
  'ytw-raise': {
    videoId: 'Z9d-axb2BT4',
    videoTitle: 'Prone Y-T-W for Shoulder and Scapular Strength',
    source: 'Pannell Performance Group',
    steps: [
      'Lie face down with no weights, forehead supported on a folded towel, and neck relaxed.',
      'Reach the arms diagonally into a Y, sideways into a T, then bend the elbows into a W.',
      'For each shape, lift the hands only slightly, pause, and lower with control.',
    ],
    watchFor:
      'Keep the shoulders away from the ears and stay inside a completely comfortable range.',
    easier:
      'Do one shape at a time or keep the hands on the floor and practise the shoulder-blade motion.',
  },
  'reverse-lunge': {
    videoId: '9De3B6tUMsA',
    videoTitle: 'Reverse Lunge',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Stand tall with feet hip-width apart and hold a wall lightly if balance is uncertain.',
      'Step one foot backward and lower under control while keeping most pressure through the front foot.',
      'Push through the whole front foot to return to standing, then repeat on the other side.',
    ],
    watchFor:
      'Use a shorter range if the front knee caves inward, balance is lost, or knee discomfort appears.',
    easier:
      'Hold a wall and lower only a few centimetres, or use a stationary split squat.',
  },
  'floor-press': {
    videoId: 'JMAScWzf7n0',
    videoTitle: 'Dumbbell Floor Press',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Lie on your back with knees bent, feet planted, and a dumbbell held over each side of the chest.',
      'Lower slowly with elbows angled about 30–45 degrees until the upper arms touch the floor softly.',
      'Keep ribs down and press the dumbbells upward while exhaling.',
    ],
    watchFor:
      'Do not bounce the arms off the floor, overarch the back, or let wrists fold backward.',
    easier:
      'Press one dumbbell at a time or use a single dumbbell in both hands.',
  },
  'bent-row': {
    videoId: 'DJfQN6xJL28',
    videoTitle: 'Dumbbell Bent Over Row',
    source: 'National Academy of Sports Medicine (NASM)',
    steps: [
      'Hold both dumbbells, soften the knees, and hinge at the hips with a long neutral spine.',
      'Brace the torso, then pull both elbows toward the ribs without changing your body angle.',
      'Pause briefly and lower the dumbbells slowly until the arms are straight.',
    ],
    watchFor:
      'Avoid bouncing, shrugging, or rounding the back as the set becomes tiring.',
    easier:
      'Use the one-arm supported row or reduce your hinge angle so the torso is more upright.',
  },
  'single-glute-bridge': {
    videoId: 'U9M8dsoRYzU',
    videoTitle: 'Single Leg Bridge',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Lie on your back, bend both knees, then lift one foot while keeping both thighs aligned.',
      'Lightly tuck the pelvis and push through the planted foot to lift the hips.',
      'Stop when the body forms a line from shoulder to knee, squeeze the glute, and lower slowly.',
    ],
    watchFor:
      'Keep the pelvis level and stop before the lower back arches or hamstring cramps.',
    easier: 'Use both feet for a standard glute bridge.',
  },
  'side-plank': {
    videoId: '44ND4bOB-T0',
    videoTitle: 'Side Plank',
    source: 'National Academy of Sports Medicine (NASM)',
    steps: [
      'Lie on one side with your elbow directly below the shoulder and knees bent or legs straight.',
      'Brace and lift the hips until the ribs, pelvis, and legs form one line.',
      'Keep breathing normally, then lower under control and repeat on the other side.',
    ],
    watchFor:
      'Do not sink into the shoulder, let the hips sag, rotate the chest, or hold your breath.',
    easier: 'Keep both knees bent and lift from the forearm and lower knee.',
  },
  'lateral-raise': {
    videoId: 'XPPfnSEATJA',
    videoTitle: 'Dumbbell Lateral Raise',
    source: 'National Academy of Sports Medicine (NASM)',
    steps: [
      'Stand tall with dumbbells by your sides, elbows softly bent, and shoulders relaxed.',
      'Raise the arms slightly forward of your sides only through a pain-free range.',
      'Stop around shoulder height or earlier, then lower slowly without swinging.',
    ],
    watchFor:
      'With 5 kg dumbbells, stop immediately if you need momentum or feel shoulder pinching.',
    easier:
      'Use no weight, lift one arm at a time, or work through a smaller range.',
  },
  walk: {
    videoId: '2BfbiyIKnK4',
    videoTitle: 'How to Walk Correctly',
    source: 'Bob & Brad, physical therapists',
    steps: [
      'Choose a flat, familiar route and begin with three to five easy minutes.',
      'Stand naturally tall, look ahead, let the arms swing, and take comfortable—not forced—strides.',
      'Settle into a pace where breathing is deeper but you can still speak in full sentences.',
    ],
    watchFor:
      'Slow down or stop for increasing knee pain, limping, dizziness, chest discomfort, or unusual breathlessness.',
    easier:
      'Use shorter five-to-ten-minute walks and accumulate them across the day.',
  },
  'cat-cow': {
    videoId: 'd_k1g-SJR-4',
    videoTitle: 'Segmental Cat Cow',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Start on hands and knees with hands below shoulders and knees below hips.',
      'Exhale and gently round the spine from pelvis through upper back.',
      'Inhale and reverse the motion gradually, stopping before any pinching or pain.',
    ],
    watchFor:
      'Move slowly; do not force the neck or exaggerate the lower-back arch.',
    easier: 'Perform the same gentle rounding and extending while seated.',
  },
  'open-book': {
    videoId: 'XmpMtdllbfQ',
    videoTitle: 'Open Book',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Lie on your side with hips and knees bent and both arms reaching forward.',
      'Keep the knees stacked as the top arm sweeps open and your chest rotates toward the floor behind you.',
      'Follow the hand with your eyes, pause comfortably, and return before switching sides.',
    ],
    watchFor:
      'Do not force the hand to the floor or let the top knee slide backward.',
    easier:
      'Place a pillow under the rotating arm at the end of your comfortable range.',
  },
  'wall-slide': {
    videoId: 'GAb2-Rspfus',
    videoTitle: 'Wall Slides for Shoulder Pain',
    source: 'Ascend Physical Therapy',
    steps: [
      'Face a wall and place forearms against it with elbows around shoulder-width apart.',
      'Keep ribs gently stacked over the pelvis and slide the forearms upward.',
      'Stop before pinching or shrugging, then slide down slowly.',
    ],
    watchFor:
      'Do not flare the ribs, jam the shoulders upward, or push through pain.',
    easier: 'Use a shorter range and very light pressure against the wall.',
  },
  'hip-switch': {
    videoId: 'F5owFeKgpoc',
    videoTitle: '90/90 Hip Switch',
    source: 'Rehab Hero',
    steps: [
      'Sit with feet wider than hips, knees bent, and hands behind you for support.',
      'Keeping the feet in place, slowly lower both knees toward one side.',
      'Return through the middle and rotate to the other side without forcing the range.',
    ],
    watchFor: 'Stay tall enough to avoid pinching at the front of either hip.',
    easier: 'Lean back onto your hands and make the movement smaller.',
  },
  'hip-flexor-stretch': {
    videoId: 'vIDzsqJiAIo',
    videoTitle: 'Half Kneeling Hip Flexor Stretch',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Kneel on a folded towel with the other foot planted in front.',
      'Gently tuck the pelvis as if bringing your belt buckle upward.',
      'Shift forward slightly until the front of the kneeling-side hip stretches, then breathe normally.',
    ],
    watchFor: 'Do not create the stretch by arching the lower back.',
    easier:
      'Hold a wall for balance or perform a standing split-stance version.',
  },
  'figure-four-stretch': {
    videoId: 'nj1-GzbAauI',
    videoTitle: 'Figure 4 Glute Stretch',
    source: 'Rehab Hero',
    steps: [
      'Lie on your back with both knees bent and place one ankle across the opposite thigh.',
      'Keep the crossed foot gently flexed and draw the supporting thigh toward your chest.',
      'Stop at a mild glute stretch, breathe, then change sides.',
    ],
    watchFor:
      'Do not press directly on the crossed knee or force a painful hip position.',
    easier:
      'Keep the supporting foot on the floor instead of drawing the leg inward.',
  },
  'hamstring-stretch': {
    videoId: 'U3Y84oBe8fc',
    videoTitle: 'Supine Hamstring Stretch',
    source: 'The Movement Therapy Institute',
    steps: [
      'Lie on your back and hold behind one thigh with the hip comfortably bent.',
      'Keep the thigh still and slowly straighten the knee until the back of the thigh feels a mild stretch.',
      'Relax the knee slightly, breathe, and repeat on the other side.',
    ],
    watchFor:
      'Do not pull on the neck or force tingling, sharp pain, or a strong stretch behind the knee.',
    easier:
      'Keep the knee more bent or loop a towel behind the thigh for reach.',
  },
  breathing: {
    videoId: 'gexvg72-JAI',
    videoTitle: 'Diaphragmatic Breathing',
    source: 'Rehab Hero',
    steps: [
      'Lie down or sit supported and let the jaw and shoulders relax.',
      'Inhale quietly through the nose, allowing the lower ribs and abdomen to expand.',
      'Exhale slowly without forcing all the air out; repeat at an easy rhythm.',
    ],
    watchFor:
      'Stop if slow breathing makes you light-headed; return to normal breathing.',
    easier:
      'Use your normal breath and simply make each exhale slightly longer.',
  },
  'child-pose': {
    videoId: '2FMOcD_jY5A',
    videoTitle: "Child's Pose with Sidebend",
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Start on hands and knees, sit the hips toward the heels, and reach both hands forward.',
      'Walk both hands gently to one side while keeping the hips heavy and comfortable.',
      'Breathe into the opposite side ribs, return through centre, and change sides.',
    ],
    watchFor:
      'Do not force the hips to the heels or stay in a position that irritates the knees or back.',
    easier: 'Place a pillow under the hips or keep the hips higher.',
  },
  march: {
    videoId: 'xom-st-GwW4',
    videoTitle: 'Standing March',
    source: 'MU Health',
    steps: [
      'Stand tall beside a wall or chair with feet hip-width apart.',
      'Lift one knee to a comfortable height without leaning backward or hiking the hip.',
      'Place the foot down quietly and alternate sides at a smooth, sustainable rhythm.',
    ],
    watchFor:
      'Keep steps quiet and reduce knee height if balance or back comfort changes.',
    easier: 'Hold a wall and march slowly, or perform seated marching.',
  },
  'step-jack': {
    videoId: 'FJ-seqGfwzA',
    videoTitle: 'Step Jacks: Modified Jumping Jacks',
    source: 'Coach Molly Fitness',
    steps: [
      'Stand tall with arms relaxed and knees soft.',
      'Step one foot sideways as the arms rise through a comfortable range.',
      'Step back to centre and repeat to the other side without jumping.',
    ],
    watchFor:
      'Keep impact low and do not force the arms overhead if the shoulders feel stiff.',
    easier:
      'Keep hands below shoulder height or tap one foot sideways without arm movement.',
  },
  'bodyweight-squat': {
    videoId: 'yzL1543i1-o',
    videoTitle: 'Bodyweight Squat',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Stand around shoulder-width with toes turned slightly outward if comfortable.',
      'Sit down between your hips while knees follow the direction of your toes.',
      'Keep the whole foot planted and stand smoothly, finishing tall without leaning back.',
    ],
    watchFor:
      'Use a comfortable depth and stop if knee pain increases as you repeat.',
    easier:
      'Squat to a chair and stand again, using the hands lightly if needed.',
  },
  'slow-climber': {
    videoId: 'O5tgMG1AfSM',
    videoTitle: 'Mountain Climbers Slow',
    source: 'E3 Rehab Exercise Library',
    steps: [
      'Begin in a high plank with hands under shoulders and feet set slightly apart.',
      'Brace so the trunk stays quiet, then bring one knee forward without rounding aggressively.',
      'Return the foot with control and alternate sides slowly.',
    ],
    watchFor:
      'Stop before the hips bounce, lower back sags, wrists hurt, or breathing becomes uncontrolled.',
    easier: 'Place your hands on a stable desk or countertop.',
  },
};

const aliases: Record<string, string> = {
  'brisk-walk': 'walk',
  'easy-squat': 'bodyweight-squat',
  'easy-breath': 'breathing',
  'recovery-cat-cow': 'cat-cow',
  'recovery-open-book': 'open-book',
  'saturday-walk': 'walk',
};

export function getExerciseGuide(exerciseId: string) {
  return guides[getExerciseGuideId(exerciseId)];
}

export function getExerciseGuideId(exerciseId: string) {
  return aliases[exerciseId] ?? exerciseId;
}
