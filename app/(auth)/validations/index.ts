import { z } from 'zod'

export const signInSchema = z.object({
  email: z.string().email('لطفاً یک آدرس ایمیل معتبر وارد کنید.'),
  password: z.string().min(8, 'رمز عبور باید حداقل ۸ کاراکتر باشد.'),
})

export const signUpSchema = z.object({
  name: z.string().min(2, 'نام باید حداقل ۲ کاراکتر باشد.'),
  email: z.string().email('لطفاً یک آدرس ایمیل معتبر وارد کنید.'),
  password: z
    .string()
    .min(8, 'رمز عبور باید حداقل ۸ کاراکتر باشد.')
    .regex(/[A-Z]/, 'رمز عبور باید حداقل شامل یک حرف بزرگ باشد.')
    .regex(/[0-9]/, 'رمز عبور باید حداقل شامل یک عدد باشد.'),
})

export type SignInValues = z.infer<typeof signInSchema>
export type SignUpValues = z.infer<typeof signUpSchema>