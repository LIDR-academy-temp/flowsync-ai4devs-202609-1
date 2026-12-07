import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Cubre los siete scenarios del requisito
 * «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`, uno por
 * test y con el título del scenario.
 *
 * Todo entra por HTTP y se comprueba en lo que sale en la respuesta: el campo
 * `isOverdue` del cuerpo (`data.isOverdue`), nunca lo que devuelva un método
 * interno de la tarea. `isOverdue` solo viaja en las respuestas que informan del
 * vencimiento: `GET /api/v1/tasks/:id` y `PUT /api/v1/tasks/:id/due-date`. La
 * lista y el cambio de estado no lo traen, así que «consultar» una tarea es
 * siempre la tarea suelta.
 *
 * El día de referencia lo pone cada petición (`today`), y es siempre uno de los
 * de abajo, escritos a mano. Ningún test lee la fecha de hoy ni un reloj, y por
 * eso ninguno depende del día en que se ejecute.
 */
test.group('Tasks | vencida', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  // El día de referencia y sus vecinos. El resto de fechas se derivan de estos
  // tres para que cada test deje a la vista de qué lado de «hoy» cae.
  const HOY = '2026-08-13'
  const AYER = '2026-08-12'
  const MANANA = '2026-08-14'

  const con = (token: string) => ({ Authorization: `Bearer ${token}` })

  async function persona(client: any, email: string) {
    await User.create({ fullName: 'Ada Lovelace', email, password: 'secreto123' })
    const login = await client.post('/api/v1/auth/login').json({ email, password: 'secreto123' })

    return login.body().data.token as string
  }

  /**
   * Crea una tarea por la API y devuelve el identificador que la creación
   * devuelve. Nace en `pending` y sin fecha.
   */
  async function crearTarea(client: any, token: string): Promise<number> {
    const creada = await client
      .post('/api/v1/tasks')
      .headers(con(token))
      .json({ title: 'Revisar el informe' })

    creada.assertStatus(201)

    return creada.body().data.id as number
  }

  /** Fija o retira la fecha de vencimiento. Devuelve la respuesta entera. */
  async function ponerFecha(
    client: any,
    token: string,
    id: number,
    dueDate: string | null,
    today: string
  ) {
    const response = await client
      .put(`/api/v1/tasks/${id}/due-date`)
      .headers(con(token))
      .json({ dueDate, today })

    response.assertStatus(200)

    return response
  }

  async function marcarHecha(client: any, token: string, id: number) {
    const response = await client
      .patch(`/api/v1/tasks/${id}/status`)
      .headers(con(token))
      .json({ status: 'done' })

    response.assertStatus(200)
  }

  /** La tarea suelta tal y como la ve quien mira desde el día `today`. */
  async function consultar(client: any, token: string, id: number, today: string) {
    const response = await client.get(`/api/v1/tasks/${id}`).qs({ today }).headers(con(token))

    response.assertStatus(200)

    return response.body().data
  }

  test('Fecha del día anterior', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, AYER, HOY)

    const tarea = await consultar(client, token, id, HOY)

    assert.equal(tarea.status, 'pending')
    assert.isTrue(tarea.isOverdue)
  })

  test('Vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, HOY, HOY)

    const tarea = await consultar(client, token, id, HOY)

    assert.equal(tarea.status, 'pending')
    // `isFalse` y no «falsy»: un campo que no viajara también sería falsy, y
    // el requisito pide que la tarea llegue explícitamente sin marcar.
    assert.isFalse(tarea.isOverdue)
  })

  test('Fecha futura', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, MANANA, HOY)

    const tarea = await consultar(client, token, id, HOY)

    assert.isFalse(tarea.isOverdue)
  })

  test('Sin fecha no se vence nunca', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)

    // «Por antigua que sea»: la tarea no se puede envejecer sin tocar la base,
    // pero lo que importa es la distancia entre su creación y el día de
    // referencia, y ese lo pone la petición. Se mira desde cuatro años después.
    const tarea = await consultar(client, token, id, '2030-08-13')

    assert.equal(tarea.status, 'pending')
    assert.isNull(tarea.dueDate)
    assert.isFalse(tarea.isOverdue)
  })

  test('Darla por hecha la deja de vencer', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, AYER, HOY)

    const antes = await consultar(client, token, id, HOY)
    assert.isTrue(antes.isOverdue)

    await marcarHecha(client, token, id)

    const despues = await consultar(client, token, id, HOY)

    assert.equal(despues.status, 'done')
    assert.isFalse(despues.isOverdue)
    // Dejar de estar vencida no es perder la fecha: es la misma de antes. Se
    // compara con lo que la propia API devolvió, sin suponer su formato.
    assert.isNotNull(antes.dueDate)
    assert.equal(despues.dueDate, antes.dueDate)
  })

  test('Una tarea hecha con la fecha pasada', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)

    // Aquí el orden es el contrario al del test anterior: primero se da por
    // hecha y después se le pone la fecha ya pasada, de modo que la tarea
    // nunca ha estado vencida y no hay ningún cambio de estado que explique
    // que deje de estarlo.
    await marcarHecha(client, token, id)
    const alFijarla = await ponerFecha(client, token, id, AYER, HOY)

    assert.isFalse(alFijarla.body().data.isOverdue)

    const tarea = await consultar(client, token, id, HOY)

    assert.equal(tarea.status, 'done')
    assert.isNotNull(tarea.dueDate)
    assert.isFalse(tarea.isOverdue)
  })

  test('Aplazar resuelve el vencimiento', async ({ client, assert }) => {
    const token = await persona(client, 'ada@example.com')
    const id = await crearTarea(client, token)
    await ponerFecha(client, token, id, AYER, HOY)

    const antes = await consultar(client, token, id, HOY)
    assert.isTrue(antes.isOverdue)

    // El scenario dice «en la misma respuesta de ese cambio»: se mira el
    // cuerpo del propio `PUT`, no una consulta posterior.
    const aplazada = await ponerFecha(client, token, id, MANANA, HOY)

    assert.isFalse(aplazada.body().data.isOverdue)
  })
})
