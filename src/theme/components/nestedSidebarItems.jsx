import { useState } from 'react'
import clsx from 'clsx'
import { motion } from 'framer-motion'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid'

export function SidebarGroupItem({ icon: Icon, label, children, isActive }) {
  const [open, setOpen] = useState(isActive)

  const buttonClasses = clsx(
    // Base layout
    'relative flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-base/6 font-medium text-white/90 sm:py-2 sm:text-sm/5',
    // Icon styling
    '*:data-[slot=icon]:size-6 *:data-[slot=icon]:shrink-0 *:data-[slot=icon]:fill-white/90 sm:*:data-[slot=icon]:size-5',
    '*:last:data-[slot=icon]:ml-auto *:last:data-[slot=icon]:size-5 sm:*:last:data-[slot=icon]:size-4',
    // Hover/focus/active
    'data-hover:bg-zinc-950/5 data-hover:*:data-[slot=icon]:fill-zinc-950',
    'data-active:bg-zinc-950/5 data-active:*:data-[slot=icon]:fill-zinc-950',
    // Current state
    'data-current:*:data-[slot=icon]:fill-white',
    // Dark mode
    'dark:text-white dark:*:data-[slot=icon]:fill-zinc-400',
    'dark:data-hover:bg-white/5 dark:data-hover:*:data-[slot=icon]:fill-white',
    'dark:data-active:bg-white/5 dark:data-active:*:data-[slot=icon]:fill-white',
    'dark:data-current:*:data-[slot=icon]:fill-white'
  )

  return (
    <div className="w-full">
      <span className="relative">
        {isActive && (
          <motion.span
            layoutId="current-indicator"
            className="absolute inset-y-2 -left-4 w-0.5 rounded-full bg-white dark:bg-white"
          />
        )}
        <button
          onClick={() => setOpen(!open)}
          className={buttonClasses}
          data-current={isActive ? 'true' : undefined}
        >
          {Icon && <Icon data-slot="icon" />}
          <span className="flex-1 text-white">{label}</span>
          {open ? <ChevronUpIcon data-slot="icon" /> : <ChevronDownIcon data-slot="icon" />}
        </button>
      </span>

      {open && (
        <div className="ml-6 mt-1 space-y-1">
          {children}
        </div>
      )}
    </div>
  )
}
