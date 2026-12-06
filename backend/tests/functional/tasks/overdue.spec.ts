import User from '#models/user'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

/**
 * Cuándo una tarea está vencida. Un test por cada Scenario del requisito
 * «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`.
 *
 * Todo entra por HTTP y se lee en la respuesta: el campo `isOverdue` del
 * cuerpo de `GET /api/v1/tasks/:id`. La tarea se crea por la API y se prepara
 * (fecha, estado) por las rutas públicas; el identificador es el que devuelve
 * la creación.
 *
 * El día de referencia siempre se pasa en `today`: ningún test lee el reloj, y
 * por eso ninguno depende de cuándo se ejecuta.
 */
test.group('Tasks | vencida', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  // Día de referencia de casi todos los scenarios; el resto se expresan
  // respecto a él: ayer, hoy y mañana.
  const HOY = '2026-08-20'
  const AYER = '2026-08-19'
  const MANANA = '2026-08-21'

  async function cuentaConTarea(client: any) {
    await User.create({ fullName: 'Ada Lovelace', email: 'ada@example.com', password: 'secreto123' })
    const login = await client
      .post('/api/v1/auth/login')
      .json({ email: 'ada@example.com', password: 'secreto123' })
    const token = login.body().data.token as string

    const creada = await client
      .post('/api/v1/tasks')
      .header('Authorization', `Bearer ${token}`)
      .json({ title: 'Revisar el informe' })
    creada.assertStatus(201)

    const id = creada.body().data.id as number
    const con = { Authorization: `Bearer ${token}` }

    return {
      /** Fija (o retira, con `null`) la fecha y devuelve la respuesta del PUT. */
      async fecha(dueDate: string | null, today: string = HOY) {
        const response = await client
          .put(`/api/v1/tasks/${id}/due-date`)
          .headers(con)
          .json({ dueDate, today })
        response.assertStatus(200)
        return response
      },
      async estado(status: string) {
        const response = await client.patch(`/api/v1/tasks/${id}/status`).headers(con).json({ status })
        response.assertStatus(200)
        return response
      },
      /** Lee la tarea suelta contra el día de referencia que se indique. */
      async leer(today: string) {
        const response = await client.get(`/api/v1/tasks/${id}`).qs({ today }).headers(con)
        response.assertStatus(200)
        return response.body().data
      },
    }
  }

  test('fecha del día anterior: llega vencida', async ({ client, assert }) => {
    const tarea = await cuentaConTarea(client)
    await tarea.fecha(AYER)

    const leida = await tarea.leer(HOY)

    assert.equal(leida.status, 'pending')
    assert.isTrue(leida.isOverdue)
  })

  test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
    const tarea = await cuentaConTarea(client)
    await tarea.fecha(HOY)

    const leida = await tarea.leer(HOY)

    assert.equal(leida.dueDate, HOY)
    assert.isFalse(leida.isOverdue)
  })

  test('fecha futura: no llega vencida', async ({ client, assert }) => {
    const tarea = await cuentaConTarea(client)
    await tarea.fecha(MANANA)

    const leida = await tarea.leer(HOY)

    assert.equal(leida.dueDate, MANANA)
    assert.isFalse(leida.isOverdue)
  })

  test('sin fecha no se vence nunca, por lejos que esté el día de referencia', async ({
    client,
    assert,
  }) => {
    const tarea = await cuentaConTarea(client)

    // «Creada hace semanas» se expresa mirándola desde muy adelante: la
    // creación por la API no admite fijar su antigüedad, y el reloj no se toca.
    const leida = await tarea.leer('2035-01-01')

    assert.isNull(leida.dueDate)
    assert.isFalse(leida.isOverdue)
  })

  test('darla por hecha la deja de vencer y conserva su fecha', async ({ client, assert }) => {
    const tarea = await cuentaConTarea(client)
    await tarea.fecha(AYER)
    assert.isTrue((await tarea.leer(HOY)).isOverdue)

    await tarea.estado('done')
    const despues = await tarea.leer(HOY)

    assert.equal(despues.status, 'done')
    assert.isFalse(despues.isOverdue)
    assert.equal(despues.dueDate, AYER)
  })

  test('una tarea hecha con la fecha pasada no llega vencida', async ({ client, assert }) => {
    const tarea = await cuentaConTarea(client)
    await tarea.estado('done')
    await tarea.fecha(AYER)

    const leida = await tarea.leer(HOY)

    assert.equal(leida.status, 'done')
    assert.equal(leida.dueDate, AYER)
    assert.isFalse(leida.isOverdue)
  })

  test('aplazar una tarea vencida resuelve el vencimiento en la misma respuesta', async ({
    client,
    assert,
  }) => {
    const tarea = await cuentaConTarea(client)
    await tarea.fecha(AYER)
    assert.isTrue((await tarea.leer(HOY)).isOverdue)

    // La respuesta del propio cambio, sin una lectura posterior de por medio.
    const aplazada = await tarea.fecha(MANANA, HOY)

    assert.equal(aplazada.body().data.dueDate, MANANA)
    assert.isFalse(aplazada.body().data.isOverdue)
  })
})
