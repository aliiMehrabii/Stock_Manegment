'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn, signUp } from '@/lib/auth-client'
import { signUpSchema, type SignUpValues } from '../validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export function SignUpForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  async function onSubmit(data: SignUpValues) {
    setIsSubmitting(true)
    await signUp.email(
      { name: data.name, email: data.email, password: data.password, callbackURL: '/dashboard' },
      {
        onSuccess: () => router.push('/dashboard'),
        onError: (ctx) => {
          form.setError('root', { message: ctx.error.message })
          setIsSubmitting(false)
        },
      }
    )
  }

  return (
    <div className="animate-fade-in w-full max-w-sm space-y-8 px-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-zinc-800">ایجاد حساب کاربری</h1>
        <p className="text-sm text-zinc-500">برای شروع، مشخصات خود را وارد کنید.</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Label htmlFor="sign-up-name">نام</Label>
              <Input
                {...field}
                id="sign-up-name"
                type="text"
                autoComplete="name"
                aria-invalid={fieldState.invalid}
                className={fieldState.invalid ? 'border-destructive focus-visible:ring-destructive/20' : ''}
              />
              {fieldState.error && (
                <p className="text-xs text-destructive">{fieldState.error.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Label htmlFor="sign-up-email">ایمیل</Label>
              <Input
                {...field}
                id="sign-up-email"
                type="email"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
                className={fieldState.invalid ? 'border-destructive focus-visible:ring-destructive/20' : ''}
              />
              {fieldState.error && (
                <p className="text-xs text-destructive">{fieldState.error.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <Label htmlFor="sign-up-password">رمز عبور</Label>
              <Input
                {...field}
                id="sign-up-password"
                type="password"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
                className={fieldState.invalid ? 'border-destructive focus-visible:ring-destructive/20' : ''}
              />
              {fieldState.error && (
                <p className="text-xs text-destructive">{fieldState.error.message}</p>
              )}
            </div>
          )}
        />

        {form.formState.errors.root && (
          <p className="text-xs text-destructive">{form.formState.errors.root.message}</p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full cursor-pointer hover:bg-zinc-700"
        >
          {isSubmitting ? 'در حال ایجاد حساب...' : 'ایجاد حساب'}
        </Button>
      </form>

      <div className="relative flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-zinc-400">یا</span>
        <Separator className="flex-1" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full cursor-pointer hover:bg-zinc-100 hover:border-zinc-300"
        onClick={() => signIn.social({ provider: 'google', callbackURL: '/dashboard' })}
      >
        <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        ادامه با گوگل
      </Button>

      <p className="text-center text-sm text-zinc-500">
        قبلاً حساب کاربری دارید؟{' '}
        <Link href="/sign-in" className="text-zinc-800 font-medium underline-offset-4 hover:underline cursor-pointer">
          ورود
        </Link>
      </p>
    </div>
  )
}