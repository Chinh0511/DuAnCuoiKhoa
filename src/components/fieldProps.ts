export const getFieldClass = (error?: string) =>
  `input-base ${error ? 'border-primary focus:border-primary focus:ring-primary' : ''}`

export const getFieldAria = (name: string, error?: string) => ({
  id: name,
  name,
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? `${name}-error` : undefined,
})
