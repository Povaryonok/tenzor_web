
import { UseFormReturn } from 'react-hook-form'

export const useFormHelpers = <T>(form: UseFormReturn<T>) => {
  return {
    ...form,
  }
}