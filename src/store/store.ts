import { createStore } from "redux"
import { rootReducer } from "../reducers/rootReducer"

import { sendNotifyStore } from "./notify.ts";

export const store = createStore(rootReducer);

interface AppGlobal {
  sendNotifyReducer: typeof sendNotifyStore,
}

declare global {
  interface Window {
    App: AppGlobal
  }
}

window.App = {
  sendNotifyReducer: sendNotifyStore,
}