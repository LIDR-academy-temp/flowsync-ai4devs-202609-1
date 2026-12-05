import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Un test por cada scenario del requisito «Cuándo una
 * tarea está vencida» de `openspec/specs/tasks/spec.md`:
 *
 *   - Fecha del día anterior                  - Darla por hecha la deja de vencer
 *   - Vencer hoy todavía no es estar vencida  - Una tarea hecha con la fecha pasada
 *   - Fecha futura                            - Aplazar resuelve el vencimiento
 *   - Sin fecha no se vence nunca
 *
 * Todo va por HTTP, como lo consumiría un cliente, y lo que se comprueba es la salida:
 * el campo `isOverdue` del cuerpo. Nada se lee del modelo ni se calcula en el test.
 *
 * El día de referencia se le pasa a cada petición (`today`): ningún test depende de la
 * fecha de hoy ni de ningún reloj. Los identificadores salen de lo que devuelve la
 * creación.
 */
test.group('Tasks | vencimiento', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  const DIA_DE_REFERENCIA = '2026-08-20'
  const DIA_ANTERIOR = '2026-08-19'
  const DIA_POSTERIOR = '2026-08-21'

  async function sesion(client: any) {
    const email = 'ada@example.com'
    await User.create({ fullName: 'Ada Lovelace', email, password: 'secreto123' })

    const login = await client.post('/api/v1/auth/login').json({ email, password: 'secreto123' })
    login.assertStatus(200)

    return { Authorization: `Bearer ${login.body().data.token as string}` }
  }

  /** Crea una tarea por la API y devuelve el identificador que ella misma da. */
  async function crear(client: any, headers: Record<string, string>) {
    const creada = await client
      .post('/api/v1/tasks')
      .headers(headers)
      .json({ title: 'Revisar el informe' })
    creada.assertStatus(201)

    return creada.body().data.id as number
  }

  /** Fija o retira la fecha de vencimiento; la respuesta ya lleva `isOverdue`. */
  const ponerFecha = (
    client: any,
    headers: Record<string, string>,
    id: number,
    dueDate: string | null,
    today: string = DIA_DE_REFERENCIA
  ) => client.put(`/api/v1/tasks/${id}/due-date`).headers(headers).json({ dueDate, today })

  async function fijarFecha(
    client: any,
    headers: Record<string, string>,
    id: number,
    dueDate: string | null
  ) {
    const response = await ponerFecha(client, headers, id, dueDate)
    response.assertStatus(200)
  }

  async function marcarComoHecha(client: any, headers: Record<string, string>, id: number) {
    const response = await client
      .patch(`/api/v1/tasks/${id}/status`)
      .headers(headers)
      .json({ status: 'done' })
    response.assertStatus(200)
  }

  /** La tarea suelta tal y como llega al cliente, resuelta contra el día indicado. */
  async function consultar(
    client: any,
    headers: Record<string, string>,
    id: number,
    today: string = DIA_DE_REFERENCIA
  ) {
    const response = await client.get(`/api/v1/tasks/${id}`).qs({ today }).headers(headers)
    response.assertStatus(200)

    return response.body().data
  }

  test('fecha del día anterior: la tarea llega vencida', async ({ client, assert }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)
    await fijarFecha(client, headers, id, DIA_ANTERIOR)

    const tarea = await consultar(client, headers, id)

    assert.isTrue(tarea.isOverdue)
  })

  test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)
    await fijarFecha(client, headers, id, DIA_DE_REFERENCIA)

    const tarea = await consultar(client, headers, id)

    // La fecha es exactamente el día de referencia: la regla exige que sea anterior.
    assert.isFalse(tarea.isOverdue)
  })

  test('fecha futura: la tarea no llega vencida', async ({ client, assert }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)
    await fijarFecha(client, headers, id, DIA_POSTERIOR)

    const tarea = await consultar(client, headers, id)

    assert.isFalse(tarea.isOverdue)
  })

  test('sin fecha no se vence nunca, por antigua que sea', async ({ client, assert }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)

    // «Creada hace semanas» sin tocar ningún reloj: se mira desde un día de referencia
    // muy posterior a su creación. Sigue pendiente y sin fecha.
    const tarea = await consultar(client, headers, id, '2027-12-31')

    assert.isNull(tarea.dueDate)
    assert.equal(tarea.status, 'pending')
    assert.isFalse(tarea.isOverdue)
  })

  test('darla por hecha la deja de vencer y conserva su fecha', async ({ client, assert }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)
    await fijarFecha(client, headers, id, DIA_ANTERIOR)

    const antes = await consultar(client, headers, id)
    assert.isTrue(antes.isOverdue)

    await marcarComoHecha(client, headers, id)

    const despues = await consultar(client, headers, id)
    assert.isFalse(despues.isOverdue)
    assert.equal(despues.status, 'done')
    // La fecha sigue siendo la misma que antes del cambio.
    assert.equal(despues.dueDate, antes.dueDate)
  })

  test('una tarea hecha con la fecha ya pasada no llega vencida', async ({ client, assert }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)
    await marcarComoHecha(client, headers, id)
    await fijarFecha(client, headers, id, DIA_ANTERIOR)

    const tarea = await consultar(client, headers, id)

    assert.equal(tarea.status, 'done')
    assert.isFalse(tarea.isOverdue)
  })

  test('aplazar resuelve el vencimiento en la misma respuesta del cambio', async ({
    client,
    assert,
  }) => {
    const headers = await sesion(client)
    const id = await crear(client, headers)

    const vencida = await ponerFecha(client, headers, id, DIA_ANTERIOR)
    vencida.assertStatus(200)
    assert.isTrue(vencida.body().data.isOverdue)

    const aplazada = await ponerFecha(client, headers, id, DIA_POSTERIOR)

    aplazada.assertStatus(200)
    assert.isFalse(aplazada.body().data.isOverdue)
    // Y la lectura posterior coincide con lo que dijo esa respuesta.
    const despues = await consultar(client, headers, id)
    assert.isFalse(despues.isOverdue)
  })
})
