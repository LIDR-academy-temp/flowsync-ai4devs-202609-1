import User from '#models/user'
import { beforeFetch, beforeFind, belongsTo } from '@adonisjs/lucid/orm'
import { TaskSchema } from '#database/schema'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

/**
 * Los tres estados que puede tener una tarea. No se añaden, ni se renombran,
 * ni se eliminan: la lista sería otra cosa si esto fuera configurable.
 */
export const TASK_STATUSES = ['pending', 'in_progress', 'done'] as const

export type TaskStatus = (typeof TASK_STATUSES)[number]

/**
 * Lo que devuelve la lista cuando no se pide ningún filtro. No es «todas»: lo
 * hecho queda fuera, que es justo el motivo por el que existe el filtro.
 *
 * Se escribe explícita y no como `TASK_STATUSES` menos `'done'`: es una
 * decisión de producto sobre qué merece ocupar la pantalla, no el resultado de
 * una resta.
 */
export const DEFAULT_LIST_STATUSES = [
  'pending',
  'in_progress',
] as const satisfies readonly TaskStatus[]

/**
 * El día del calendario, `AAAA-MM-DD`, de una fecha que puede llegar como texto
 * o como `Date`. Un `Date` de una columna `date` es la medianoche local de ese
 * día, así que se leen sus componentes locales: pasar por `toISOString()` lo
 * convertiría a UTC y, según el huso, daría el día anterior.
 */
export function calendarDayOf(value: string | Date): string {
  if (typeof value === 'string') return value.slice(0, 10)

  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')

  return `${value.getFullYear()}-${month}-${day}`
}

/**
 * Una tarea viva: la que ve la lista, la que se abre, la que se modifica.
 *
 * **Lo que está en la papelera no existe para este modelo** (E2-10 CA-8c). No se
 * consigue acordándose de filtrar en cada consulta, sino al revés: toda lectura que
 * pase por `Task` —`Task.query()`, `find`, `findOrFail`, `first`, `all`— sale ya sin
 * lo borrado, y no hay un «incluir borradas» que alguien pueda activar sin querer. Un
 * endpoint nuevo que consulte `Task` sin pensar en la papelera sigue sin poder
 * encontrarla.
 *
 * Lo borrado se ve y se restaura desde `TrashedTask`, el mismo registro visto desde
 * el otro lado. Los hooks de Lucid no alcanzan a `update`/`delete` masivos ni a SQL
 * a mano: la red es esta, y los tests de `tests/functional/tasks/trash.spec.ts` la
 * recorren por cada ruta de la API.
 */
export default class Task extends TaskSchema {
  @beforeFind()
  @beforeFetch()
  static hideTrashed(query: ModelQueryBuilderContract<typeof Task>) {
    query.whereNull('tasks.deleted_at')
  }

  @belongsTo(() => User, { foreignKey: 'assigneeId' })
  declare assignee: BelongsTo<typeof User>

  /**
   * Si la tarea está vencida para quien mira desde `referenceDay`, un día del
   * calendario en formato `AAAA-MM-DD`.
   *
   * Tres condiciones y ninguna más, y las tres a la vez: hay fecha, esa fecha
   * es **anterior** al día de referencia, y la tarea no está hecha (`done`). El
   * `<` es estricto a propósito: vencer hoy todavía no es estar vencida, y un
   * `<=` incumpliría esa regla sin que nada fallara ruidosamente. Y una tarea
   * hecha no vence nunca, por pasada que esté su fecha.
   *
   * El día llega por parámetro y no de ningún reloj. Es lo que hace que dos
   * personas en husos distintos obtengan lecturas distintas y las dos sean
   * correctas, y que una tarea pase a vencida sola al cambiar el día sin que
   * nadie la haya tocado: no hay nada congelado, se decide al mirar.
   *
   * La fecha de la tarea puede llegar como texto `AAAA-MM-DD` o como objeto
   * `Date`, según quién la entregue (la columna es de tipo `date`). Antes de
   * comparar se reduce siempre al texto `AAAA-MM-DD` de su día del calendario,
   * y entonces se comparan dos textos: dos fechas ISO comparadas así **son** la
   * comparación de días del calendario, sin hora, huso ni instante intermedio
   * donde se cuele un día de más. Comparar el `Date` tal cual contra el texto
   * mezclaría tipos y daría una respuesta sin sentido.
   *
   * Esta es la única definición de «vencida» del sistema. No se reimplementa en
   * ninguna otra capa, y en particular el frontend nunca compara fechas.
   */
  isOverdueOn(referenceDay: string): boolean {
    if (this.dueDate === null) return false
    if (this.status === 'done') return false

    return calendarDayOf(this.dueDate) < referenceDay
  }
}
