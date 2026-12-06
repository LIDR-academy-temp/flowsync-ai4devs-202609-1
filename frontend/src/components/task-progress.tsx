import type { Task } from '@/lib/types'

type TaskProgressProps = {
  /** Las tareas que se están viendo ahora mismo, no las que trajo la API. */
  tasks: readonly Task[]
}

/**
 * Qué parte de lo que se está viendo está hecho. Se calcula sobre la lista ya
 * filtrada que recibe: con el filtro en «Hecho» siempre será el 100 % y con
 * «Pendiente» el 0 %, porque mide la vista, no el trabajo total del equipo.
 *
 * Con la lista vacía no se pinta nada: 0 de 0 no es un 0 %, es no tener nada
 * que medir.
 */
export function TaskProgress({ tasks }: TaskProgressProps) {
  if (tasks.length === 0) return null

  const done = tasks.filter((task) => task.status === 'done').length
  const percent = Math.round((done / tasks.length) * 100)

  return (
    <div className="mb-4">
      <div className="mb-1 flex items-baseline justify-between text-sm">
        <span id="task-progress-label" className="font-medium">
          Progreso
        </span>
        <span className="text-muted-foreground">
          {done} de {tasks.length} {tasks.length === 1 ? 'hecha' : 'hechas'} (
          {percent} %)
        </span>
      </div>
      <div
        role="progressbar"
        aria-labelledby="task-progress-label"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${done} de ${tasks.length} tareas hechas`}
        className="bg-muted h-2 overflow-hidden rounded-full"
      >
        <div
          className="h-full bg-[#0000eb] rounded-full transition-[width]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
