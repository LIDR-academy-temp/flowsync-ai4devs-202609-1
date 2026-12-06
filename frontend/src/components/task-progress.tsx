import { Progress } from '@/components/ui/progress'
import type { TaskStatus } from '@/lib/types'

type TaskProgressProps = {
  /**
   * El estado de cada tarea del equipo, todas y no solo las de la vista: la
   * lista por defecto deja fuera las hechas, y contar solo lo visible daría
   * siempre un 0 %.
   */
  statuses: readonly TaskStatus[] | null
}

/**
 * Cuánto lleva hecho el equipo, con el mismo ancho que el formulario y la
 * lista. El número va siempre escrito al lado: la barra sola no dice si son
 * 3 de 4 o 300 de 400.
 */
export function TaskProgress({ statuses }: TaskProgressProps) {
  const total = statuses?.length ?? 0
  const done = statuses?.filter((status) => status === 'done').length ?? 0
  const percent = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="bg-background grid gap-2 rounded-lg border p-4">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span id="task-progress-label" className="font-medium">
          Progreso del equipo
        </span>
        <span className="text-muted-foreground tabular-nums">
          {statuses === null
            ? 'Calculando…'
            : total === 0
              ? 'Sin tareas todavía'
              : `${done} de ${total} hechas · ${percent} %`}
        </span>
      </div>
      {/* Azul escrito a pelo a petición expresa, en vez de un token del tema.
          Se pinta desde aquí y no en `ui/progress.tsx`, que es de shadcn y no
          se edita a mano: la pista lleva el azul al 20 % y el indicador, entero. */}
      <Progress
        className="bg-[#7FB3D5]/20 [&>[data-slot=progress-indicator]]:bg-[#7FB3D5]"
        value={percent}
        aria-labelledby="task-progress-label"
        aria-valuetext={
          statuses === null ? undefined : `${done} de ${total} tareas hechas`
        }
      />
    </div>
  )
}
