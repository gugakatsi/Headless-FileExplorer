// Things to test how to test

// More static tests
// 1. Contains valid root api instance
// 2. Contains empty eventLog - empty array
// 3. Contains all crucial funcs: triggerEvent, pushEvent, popEvent, getLastEvent ( Check protos )

// More dynamic
// 1. triggerEvent() throws error if no eventHandler{} provided
// 2. triggerEvent() throws error if eventHandler{} can't find matched key handler
// 3. triggerEvent() matches and calls matched function with right arguments
// 4. triggerEvent() adds event to history
// 5. triggerEvent() lastEvent is not empty string
// 6. triggerEvent() this.tree[] is not undefined or 0 lengthed , <it's valid tree>
// 7. pushEvent() adds event to eventLog[]
// 7.5 pushEvent() throws error if event is not string ? or valid form event
// 8. popEvent() pops event from eventLog[]
// 9. getLastEvent() returns last event
// 10. getLastEvent returns empty string or 'some spec string' when there is no eventLog[] history

// More Integrated
// 1. eventHandler{} has default func for event
// 2. eventHandler{} has custom func for event
// 3. eventHandler{} changes dynamically

// triggerEvent() at glance testing
// throws error if no errorHandler{}
//
// throws error if eventHandler{} can't find matched key handler
//
// throws matches and calls matched event function with right arguments
//
// adds event to history in eventLog[]
//
// lastEvent is not empty string if at least 1 call
//
// this.tree[] is not undefined or 0 lengthed , <it's valid tree>
//
// push, pop, getLastEvent() at glance testing
//
//   pushEvent() adds event to eventLog[]
//
//   pushEvent() throws error if args:event is not string ? or valid form event
//
//   popEvent() pops event from eventLog[]
//
//   getLastEvent() returns last event
//
//   getLastEvent returns empty string or 'some spec string' when there is no eventLog[] history
//
// EventHandler{} at glance testing
//
//   eventHandler{} has default func for event
//
//   eventHandler{} has custom func for event
//
//   eventHandler{} changes dynamically

const {TE_ITEM_TOGGLED, TE_ITEM_DELETED} = require("../../../packages/hefe-node/data/TreeEvents");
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

describe('FEventsApi has valid rootApi instance and at glance valid skeleton', () => {
  test('Checks required props for rootApi instance in FEEventsApi instance', () => {
    const requiredProps = [ 'injectedProps', 'eventsApi', 'fileApi', 'treeApi', 'stateApi' ];
    const requiredInstanceFuncs = [ 'constructor', 'spreadProps' ];

    const rootApiProps = Object.keys(feEventsApi.rootApi);
    const rootApiInstanceFuncs = Object.getOwnPropertyNames(Object.getPrototypeOf(feEventsApi.rootApi));

    expect(rootApiProps).toEqual(expect.arrayContaining(requiredProps));
    expect(rootApiInstanceFuncs).toEqual(expect.arrayContaining(requiredInstanceFuncs));
  });

  test('Has valid skeleton overall at glance', () => {

  });
});

describe('triggerEvent() at glance testing', () => {
  afterEach(() => {
    rootApi.injectedProps['eventHandler'] = new Map(); // Resets , but it doesn't get merged
  })

  test('throws error if no errorHandler{}', () => {
    rootApi.injectedProps['eventHandler'] = undefined;

    expect(() => {
      feEventsApi.triggerEvent(TE_ITEM_TOGGLED, { tree: [] })
    }).toThrow();
  });

  test("throws error if eventHandler{} can't find matched key handler", () => {
    rootApi.injectedProps['eventHandler'].set(TE_ITEM_TOGGLED, undefined);

    expect(() => {
      feEventsApi.triggerEvent(
        {
          eventName: TE_ITEM_TOGGLED
        },
        { tree: [] }
      )
    }).toThrow();
  });

  test('throws matches and calls matched event function with right arguments', () => {
    const mockEventHandlerFn = jest.fn();
    rootApi.injectedProps['eventHandler'].set(TE_ITEM_TOGGLED, {
      default: mockEventHandlerFn,
    });

    feEventsApi.triggerEvent(
      {
        eventName: TE_ITEM_TOGGLED,
      },
      { tree: [] }
    );

    expect(mockEventHandlerFn).toHaveBeenCalledWith(
      {
        eventName: TE_ITEM_TOGGLED
      },
      expect.objectContaining(
        {
          lastEventName: feEventsApi.getLastEvent(),
          tree: rootApi.treeApi.tree,
          activeTree: rootApi.treeApi.activeTree,
        }
      )
    );
  });

  test('adds event to history in eventLog[]', () => {
    const mockEventHandlerFn = jest.fn();
    rootApi.injectedProps['eventHandler'].set(TE_ITEM_TOGGLED, {
      default: mockEventHandlerFn,
    });

    feEventsApi.triggerEvent(
      {
        eventName: TE_ITEM_TOGGLED,
      },
      { tree: [] }
    );

    expect(feEventsApi.getLastEvent()).toEqual(TE_ITEM_TOGGLED);
  });

  // test("this.tree[] is not undefined or 0 lengthed , <it's valid tree>", () => {
  //   //
  // });
});

describe('push, pop, getLastEvent() at glance testing', () => {
  test('pushEvent() adds event to eventLog[]', () => {
    feEventsApi.pushEvent(TE_ITEM_DELETED);
    expect(feEventsApi.getLastEvent()).toEqual(TE_ITEM_DELETED);
    expect(feEventsApi.eventLog.length).toBeGreaterThan(0);
  });

  test('pushEvent() throws error if args:event is not string ? or valid form event', () => {
    expect(() => {
      feEventsApi.pushEvent(1123);
    }).toThrow();
  });

  test('popEvent() pops event from eventLog[]', () => {
    const prevLength = deepClone(feEventsApi.eventLog).length;
    feEventsApi.popEvent();
    expect(feEventsApi.eventLog.length).toBe(Math.max(0, prevLength - 1));
  });

  test("getLastEvent returns empty string or 'some spec string' when there is no eventLog[] history", () => {
    feEventsApi.eventLog = [];
    expect(feEventsApi.getLastEvent()).toBe('EVENTS_EMPTY');
  });
});

// TODO Changes eventHandler during some XYZ flow
// describe('EventHandler{} at glance testing', () => {
//
//   test('eventHandler{} changes dynamically', () => {
//     //
//   });
//
// });
