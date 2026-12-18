export interface Achievement {
  number: number;
  text: string;
}

// Single source of truth for these counters - update the numbers here only.
export const achievements: Achievement[] = [
  { number: 50, text: 'GitHub Repositories' },
  { number: 10, text: 'Full-Stack Projects Built' },
  { number: 5, text: 'Client Systems Delivered' },
  { number: 2, text: 'Years Building Software' },
];
