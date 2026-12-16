import { useFormik, type FormikValues } from 'formik'
import type { Schema } from 'yup'
import { toast } from 'sonner'
import { getErrorMessage } from '../utils/format'

interface AdminFormOptions<V extends FormikValues> {
  initialValues: V
  validationSchema: Schema
  save: (values: V) => Promise<unknown>
  onSaved: () => void
}

export const useAdminForm = <V extends FormikValues>({ initialValues, validationSchema, save, onSaved }: AdminFormOptions<V>) =>
  useFormik<V>({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        await save(values)
        onSaved()
      } catch (error) {
        toast.error(getErrorMessage(error))
      }
    },
  })
