import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Un test por cada uno de los siete scenarios del
 * requisito «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`.
 *
 * Todo entra por HTTP, igual que entra la aplicación que consume este backend: la
 * tarea se crea con `POST /api/v1/tasks`, la fecha se pone con
 * `PUT /api/v1/tasks/:id/due-date` y el estado con `PATCH /api/v1/tasks/:id/status`.
 * Lo que se comprueba es el `isOverdue` que viaja en el cuerpo de la respuesta, no
 * lo que devuelva ningún método del modelo.
 *
 * El día de referencia es siempre `DIA_DE_REFERENCIA`, enviado en `today`. Ningún
 * test lee el reloj: el resultado tiene que ser el mismo hoy que dentro de un año.
 */
test.group('Tasks | cuándo una tarea está vencida', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  const DIA_DE_REFERENCIA = '2026-08-20'
  const DIA_ANTERIOR = '2026-08-19'
  const DIA_POSTERIOR = '2026-08-21'

  const con = (token: string) => ({ Authorization: `Bearer ${token}` })

  /** Una cuenta con sesión abierta, por el mismo login que usa la aplicación. */
  async function sesion(client: any) {
    const email = 'ada@example.com'
    await User.create({ fullName: 'Ada Lovelace', email, password: 'secreto123' })

    const login = await client.post('/api/v1/auth/login').json({ email, password: 'secreto123' })
    login.assertStatus(200)

    return login.body().data.token as string
  }

  /** Crea una tarea y devuelve el identificador que da la propia creación. */
  async function crearTarea(client: any, token: string) {
    const creada = await client
      .post('/api/v1/tasks')
      .headers(con(token))
      .json({ title: 'Revisar el informe' })
    creada.assertStatus(201)

    return creada.body().data.id as number
  }

  /** Pone la fecha y devuelve la respuesta, que ya trae `isOverdue` resuelto. */
  async function ponerFecha(client: any, token: string, id: number, dueDate: string | null) {
    const response = await client
      .put(`/api/v1/tasks/${id}/due-date`)
      .headers(con(token))
      .json({ dueDate, today: DIA_DE_REFERENCIA })
    response.assertStatus(200)

    return response
  }

  async function ponerEstado(client: any, token: string, id: number, status: string) {
    const response = await client
      .patch(`/api/v1/tasks/${id}/status`)
      .headers(con(token))
      .json({ status })
    response.assertStatus(200)
  }

  /** La tarea suelta, consultada desde el día de referencia. */
  async function consultar(client: any, token: string, id: number) {
    const response = await client
      .get(`/api/v1/tasks/${id}`)
      .qs({ today: DIA_DE_REFERENCIA })
      .headers(con(token))
    response.assertStatus(200)

    return response.body().data
  }

  test('fecha del día anterior: llega vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, DIA_ANTERIOR)

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.status, 'pending')
    assert.isTrue(tarea.isOverdue)
  })

  test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, DIA_DE_REFERENCIA)

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.status, 'pending')
    assert.isFalse(tarea.isOverdue)
  })

  test('fecha futura: no llega vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, DIA_POSTERIOR)

    const tarea = await consultar(client, token, id)

    assert.isFalse(tarea.isOverdue)
  })

  test('sin fecha no se vence nunca, por antigua que sea', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)

    // «Creada hace semanas» no se puede fabricar por HTTP sin tocar el reloj: lo
    // que se hace es mirarla desde un día muy posterior, que es lo mismo visto
    // desde el lado de quien consulta.
    const response = await client
      .get(`/api/v1/tasks/${id}`)
      .qs({ today: '2027-01-15' })
      .headers(con(token))
    response.assertStatus(200)
    const tarea = response.body().data

    assert.equal(tarea.status, 'pending')
    assert.isNull(tarea.dueDate)
    assert.isFalse(tarea.isOverdue)
  })

  test('darla por hecha la deja de vencer y conserva la fecha', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, DIA_ANTERIOR)

    // Punto de partida: la tarea está vencida antes del cambio.
    const antes = await consultar(client, token, id)
    assert.isTrue(antes.isOverdue)

    await ponerEstado(client, token, id, 'done')

    const despues = await consultar(client, token, id)

    assert.equal(despues.status, 'done')
    assert.isFalse(despues.isOverdue)
    assert.equal(despues.dueDate, antes.dueDate)
  })

  test('una tarea hecha con la fecha pasada no llega vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)
    await ponerEstado(client, token, id, 'done')
    await ponerFecha(client, token, id, DIA_ANTERIOR)

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.status, 'done')
    assert.isFalse(tarea.isOverdue)
  })

  test('aplazar resuelve el vencimiento en la misma respuesta', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, DIA_ANTERIOR)

    // Punto de partida: la tarea está vencida antes de aplazarla.
    const antes = await consultar(client, token, id)
    assert.isTrue(antes.isOverdue)

    const aplazada = await ponerFecha(client, token, id, DIA_POSTERIOR)

    assert.isFalse(aplazada.body().data.isOverdue)
  })
})
