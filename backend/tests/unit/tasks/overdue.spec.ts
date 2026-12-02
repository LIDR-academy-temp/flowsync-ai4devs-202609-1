import Task, { type TaskStatus } from '#models/task'
import { DateTime } from 'luxon'
import { test } from '@japa/runner'

/**
 * La regla «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`, comprobada
 * en aislamiento sobre `Task.isOverdueOn`: sin HTTP, sin servidor y sin base de datos.
 *
 * Las expectativas salen de la spec, no de la implementación: vencida si, y solo si,
 * tiene fecha, esa fecha es ANTERIOR al día de referencia y su estado no es `done`.
 *
 * La tarea se construye con `new Task()` y solo con los dos atributos que intervienen en
 * la regla (`status` y `dueDate`). Nunca se guarda: no hay `save`, ni `create`, ni
 * factories.
 *
 * El día de referencia es fijo (`2026-10-15`). Nada depende del reloj del sistema.
 */
test.group('Task.isOverdueOn | cuándo una tarea está vencida', () => {
  const DIA_DE_REFERENCIA = '2026-10-15'
  const DIA_ANTERIOR = '2026-10-14'
  const DIA_POSTERIOR = '2026-10-16'

  /** Una tarea en memoria con solo lo que la regla mira. No toca la base de datos. */
  function tarea(status: TaskStatus, dueDate: string | null) {
    const task = new Task()
    task.status = status
    task.dueDate = dueDate

    return task
  }

  test('una tarea no hecha con fecha del día anterior al de referencia está vencida', ({
    assert,
  }) => {
    const task = tarea('pending', DIA_ANTERIOR)

    assert.isTrue(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('vencer el mismo día de referencia todavía no es estar vencida (la fecha debe ser anterior)', ({
    assert,
  }) => {
    const task = tarea('pending', DIA_DE_REFERENCIA)

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('una tarea no hecha con fecha posterior al día de referencia no está vencida', ({
    assert,
  }) => {
    const task = tarea('pending', DIA_POSTERIOR)

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('una tarea sin fecha de vencimiento no se vence nunca', ({ assert }) => {
    const task = tarea('pending', null)

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('una tarea en estado done con la fecha ya pasada no está vencida', ({ assert }) => {
    const task = tarea('done', DIA_ANTERIOR)

    assert.isFalse(task.isOverdueOn(DIA_DE_REFERENCIA))
  })

  test('el día de referencia da el mismo resultado, y el correcto, como texto AAAA-MM-DD o como DateTime de luxon', ({
    assert,
  }) => {
    const task = tarea('pending', DIA_ANTERIOR)

    // El mismo día del calendario en las dos representaciones del proyecto: el texto
    // ISO `AAAA-MM-DD` que pide la spec y el `DateTime` de luxon en el que el validador
    // global (`start/validator.ts`) convierte toda fecha. El objeto se construye por
    // sus componentes, no a partir del texto, y se pasa tal cual, sin reducirlo a texto.
    const comoTexto = DIA_DE_REFERENCIA
    const comoObjeto = DateTime.fromObject({ year: 2026, month: 10, day: 15 })

    const resultadoConTexto = task.isOverdueOn(comoTexto)
    // La firma actual solo admite `string`. El DateTime se pasa a la vista, a propósito,
    // para comprobar qué hace la regla con él. Si la firma llega a aceptarlo, la
    // directiva de abajo fallará en el typecheck y habrá que retirarla.
    // @ts-expect-error -- `isOverdueOn(referenceDay: string)` no acepta un DateTime
    const resultadoConObjeto = task.isOverdueOn(comoObjeto)

    assert.isTrue(resultadoConTexto)
    assert.isTrue(resultadoConObjeto)
    assert.strictEqual(resultadoConObjeto, resultadoConTexto)
  })
})
