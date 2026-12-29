import type { ReactNode } from 'react'

/** Main column plus side column, in the proportions of the Figma detail frame. */
export function TwoColumns({ children, side }: { children: ReactNode; side: ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-20 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,854fr)_minmax(0,420fr)] xl:gap-x-5.5">
      <div className="min-w-0">{children}</div>
      {side}
    </div>
  )
}
