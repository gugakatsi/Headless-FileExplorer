// 1. rootApi {}
// 2. eventLogs []
// 3. triggerEvent (ev: basicEvent, evData: eventData)
// 4. pushEvent (event: eventLog)
// 5. popEvent()
// 6. getLastEvent()
// 7. INJECTED: eventHandler & injectedProps

// 1. None
// 2. FC arb generate eventLog
// 3. args - 1) FC generate array of basicEvents(s) 2) FC generate array of evData ( objects ,numbers, strings, booleans ) eventHandler{} - FC generate diff kind of versions of eventHandler
// 4. args 1) FC generate different version of eventLog ( which is form list of events, TREE_XyZ etc )
// 5. test in integrated/flow

// FC Task: arbs: eventLog, basicEvent, evData, !eventHandler

// Integration
// 1. While injected different kind of eventHandler, maybe changing dynamically -> if it's gonna break flow
// *. Make guidance about flow testing

// Bombs triggerEvents args
//   bombs triggerEvents with Array<BasicEvents> Any<evData> eventHandler
//
// Bombs push, pop, getLastEvent
//   bombs args in flow up/down
const { test, fc } = require('@fast-check/jest');
const { randomTreeEvent } = require("../__arbitraries__/Tree");
const {deepClone} = require("@domql/utils");
const FEEventsApi = require("../../../packages/hefe-node/apis/FEEventsApi").default;
const FEExploreApi = require("../../../packages/hefe-node/apis/FileExploreApi").default;

const rootApi = new FEExploreApi({
  initialData: {},
  props: {
    eventHandler: new Map(),
  }
});
const feEventsApi = new FEEventsApi(rootApi);

describe('Bombs triggerEvents args', () => {
  test.prop(
    [
      fc.record({
        eventName: randomTreeEvent(),
      }),
      fc.object(),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'bombs triggerEvents with Array<BasicEvents> Any<evData> eventHandler',
    (randomTreeEvent, randomEventDataObj) => {
      const triggerEvent = () => {
        feEventsApi.triggerEvent(randomTreeEvent, randomEventDataObj);
      };

      if (feEventsApi.rootApi.injectedProps.eventHandler.get(randomTreeEvent.eventName)) {

        const mockEventFn = jest.fn();
        feEventsApi.rootApi.injectedProps.eventHandler.set(randomTreeEvent.eventName, {
          default: mockEventFn,
        });

        triggerEvent();

        expect(mockEventFn).toBeCalled();

      } else {

        expect(() => {
          feEventsApi.triggerEvent(randomTreeEvent, randomEventDataObj);
        }).toThrow();

      }
    }
  )
});

describe('Bombs push, pop, getLastEvent', () => {

  test.prop(
    [
      randomTreeEvent(),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )
  (
    'bombs args in flow up/down',
    (randomEventName) => {
      feEventsApi.pushEvent(randomEventName);
      expect(feEventsApi.getLastEvent()).toEqual(randomEventName);
    }
  )

  test.prop(
    [
      randomTreeEvent(),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )
  (
    'bombs args in flow up/down',
    (randomEventName) => {
      feEventsApi.pushEvent(randomEventName);
      const prevLength = deepClone(feEventsApi.eventLog).length;

      feEventsApi.popEvent();

      expect(feEventsApi.eventLog.length).toEqual(Math.max(0, prevLength - 1));
    }
  )

});

