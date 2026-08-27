// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { MongoDBService } from '@feathersjs/mongodb'
import type { MongoDBAdapterParams, MongoDBAdapterOptions } from '@feathersjs/mongodb'

import type { Application } from '../../declarations'
import type { Residents, ResidentsData, ResidentsPatch, ResidentsQuery } from './residents.schema'

export type { Residents, ResidentsData, ResidentsPatch, ResidentsQuery }

export interface ResidentsParams extends MongoDBAdapterParams<ResidentsQuery> {}

// By default calls the standard MongoDB adapter service methods but can be customized with your own functionality.
export class ResidentsService<ServiceParams extends Params = ResidentsParams> extends MongoDBService<
  Residents,
  ResidentsData,
  ResidentsParams,
  ResidentsPatch
> {}

export const getOptions = (app: Application): MongoDBAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('mongodbClient').then(db => db.collection('residents'))
  }
}
