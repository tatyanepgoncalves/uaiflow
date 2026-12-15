import type { ReactNode } from 'react'
import { useId } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface BaseFieldProps {
  error?: string
  hint?: string
  id?: string
  label: string
}

interface InputFieldProps
  extends BaseFieldProps,
    Omit<React.ComponentProps<typeof Input>, 'id'> {
  as?: 'input'
}

interface TextareaFieldProps
  extends BaseFieldProps,
    Omit<React.ComponentProps<typeof Textarea>, 'id'> {
  as: 'textarea'
}

type FormFieldProps = InputFieldProps | TextareaFieldProps

export function FormField({
  label,
  error,
  hint,
  id,
  as = 'input',
  className,
  ...props
}: FormFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId

  const commonClassName =
    'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 text-xs text-foreground sm:text-sm'

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label
          className="text-foreground text-xs font-semibold"
          htmlFor={fieldId}
        >
          {label}
        </Label>
        {hint ? (
          <span className="text-muted-foreground text-[11px]">{hint}</span>
        ) : null}
      </div>

      {as === 'textarea' ? (
        <Textarea
          aria-invalid={Boolean(error)}
          className={cn(
            'min-h-22 resize-none rounded-xl',
            commonClassName,
            className
          )}
          id={fieldId}
          {...(props as Omit<React.ComponentProps<typeof Textarea>, 'id'>)}
        />
      ) : (
        <Input
          aria-invalid={Boolean(error)}
          className={cn('h-11 rounded-xl', commonClassName, className)}
          id={fieldId}
          {...(props as Omit<React.ComponentProps<typeof Input>, 'id'>)}
        />
      )}

      {error ? (
        <p className="text-destructive text-xs font-medium" role="alert">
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
      <Label
        className="text-foreground text-xs font-semibold"
        htmlFor={htmlFor}
      >
        {label}
      </Label>
      {children}
    </div>
  )
}
