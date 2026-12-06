import { calendarDayOf } from '#models/task'
import type Task from '#models/task'
import { BaseTransformer } from '@adonisjs/core/transformers'
import TaskAssigneeTransformer from '#transformers/task_assignee_transformer'

/**
 * Una tarea con todo lo que tiene, incluidas su fecha de vencimiento y su
 * condición de vencida.
 *
 * Existe aparte de `TaskTransformer` a propósito, y no como una versión suya con
 * campos opcionales: la lista NO debe poder enseñar el vencimiento, y la forma
 * de garantizarlo es que el objeto que la lista devuelve no lo contenga. Así el
 * requisito deja de ser una convención que alguien tiene que recordar.
 *
 * El día de referencia llega al construirse porque la condición de vencida no es
 * un dato de la tarea: es el resultado de mirarla desde un día concreto, y ese
 * día lo pone quien mira.
 */
export default class TaskDetailTransformer extends BaseTransformer<Task> {
  constructor(
    resource: Task,
    private referenceDay: string
  ) {
    super(resource)
  }

  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'title', 'status', 'createdAt', 'updatedAt']),
      // Un día del calendario `AAAA-MM-DD`, nunca un instante: la columna es un
      // `date` y el driver puede entregarla como `Date`, que al serializarse
      // sería `2026-08-19T00:00:00.000Z`. Nulo si no hay fecha.
      dueDate: this.resource.dueDate === null ? null : calendarDayOf(this.resource.dueDate),
      isOverdue: this.resource.isOverdueOn(this.referenceDay),
      assignee: TaskAssigneeTransformer.transform(this.whenLoaded(this.resource.assignee)),
    }
  }
}
