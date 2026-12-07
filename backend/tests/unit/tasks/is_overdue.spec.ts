import Task from '#models/task'
import { test } from '@japa/runner'

/**
 * Los bordes de la regla `Task.isOverdueOn(referenceDay)`: vencida si, y solo si,
 * tiene fecha, esa fecha es **anterior** al día de referencia y el estado no es
 * `done` (requisito «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`).
 *
 * Es unitario de verdad: se construye la tarea en memoria con `new Task()` y se
 * llama al método. Ni servidor HTTP, ni base de datos, ni transacción que abrir.
 * Lo que aquí se prueba es la regla; que la respuesta HTTP la comunique bien lo
 * cubre `tests/functional/tasks/overdue.spec.ts`.
 *
 * Los días van escritos a mano: ningún test lee un reloj.
 */
test.group('Task.isOverdueOn', () => {
  const HOY = '2026-08-13'
  const AYER = '2026-08-12'
  const MANANA = '2026-08-14'

  /** Una tarea solo en memoria, con los dos datos de los que depende la regla. */
  function tarea(dueDate: string | null, status: Task['status'] = 'pending'): Task {
    const task = new Task()
    task.dueDate = dueDate
    task.status = status

    return task
  }

  /**
   * La misma fecha tal y como puede llegar del controlador de base de datos: un
   * objeto `Date` a medianoche local del día indicado, no un texto. El modelo
   * declara `dueDate: string | null`, pero el tipo de TypeScript no se comprueba
   * al leer una fila; de ahí el doble cast.
   */
  function comoObjetoDeFecha(anio: number, mes: number, dia: number): string {
    return new Date(anio, mes - 1, dia) as unknown as string
  }

  test('con fecha anterior al día de referencia y sin hacer, está vencida', ({ assert }) => {
    // Los dos estados «sin hacer» del dominio, no solo `pending`.
    assert.isTrue(tarea(AYER, 'pending').isOverdueOn(HOY))
    assert.isTrue(tarea(AYER, 'in_progress').isOverdueOn(HOY))
  })

  test('con la fecha exactamente igual al día de referencia, no está vencida', ({ assert }) => {
    // Vencer hoy todavía no es estar vencida: la comparación es estricta.
    assert.isFalse(tarea(HOY, 'pending').isOverdueOn(HOY))
    assert.isFalse(tarea(HOY, 'in_progress').isOverdueOn(HOY))
  })

  test('con fecha posterior al día de referencia, no está vencida', ({ assert }) => {
    assert.isFalse(tarea(MANANA, 'pending').isOverdueOn(HOY))
    assert.isFalse(tarea(MANANA, 'in_progress').isOverdueOn(HOY))
  })

  test('sin fecha, no se vence nunca', ({ assert }) => {
    // Da igual lo lejos que esté el día de referencia: sin fecha no hay de qué
    // venir detrás.
    assert.isFalse(tarea(null, 'pending').isOverdueOn(HOY))
    assert.isFalse(tarea(null, 'in_progress').isOverdueOn(HOY))
    assert.isFalse(tarea(null, 'pending').isOverdueOn('2099-12-31'))
  })

  test('hecha y con la fecha ya pasada, no está vencida', ({ assert }) => {
    assert.isFalse(tarea(AYER, 'done').isOverdueOn(HOY))
    // Por mucho que se haya pasado la fecha.
    assert.isFalse(tarea('2020-01-01', 'done').isOverdueOn(HOY))
  })

  /**
   * No sale de ningún requisito de producto: sale de analizar cómo llega el dato
   * de verdad. El modelo dice `string`, pero el controlador de base de datos
   * puede entregar un `Date` para una columna `date`, y la regla compara con `<`.
   * Comparar un objeto de fecha con un texto no es comparar días, así que la regla
   * tiene que dar el mismo veredicto sea cual sea la forma en que reciba la fecha.
   */
  test('da el mismo veredicto si la fecha llega como texto o como objeto de fecha', ({
    assert,
  }) => {
    const casos = [
      { nombre: 'anterior', texto: AYER, objeto: comoObjetoDeFecha(2026, 8, 12), vencida: true },
      { nombre: 'igual', texto: HOY, objeto: comoObjetoDeFecha(2026, 8, 13), vencida: false },
      {
        nombre: 'posterior',
        texto: MANANA,
        objeto: comoObjetoDeFecha(2026, 8, 14),
        vencida: false,
      },
    ]

    for (const caso of casos) {
      const comoTexto = tarea(caso.texto).isOverdueOn(HOY)
      const comoObjeto = tarea(caso.objeto).isOverdueOn(HOY)

      assert.equal(comoTexto, caso.vencida, `${caso.nombre}: como texto`)
      assert.equal(comoObjeto, caso.vencida, `${caso.nombre}: como objeto de fecha`)
      assert.equal(comoObjeto, comoTexto, `${caso.nombre}: texto y objeto deben coincidir`)
    }
  })
})
