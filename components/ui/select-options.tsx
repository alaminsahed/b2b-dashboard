'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

export interface SelectOption {
  label: string
  value: string
}

interface SelectOptionsProps {
  placeholder?: string
  options: SelectOption[]
  value?: string
  onValueChange?: (value: string) => void
  className?: string
  triggerClassName?: string
  contentClassName?: string
  variant?: 'inline' | 'default'
}

const inlineTriggerStyles =
  'inline-flex w-auto h-auto px-2 py-1 bg-transparent text-[#5F6073] hover:bg-transparent data-[placeholder]:text-[#5F6073] border-[#C1C1CE] cursor-pointer'

export function SelectOptions({
  placeholder = 'Select...',
  options,
  value,
  onValueChange,
  className,
  triggerClassName,
  contentClassName,
  variant = 'inline',
}: SelectOptionsProps) {
  return (
    <span className={cn('inline-block', className)}>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger
          className={cn(
            variant === 'inline' ? inlineTriggerStyles : '',
            triggerClassName
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className={contentClassName}>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </span>
  )
}
