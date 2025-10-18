import type { ReactNode } from "react"
import { ExclamationCircleIcon } from '@heroicons/react/24/outline'

export default function Error({ children }: { children: ReactNode }) {
  return (
    <div className="mt-1 flex items-center text-sm text-red-600">
      <ExclamationCircleIcon className="mr-1.5 h-4 w-4 flex-shrink-0" />
      <span>{children}</span>
    </div>
  )
}
