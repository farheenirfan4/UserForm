// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type { AddUser, AddUserData, AddUserPatch, AddUserQuery, AddUserService } from './add-user.class'

export type { AddUser, AddUserData, AddUserPatch, AddUserQuery }

export type AddUserClientService = Pick<AddUserService<Params<AddUserQuery>>, (typeof addUserMethods)[number]>

export const addUserPath = 'add-user'

export const addUserMethods: Array<keyof AddUserService> = ['find', 'get', 'create']

export const addUserClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(addUserPath, connection.service(addUserPath), {
    methods: addUserMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [addUserPath]: AddUserClientService
  }
}
