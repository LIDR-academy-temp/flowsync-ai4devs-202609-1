import Task from '#models/task'
import type { TaskStatus } from '#models/task'
import { test } from '@japa/runner'

/**
 * Los bordes de `Task.isOverdueOn`, la única definición de «vencida» del sistema
 * (requisito «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`).
 *
 * Sin servidor y sin base de datos: la tarea se construye en memoria, sin guardarla,
 * y el día de referencia se pasa como argumento. Ningún test lee el reloj.
 */
test.group('Task | isOverdueOn', () => {
  const DIA_DE_REFERENCIA = '2026-08-20'

  /** Una tarea en memoria; `dueDate` puede ser texto, `null` o un objeto de fecha. */
  function tarea(dueDate: unknown, status: TaskStatus = 'pending'): Task {
    const task = new Task()
    task.title = 'Revisar el informe'
    task.status = status
    task.dueDate = dueDate as string | null

    return task
  }

  test('fecha anterior al día de referencia y sin hacer: está vencida', ({ assert }) => {
    assert.isTrue(tarea('2026-08-19').isOverdueOn(DIA_DE_REFERENCIA))
    assert.isTrue(tarea('2026-08-19', 'in_progress').isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('fecha exactamente igual al día de referencia: todavía no está vencida', ({ assert }) => {
    assert.isFalse(tarea('2026-08-20').isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('fecha posterior al día de referencia: no está vencida', ({ assert }) => {
    assert.isFalse(tarea('2026-08-21').isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('sin fecha: no se vence nunca, por lejos que esté el día de referencia', ({ assert }) => {
    assert.isFalse(tarea(null).isOverdueOn(DIA_DE_REFERENCIA))
    assert.isFalse(tarea(null).isOverdueOn('2999-12-31'))
  })

  test('tarea ya hecha con la fecha pasada: no está vencida', ({ assert }) => {
    assert.isFalse(tarea('2026-08-19', 'done').isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('da igual si la fecha llega como texto o como objeto de fecha', ({ assert }) => {
    // Una columna `date` de PostgreSQL puede llegar de la base como `Date` y no como
    // texto. Es la misma fecha y tiene que dar la misma respuesta.
    const casos = [
      { texto: '2026-08-19', objeto: new Date(2026, 7, 19), vencida: true },
      { texto: '2026-08-20', objeto: new Date(2026, 7, 20), vencida: false },
      { texto: '2026-08-21', objeto: new Date(2026, 7, 21), vencida: false },
    ]

    for (const { texto, objeto, vencida } of casos) {
      const comoTexto = tarea(texto).isOverdueOn(DIA_DE_REFERENCIA)
      const comoObjeto = tarea(objeto).isOverdueOn(DIA_DE_REFERENCIA)

      assert.equal(comoTexto, vencida, `texto ${texto}`)
      assert.equal(comoObjeto, vencida, `objeto de fecha ${texto}`)
      assert.equal(comoObjeto, comoTexto, `texto y objeto de fecha ${texto} coinciden`)
    }
  })
})
