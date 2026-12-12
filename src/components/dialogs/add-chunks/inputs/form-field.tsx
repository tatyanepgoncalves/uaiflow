import type { ReactNode } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface BaseFieldProps {
  error?: string
  hint?: string
  label: string
}

interface InputFieldProps
  extends BaseFieldProps,
    React.ComponentProps<typeof Input> {
  as?: 'input'
}

interface TextareaFieldProps
  extends BaseFieldProps,
    React.ComponentProps<typeof Textarea> {
  as: 'textarea'
}

type FormFieldProps = InputFieldProps | TextareaFieldProps

export function FormField({
  label,
  error,
  hint,
  as = 'input',
  ...props
}: FormFieldProps) {
  const commonClassName =
    'rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white'

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
          {label}
        </Label>
        {hint ? (
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
            {hint}
          </span>
        ) : null}
      </div>

      {as === 'textarea' ? (
        <Textarea
          className={cn('min-h-20 resize-none', commonClassName)}
          {...(props as any)}
        />
      ) : (
        <Input className={cn('h-11', commonClassName)} {...(props as any)} />
      )}

      {error ? (
        <p className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

interface FieldProps {
  children: ReactNode
  htmlFor: string
  label: string
}

export function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  )
}
