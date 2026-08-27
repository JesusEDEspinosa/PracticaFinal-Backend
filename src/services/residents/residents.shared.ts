// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  Residents,
  ResidentsData,
  ResidentsPatch,
  ResidentsQuery,
  ResidentsService
} from './residents.class'

export type { Residents, ResidentsData, ResidentsPatch, ResidentsQuery }

export type ResidentsClientService = Pick<
  ResidentsService<Params<ResidentsQuery>>,
  (typeof residentsMethods)[number]
>

export const residentsPath = 'residents'

export const residentsMethods: Array<keyof ResidentsService> = ['find', 'get', 'create', 'patch', 'remove']

export const residentsClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(residentsPath, connection.service(residentsPath), {
    methods: residentsMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [residentsPath]: ResidentsClientService
  }
}
