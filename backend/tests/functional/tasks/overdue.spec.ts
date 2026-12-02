import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Cubre los siete scenarios del requisito
 * «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`.
 *
 * El vencimiento solo viaja en las respuestas de `GET /api/v1/tasks/:id` y
 * `PUT /api/v1/tasks/:id/due-date` (TaskDetailTransformer). Cada scenario
 * comprueba el campo `isOverdue` de esa respuesta JSON, con el día de
 * referencia pasado en la petición — nunca el reloj del sistema.
 */
test.group('Tasks | vencimiento', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  // Día fijo de quien mira. No es «hoy»: es el parámetro `today` de la petición.
  const DIA_DE_REFERENCIA = '2026-08-20'
  const DIA_ANTERIOR = '2026-08-19'
  const DIA_POSTERIOR = '2026-08-21'

  async function persona(client: any) {
    await User.create({
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'secreto123',
    })

    const login = await client
      .post('/api/v1/auth/login')
      .json({ email: 'ada@example.com', password: 'secreto123' })

    return login.body().data.token as string
  }

  const con = (token: string) => ({ Authorization: `Bearer ${token}` })

  async function crearTarea(client: any, token: string) {
    const creada = await client
      .post('/api/v1/tasks')
      .headers(con(token))
      .json({ title: 'Revisar el informe' })

    creada.assertStatus(201)

    return creada.body().data.id as number
  }

  async function ponerFecha(
    client: any,
    token: string,
    id: number,
    dueDate: string | null,
    today: string = DIA_DE_REFERENCIA
  ) {
    const response = await client
      .put(`/api/v1/tasks/${id}/due-date`)
      .headers(con(token))
      .json({ dueDate, today })

    response.assertStatus(200)

    return response
  }

  async function consultar(
    client: any,
    token: string,
    id: number,
    today: string = DIA_DE_REFERENCIA
  ) {
    const response = await client
      .get(`/api/v1/tasks/${id}`)
      .qs({ today })
      .headers(con(token))

    response.assertStatus(200)

    return response
  }

  async function cambiarEstado(client: any, token: string, id: number, status: string) {
    const response = await client
      .patch(`/api/v1/tasks/${id}/status`)
      .headers(con(token))
      .json({ status })

    response.assertStatus(200)

    return response
  }

  test('fecha del día anterior: la tarea no hecha llega vencida', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    await ponerFecha(client, token, id, DIA_ANTERIOR)

    const response = await consultar(client, token, id)

    assert.isTrue(response.body().data.isOverdue)
  })

  test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    await ponerFecha(client, token, id, DIA_DE_REFERENCIA)

    const response = await consultar(client, token, id)

    assert.isFalse(response.body().data.isOverdue)
  })

  test('fecha futura: no llega marcada como vencida', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    await ponerFecha(client, token, id, DIA_POSTERIOR)

    const response = await consultar(client, token, id)

    assert.isFalse(response.body().data.isOverdue)
  })

  test('sin fecha no se vence nunca', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    const response = await consultar(client, token, id)

    assert.isNull(response.body().data.dueDate)
    assert.isFalse(response.body().data.isOverdue)
  })

  test('darla por hecha la deja de vencer', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    await ponerFecha(client, token, id, DIA_ANTERIOR)

    const vencida = await consultar(client, token, id)
    assert.isTrue(vencida.body().data.isOverdue)

    await cambiarEstado(client, token, id, 'done')

    const response = await consultar(client, token, id)

    assert.isFalse(response.body().data.isOverdue)
    // La fecha sigue siendo la misma que antes de marcarla como hecha.
    assert.equal(response.body().data.dueDate, DIA_ANTERIOR)
  })

  test('una tarea hecha con la fecha pasada no llega vencida', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    await ponerFecha(client, token, id, DIA_ANTERIOR)
    await cambiarEstado(client, token, id, 'done')

    const response = await consultar(client, token, id)

    assert.equal(response.body().data.status, 'done')
    assert.equal(response.body().data.dueDate, DIA_ANTERIOR)
    assert.isFalse(response.body().data.isOverdue)
  })

  test('aplazar resuelve el vencimiento en la misma respuesta', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await crearTarea(client, token)

    await ponerFecha(client, token, id, DIA_ANTERIOR)

    const vencida = await consultar(client, token, id)
    assert.isTrue(vencida.body().data.isOverdue)

    // El scenario dice «deja de llegar marcada como vencida en la misma
    // respuesta de ese cambio»: se comprueba el body del PUT, no un GET extra.
    const response = await ponerFecha(client, token, id, DIA_POSTERIOR)

    assert.isFalse(response.body().data.isOverdue)
    assert.equal(response.body().data.dueDate, DIA_POSTERIOR)
  })
})
