import { v4 as uuidv4 } from 'uuid';

export type TypeNotify = 'info' | 'warning' | 'err' | 'success';
export type TypePos = 'bottom' | 'top' | 'left' | 'right';

export const sendNotify = (
  typeNotify: TypeNotify,
  msg: string,
  duration: number = 5000,
  pos: TypePos = 'bottom'
) => {
  return {
    type: 'SEND_NOTIFY' as const,
    id: uuidv4(),
    typeNotify,
    msg,
    duration,
    pos
  };
};

export const removeNotify = (id: string) => ({
  type: 'REMOVE_NOTIFY' as const,
  id
})