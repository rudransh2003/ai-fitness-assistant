import { PropsWithChildren } from 'react'
import { cn } from '../lib/cn'

export function Button({ children, ...rest }: PropsWithChildren<React.ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      {...rest}
      className={cn(
        'px-4 py-2 rounded-xl bg-brand-500/90 hover:bg-brand-500 text-white font-medium shadow focus:outline-none focus:ring-2 focus:ring-brand-300',
        rest.className
      )}
    >
      {children}
    </button>
  )
}
