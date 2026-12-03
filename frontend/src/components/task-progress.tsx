import { useId } from 'react'
import { Progress } from '@/components/ui/progress'

type TaskProgressProps = {
  /** Tareas del equipo en estado «Hecho». */
  done: number
  /** Todas las tareas del equipo, en cualquier estado. */
  total: number
}

/**
 * Qué parte del trabajo del equipo está hecha.
 *
 * Se calcula sobre todas las tareas del equipo y no sobre las de la lista: el
 * filtro deja ver un estado u otro, nunca los dos a la vez, así que sobre lo
 * visible la barra solo podría marcar 0 % o 100 %. Por eso es la misma con
 * cualquier filtro, y el texto dice sobre qué cuenta.
 */
export function TaskProgress({ done, total }: TaskProgressProps) {
  const labelId = useId()
  const percent = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span id={labelId} className="font-medium">
          Progreso del equipo
        </span>
        <span className="text-muted-foreground tabular-nums">
          {done} de {total} {total === 1 ? 'tarea hecha' : 'tareas hechas'} ·{' '}
          {percent} %
        </span>
      </div>
      <Progress
        value={percent}
        // Azul escrito a pelo a petición expresa, en vez de un token de
        // index.css: se aplica aquí y no en ui/progress.tsx para no teñir
        // cualquier otra barra que use el componente de shadcn.
        className="bg-[#1D4ED8]/20 [&>[data-slot=progress-indicator]]:bg-[#1D4ED8]"
        aria-labelledby={labelId}
        getValueLabel={() =>
          `${done} de ${total} tareas hechas, ${percent} por ciento`
        }
      />
    </div>
  )
}
