// @flow
import { deepClone } from "@domql/utils";

import type {event, eventData, eventLogs, eventLog, TreeEvent, basicEvent} from "../types/FEEvents";
import type {RootApiInterface} from "../interfaces/RootApiInterface";

export default class FEEventsApi {
  rootApi: RootApiInterface;
  eventLog: eventLogs = [];

  constructor(rootApi: RootApiInterface) {
    this.rootApi = rootApi;
  }

  triggerEvent(ev: basicEvent | event, evData: eventData): void {
    const { eventName } = ev;

    if (!this.rootApi.injectedProps.eventHandler) {
      throw Error('Missing eventHandler prop in ROOT');
    }

    if (!this.rootApi.injectedProps.eventHandler.get(eventName)) {
      throw Error('FEEvents Error no such event'); // FIXME maybe console.error ?
    }

    // $FlowIgnore
    this.rootApi.injectedProps.eventHandler.get(eventName).default(
      {
        lastEventName: this.rootApi.eventsApi.getLastEvent(),
        tree: this.rootApi.treeApi.tree,
        activeTree: this.rootApi.treeApi.activeTree,
        ...ev,
      },
      {
        ...evData
      }
    );

    this.pushEvent(
      eventName || 'TE_UNREC_EVENT'
    );
  }

  pushEvent(event: eventLog) { // pushEventInHistoryStack
    this.eventLog.push(event);
  }

  popEvent() {
    this.eventLog.pop();
  }

  getLastEvent(): TreeEvent {
    const log = deepClone(this.eventLog);
    return log[log.length - 1];
  }

}
