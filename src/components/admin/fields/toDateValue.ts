import { toDateInput } from '../../../utils/date'

export const toDateValue = (value?: string) => {
  const date = new Date(value ?? '')
  return Number.isNaN(date.getTime()) ? '' : toDateInput(date)
}
