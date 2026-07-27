import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const guidePath = resolve(root, 'apps/web/app/exercise-guides.ts');
const workoutPath = resolve(root, 'apps/web/app/workout-data.ts');
const offline = process.argv.includes('--offline');

const [guideSource, workoutSource] = await Promise.all([
  readFile(guidePath, 'utf8'),
  readFile(workoutPath, 'utf8'),
]);

function fail(message) {
  console.error(`✗ ${message}`);
  process.exitCode = 1;
}

const guideBlock = guideSource.match(
  /const guides: Record<string, ExerciseGuide> = \{([\s\S]*?)\n\};\n\nconst aliases/,
)?.[1];
const aliasBlock = guideSource.match(
  /const aliases: Record<string, string> = \{([\s\S]*?)\n\};/,
)?.[1];

if (!guideBlock || !aliasBlock) {
  throw new Error('Could not read the guide and alias maps.');
}

const guideEntries = [
  ...guideBlock.matchAll(
    /^  (?:'([^']+)'|([a-z-]+)): \{\n    videoId: '([^']+)'/gm,
  ),
].map(([, quotedKey, plainKey, videoId]) => ({
  exerciseId: quotedKey ?? plainKey,
  videoId,
}));
const aliases = new Map(
  [...aliasBlock.matchAll(/^  '([^']+)': '([^']+)',/gm)].map(
    ([, exerciseId, guideId]) => [exerciseId, guideId],
  ),
);
const scheduledExerciseIds = [
  ...new Set(
    [
      ...workoutSource.matchAll(
        /^    \{\n      id: '([^']+)',\n      name: /gm,
      ),
    ].map(([, exerciseId]) => exerciseId),
  ),
];
const guideIds = new Set(guideEntries.map(({ exerciseId }) => exerciseId));
const videoIds = guideEntries.map(({ videoId }) => videoId);

console.log('Exercise video verification\n');

const missingGuides = scheduledExerciseIds.filter(
  (exerciseId) => !guideIds.has(aliases.get(exerciseId) ?? exerciseId),
);
const invalidAliases = [...aliases].filter(
  ([, guideId]) => !guideIds.has(guideId),
);

if (missingGuides.length) {
  fail(`Missing guides: ${missingGuides.join(', ')}`);
} else {
  console.log(
    `✓ ${scheduledExerciseIds.length} scheduled exercise IDs resolve to a guide`,
  );
}

if (invalidAliases.length) {
  fail(
    `Invalid guide aliases: ${invalidAliases
      .map(([exerciseId, guideId]) => `${exerciseId} → ${guideId}`)
      .join(', ')}`,
  );
} else {
  console.log(`✓ ${aliases.size} repeated movements use valid guide aliases`);
}

const repeatedGuideIds = guideEntries
  .map(({ exerciseId }) => exerciseId)
  .filter((exerciseId, index, all) => all.indexOf(exerciseId) !== index);
const repeatedVideoIds = videoIds.filter(
  (videoId, index, all) => all.indexOf(videoId) !== index,
);

if (repeatedGuideIds.length) {
  fail(`Duplicate guide IDs: ${[...new Set(repeatedGuideIds)].join(', ')}`);
}
if (repeatedVideoIds.length) {
  fail(`Duplicate video IDs: ${[...new Set(repeatedVideoIds)].join(', ')}`);
}
if (!repeatedGuideIds.length && !repeatedVideoIds.length) {
  console.log(`✓ ${guideEntries.length} unique guides use unique videos`);
}

if (offline) {
  console.log('○ Online YouTube checks skipped (--offline)');
} else {
  console.log(`\nChecking ${videoIds.length} videos with YouTube…`);
  const results = new Array(videoIds.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < videoIds.length) {
      const index = nextIndex++;
      const videoId = videoIds[index];
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10_000);

      try {
        const url = new URL('https://www.youtube.com/oembed');
        url.searchParams.set(
          'url',
          `https://www.youtube.com/watch?v=${videoId}`,
        );
        url.searchParams.set('format', 'json');
        const response = await fetch(url, { signal: controller.signal });
        results[index] = response.ok
          ? { ok: true, videoId }
          : { ok: false, videoId, reason: `HTTP ${response.status}` };
      } catch (error) {
        results[index] = {
          ok: false,
          videoId,
          reason: error instanceof Error ? error.message : 'Request failed',
        };
      } finally {
        clearTimeout(timeout);
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, () => worker()));
  const unavailable = results.filter(({ ok }) => !ok);

  if (unavailable.length) {
    for (const { videoId, reason } of unavailable) {
      fail(`${videoId} is unavailable (${reason})`);
    }
  } else {
    console.log(`✓ All ${videoIds.length} YouTube videos are available`);
  }
}

if (!process.exitCode) {
  console.log('\nPASS');
}
