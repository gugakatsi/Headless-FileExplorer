// Things to test how to test

/*
                More static
*/
// 1. Contains valid rootApi instance
// 2. Contains valid CALLBACKS{} object map ( all callbacks for finish that this )
// 3. Contains all crucial funcs: toggleItem, create, delete, rename, copy, paste ( Check protos )
// 4. All crucial funcs trigger valid EVENT
// 5. Logs warning if no clipboardProvider set

/*
                More dynamic
*/
// 1. toggleItem() throws error if item with ID not found
// 2. toggleItem() finds right command for XYZ type of items
// 3. toggleItem() throws <command not found> error for new unknown type
// 4. toggleItem() updates item <type1, 2> correctly in tree
// 5. toggleItem() triggers event with correct arguments

// 6. create() throws error if not such type of createType
// 7. create() throws no error if valid arguments ( tree point of a view and hash )
// 8. create() creates item at <path>
// 9. create() creates item at <override path>
// 10. create() creates <X> <Zx> type item for createType <X> <Z>
// 11. create() creates with valid <ID> and itemPath[]
// 12. create() sorts parent item if provided
// 13. create() doesn't throw error if there is no parent item
// 14. create() sorts TOP level items
// 15. create() hashmap contains newly created item
// 16. create() triggers valid EVENT with valid arguments

// 17. delete() throws error if no item with such ID
// 18. delete() throws no error if there is valid item with ID
// 19. delete() throws if there is no delete command for <unknown type>
// 20. delete() transitions correctly ( If there is transition history doable )
// 21. delete() updates <x> <z> item with correct state(s)
// 22. delete() deletes item from hashmap
// 23. delete() triggers valid EVENT with valid args

// 24. rename() throws error if no item with such ID
// 25. rename() throws no error if correct arguments
// 26. rename() throws error if no command for unknown type
// 27. rename() transitions correctly with <x> <z> types
// 28. rename() updates item with correct data <x> <z>
// 29. rename() triggers valid EVENT with valid args

// 30. copy() throws error if no clipboardProvider
// 31. copy() throws error if no item with such id
// 32. copy() throws no error if correct arguments
// 33. copy() calls callback with error if item has no payload
// 34. copy() calls callback with correct arguments ( callback is correctly set )
// 35. copy() triggers valid EVENT

// 36. paste() throws error if no clipboardProvider & payload
// 37. paste() no error if - no clipboardProvider but payload yes
// 37. paste() no error if - clipboardProvider but no payload
// 38. paste() throws error if no item with such ID
// 39. paste() if payload -> updates item <x> <z> correctly and calls correct callback with valid args
// 40. paste() if no payload -> correct update and callback

//                  testing top level callbacks ->
// 41. CALLBACKS-RENAME-finishTyping() throws error if no item with such ID
// 42. CALLBACKS-RENAME-finishTyping() throws error if no valid states to <x> <z>
// 43. CALLBACKS-RENAME-finishTyping() throws no error if correct arguments <x> <z>
// 44. CALLBACKS-RENAME-finishTyping() creates with original title if new title is empty ''
// 45. CALLBACKS-RENAME-finishTyping() transitions correctly
// 46. CALLBACKS-RENAME-finishTyping() updates item with correct states for <x> <z>
// 47. CALLBACKS-RENAME-finishTyping() sorts parent item if any
// 48. CALLBACKS-RENAME-finishTyping() calls correct EVENT with args!

//49. CALLBACKS-RENAME-typing()

// 50. CALLBACKS-CREATE.typing()

// 51. CALLBACKS-CREATE.finishTyping() throws error if no item with such ID
// 52. CALLBACKS-CREATE.finishTyping() deletes item and returns if no title provided
// 53. CALLBACKS-CREATE.finishTyping() deletes/returns if title length < X
// 54. CALLBACKS-CREATE.finishTyping() find correct createType for <x> <z>
// 55. CALLBACKS-CREATE.finishTyping() throws error if unknown createType
// 56. CALLBACKS-CREATE.finishTyping() updates item correctly <x> <z>
// 57. CALLBACKS-CREATE.finishTyping() sorts parent or not , sorts top-level if
// 58. CALLBACKS-CREATE.finishTyping() calls correct EVENt with args!


/*
                        More integration tests
*/

// 1. Dynamic feats: state adding
// 2. Dynamic feats: eventHandler funcs
// 3. Tree/Hashmap relationships
// 4. Dynamic feats: createType adding
// 5. Dynamic feats: override create top level callback
