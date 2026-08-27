// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { ResidentsService } from './residents.class'

// Main data model schema
export const residentsSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    name: Type.String({ minLength: 3 }),
    lastName: Type.String({ minLength: 3 }),
    gender: Type.String(),
    dateOfBirth: Type.String({ format: 'date' }),
    phone: Type.RegEx(/^[0-9]{10}$/),
    email: Type.String({ format: 'email' }),
    photo: Type.String(),
    institute: Type.String({ minLength: 3 }),
    major: Type.Union([
      Type.Literal('Ingeniería en Sistemas Computacionales'),
      Type.Literal('Ingeniería en Tecnologías de la Información'),
      Type.Literal('Ingeniería en Informática'),
      Type.Literal('Ingeniería en Gestión Empresarial')
    ]),
    languages: Type.Object({
      javascript: Type.Boolean(),
      typescript: Type.Boolean(),
      html_css: Type.Boolean(),
      php: Type.Boolean(),
      python: Type.Boolean(),
      cpp: Type.Boolean(),
      csharp: Type.Boolean()
    }),
    notes: Type.Optional(Type.String()),
  },
  { $id: 'Residents', additionalProperties: false }
)
export type Residents = Static<typeof residentsSchema>
export const residentsValidator = getValidator(residentsSchema, dataValidator)
export const residentsResolver = resolve<Residents, HookContext<ResidentsService>>({})
export const residentsExternalResolver = resolve<Residents, HookContext<ResidentsService>>({})

// Schema for creating new entries
export const residentsDataSchema = Type.Pick(
  residentsSchema,
  ['name', 'lastName', 'gender', 'dateOfBirth', 'phone', 'email', 'photo', 'institute', 'major', 'languages', 'notes'],
  {
    $id: 'ResidentsData'
  }
)
export type ResidentsData = Static<typeof residentsDataSchema>
export const residentsDataValidator = getValidator(residentsDataSchema, dataValidator)
export const residentsDataResolver = resolve<ResidentsData, HookContext<ResidentsService>>({})

// Schema for updating existing entries
export const residentsPatchSchema = Type.Partial(residentsSchema, {
  $id: 'ResidentsPatch'
})
export type ResidentsPatch = Static<typeof residentsPatchSchema>
export const residentsPatchValidator = getValidator(residentsPatchSchema, dataValidator)
export const residentsPatchResolver = resolve<ResidentsPatch, HookContext<ResidentsService>>({})

// Schema for allowed query properties
export const residentsQueryProperties = Type.Pick(
  residentsSchema,
  ['_id', 'name', 'lastName', 'gender', 'dateOfBirth', 'phone', 'email', 'photo', 'institute', 'major', 'languages', 'notes']
)
export const residentsQuerySchema = Type.Intersect(
  [
    querySyntax(residentsQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export type ResidentsQuery = Static<typeof residentsQuerySchema>
export const residentsQueryValidator = getValidator(residentsQuerySchema, queryValidator)
export const residentsQueryResolver = resolve<ResidentsQuery, HookContext<ResidentsService>>({})
