import { mixed } from 'yup'
import { validateImageFile } from '../../../utils/validation'

export const imageFileSchema = mixed<File>()
  .nullable()
  .test('image', (file, context) => {
    const message = file ? validateImageFile(file) : ''
    return message ? context.createError({ message }) : true
  })
