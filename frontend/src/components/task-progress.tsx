import { Progress } from '@/components/ui/progress'

type TaskProgressProps = {
  done: number
  /** Siempre mayor que cero: sin tareas no hay progreso que enseñar. */
  total: number
}

/**
 * Qué parte del trabajo del equipo está hecha.
 *
 * La cifra va escrita además de dibujada: el rojo es el mismo de los avisos de
 * error, y sin texto al lado la barra podría leerse como que algo ha fallado.
 */
export function TaskProgress({ done, total }: TaskProgressProps) {
  const percent = (done / total) * 100
  const summary = `${done} de ${total} ${total === 1 ? 'tarea hecha' : 'tareas hechas'}`

  return (
    <div className="mb-6 grid gap-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span id="task-progress-label" className="font-medium">
          Progreso del equipo
        </span>
        <span className="text-muted-foreground tabular-nums">{summary}</span>
      </div>
      <Progress
        value={percent}
        aria-labelledby="task-progress-label"
        // `Progress` usa `value` solo para dibujar y no se lo pasa a Radix, así
        // que sin esto un lector de pantalla anunciaría una barra sin valor.
        aria-valuenow={Math.round(percent)}
        aria-valuetext={summary}
        className="bg-destructive/20 *:data-[slot=progress-indicator]:bg-destructive"
      />
    </div>
  )
}
