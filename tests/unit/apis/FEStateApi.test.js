// Things to test how to test

/*
                More static
*/
// 1. Contains valid root api instance
// 2. FOLDER_STATES contains all valid transitions
// 3. FOLDER_STATES contains correct initial states
// 4. FOLDER_STATES each transition func is correct
// 5. treeItemMap{} correct k,v -s
// 6. initState and transition valid ( throws no error on valid args ? )

/*
                More dynamic
*/
// 0. initState() throws error if no valid shape item ( for example no item type )
// 1. initState() throws error for unknown type item
// 2. initState() return correct initialState for <x-z>

// 3. transition() throws error if no valid shape
// 4. transition() throws error if no valid states
// 5. transition() throws error if no transition for unknown type
// 6. transition() throws error if no valid command for unknown command
// 7. transition() return correctly transition item for <x-z>

/*
                More integrated
*/
// 1. Dynamic feat: add transition func
// 2. Dynamic feat: add custom state
// 3. Dynamic feat: change initial state
// 4. Dynamic feat: change command props 
