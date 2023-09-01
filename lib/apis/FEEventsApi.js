import { deepClone } from "@domql/utils";
export default class FEEventsApi {
  eventLog = [];
  constructor(rootApi) {
    this.rootApi = rootApi;
  }
  triggerEvent(ev, evData) {
    const {
      eventName
    } = ev;
    if (!this.rootApi.injectedProps.eventHandler) {
      throw Error('Missing eventHandler prop in ROOT');
    }
    if (!this.rootApi.injectedProps.eventHandler.get(eventName)) {
      throw Error('FEEvents Error no such event'); // FIXME maybe console.error ?
    }

    // $FlowIgnore
    this.rootApi.injectedProps.eventHandler.get(eventName).default({
      lastEventName: this.rootApi.eventsApi.getLastEvent(),
      tree: this.rootApi.treeApi.tree,
      activeTree: this.rootApi.treeApi.activeTree,
      ...ev
    }, {
      ...evData
    });
    this.pushEvent(eventName || 'TE_UNREC_EVENT');
  }
  pushEvent(event) {
    // pushEventInHistoryStack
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