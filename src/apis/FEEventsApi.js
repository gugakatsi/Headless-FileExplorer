import { deepClone } from "@domql/utils";

import type {eventLogs, eventLog} from "../types/FEEvents";

export default class FEEventsApi {
  eventLog: eventLogs = [];

  constructor(rootApi) {
    this.rootApi = rootApi;
  }

  triggerEvent(event: event, eventData: eventData) {
    const { eventName } = event;

    if (!this.rootApi.eventHandler[eventName]) {
      throw Error('FEEvents Error no such event ' + eventName)
    }

    this.rootApi.eventHandler[eventName].default(
      {
        lastEventName: this.rootApi.eventsApi.getLastEvent(),
        tree: this.rootApi.treeApi.tree,
        activeFileTree: this.rootApi.treeApi.activeTree,
        ...event,
      },
      {
        ...eventData
      }
    );

    this.pushEvent(
      eventName || 'TE_UNREC_EVENT'
    );
  }

  pushEvent(event: event) { // pushEventInHistoryStack
    this.eventLog.push(event);
  }

  popEvent() {
    this.eventLog.pop();
  }

  getLastEvent(): eventLog {
    const log = deepClone(this.eventLog);
    return log[log.length - 1];
  }

}
