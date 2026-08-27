// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html

import { hooks as schemaHooks } from '@feathersjs/schema'
import { BadRequest } from '@feathersjs/errors'

import multer from 'multer'

import {
  residentsDataValidator,
  residentsPatchValidator,
  residentsQueryValidator,
  residentsResolver,
  residentsExternalResolver,
  residentsDataResolver,
  residentsPatchResolver,
  residentsQueryResolver
} from './residents.schema'

import type { Application } from '../../declarations'
import { ResidentsService, getOptions } from './residents.class'
import { residentsPath, residentsMethods } from './residents.shared'

export * from './residents.class'
export * from './residents.schema'

const upload = multer({ dest: 'uploads/' })

const validateDate = async (context: any) => {
  const { data } = context;

  if (data.dateOfBirth) {
    const birthDate = new Date(data.dateOfBirth);
    const today = new Date();

    if (birthDate > today) {
      throw new BadRequest('La fecha de nacimiento no puede ser mayor a la fecha actual');
    }
  }
  return context;
}

// A configure function that registers the service and its hooks via `app.configure`
export const residents = (app: Application) => {
  // Register our service on the Feathers application
  //@ts-ignore
  app.use(
    residentsPath,
    upload.single('photo'),
    (req: any, res: any, next: any) => {

      if (req.file) {
        req.body.photo = req.file.filename;
      }

      if (typeof req.body.languages === 'string') {
        try {
          req.body.languages = JSON.parse(req.body.languages);
        } catch (e) {

        }
      }
      next();
    },
    new ResidentsService(getOptions(app)),
    {
      methods: residentsMethods,
      events: []
    }
  );
  // Initialize hooks
  app.service(residentsPath).hooks({
    around: {
      all: [
        schemaHooks.resolveExternal(residentsExternalResolver),
        schemaHooks.resolveResult(residentsResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(residentsQueryValidator),
        schemaHooks.resolveQuery(residentsQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(residentsDataValidator),
        schemaHooks.resolveData(residentsDataResolver),
        validateDate
      ],
      patch: [
        schemaHooks.validateData(residentsPatchValidator),
        schemaHooks.resolveData(residentsPatchResolver),
        validateDate
      ],
      remove: []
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
    [residentsPath]: ResidentsService
  }
}
