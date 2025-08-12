// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'

import type { Application } from '../../declarations'
import type { AddUser, AddUserData, AddUserPatch, AddUserQuery } from './add-user.schema'

export type { AddUser, AddUserData, AddUserPatch, AddUserQuery }

export interface AddUserServiceOptions {
  app: Application
}

export interface AddUserParams extends Params<AddUserQuery> {}

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class AddUserService<ServiceParams extends AddUserParams = AddUserParams>
  implements ServiceInterface<AddUser, AddUserData, ServiceParams, AddUserPatch>
{
  constructor(public options: AddUserServiceOptions) {}

  async find(_params?: ServiceParams): Promise<AddUser[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<AddUser> {
    return {
      id: 0,
      name: "",
      level: 0,
      score: 0,
      xp: 0
    }
  }

  async create(data: AddUserData, params?: ServiceParams): Promise<AddUser>
  async create(data: AddUserData[], params?: ServiceParams): Promise<AddUser[]>
  async create(data: AddUserData | AddUserData[], params?: ServiceParams): Promise<AddUser | AddUser[]> {
    if (Array.isArray(data)) {
      return Promise.all(data.map(current => this.create(current, params)))
    }

    return {
      //id: 0,
      id: 1,
      name: "any",
      level: 2,
      score: 0,
      xp: 0,
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(id: NullableId, data: AddUserData, _params?: ServiceParams): Promise<AddUser> {
    return {
      id: 0,
      ...data
    }
  }

  //async patch(id: NullableId, data: AddUserPatch, _params?: ServiceParams): Promise<AddUser> {
    //return {
      //id: 0,
      //text: `Fallback for ${id}`,
     // ...data
   // }
  //}

  //async remove(id: NullableId, _params?: ServiceParams): Promise<AddUser> {
    //return {
     // id: 0,
     // text: 'removed'
   // }
 // }
}

export const getOptions = (app: Application) => {
  return { app }
}