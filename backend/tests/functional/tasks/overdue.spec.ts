import User from '#models/user'
import Task from '#models/task'
import { DateTime } from 'luxon'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Cubre los siete scenarios del requisito «Cuándo una
 * tarea está vencida» de `openspec/specs/tasks/spec.md`, uno por test:
 *
 *   1. Fecha del día anterior                    5. Darla por hecha la deja de vencer
 *   2. Vencer hoy todavía no es estar vencida    6. Una tarea hecha con la fecha pasada
 *   3. Fecha futura                              7. Aplazar resuelve el vencimiento
 *   4. Sin fecha no se vence nunca
 *
 * Las expectativas salen de la spec, no de la implementación: vencida si, y solo si,
 * tiene fecha, esa fecha es ANTERIOR al día de referencia y su estado no es `done`.
 *
 * Todo entra por HTTP, como un consumidor real: la tarea se crea con `POST /tasks`, la
 * fecha se pone con `PUT /tasks/:id/due-date`, el estado se cambia con
 * `PATCH /tasks/:id/status` y el vencimiento se lee de `isOverdue` en
 * `GET /tasks/:id` (o en la propia respuesta del `PUT`, que es la forma de tarea suelta).
 * La única excepción es la fecha de creación del scenario 4: ninguna ruta permite fijarla,
 * así que esa tarea se crea por el modelo con un `createdAt` fijo.
 *
 * El día de referencia es fijo (`2026-10-15`) y viaja en el parámetro `today` que exige
 * el contrato: en la query de `GET /tasks/:id` y en el cuerpo de `PUT .../due-date`.
 * Nada depende del reloj del sistema.
 */
test.group('Tasks | vencimiento', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  const DIA_DE_REFERENCIA = '2026-10-15'
  const DIA_ANTERIOR = '2026-10-14'
  const DIA_POSTERIOR = '2026-10-16'
  const FECHA_PASADA = '2026-10-01'

  /** Varias semanas antes del día de referencia, para la tarea antigua sin fecha. */
  const CREADA_HACE_SEMANAS = DateTime.fromISO('2026-09-01T10:00:00.000Z')

  async function persona(client: any) {
    const email = 'ada@example.com'
    const user = await User.create({ fullName: 'Ada Lovelace', email, password: 'secreto123' })
    const login = await client.post('/api/v1/auth/login').json({ email, password: 'secreto123' })

    return { user, token: login.body().data.token as string }
  }

  const con = (token: string) => ({ Authorization: `Bearer ${token}` })

  /** Crea una tarea por la API (nace pendiente) y devuelve el id que esta asigna. */
  async function crearTarea(client: any, token: string, title = 'Revisar el informe') {
    const response = await client.post('/api/v1/tasks').headers(con(token)).json({ title })
    response.assertStatus(201)

    return response.body().data.id as number
  }

  const fijarFecha = (client: any, token: string, id: number, dueDate: string | null) =>
    client
      .put(`/api/v1/tasks/${id}/due-date`)
      .headers(con(token))
      .json({ dueDate, today: DIA_DE_REFERENCIA })

  const cambiarEstado = (client: any, token: string, id: number, status: string) =>
    client.patch(`/api/v1/tasks/${id}/status`).headers(con(token)).json({ status })

  const consultar = (client: any, token: string, id: number) =>
    client.get(`/api/v1/tasks/${id}`).qs({ today: DIA_DE_REFERENCIA }).headers(con(token))

  /** Una tarea pendiente, creada por la API, con la fecha de vencimiento ya puesta. */
  async function tareaPendienteConFecha(client: any, token: string, dueDate: string) {
    const id = await crearTarea(client, token)
    const conFecha = await fijarFecha(client, token, id, dueDate)
    conFecha.assertStatus(200)

    return id
  }

  test('Fecha del día anterior | una tarea pendiente que vence el 2026-10-14 llega vencida el 2026-10-15', async ({
    client,
    assert,
  }) => {
    const { token } = await persona(client)
    const id = await tareaPendienteConFecha(client, token, DIA_ANTERIOR)

    const response = await consultar(client, token, id)

    response.assertStatus(200)
    assert.isTrue(response.body().data.isOverdue)
  })

  test('Vencer hoy todavía no es estar vencida | una tarea pendiente que vence el 2026-10-15 no llega vencida ese mismo día', async ({
    client,
    assert,
  }) => {
    const { token } = await persona(client)
    const id = await tareaPendienteConFecha(client, token, DIA_DE_REFERENCIA)

    const response = await consultar(client, token, id)

    response.assertStatus(200)
    assert.isFalse(response.body().data.isOverdue)
  })

  test('Fecha futura | una tarea pendiente que vence el 2026-10-16 no llega vencida el 2026-10-15', async ({
    client,
    assert,
  }) => {
    const { token } = await persona(client)
    const id = await tareaPendienteConFecha(client, token, DIA_POSTERIOR)

    const response = await consultar(client, token, id)

    response.assertStatus(200)
    assert.isFalse(response.body().data.isOverdue)
  })

  test('Sin fecha no se vence nunca | una tarea pendiente sin fecha creada semanas antes no llega vencida', async ({
    client,
    assert,
  }) => {
    const { user, token } = await persona(client)
    // Ninguna ruta deja fijar la fecha de creación: la tarea antigua se crea por el
    // modelo, con `createdAt` explícito y sin fecha de vencimiento.
    const antigua = await Task.create({
      title: 'Revisar el informe',
      status: 'pending',
      assigneeId: user.id,
      dueDate: null,
      createdAt: CREADA_HACE_SEMANAS,
    })

    const response = await consultar(client, token, antigua.id)

    response.assertStatus(200)
    const tarea = response.body().data
    // Precondiciones del scenario, leídas de la propia respuesta: sin fecha y antigua.
    assert.isNull(tarea.dueDate)
    assert.isBelow(Date.parse(tarea.createdAt), Date.parse('2026-10-01'))
    assert.isFalse(tarea.isOverdue)
  })

  test('Darla por hecha la deja de vencer | una tarea vencida que pasa a done deja de llegar vencida y conserva su fecha', async ({
    client,
    assert,
  }) => {
    const { token } = await persona(client)
    const id = await tareaPendienteConFecha(client, token, FECHA_PASADA)

    // Primero todas las peticiones, después las comprobaciones: así el cambio se
    // ejerce y se observa aunque el valor inicial de `isOverdue` fuera incorrecto.
    const antes = await consultar(client, token, id)
    const marcada = await cambiarEstado(client, token, id, 'done')
    const despues = await consultar(client, token, id)

    antes.assertStatus(200)
    marcada.assertStatus(200)
    despues.assertStatus(200)

    // Estaba vencida antes del cambio.
    assert.isTrue(antes.body().data.isOverdue)

    // Ya está hecha y deja de llegar vencida.
    assert.equal(despues.body().data.status, 'done')
    assert.isFalse(despues.body().data.isOverdue)

    // Y su fecha de vencimiento es la misma que antes del cambio.
    assert.isNotNull(antes.body().data.dueDate)
    assert.equal(despues.body().data.dueDate, antes.body().data.dueDate)
  })

  test('Una tarea hecha con la fecha pasada | una tarea done con fecha 2026-10-01 no llega vencida el 2026-10-15', async ({
    client,
    assert,
  }) => {
    const { token } = await persona(client)
    const id = await crearTarea(client, token)
    const hecha = await cambiarEstado(client, token, id, 'done')
    hecha.assertStatus(200)
    const conFecha = await fijarFecha(client, token, id, FECHA_PASADA)
    conFecha.assertStatus(200)

    const response = await consultar(client, token, id)

    response.assertStatus(200)
    assert.equal(response.body().data.status, 'done')
    assert.isFalse(response.body().data.isOverdue)
  })

  test('Aplazar resuelve el vencimiento | una tarea vencida a la que se pone una fecha posterior deja de estar vencida en la propia respuesta del cambio', async ({
    client,
    assert,
  }) => {
    const { token } = await persona(client)
    const id = await tareaPendienteConFecha(client, token, FECHA_PASADA)

    // Primero todas las peticiones, después las comprobaciones (ver scenario anterior).
    const antes = await consultar(client, token, id)
    const aplazada = await fijarFecha(client, token, id, DIA_POSTERIOR)

    antes.assertStatus(200)
    aplazada.assertStatus(200)

    // Estaba vencida antes del cambio.
    assert.isTrue(antes.body().data.isOverdue)

    // La respuesta del propio `PUT` ya la trae sin vencer, sin otra consulta.
    assert.isFalse(aplazada.body().data.isOverdue)
  })
})
