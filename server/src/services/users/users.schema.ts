// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { UsersService } from './users.class'

const userRolesEnum = ['admin', 'user', 'player'] as const
// Main data model schema
export const usersSchema = {
  $id: 'Users',
  type: 'object',
  additionalProperties: false,
  required: ['id', 'username', 'password', 'role'], // Add 'username', 'email', 'password', 'role' here
  properties: {
    id: { type: 'number' },
    username: { type: 'string', minLength: 3, maxLength: 50 }, // Add username property with constraints
    password: { type: 'string', minLength: 8 }, // Add password property with minLength constraint
    role: { type: 'string', enum: userRolesEnum, default: 'user' } // Add role property with enum and default
  }
} as const
export type Users = FromSchema<typeof usersSchema>
export const usersValidator = getValidator(usersSchema, dataValidator)
export const usersResolver = resolve<Users, HookContext<UsersService>>({})

export const usersExternalResolver = resolve<Users, HookContext<UsersService>>({})

// Schema for creating new data
export const usersDataSchema = {
  $id: 'UsersData',
  type: 'object',
  additionalProperties: false,
  required: ['username', 'password', 'role'],
  properties: {
    username: usersSchema.properties.username, // Reference the property from main schema
    password: usersSchema.properties.password,
    role: usersSchema.properties.role
  }
} as const
export type UsersData = FromSchema<typeof usersDataSchema>
export const usersDataValidator = getValidator(usersDataSchema, dataValidator)
export const usersDataResolver = resolve<UsersData, HookContext<UsersService>>({})

// Schema for updating existing data
export const usersPatchSchema = {
  $id: 'UsersPatch',
  type: 'object',
  additionalProperties: false,
  required: [],
  properties: {
    username: usersSchema.properties.username,
    password: usersSchema.properties.password,
    role: usersSchema.properties.role
  }
} as const
export type UsersPatch = FromSchema<typeof usersPatchSchema>
export const usersPatchValidator = getValidator(usersPatchSchema, dataValidator)
export const usersPatchResolver = resolve<UsersPatch, HookContext<UsersService>>({})

// Schema for allowed query properties
export const usersQuerySchema = {
  $id: 'UsersQuery',
  type: 'object',
  additionalProperties: false,
  properties: {
    ...querySyntax(usersSchema.properties)
  }
} as const
export type UsersQuery = FromSchema<typeof usersQuerySchema>
export const usersQueryValidator = getValidator(usersQuerySchema, queryValidator)
export const usersQueryResolver = resolve<UsersQuery, HookContext<UsersService>>({})
