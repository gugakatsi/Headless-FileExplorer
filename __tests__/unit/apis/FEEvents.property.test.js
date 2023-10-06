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
