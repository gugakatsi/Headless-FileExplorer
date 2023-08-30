// @flow

import type {
  event,
  eventData,
  eventLog,
  eventLogs
} from '../types/FEEvents';
import type {RootApiInterface} from "./RootApiInterface";

export interface FEEventsApiInterface {
  rootApi: RootApiInterface;
  eventLog: eventLogs;

  triggerEvent(ev: event, evData: eventData): void;

  pushEvent(event: eventLog): void;

  popEvent(): void;

  getLastEvent(): eventLog;
}
