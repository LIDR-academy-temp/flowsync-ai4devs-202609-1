import type { TaskStatus } from '@/lib/types'

type TaskProgressProps = {
  counts: Record<TaskStatus, number>
}

/**
 * Cuánto del trabajo del equipo está hecho: tareas `done` sobre el total, en
 * los tres estados.
 *
 * Mide el espacio entero y no lo que deja ver el filtro, a propósito: la lista
 * nunca mezcla las hechas con las abiertas —la vista por defecto las deja
 * fuera y marcar una como hecha la saca en el acto—, así que medir solo lo
 * visible daría siempre 0 % o 100 %. Por eso el rótulo dice «del equipo».
 *
 * El porcentaje se redondea hacia abajo: con 199 de 200 hechas, un «100 %»
 * diría que no queda nada cuando queda una.
 */
export function TaskProgress({ counts }: TaskProgressProps) {
  const done = counts.done
  const total = counts.pending + counts.in_progress + counts.done

  // Sin tareas no hay proporción que enseñar: una barra vacía se leería como
  // «no se ha hecho nada», y de eso ya se encarga el estado vacío de la lista.
  if (total === 0) return null

  const ratio = done / total
  const percent = Math.floor(ratio * 100)
  const label = `${done} de ${total} ${total === 1 ? 'tarea hecha' : 'tareas hechas'}`

  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span id="task-progress-label" className="text-muted-foreground">
          Avance del equipo: {label}
        </span>
        <span className="font-medium tabular-nums" aria-hidden="true">
          {percent} %
        </span>
      </div>
      <div
        className="bg-muted h-2 overflow-hidden rounded-full"
        role="progressbar"
        aria-labelledby="task-progress-label"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${label}, ${percent} %`}
      >
        <div
          className="h-full bg-blue-600 rounded-full transition-[width] duration-300"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  )
}
