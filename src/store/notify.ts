import { store } from "./store";
import { sendNotify, TypeNotify, TypePos } from "../actions/notify.ts";

export const sendNotifyStore = {
  sendNotify: (typeNotify: TypeNotify, msg: string, duration: number, pos: TypePos) =>
    store.dispatch(sendNotify(typeNotify, msg, duration, pos)),
}