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
