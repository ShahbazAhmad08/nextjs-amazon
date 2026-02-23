declare module 'mongodb' {
  export const ServerApiVersion: { v1: string }
  export type MongoClient = object
  export const MongoClient: new (uri: string, options?: object) => MongoClient
}
