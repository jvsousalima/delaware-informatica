import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge conditional Tailwind CSS classes safely without style collisions. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
