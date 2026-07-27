import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Routine Workout',
    short_name: 'Routine',
    description: 'Your personal daily workout, mobility and recovery protocol.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0b09',
    theme_color: '#ff5c35',
  };
}
