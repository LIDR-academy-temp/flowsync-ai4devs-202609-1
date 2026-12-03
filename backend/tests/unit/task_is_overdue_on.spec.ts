import Task, { type TaskStatus } from '#models/task'
import { test } from '@japa/runner'

/**
 * La regla de «vencida», llamada directamente: `Task.prototype.isOverdueOn`.
 *
 *   vencida si, y solo si, tiene fecha, esa fecha es ANTERIOR al día de referencia
 *   y su estado no es `done`.
 *
 * Sin servidor y sin base de datos: la tarea se construye en memoria con `new Task()` y
 * nunca se guarda. El día de referencia es una constante; ningún caso lee el reloj.
 *
 * El último grupo no sale de la spec. La columna `due_date` es `date` en Postgres y el
 * driver `pg` la entrega como un `Date` de JavaScript aunque `database/schema.ts` la
 * declare `string`. La regla tiene que dar la misma respuesta reciba la fecha de una
 * forma o de la otra.
 */

const HOY = '2026-08-20'
const AYER = '2026-08-19'
const MANANA = '2026-08-21'
const HACE_UN_MES = '2026-07-20'

/** Una tarea en memoria, sin persistir. */
function tarea(dueDate: string | Date | null, status: TaskStatus = 'pending'): Task {
  const task = new Task()
  task.title = 'Revisar el informe'
  task.status = status
  // El tipo declarado es `string | null`; el `Date` entra aquí a propósito porque es lo
  // que llega de verdad cuando la tarea se lee de la base.
  task.dueDate = dueDate as string | null
  return task
}

/**
 * Un día del calendario como lo entrega `pg` para una columna `date`: un `Date` a la
 * medianoche local de ese día.
 */
function comoObjetoDeFecha(dia: string): Date {
  const [anio, mes, d] = dia.split('-').map(Number)
  return new Date(anio, mes - 1, d)
}

test.group('Task.isOverdueOn | la regla', () => {
  test('fecha anterior al día de referencia y sin hacer: vencida', ({ assert }) => {
    assert.isTrue(tarea(AYER, 'pending').isOverdueOn(HOY))
    assert.isTrue(tarea(AYER, 'in_progress').isOverdueOn(HOY))
  })

  test('fecha igual al día de referencia: no vencida', ({ assert }) => {
    assert.isFalse(tarea(HOY).isOverdueOn(HOY))
  })

  test('fecha posterior al día de referencia: no vencida', ({ assert }) => {
    assert.isFalse(tarea(MANANA).isOverdueOn(HOY))
  })

  test('sin fecha: no vencida', ({ assert }) => {
    assert.isFalse(tarea(null).isOverdueOn(HOY))
  })

  test('ya hecha con la fecha pasada: no vencida', ({ assert }) => {
    assert.isFalse(tarea(HACE_UN_MES, 'done').isOverdueOn(HOY))
    assert.isFalse(tarea(AYER, 'done').isOverdueOn(HOY))
  })
})

test.group('Task.isOverdueOn | fecha como texto o como objeto de fecha', () => {
  const casos: { nombre: string; dia: string; status: TaskStatus; esperado: boolean }[] = [
    { nombre: 'anterior y sin hacer', dia: AYER, status: 'pending', esperado: true },
    { nombre: 'igual al día de referencia', dia: HOY, status: 'pending', esperado: false },
    { nombre: 'posterior', dia: MANANA, status: 'pending', esperado: false },
    { nombre: 'hecha con la fecha pasada', dia: HACE_UN_MES, status: 'done', esperado: false },
  ]

  for (const { nombre, dia, status, esperado } of casos) {
    test(`${nombre}: misma respuesta con texto y con Date`, ({ assert }) => {
      const conTexto = tarea(dia, status).isOverdueOn(HOY)
      const conObjeto = tarea(comoObjetoDeFecha(dia), status).isOverdueOn(HOY)

      assert.strictEqual(conTexto, esperado, 'con la fecha como texto')
      assert.strictEqual(conObjeto, esperado, 'con la fecha como objeto Date')
    })
  }
})
