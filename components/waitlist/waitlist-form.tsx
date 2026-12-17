'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle, ArrowRight } from 'lucide-react'

type Form = {
  name: string
  email: string
  designation: string
  company: string
  message: string
}

type FieldErrors = Partial<Record<keyof Form, string>>

const EMPTY: Form = {
  name: '',
  email: '',
  designation: '',
  company: '',
  message: '',
}

// How long the form takes to fade out before the success card replaces it.
const LEAVE_MS = 180

const EASE = 'ease-[cubic-bezier(0.23,1,0.32,1)]'

// DOM order, so the first invalid field gets focus. Messages match the API's zod schema.
const FIELD_ORDER: (keyof Form)[] = ['name', 'email', 'designation', 'company', 'message']
const fieldId = (field: keyof Form) => `waitlist-${field}`
const FIX_FIELDS = 'Please fix the highlighted fields.'

function validate(form: Form): FieldErrors {
  const errors: FieldErrors = {}
  if (!form.name.trim()) errors.name = 'Name is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email'
  if (!form.company.trim()) errors.company = 'Company is required'
  return errors
}

// The API returns zod's flattened fieldErrors: { field: string[] }. Keep the first message per field.
function readFieldErrors(raw: unknown): FieldErrors {
  const errors: FieldErrors = {}
  if (!raw || typeof raw !== 'object') return errors
  for (const field of FIELD_ORDER) {
    const messages = (raw as Record<string, unknown>)[field]
    if (Array.isArray(messages) && typeof messages[0] === 'string') errors[field] = messages[0]
  }
  return errors
}

function focusFirstInvalid(errors: FieldErrors) {
  const first = FIELD_ORDER.find((field) => errors[field])
  if (first) document.getElementById(fieldId(first))?.focus()
}

/**
 * The waitlist request form. Submit logic is identical to the old landing form: same fields,
 * same POST to /api/waitlist, same error messages. Only the presentation changed.
 */
export default function WaitlistForm() {
  const [form, setForm] = useState<Form>(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  function update(field: keyof Form) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (fieldErrors[field]) {
        setFieldErrors((prev) => {
          const next = { ...prev }
          delete next[field]
          return next
        })
      }
    }
  }

  function showFieldErrors(errors: FieldErrors) {
    setFieldErrors(errors)
    setError(FIX_FIELDS)
    focusFirstInvalid(errors)
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return

    const clientErrors = validate(form)
    if (Object.keys(clientErrors).length > 0) {
      showFieldErrors(clientErrors)
      return
    }

    setSubmitting(true)
    setError(null)
    setFieldErrors({})

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        const serverErrors = readFieldErrors(data?.fieldErrors)
        if (Object.keys(serverErrors).length > 0) {
          showFieldErrors(serverErrors)
          setError(data?.error ?? FIX_FIELDS)
          return
        }
        setError(data?.error ?? 'Something went wrong. Please try again.')
        return
      }

      // Crossfade: blur the form out, then mount the success card, which blurs in.
      setLeaving(true)
      window.setTimeout(() => setSubmitted(true), LEAVE_MS)
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) return <SuccessState name={form.name} />

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      className={`flex flex-col gap-5 transition-[opacity,filter] duration-[180ms] ${EASE} ${
        leaving ? 'opacity-0 blur-[2px]' : 'opacity-100 blur-0'
      }`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="waitlist-name"
          label="Name"
          error={fieldErrors.name}
          required
          autoComplete="name"
          value={form.name}
          onChange={update('name')}
        />
        <TextField
          id="waitlist-email"
          label="Work email"
          error={fieldErrors.email}
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={update('email')}
        />
        <TextField
          id="waitlist-designation"
          label="Designation"
          error={fieldErrors.designation}
          autoComplete="organization-title"
          value={form.designation}
          onChange={update('designation')}
        />
        <TextField
          id="waitlist-company"
          label="Company"
          error={fieldErrors.company}
          required
          autoComplete="organization"
          value={form.company}
          onChange={update('company')}
        />
      </div>

      <TextArea
        id="waitlist-message"
        error={fieldErrors.message}
        label={'Anything you’d like us to know?'}
        rows={4}
        value={form.message}
        onChange={update('message')}
      />

      {/* Errors stay ink + icon: the brand red only ever means "notice this", never "wrong". */}
      {error && (
        <p role="alert" className="flex items-start gap-2 text-[13px] leading-[1.5] text-[#0A0A0A]">
          <AlertCircle className="mt-[2px] h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
          {error}
        </p>
      )}

      <div className="mt-1 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] leading-[1.5] text-[#737373]">
          <span aria-hidden>*</span> Required
        </p>
        <SubmitButton submitting={submitting || leaving} />
      </div>
    </form>
  )
}

function SubmitButton({ submitting }: { submitting: boolean }) {
  return (
    <button
      type="submit"
      disabled={submitting}
      className={`group inline-flex h-12 items-center justify-center rounded-full bg-[#0A0A0A] px-6 text-[14px] font-medium text-white transition-[transform,background-color] duration-[160ms] ${EASE} active:scale-[0.97] disabled:cursor-default disabled:active:scale-100 [@media(hover:hover)]:hover:bg-[#262626] [@media(hover:hover)]:disabled:hover:bg-[#0A0A0A]`}
    >
      {/* Both labels share one grid cell, so the button keeps the width of the longer one. */}
      <span className="grid [grid-template-areas:'label']">
        <span
          aria-hidden={submitting}
          className={`inline-flex items-center gap-2 [grid-area:label] ${submitting ? 'invisible' : ''}`}
        >
          Request access
          <ArrowRight
            className={`h-4 w-4 transition-transform duration-200 ${EASE} [@media(hover:hover)]:group-hover:translate-x-0.5`}
            strokeWidth={2}
            aria-hidden
          />
        </span>
        <span
          aria-hidden={!submitting}
          className={`inline-flex items-center justify-center gap-2 [grid-area:label] ${submitting ? '' : 'invisible'}`}
        >
          <span
            aria-hidden
            className="h-3.5 w-3.5 rounded-full border-[1.5px] border-white/30 border-t-white motion-safe:animate-spin"
          />
          Joining…
        </span>
      </span>
    </button>
  )
}

type FieldBaseProps = {
  id: string
  label: string
  required?: boolean
  error?: string
}

// Focus shows on mouse click too (:focus, not only :focus-visible): an ink border plus a soft halo.
// Invalid fields keep the ink border; errors are ink + icon, never the brand red.
const FIELD =
  'w-full rounded-[12px] border border-[#E5E5E5] bg-white px-4 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-[border-color,box-shadow] duration-150 ease-out [@media(hover:hover)]:hover:border-[#D4D4D4] aria-[invalid=true]:border-[#0A0A0A] focus:border-[#0A0A0A] focus:shadow-[0_0_0_3px_rgba(10,10,10,0.08)] focus-visible:border-[#0A0A0A] focus-visible:shadow-[0_0_0_3px_rgba(10,10,10,0.08)]'

const errorId = (id: string) => `${id}-error`

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <span id={errorId(id)} className="flex items-center gap-1.5 text-[12px] leading-[1.4] text-[#0A0A0A]">
      <AlertCircle className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden />
      {error}
    </span>
  )
}

function TextField({
  id,
  label,
  required,
  error,
  type = 'text',
  autoComplete,
  value,
  onChange,
}: FieldBaseProps & {
  type?: string
  autoComplete?: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <FieldLabel label={label} required={required} />
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId(id) : undefined}
        className={`h-12 ${FIELD}`}
      />
      <FieldError id={id} error={error} />
    </label>
  )
}

function TextArea({
  id,
  label,
  required,
  error,
  rows = 4,
  value,
  onChange,
}: FieldBaseProps & {
  rows?: number
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <FieldLabel label={label} required={required} />
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId(id) : undefined}
        className={`resize-none py-3 leading-[1.5] ${FIELD}`}
      />
      <FieldError id={id} error={error} />
    </label>
  )
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <span className="text-[13px] leading-none text-[#525252]">
      {label}
      {required && <span className="ml-0.5 text-[#A3A3A3]">*</span>}
    </span>
  )
}

function SuccessState({ name }: { name: string }) {
  return (
    <div
      role="status"
      className={`flex flex-col items-start py-2 transition-[opacity,filter,transform] duration-[260ms] ${EASE} starting:opacity-0 starting:blur-[2px] motion-safe:starting:translate-y-1`}
    >
      <p className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]">
        <span className="signal-dot" aria-hidden />
        You&rsquo;re on the list
      </p>
      <h2 className="mt-5 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0A0A0A]">
        {name ? `Thanks, ${name.split(' ')[0]}.` : 'Thanks for signing up.'}
      </h2>
      <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.6] text-[#525252]">
        We&rsquo;ll reach out from contact@getenclave.ai as soon as there&rsquo;s a slot for your team.
      </p>
    </div>
  )
}
