# Routine Workout testing guide

> Visual version: start the application with `pnpm dev`, then open
> `http://routine.hebbars.in/test`. The route converts this checklist into progress
> rings, coverage charts, a video-status matrix, and a release timeline.

Use this document to verify a release, especially the exercise demonstration
videos and guided workout experience. Record defects in the test record at the
end rather than relying on memory.

## Test environment

1. Install dependencies with `pnpm install`.
2. Start the project with `pnpm dev`.
3. Open `http://routine.hebbars.in`.
4. Confirm the API health endpoint returns a response at
   `http://routine.hebbars.in/api/health`.
5. Open `http://routine.hebbars.in/test` to run the interactive checklist. Test
   results and notes are saved separately from workout progress in browser local
   storage.

Recommended coverage:

- Desktop: latest Chrome or Safari at a normal and narrow window width.
- Mobile: a real phone on Wi-Fi or browser responsive mode around 390 px wide.
- Network: normal connection and one test with the network disabled.

## Automated checks

Run the normal project checks:

```bash
pnpm format:check
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Verify guide coverage and every external video:

```bash
pnpm test:videos
```

Expected result:

```text
✓ 29 scheduled exercise IDs resolve to a guide
✓ 6 repeated movements use valid guide aliases
✓ 26 unique guides use unique videos
✓ All 26 YouTube videos are available

PASS
```

This check needs internet access. To validate only the local guide mappings:

```bash
pnpm test:videos -- --offline
```

## Core video acceptance test

Perform this test first with Goblet squat, then repeat it with one exercise from
each checklist group below.

| ID     | Action                                    | Expected result                                                                                |
| ------ | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| VID-01 | Select **Watch** beside the exercise.     | The guide opens for the exercise selected, not a different movement.                           |
| VID-02 | Press play.                               | The video loads without autoplaying and has visible YouTube controls.                          |
| VID-03 | Compare the title and movement on screen. | The video demonstrates the same exercise or the explicitly described beginner version.         |
| VID-04 | Read the guide beside/below the video.    | Numbered steps, **Watch for**, and **Make it easier** are present and readable.                |
| VID-05 | Select **Open on YouTube**.               | The matching video opens in a new browser tab.                                                 |
| VID-06 | Use **Next** and **Previous**.            | Exercise name, prescription, video, and instructions all change together.                      |
| VID-07 | Mark the movement done.                   | The completion state changes without closing or breaking the video.                            |
| VID-08 | Close and reopen the guide.               | The application returns to the daily plan and can reopen the guide normally.                   |
| VID-09 | Repeat at mobile width.                   | The video keeps a 16:9 shape; text and controls do not overflow horizontally.                  |
| VID-10 | Disable the network and reopen a guide.   | Video playback may fail, but written steps remain usable and the application stays responsive. |

## Exercise coverage checklist

Only use one or two easy repetitions when checking physical instructions. This
is a software acceptance test, not a 26-exercise workout.

### Strength A

- [ ] Goblet squat
- [ ] Push-up
- [ ] One-arm dumbbell row
- [ ] Dumbbell Romanian deadlift
- [ ] Dead bug
- [ ] Prone Y–T–W raise

### Strength B

- [ ] Reverse lunge
- [ ] Dumbbell floor press
- [ ] Bent-over dumbbell row
- [ ] Single-leg glute bridge
- [ ] Side plank
- [ ] Dumbbell lateral raise

### Walking and mobility

- [ ] Easy-to-moderate walk
- [ ] Cat–cow
- [ ] Open-book rotation
- [ ] Wall slide
- [ ] 90/90 hip switch
- [ ] Half-kneeling hip flexor stretch
- [ ] Figure-four glute stretch
- [ ] Supine hamstring stretch

### Recovery and conditioning

- [ ] Slow breathing
- [ ] Child's pose with side reach
- [ ] March in place
- [ ] Step-out jumping jack
- [ ] Bodyweight squat
- [ ] Slow mountain climber

## Daily application regression test

| ID     | Action                                      | Expected result                                                           |
| ------ | ------------------------------------------- | ------------------------------------------------------------------------- |
| APP-01 | Enter sleep, energy, and stiffness.         | Values remain visible after refreshing the page.                          |
| APP-02 | Select several exercises as complete.       | Progress percentage and completed count update correctly.                 |
| APP-03 | Finish a workout.                           | The selected day is marked complete and history remains after refresh.    |
| APP-04 | Select different days in the week.          | The correct strength, mobility, conditioning, or recovery plan appears.   |
| APP-05 | Start the guided workout.                   | It opens at the first incomplete exercise.                                |
| APP-06 | Start and stop the rest timer.              | It counts down once per second and returns to the expected state.         |
| APP-07 | Open Routine Coach while Ollama is running. | The response uses the selected workout and check-in context.              |
| APP-08 | Stop Ollama and use Routine Coach.          | A useful connection error appears; the plan and tracker continue working. |

## Safety-content review

For every guide sampled, confirm:

- The movement uses only bodyweight, a wall/chair for support, or the available
  pair of 5 kg dumbbells.
- The written instructions match the linked demonstration.
- The easier option is genuinely lower difficulty or lower impact.
- Shoulder and lower-back cues do not encourage forcing through pain.
- The general stop warning is visible below the instructions.

## Test record

Copy this block for every test session:

```text
Date:
Tester:
Commit/branch:
Browser and version:
Device or viewport:
Network:

Automated checks: PASS / FAIL
Video checklist:  __ / 26 passed
Application regression: __ / 8 passed

Failed test ID:
Exercise affected:
Expected:
Actual:
Screenshot/video evidence:
Notes:
```

Release acceptance requires the automated checks to pass, all 26 exercise
guides to open the correct content, and no unresolved defect that could teach an
unsafe movement or prevent the daily workout from being completed.
