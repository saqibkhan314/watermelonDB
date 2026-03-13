
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import {mySchema}  from './Schema.js'
import { Database } from '@nozbe/watermelondb'
import Note from './Note.js'
const adapter = new SQLiteAdapter({
    schema: mySchema
})

 export const database = new Database({
    adapter,
    modelClasses: [Note],
    actionEnabled: true
})