import Task, { type TaskStatus } from '#models/task'
import { test } from '@japa/runner'

/**
 * Los bordes de la regla de vencimiento, llamando directamente a
 * `Task#isOverdueOn`: sin servidor y sin base de datos. La tarea se construye en
 * memoria y nunca se guarda.
 *
 * La regla (requisito «Cuándo una tarea está vencida» de
 * `openspec/specs/tasks/spec.md`): vencida si y solo si tiene fecha, esa fecha es
 * anterior al día de referencia y la tarea no está `done`.
 *
 * El día de referencia es siempre una constante: ningún test lee el reloj.
 */
test.group('Task | isOverdueOn', () => {
  const DIA_DE_REFERENCIA = '2026-08-20'
  const DIA_ANTERIOR = '2026-08-19'
  const DIA_POSTERIOR = '2026-08-21'

  /** Una tarea en memoria, sin persistir. */
  function tarea(dueDate: string | null, status: TaskStatus = 'pending') {
    const task = new Task()
    task.title = 'Revisar el informe'
    task.status = status
    task.dueDate = dueDate
    return task
  }

  test('fecha anterior al día de referencia y sin hacer: vencida', ({ assert }) => {
    assert.isTrue(tarea(DIA_ANTERIOR).isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('fecha igual al día de referencia: todavía no vencida', ({ assert }) => {
    assert.isFalse(tarea(DIA_DE_REFERENCIA).isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('fecha posterior al día de referencia: no vencida', ({ assert }) => {
    assert.isFalse(tarea(DIA_POSTERIOR).isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('sin fecha: no vencida', ({ assert }) => {
    assert.isFalse(tarea(null).isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('ya hecha, con la fecha pasada: no vencida', ({ assert }) => {
    assert.isFalse(tarea(DIA_ANTERIOR, 'done').isOverdueOn(DIA_DE_REFERENCIA))
  })

  /**
   * Fuera de la spec. El tipo declarado de `dueDate` es `string`, pero lo que llega
   * de verdad depende de quién rellene el modelo: un `date` de PostgreSQL leído por
   * el driver `pg` sin un parser propio llega como objeto `Date` (medianoche local).
   * La regla tiene que dar la misma respuesta con los dos.
   *
   * El `Date` se construye con año, mes y día explícitos —medianoche local del mismo
   * día del calendario—, no a partir del reloj.
   */
  test('da lo mismo con la fecha como texto que como objeto Date', ({ assert }) => {
    const casos: Array<[texto: string, fecha: Date]> = [
      [DIA_ANTERIOR, new Date(2026, 7, 19)],
      [DIA_DE_REFERENCIA, new Date(2026, 7, 20)],
      [DIA_POSTERIOR, new Date(2026, 7, 21)],
    ]

    for (const [texto, fecha] of casos) {
      const conTexto = tarea(texto).isOverdueOn(DIA_DE_REFERENCIA)
      // El cast es lo que el compilador no deja hacer y la base de datos sí.
      const conDate = tarea(fecha as unknown as string).isOverdueOn(DIA_DE_REFERENCIA)

      assert.equal(conDate, conTexto, `con ${texto} como texto y como Date`)
    }
  })
})
