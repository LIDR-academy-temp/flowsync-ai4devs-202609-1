type TaskProgressProps = {
  done: number
  total: number
}

/**
 * Qué parte del trabajo del equipo está hecha. Mide sobre todas las tareas y
 * no sobre las del filtro: la vista por defecto deja fuera las hechas y cada
 * filtro enseña un solo estado, así que medir solo lo visible daría siempre
 * 0 % o 100 %, que no cuenta nada.
 *
 * Es una barra nativa con `role="progressbar"` y sus `aria-value*`, para que
 * un lector de pantalla lea lo mismo que se ve.
 */
export function TaskProgress({ done, total }: TaskProgressProps) {
  const percent = total > 0 ? Math.round((done / total) * 100) : 0
  const label =
    total === 1
      ? `${done} de 1 tarea hecha`
      : `${done} de ${total} tareas hechas`

  return (
    <div className="bg-background mb-4 rounded-lg border p-4">
      <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
        <span id="task-progress-label" className="font-medium">
          Progreso del equipo
        </span>
        <span className="text-muted-foreground tabular-nums">
          {label} · {percent} %
        </span>
      </div>
      <div
        className="bg-muted h-2 overflow-hidden rounded-full"
        role="progressbar"
        aria-labelledby="task-progress-label"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${label} (${percent} %)`}
      >
        <div
          className="bg-progress h-full rounded-full transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
