import { Progress } from '@/components/ui/progress'
import type { Task } from '@/lib/types'

type TaskProgressProps = {
  // Las tareas que se están viendo, no todas las del equipo: la barra cuenta
  // sobre lo mismo que enseña el listado de debajo.
  tasks: readonly Task[]
}

export function TaskProgress({ tasks }: TaskProgressProps) {
  const total = tasks.length
  const done = tasks.filter((task) => task.status === 'done').length
  // Sin tareas no hay proporción que enseñar: 0 de 0 no es un 0 %.
  if (total === 0) return null

  const percent = Math.round((done / total) * 100)

  return (
    <div className="mb-4 grid gap-2">
      <div className="flex items-baseline justify-between text-sm">
        <span id="task-progress-label" className="font-medium">
          Progreso
        </span>
        <span className="text-muted-foreground">
          {done} de {total} {total === 1 ? 'tarea hecha' : 'tareas hechas'} (
          {percent} %)
        </span>
      </div>
      <Progress
        value={percent}
        className="[&>[data-slot=progress-indicator]]:bg-[#2563EB]"
        aria-labelledby="task-progress-label"
        aria-valuetext={`${done} de ${total} tareas hechas`}
      />
    </div>
  )
}
