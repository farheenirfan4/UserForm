// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { AddUserService } from './add-user.class'

// Main data model schema
export const addUserSchema = {
  $id: 'AddUser',
  type: 'object',
  additionalProperties: false,
  properties: {
  id: { type: 'number' }, // Will be returned by DB
  name: { type: 'string', minLength: 30 },
  score: { type: 'number', minimum: 1 },
  level: { type: 'number' , minimum: 1},
  xp: { type: 'number', minimum: 1 }
}
} as const
export type AddUser = FromSchema<typeof addUserSchema>
export const addUserValidator = getValidator(addUserSchema, dataValidator)
export const addUserResolver = resolve<AddUser, HookContext<AddUserService>>({})

export const addUserExternalResolver = resolve<AddUser, HookContext<AddUserService>>({})

// Schema for creating new data
export const addUserDataSchema = {
  $id: 'AddUserData',
  type: 'object',
  additionalProperties: false,
  required: ['name', 'score','level','xp',],
properties: {
  id: { type: 'number' }, // Will be returned by DB
  name: { type: 'string', minLength: 30 },
  score: { type: 'number', minimum: 1 },
  level: { type: 'number' , minimum: 1},
  xp: { type: 'number', minimum: 1 }
}
} as const
export type AddUserData = FromSchema<typeof addUserDataSchema>
export const addUserDataValidator = getValidator(addUserDataSchema, dataValidator)
export const addUserDataResolver = resolve<AddUserData, HookContext<AddUserService>>({})

// Schema for updating existing data
export const addUserPatchSchema = {
  $id: 'AddUserPatch',
  type: 'object',
  additionalProperties: false,
  required: [],
  properties: {
    ...addUserSchema.properties
  }
} as const
export type AddUserPatch = FromSchema<typeof addUserPatchSchema>
export const addUserPatchValidator = getValidator(addUserPatchSchema, dataValidator)
export const addUserPatchResolver = resolve<AddUserPatch, HookContext<AddUserService>>({})

// Schema for allowed query properties
export const addUserQuerySchema = {
  $id: 'AddUserQuery',
  type: 'object',
  additionalProperties: false,
  properties: {
    ...querySyntax(addUserSchema.properties)
  }
} as const
export type AddUserQuery = FromSchema<typeof addUserQuerySchema>
export const addUserQueryValidator = getValidator(addUserQuerySchema, queryValidator)
export const addUserQueryResolver = resolve<AddUserQuery, HookContext<AddUserService>>({})
