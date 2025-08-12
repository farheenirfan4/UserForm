// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html

import { hooks as schemaHooks } from '@feathersjs/schema'
//import {hooks as localHooks} from '@featherjs/authenitication-local'

import {
  addUserDataValidator,
  addUserPatchValidator,
  addUserQueryValidator,
  addUserResolver,
  addUserExternalResolver,
  addUserDataResolver,
  addUserPatchResolver,
  addUserQueryResolver
} from './add-user.schema'

import type { Application } from '../../declarations'
import { AddUserService, getOptions } from './add-user.class'
import { addUserPath, addUserMethods } from './add-user.shared'

export * from './add-user.class'
export * from './add-user.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const addUser = (app: Application) => {
  // Register our service on the Feathers application
  app.use(addUserPath, new AddUserService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: addUserMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(addUserPath).hooks({
    around: {
      all: [schemaHooks.resolveExternal(addUserExternalResolver), schemaHooks.resolveResult(addUserResolver)]
    },
    before: {
      all: [schemaHooks.validateQuery(addUserQueryValidator), schemaHooks.resolveQuery(addUserQueryResolver)],
      find: [],
      get: [],
      create: [schemaHooks.validateData(addUserDataValidator), schemaHooks.resolveData(addUserDataResolver)],
      //patch: [schemaHooks.validateData(addUserPatchValidator), schemaHooks.resolveData(addUserPatchResolver)],
      //remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [addUserPath]: AddUserService
  }
}
