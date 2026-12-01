import Task from '#models/task'
import { test } from '@japa/runner'

/**
 * Los bordes de la regla `Task.isOverdueOn`, sin servidor y sin base de datos:
 * se construye la tarea en memoria y se le pregunta directamente.
 *
 * Es la misma regla que ejerce `tests/functional/tasks/overdue.spec.ts` por HTTP;
 * aquí se aísla para que, cuando falle, se sepa que falla la regla y no el
 * camino que lleva hasta ella.
 */
test.group('Task.isOverdueOn | la regla', () => {
  const HOY = '2026-08-13'

  function tarea({ dueDate, status }: { dueDate: unknown; status: Task['status'] }) {
    const task = new Task()
    task.dueDate = dueDate as string
    task.status = status
    return task
  }

  test('fecha anterior al día de referencia y sin hacer: vencida', ({ assert }) => {
    assert.isTrue(tarea({ dueDate: '2026-08-12', status: 'pending' }).isOverdueOn(HOY))
    assert.isTrue(tarea({ dueDate: '2026-08-12', status: 'in_progress' }).isOverdueOn(HOY))
  })

  test('fecha exactamente igual al día de referencia: no vencida', ({ assert }) => {
    assert.isFalse(tarea({ dueDate: HOY, status: 'pending' }).isOverdueOn(HOY))
  })

  test('fecha posterior al día de referencia: no vencida', ({ assert }) => {
    assert.isFalse(tarea({ dueDate: '2026-08-14', status: 'pending' }).isOverdueOn(HOY))
  })

  test('sin fecha: nunca vencida', ({ assert }) => {
    assert.isFalse(tarea({ dueDate: null, status: 'pending' }).isOverdueOn(HOY))
  })

  test('tarea hecha con la fecha pasada: no vencida', ({ assert }) => {
    assert.isFalse(tarea({ dueDate: '2026-08-01', status: 'done' }).isOverdueOn(HOY))
  })

  /**
   * No lo pide ningún requisito de producto: sale de cómo llega el dato. El
   * esquema declara `dueDate` como `string`, pero la columna es de tipo `date` y
   * el driver de PostgreSQL entrega los `date` como objetos `Date`. La regla ha
   * de dar la misma respuesta con el mismo día, venga como texto o como objeto.
   */
  test('da la misma respuesta si la fecha llega como texto o como objeto de fecha', ({
    assert,
  }) => {
    const casos = [
      { dia: '2026-08-12', esperado: true },
      { dia: '2026-08-13', esperado: false },
      { dia: '2026-08-14', esperado: false },
    ]

    for (const { dia, esperado } of casos) {
      const comoTexto = tarea({ dueDate: dia, status: 'pending' }).isOverdueOn(HOY)
      const comoObjeto = tarea({
        dueDate: new Date(`${dia}T00:00:00`),
        status: 'pending',
      }).isOverdueOn(HOY)

      assert.equal(comoTexto, esperado, `como texto, ${dia}`)
      assert.equal(comoObjeto, comoTexto, `como objeto de fecha, ${dia}`)
    }
  })
})
