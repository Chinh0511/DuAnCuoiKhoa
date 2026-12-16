import type { FormikProps } from 'formik'

export const bindField = <V extends object>(formik: FormikProps<V>) => (name: keyof V & string) => {
  const error = formik.touched[name] ? formik.errors[name] : undefined
  return { ...formik.getFieldProps(name), error: typeof error === 'string' ? error : undefined }
}

export const bindFileField = <V extends { file: File | null }>(formik: FormikProps<V>) => ({
  name: 'file',
  error: bindField(formik)('file').error,
  onChange: (file: File | null) => {
    formik.setFieldTouched('file', true, false)
    formik.setFieldValue('file', file)
  },
})
