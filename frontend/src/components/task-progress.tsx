import type { Task } from '@/lib/types'

type TaskProgressProps = {
  tasks: readonly Task[]
}

/**
 * Qué parte de las tareas que se están viendo está hecha. Cuenta solo lo que
 * la lista está mostrando: si la vista deja fuera las hechas, la barra no las
 * inventa.
 */
export function TaskProgress({ tasks }: TaskProgressProps) {
  const total = tasks.length
  const done = tasks.filter((task) => task.status === 'done').length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="bg-background mb-4 rounded-lg border p-4">
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <p className="font-medium">Hechas en esta vista</p>
        <p className="text-muted-foreground">
          {done} de {total}
        </p>
      </div>
      <div
        className="bg-muted h-2 overflow-hidden rounded-full"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Parte de las tareas visibles que está hecha"
      >
        <div
          className="bg-blue-600 h-full rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
