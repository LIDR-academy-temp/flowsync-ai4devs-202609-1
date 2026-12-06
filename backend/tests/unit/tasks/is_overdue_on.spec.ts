import Task from '#models/task'
import type { TaskStatus } from '#models/task'
import { test } from '@japa/runner'

/**
 * La regla de «vencida», llamada directamente: `Task#isOverdueOn`. Sin servidor
 * y sin base de datos, que es donde los bordes de la regla salen baratos. Los
 * tests de `tests/functional/tasks/overdue.spec.ts` ejercen los mismos
 * Scenarios de `openspec/specs/tasks/spec.md` entrando por HTTP; estos fijan la
 * regla en sí.
 *
 * La tarea se construye en memoria, sin guardarla. El día de referencia se pasa
 * siempre por parámetro: ningún caso lee el reloj.
 */
test.group('Task#isOverdueOn | la regla', () => {
  const HOY = '2026-08-20'
  const AYER = '2026-08-19'
  const MANANA = '2026-08-21'

  /** Una tarea en memoria. La fecha va sin tipar a propósito: ver el último grupo. */
  function tarea(status: TaskStatus, dueDate: unknown): Task {
    const task = new Task()
    task.status = status
    task.dueDate = dueDate as string | null
    return task
  }

  test('fecha anterior al día de referencia y tarea sin hacer: vencida', ({ assert }) => {
    for (const status of ['pending', 'in_progress'] as const) {
      assert.isTrue(tarea(status, AYER).isOverdueOn(HOY), `en estado ${status}`)
    }
  })

  test('fecha exactamente el día de referencia: no vencida, la regla exige anterior', ({
    assert,
  }) => {
    assert.isFalse(tarea('pending', HOY).isOverdueOn(HOY))
  })

  test('fecha posterior al día de referencia: no vencida', ({ assert }) => {
    assert.isFalse(tarea('pending', MANANA).isOverdueOn(HOY))
  })

  test('sin fecha: no vencida, por lejos que esté el día de referencia', ({ assert }) => {
    assert.isFalse(tarea('pending', null).isOverdueOn(HOY))
    assert.isFalse(tarea('pending', null).isOverdueOn('2035-01-01'))
  })

  test('tarea hecha con la fecha ya pasada: no vencida', ({ assert }) => {
    assert.isFalse(tarea('done', AYER).isOverdueOn(HOY))
  })
})

/**
 * No sale de la spec sino de cómo llega el dato de verdad: la columna es de
 * tipo `date`, y según quién la entregue la fecha puede ser el texto
 * `AAAA-MM-DD` o un objeto `Date`. La regla tiene que dar la misma respuesta
 * en los dos casos: «anterior», «el mismo día» y «posterior» no dependen de la
 * forma en que viaja el dato.
 *
 * Un `Date` se construye con año, mes y día sueltos (hora local), que es como
 * un driver entrega una columna `date`: medianoche del día, sin hora real.
 */
test.group('Task#isOverdueOn | la fecha como texto o como objeto', () => {
  const HOY = '2026-08-20'

  const formas = [
    { nombre: 'texto', de: (a: number, m: number, d: number) => `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` },
    { nombre: 'objeto Date', de: (a: number, m: number, d: number) => new Date(a, m - 1, d) },
  ]

  for (const { nombre, de } of formas) {
    test(`la fecha anterior vence igual como ${nombre}`, ({ assert }) => {
      const task = new Task()
      task.status = 'pending'
      task.dueDate = de(2026, 8, 19) as unknown as string

      assert.isTrue(task.isOverdueOn(HOY))
    })

    test(`la fecha de hoy no vence como ${nombre}`, ({ assert }) => {
      const task = new Task()
      task.status = 'pending'
      task.dueDate = de(2026, 8, 20) as unknown as string

      assert.isFalse(task.isOverdueOn(HOY))
    })

    test(`la fecha posterior no vence como ${nombre}`, ({ assert }) => {
      const task = new Task()
      task.status = 'pending'
      task.dueDate = de(2026, 8, 21) as unknown as string

      assert.isFalse(task.isOverdueOn(HOY))
    })
  }
})
