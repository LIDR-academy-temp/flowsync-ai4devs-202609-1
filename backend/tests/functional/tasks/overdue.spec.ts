import User from '#models/user'
import { test } from '@japa/runner'
import { DateTime } from 'luxon'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Un test por cada scenario del requisito «Cuándo una
 * tarea está vencida» de `openspec/specs/tasks/spec.md`:
 *
 *   vencida si, y solo si, tiene fecha, esa fecha es ANTERIOR al día de referencia
 *   y su estado no es `done`.
 *
 * Todo entra por HTTP, como el cliente: la tarea se crea con `POST /api/v1/tasks`, la
 * fecha se pone con `PUT /:id/due-date`, el estado con `PATCH /:id/status`, y lo que se
 * comprueba es el `isOverdue` del cuerpo de la respuesta, nunca un método del modelo.
 *
 * El día de referencia va siempre en la petición (`today`) y es una constante: ningún
 * test lee el reloj del sistema para decidir qué esperar.
 */
test.group('Tasks | cuándo una tarea está vencida', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  // El día desde el que se mira, y sus vecinos. Fijos: el resultado no depende de
  // cuándo se ejecute la suite.
  const HOY = '2026-08-20'
  const AYER = '2026-08-19'
  const MANANA = '2026-08-21'
  const HACE_UN_MES = '2026-07-20'

  const con = (token: string) => ({ Authorization: `Bearer ${token}` })

  /** Una cuenta con sesión iniciada por la API. */
  async function persona(client: any) {
    const email = 'ada@example.com'
    await User.create({ fullName: 'Ada Lovelace', email, password: 'secreto123' })

    const login = await client.post('/api/v1/auth/login').json({ email, password: 'secreto123' })
    login.assertStatus(200)

    return login.body().data.token as string
  }

  /** Crea una tarea por la API y devuelve el cuerpo de la creación, con su `id`. */
  async function crearTarea(client: any, token: string) {
    const response = await client
      .post('/api/v1/tasks')
      .headers(con(token))
      .json({ title: 'Revisar el informe' })
    response.assertStatus(201)

    return response.body().data as { id: number; status: string; createdAt: string }
  }

  const fijarFecha = (client: any, token: string, id: number, dueDate: string | null) =>
    client.put(`/api/v1/tasks/${id}/due-date`).headers(con(token)).json({ dueDate, today: HOY })

  async function cambiarEstado(client: any, token: string, id: number, status: string) {
    const response = await client
      .patch(`/api/v1/tasks/${id}/status`)
      .headers(con(token))
      .json({ status })
    response.assertStatus(200)
  }

  /** La tarea suelta, tal y como la recibe quien la mira desde `today`. */
  async function consultar(client: any, token: string, id: number, today: string = HOY) {
    const response = await client.get(`/api/v1/tasks/${id}`).qs({ today }).headers(con(token))
    response.assertStatus(200)

    return response.body().data
  }

  /** Una tarea no hecha con la fecha dada, lista para consultarse. */
  async function tareaConFecha(client: any, token: string, dueDate: string) {
    const { id } = await crearTarea(client, token)
    const response = await fijarFecha(client, token, id, dueDate)
    response.assertStatus(200)

    return id
  }

  test('Fecha del día anterior | llega marcada como vencida', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await tareaConFecha(client, token, AYER)

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.status, 'pending')
    assert.equal(tarea.dueDate, AYER)
    assert.isTrue(tarea.isOverdue)
  })

  test('Vencer hoy todavía no es estar vencida | la fecha tiene que ser anterior', async ({
    client,
    assert,
  }) => {
    const token = await persona(client)
    const id = await tareaConFecha(client, token, HOY)

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.status, 'pending')
    assert.equal(tarea.dueDate, HOY)
    assert.isFalse(tarea.isOverdue)
  })

  test('Fecha futura | no llega marcada como vencida', async ({ client, assert }) => {
    const token = await persona(client)
    const id = await tareaConFecha(client, token, MANANA)

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.dueDate, MANANA)
    assert.isFalse(tarea.isOverdue)
  })

  test('Sin fecha no se vence nunca | por antigua que sea', async ({ client, assert }) => {
    const token = await persona(client)
    const creada = await crearTarea(client, token)

    // «Creada hace semanas» respecto al día desde el que se mira: el día de referencia
    // se saca de la fecha de creación que devuelve la propia API, seis semanas después.
    // No se compara con el reloj; solo se usa el dato que vino en la respuesta.
    const seisSemanasDespues = DateTime.fromISO(creada.createdAt)
      .plus({ weeks: 6 })
      .toFormat('yyyy-MM-dd')

    const tarea = await consultar(client, token, creada.id, seisSemanasDespues)

    assert.equal(tarea.status, 'pending')
    assert.isNull(tarea.dueDate)
    assert.isFalse(tarea.isOverdue)
  })

  test('Darla por hecha la deja de vencer | y la fecha sigue siendo la misma', async ({
    client,
    assert,
  }) => {
    const token = await persona(client)
    const id = await tareaConFecha(client, token, AYER)

    // Punto de partida: está vencida.
    const antes = await consultar(client, token, id)
    assert.isTrue(antes.isOverdue)

    await cambiarEstado(client, token, id, 'done')

    const despues = await consultar(client, token, id)
    assert.equal(despues.status, 'done')
    assert.isFalse(despues.isOverdue)
    assert.equal(despues.dueDate, antes.dueDate)
  })

  test('Una tarea hecha con la fecha pasada | no llega marcada como vencida', async ({
    client,
    assert,
  }) => {
    const token = await persona(client)
    const id = await tareaConFecha(client, token, HACE_UN_MES)
    await cambiarEstado(client, token, id, 'done')

    const tarea = await consultar(client, token, id)

    assert.equal(tarea.status, 'done')
    assert.equal(tarea.dueDate, HACE_UN_MES)
    assert.isFalse(tarea.isOverdue)
  })

  test('Aplazar resuelve el vencimiento | en la misma respuesta del cambio', async ({
    client,
    assert,
  }) => {
    const token = await persona(client)
    const id = await tareaConFecha(client, token, AYER)

    // Punto de partida: está vencida.
    const antes = await consultar(client, token, id)
    assert.isTrue(antes.isOverdue)

    const response = await fijarFecha(client, token, id, MANANA)

    // Es la respuesta del propio cambio la que ya no la trae vencida, sin otra consulta.
    response.assertStatus(200)
    assert.equal(response.body().data.dueDate, MANANA)
    assert.isFalse(response.body().data.isOverdue)
  })
})
