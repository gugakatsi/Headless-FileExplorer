import { deepClone } from "@domql/utils";
import { TE_FILE_TOGGLED, TE_FOLDER_TOGGLED, TE_ITEM_TOGGLED } from "../data/TreeEvents";
import { STANDART_FOLDER } from "../data/TreeItemOptions";

export default class FEEventsApi {
  eventLog = [];

  constructor(rootApi) {
    this.rootApi = rootApi;
  }

  triggerEvent(event, eventData) {
    const { eventName } = event;

    if (!this.rootApi.eventHandler[eventName]) {
      console.log('UNCH ', eventName);
    }

    this.rootApi.eventHandler[eventName].default(
      {
        lastEventName: this.rootApi.eventsApi.getLastEvent(),
        tree: this.rootApi.treeApi.fileTree,
        activeFileTree: this.rootApi.treeApi.activeFileTree,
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

  pushEvent(event) {
    this.eventLog.push(event);
  }

  popEvent() {
    this.eventLog.pop();
  }

  getLastEvent() {
    const log = deepClone(this.eventLog);
    return log[log.length - 1];
  }

}
