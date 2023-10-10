// Possible ways to test and what can we test with Model based property testing

// 1. FileExplore model
// Model is FileExploreApi , Commands are every possible operation from FileExploreApi <Data-XYZ-Tree-FileApi...>
// Example command exec could be: treeApi.setTree, fileApi.toggleItem, dataApi.getItem, dataApi.setItem, fileApi.create
// Will need to make FileExploreTestWrapper, TreeApiWrapper....
// Convenient way to gather list of COMMANDS in one var -> ?
// 1. Introduce DEBUG var, if (DEBUG) commandList.putMySelf
// 2. Manually
// 3. Introduce Commands which will be at top of classes and than manually easily stick them up, merge lists

// Sketch FileExploreApi wrapped

