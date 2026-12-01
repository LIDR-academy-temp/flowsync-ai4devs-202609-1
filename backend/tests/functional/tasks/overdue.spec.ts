import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cubre el requisito «Cuándo una tarea está vencida» de
 * `openspec/specs/tasks/spec.md`, un test por Scenario y en el mismo orden.
 *
 * Todo entra por HTTP y se comprueba lo que viaja en el cuerpo: el campo
 * `isOverdue` de `GET /api/v1/tasks/:id`. El día de referencia se pasa en cada
 * petición (`today`); ningún test depende del reloj del servidor. Los
 * identificadores salen siempre de la respuesta de la creación.
 */
test.group('Tasks | cuándo una tarea está vencida', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  /** Una cuenta con sesión iniciada: devuelve el token para las peticiones. */
  async function sesion(client: any) {
    const email = 'vencimientos@example.com'
    await User.create({ fullName: 'Ada Lovelace', email, password: 'secreto123' })

    const login = await client.post('/api/v1/auth/login').json({ email, password: 'secreto123' })
    return login.body().data.token as string
  }

  /**
   * Crea una tarea y, si se pide, le pone fecha y/o la deja en un estado. La
   * fecha se fija por su endpoint, igual que lo hace la aplicación, y el estado
   * por el suyo. Devuelve el id que devolvió la creación.
   */
  async function tarea(
    client: any,
    token: string,
    { dueDate, status }: { dueDate?: string; status?: string } = {}
  ) {
    const auth = `Bearer ${token}`

    const creada = await client.post('/api/v1/tasks').header('Authorization', auth).json({
      title: 'Entregar la memoria',
    })
    creada.assertStatus(201)
    const id = creada.body().data.id as number

    if (dueDate !== undefined) {
      const fijada = await client
        .put(`/api/v1/tasks/${id}/due-date`)
        .header('Authorization', auth)
        .json({ today: '2000-01-01', dueDate })
      fijada.assertStatus(200)
    }

    if (status !== undefined) {
      const cambiada = await client
        .patch(`/api/v1/tasks/${id}/status`)
        .header('Authorization', auth)
        .json({ status })
      cambiada.assertStatus(200)
    }

    return id
  }

  /** La tarea suelta tal y como la recibe quien la consulta desde `today`. */
  async function consultar(client: any, token: string, id: number, today: string) {
    const respuesta = await client
      .get(`/api/v1/tasks/${id}`)
      .qs({ today })
      .header('Authorization', `Bearer ${token}`)
    respuesta.assertStatus(200)

    return respuesta.body().data
  }

  test('fecha del día anterior: la tarea llega marcada como vencida', async ({
    client,
    assert,
  }) => {
    const token = await sesion(client)
    const id = await tarea(client, token, { dueDate: '2026-08-12' })

    const lectura = await consultar(client, token, id, '2026-08-13')

    assert.isTrue(lectura.isOverdue)
  })

  test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await tarea(client, token, { dueDate: '2026-08-13' })

    const lectura = await consultar(client, token, id, '2026-08-13')

    assert.isFalse(lectura.isOverdue)
  })

  test('fecha futura: la tarea no llega marcada como vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await tarea(client, token, { dueDate: '2026-08-14' })

    const lectura = await consultar(client, token, id, '2026-08-13')

    assert.isFalse(lectura.isOverdue)
  })

  test('sin fecha no se vence nunca, por antigua que sea', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await tarea(client, token)

    // Semanas después de crearla, desde el punto de vista de quien mira.
    const lectura = await consultar(client, token, id, '2026-12-31')

    assert.isNull(lectura.dueDate)
    assert.isFalse(lectura.isOverdue)
  })

  test('darla por hecha la deja de vencer y conserva su fecha', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await tarea(client, token, { dueDate: '2026-08-12' })

    const antes = await consultar(client, token, id, '2026-08-13')
    assert.isTrue(antes.isOverdue)

    const hecha = await client
      .patch(`/api/v1/tasks/${id}/status`)
      .header('Authorization', `Bearer ${token}`)
      .json({ status: 'done' })
    hecha.assertStatus(200)

    const despues = await consultar(client, token, id, '2026-08-13')

    assert.isFalse(despues.isOverdue)
    assert.equal(despues.dueDate, antes.dueDate)
  })

  test('una tarea hecha con la fecha ya pasada no llega vencida', async ({ client, assert }) => {
    const token = await sesion(client)
    const id = await tarea(client, token, { dueDate: '2026-08-01', status: 'done' })

    const lectura = await consultar(client, token, id, '2026-08-13')

    assert.equal(lectura.status, 'done')
    assert.isFalse(lectura.isOverdue)
  })

  test('aplazar resuelve el vencimiento en la misma respuesta del cambio', async ({
    client,
    assert,
  }) => {
    const token = await sesion(client)
    const id = await tarea(client, token, { dueDate: '2026-08-12' })

    const antes = await consultar(client, token, id, '2026-08-13')
    assert.isTrue(antes.isOverdue)

    const aplazada = await client
      .put(`/api/v1/tasks/${id}/due-date`)
      .header('Authorization', `Bearer ${token}`)
      .json({ today: '2026-08-13', dueDate: '2026-08-20' })
    aplazada.assertStatus(200)

    assert.equal(aplazada.body().data.dueDate, '2026-08-20')
    assert.isFalse(aplazada.body().data.isOverdue)
  })
})
