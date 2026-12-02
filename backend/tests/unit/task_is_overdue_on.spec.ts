import Task from '#models/task'
import { test } from '@japa/runner'

/**
 * Bordes de `Task.isOverdueOn`: la única definición de «vencida» del sistema.
 * Suite unitaria — sin servidor ni base de datos: la tarea se construye en
 * memoria y se le asignan `dueDate` y `status` a mano.
 *
 * Casos 1–5 siguen el Requirement «Cuándo una tarea está vencida». El 6 es un
 * EXTRA de robustez de la comparación: la regla debe dar el mismo resultado
 * si `dueDate` llega como string ISO o como objeto `Date`.
 */
test.group('Task.isOverdueOn', () => {
  const DIA_DE_REFERENCIA = '2026-08-20'
  const DIA_ANTERIOR = '2026-08-19'
  const DIA_POSTERIOR = '2026-08-21'

  function tarea(datos: { dueDate: string | Date | null; status: Task['status'] }) {
    const task = new Task()
    // Asignación directa: no hay persistencia. El EXTRA pasa un Date a propósito.
    task.dueDate = datos.dueDate as Task['dueDate']
    task.status = datos.status
    return task
  }

  test('dueDate anterior al día de referencia, status no done → true', ({ assert }) => {
    const task = tarea({ dueDate: DIA_ANTERIOR, status: 'pending' })

    assert.isTrue(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('dueDate igual al día de referencia → false', ({ assert }) => {
    const task = tarea({ dueDate: DIA_DE_REFERENCIA, status: 'pending' })

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('dueDate posterior → false', ({ assert }) => {
    const task = tarea({ dueDate: DIA_POSTERIOR, status: 'in_progress' })

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('dueDate null → false', ({ assert }) => {
    const task = tarea({ dueDate: null, status: 'pending' })

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('status done con dueDate pasada → false', ({ assert }) => {
    const task = tarea({ dueDate: DIA_ANTERIOR, status: 'done' })

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('EXTRA | misma regla con dueDate como string ISO o como Date', ({ assert }) => {
    const comoDia = tarea({ dueDate: DIA_ANTERIOR, status: 'pending' }).isOverdueOn(
      DIA_DE_REFERENCIA
    )
    const comoIso = tarea({
      dueDate: '2026-08-19T00:00:00.000Z',
      status: 'pending',
    }).isOverdueOn(DIA_DE_REFERENCIA)
    const comoDate = tarea({
      dueDate: new Date('2026-08-19T00:00:00.000Z'),
      status: 'pending',
    }).isOverdueOn(DIA_DE_REFERENCIA)

    // Las tres formas representan el mismo día del calendario: el resultado
    // tiene que coincidir. No se fija aquí cuál es (true/false); se fija que
    // la regla no dependa de cómo llegó la fecha.
    assert.equal(comoIso, comoDia)
    assert.equal(comoDate, comoDia)
  })
})
