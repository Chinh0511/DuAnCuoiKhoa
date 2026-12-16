export const chipClass = (isActive: boolean) =>
  `min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm transition ${isActive ? 'border-ink bg-soft font-medium' : 'border-line hover:border-ink'}`
