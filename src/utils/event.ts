import { EventEmitter } from 'events';

class AppEventEmitter extends EventEmitter {}

const appEventEmitter = new AppEventEmitter();

export const emitEvent = (eventName: string, data: any) => {
  appEventEmitter.emit(eventName, data);
};

export const listenEvent = (eventName: string, callback: (data: any) => void) => {
  appEventEmitter.on(eventName, callback);
};

export const removeEventListener = (eventName: string, callback: (data: any) => void) => {
  appEventEmitter.off(eventName, callback);
};