import { Progress } from '@/components/ui/progress'
import type { Task } from '@/lib/types'

type TaskProgressProps = {
  /** Las tareas que se están viendo ahora mismo, ya acotadas por el filtro. */
  tasks: readonly Task[]
}

/**
 * Qué parte de lo que hay en pantalla está hecha. Se calcula sobre las tareas
 * que recibe y no sobre todas las del equipo: es la lectura de la vista, no un
 * balance global, y por eso se mueve con el filtro y con cada cambio de estado.
 *
 * Sin tareas a la vista no se pinta nada: «0 de 0» no es un 0 % ni un 100 %,
 * y una barra vacía leería como que el equipo no ha avanzado.
 */
export function TaskProgress({ tasks }: TaskProgressProps) {
  if (tasks.length === 0) return null

  const done = tasks.filter((task) => task.status === 'done').length
  const percent = Math.round((done / tasks.length) * 100)

  return (
    <div className="mb-4 grid gap-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-medium">Progreso de las tareas a la vista</span>
        <span className="text-muted-foreground">
          {done} de {tasks.length} hechas · {percent} %
        </span>
      </div>
      <Progress
        value={percent}
        aria-label="Tareas hechas sobre las que se están viendo"
        // `ui/progress.tsx` pinta pista e indicador con `primary` y no se toca
        // a mano: el color propio se pone desde fuera, por su nombre.
        className="bg-progress/20 [&>[data-slot=progress-indicator]]:bg-progress"
      />
    </div>
  )
}
