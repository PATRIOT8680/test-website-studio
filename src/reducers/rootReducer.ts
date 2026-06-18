import { combineReducers } from 'redux';

import { sendNotifyReducer } from './notify.ts'

export type RootState = {
  sendNotifyReducer: ReturnType<typeof sendNotifyReducer>
}

export const rootReducer = combineReducers({
  sendNotifyReducer,
})