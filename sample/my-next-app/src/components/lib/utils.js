import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind class names, resolving any conflicts.
 *
 * @param inputs - Class names to merge.
 * @returns A merged Tailwind-safe class string.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
