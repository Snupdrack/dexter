import { db } from '@/lib/db'
import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'

const services = [
  { name: 'Acta de Nacimiento', estimatedTime: '10-20 min', price: 65, category: 'actas', sortOrder: 1 },
  { name: 'Acta de Matrimonio', estimatedTime: '10-20 min', price: 65, category: 'actas', sortOrder: 2 },
  { name: 'Acta de Divorcio', estimatedTime: '10-20 min', price: 65, category: 'actas', sortOrder: 3 },
  { name: 'Acta de Defunción', estimatedTime: '10-20 min', price: 65, category: 'actas', sortOrder: 4 },
  { name: 'RFC con IdCIF', estimatedTime: '15-30 min', price: 65, category: 'rfc', sortOrder: 5 },
  { name: 'RFC con CURP', estimatedTime: '30-60 min', price: 120, category: 'rfc', sortOrder: 6 },
  { name: 'Localización de IdCIF CURP', estimatedTime: '60 min', price: 90, category: 'rfc', sortOrder: 7 },
  { name: 'Cita al SAT Primera Vez', estimatedTime: '1 Día-4 Meses', price: 80, category: 'sat', sortOrder: 8 },
  { name: 'Cita al SAT Primera Vez Express', estimatedTime: '1 Día-10 Días', price: 500, category: 'sat', sortOrder: 9 },
  { name: 'Cita para la e.firma', estimatedTime: '1 Día-10 Días', price: 400, category: 'sat', sortOrder: 10 },
  { name: 'Cambio de Lugar y Fecha de Emisión', estimatedTime: '20-30 min', price: 100, category: 'sat', sortOrder: 11 },
  { name: 'Cita para Cambio de Domicilio', estimatedTime: '1 Día-10 Días', price: 400, category: 'sat', sortOrder: 12 },
  { name: 'Corrección de Datos', estimatedTime: '1 Día-10 Días', price: 400, category: 'sat', sortOrder: 13 },
  { name: 'Buró de Crédito', estimatedTime: '30 min', price: 60, category: 'credito', sortOrder: 14 },
  { name: 'Buró de Crédito con Score', estimatedTime: '30 min', price: 90, category: 'credito', sortOrder: 15 },
  { name: 'Semanas Cotizadas', estimatedTime: '30 min', price: 30, category: 'imss', sortOrder: 16 },
  { name: 'Semanas Cotizadas Detalladas', estimatedTime: '30-60 min', price: 60, category: 'imss', sortOrder: 17 },
  { name: 'NSS', estimatedTime: '20 min', price: 30, category: 'imss', sortOrder: 18 },
  { name: 'CFE', estimatedTime: '10-20 min', price: 15, category: 'servicios', sortOrder: 19 },
  { name: 'Talón de Pago IMSS Activo y Jubilados', estimatedTime: '30-60 min', price: 25, category: 'imss', sortOrder: 20 },
  { name: 'Talón de Pago Pensión ISSSTE', estimatedTime: '15-30 min', price: 10, category: 'imss', sortOrder: 21 },
  { name: 'Desbloqueo de Cuenta Infonavit', estimatedTime: '1-2 Horas', price: 100, category: 'infonavit', sortOrder: 22 },
  { name: 'Pre-calificación Crédito Infonavit', estimatedTime: '15-30 min', price: 80, category: 'infonavit', sortOrder: 23 },
  { name: 'Recuperación de Clave Cuenta Infonavit', estimatedTime: '1-2 Horas', price: 100, category: 'infonavit', sortOrder: 24 },
  { name: 'Registro de Cuenta Infonavit', estimatedTime: '1-2 Horas', price: 90, category: 'infonavit', sortOrder: 25 },
  { name: 'Reporte Histórico Infonavit', estimatedTime: '1-2 Horas', price: 70, category: 'infonavit', sortOrder: 26 },
  { name: 'Resumen de Movimientos Infonavit', estimatedTime: '1-2 Horas', price: 70, category: 'infonavit', sortOrder: 27 },
]

export async function POST() {
  try {
    // Check if already seeded
    const existingServices = await db.service.count()
    if (existingServices > 0) {
      return NextResponse.json({ message: 'La base de datos ya ha sido inicializada', skipped: true })
    }

    // Create admin user
    const existingAdmin = await db.user.findUnique({ where: { email: 'admin@dax.com' } })
    if (!existingAdmin) {
      await db.user.create({
        data: {
          email: 'admin@dax.com',
          password: 'admin123',
          name: 'Administrador DAX',
          phone: '0000000000',
          role: 'admin',
          sessionToken: randomUUID(),
        },
      })
    }

    // Create services
    for (const service of services) {
      await db.service.create({
        data: {
          name: service.name,
          estimatedTime: service.estimatedTime,
          price: service.price,
          category: service.category,
          sortOrder: service.sortOrder,
          description: `Trámite de ${service.name}`,
        },
      })
    }

    return NextResponse.json({ message: 'Base de datos inicializada correctamente', services: services.length })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json({ error: 'Error al inicializar la base de datos' }, { status: 500 })
  }
}
