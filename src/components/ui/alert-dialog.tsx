/* eslint-disable react-refresh/only-export-components */
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'
import { Button } from './button'

export const AlertDialog = AlertDialogPrimitive.Root
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger
export const AlertDialogAction = AlertDialogPrimitive.Action
export const AlertDialogCancel = AlertDialogPrimitive.Cancel

export function AlertDialogContent(
  props: ComponentProps<typeof AlertDialogPrimitive.Content>,
) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm" />
      <AlertDialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/50',
          props.className,
        )}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  )
}

export function AlertDialogHeader(props: ComponentProps<'div'>) {
  return <div className={cn('space-y-2', props.className)} {...props} />
}

export function AlertDialogTitle(
  props: ComponentProps<typeof AlertDialogPrimitive.Title>,
) {
  return (
    <AlertDialogPrimitive.Title
      className={cn('text-lg font-semibold text-white', props.className)}
      {...props}
    />
  )
}

export function AlertDialogDescription(
  props: ComponentProps<typeof AlertDialogPrimitive.Description>,
) {
  return (
    <AlertDialogPrimitive.Description
      className={cn('text-sm leading-6 text-slate-400', props.className)}
      {...props}
    />
  )
}

export function AlertDialogFooter(props: ComponentProps<'div'>) {
  return <div className={cn('mt-6 flex gap-3', props.className)} {...props} />
}

export function AlertDialogCancelButton(props: ComponentProps<typeof Button>) {
  return <Button variant="secondary" {...props} />
}

export function AlertDialogActionButton(props: ComponentProps<typeof Button>) {
  return <Button {...props} />
}
