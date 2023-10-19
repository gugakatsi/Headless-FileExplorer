# Headless file-explorer 
![Static Badge](https://img.shields.io/badge/test-unit%20tested-blue)
![Static Badge](https://img.shields.io/badge/test-property%20tested-blue)
![Static Badge](https://img.shields.io/badge/test-monkey%20tested-blue)
![Static Badge](https://img.shields.io/badge/Type%20checking-Flow-blue)
![Static Badge](https://img.shields.io/badge/node-friendly-blue)
![Static Badge](https://img.shields.io/badge/esm-friendly-blue)
![Static Badge](https://img.shields.io/badge/test-React-blue)
![Static Badge](https://img.shields.io/badge/test-DOMQL-blue)
![Static Badge](https://img.shields.io/badge/test-Angular-blue)


Headless explorer module, Dependless and simple. It is handy for building or picking already implemented TreeView with XYZ functionalities or navigation….

## Table Of Content

- [Requirments](#requirments)
- [Packages](#packages)
	- [Installation](#installation) 
    - [Core packages](#core-packages)
    - [Framework spec, built on top hefe](#framework-packages)
- [Why HEFE ?](#why)
    - [headless](#headless)
    - [core](#core)
    - [interface](#interface)
- [Usage and examples](#usage)
    - [web framework example](#web-example)
    - [game-dev example](#gamedev-example)
- [Support and contact](#support)
    - [issues](#issues)
    - [contributing](#contribute)

## Features
* Pure js, isolated from any kind of ui
* Ejs, Cjs support, hop in any js environment!
* Tree operations like: copy/paste, create, payload, sort...
* W3 tree pattern support
* Small api
* Size: 1kb

## Requirments
Any environment ESM or Node friendly. HEFE comes with ejs, cjs support.

For more info [js environments](#js-envs)

## Packages

### Installation
Install core package first, it's core skeleton of exploring-tree just in pure js

    npm i @hefe/core 

If you're going to use it in web ecosystem, you might want W3 accessibility ( voice and keyboard support, aria-labels ) support, this packages is another skeleton but for w3support, pure isomoprhic js as well

    npm i @hefe/w3helper

Now you have to choose existing renderer lib built by community or build your own, for example, for react , we recommend:

    npm i react-hefe-explorer-renderer
Renderer, will stick with skeleton packages with subscription based model and more, [checkout this section](#renderer)

[Check all framework speficic package list below](#Framework-specific). If you choose to built your own custom renderer, you have to use subscription based model or 2nd model , [checkout this section](#custom-renderer) for more...


### Core packages
|name |  description | status |
|--|--|--|
| @hefe/core | core pure js api + interface | good
|@hefe/w3helpers | w3 standart | good 

### Framework specific ( built on top of HEFE )

|name |  description | status | preview link |
|--|--|--|--|
| react-tree-explorer | core pure js api + interface | good
|domq-file-explorer | w3 standart | good 
|domql-navigation | nav for domql web | good
|react-native-grid-file-explorer | nav for mobile | good 

## Why HEFE 
HEFE  is written in pure javascript and can be used on the web (esm) or on node (cjs) ecosystems, From top level it has simple architecture: core - where core lib is, interface - where all communication interfaces are, this is the point where you can attach any js and suite your case.

Sticking ui with logic ( bussiness and otherwise ) results in: less predictable/less understandable module, chaos, overally hard to maintain and most important to scale it, test it.

HEFE being isolated package, gives us opportunity to test it well, scale and maintain it overally well.

From user/developer perspective, HEFE is pluginable, tested, scalable solution which can be used in multiple areas, alongside it's code is dead simple and pretty short.

![arch](https://github.com/gugakatsi/Headless-FileExplorer/blob/testing-jest-pt-1/docs/assets/core-sketch-1.png?raw=true)

### core
-   UserOperationApi - for handling top level operations like toggle item, rename, create new, uses all other apis under the hood, ( more info at <link>)
    
-   TreeApi - HEFE uses tree[] structure, and marks all data with id and itemPath, for working with tree, this api used , like finding item, updating it ( <link> )
    
-   EventsApi - For tracking events inside core, is attached to Interface , is responsible for collecting events occured in core and handling it with interface
    
-   StateApi - HEFE uses 2 states for each item in tree, cstate and fstate, cstate for component state tracking ( like expanded or not ) , fstate for operation based states ( renaming, deleted ), this api handles state, transitioning betweens differents states, giving initial states for each item in tree, validating
    
-   DataApi - each item needs basic data, each type of item has its own kind of required data, data api handles storage for it, assigning correct data for each type of item
    
-   FileExploreApi - parents all the apis listed and connect with interface ( clipborad provider ? )

### interface
-   EventHandler { … list of events } - you can use event based handler, once you provide how you handle key tree events and you might want to build you rendered or whatever it is , on top if
    
-   hasChanges ( changesToReactOn, onChange(changes) => {} ) without subscription react just once a while, maybe inside your update() loop of your game framework

## Usage and examples 

## Support and contact

For issues and questions and must archived discussions: [github issue tracker](https://github.com/gugakatsi/Headless-FileExplorer/issues) and [github disscussions](https://github.com/gugakatsi/Headless-FileExplorer/issues) 

Faster community: [Twitter](https://github.com/gugakatsi/Headless-FileExplorer/issues) [discord](https://github.com/gugakatsi/Headless-FileExplorer/issues)

Checkout discord or [subscribe here](https://github.com/gugakatsi/Headless-FileExplorer/issues) if you want to get involved with project, sometimes we have discussions and weekly calls on specific subjects 

## Project status

Overally: Actively maintained, [Looking for contributers, anyone who can help ( contribute to code, doc , give valuable feedback ).](#contributing)

Current project is tested, type checked and simple tree version is running inside doc of this library, there is stable versions of React, DOMQL, Choo, 

Project is not yet stable in this ways:
- Very nested trees 
- Dragndrop support
- Lazy loading

I try to help any renderer maker, making their lib tested, type checked, more stable, [checkout framework contirbuters section](#contribute)

Checkout roadmap [here](#roadmap)

Note: Personally me I spend weekends on the project and 1-2 hrs per day, I'd be happy to find someone also interseted where this could project could go and be usefull in any ways.

## Frequently asked questions

* Which frameowrk hefe uses for rendering ( react, angular ... ) ? 
   HEFE is pure js skeleton, is not based on any framework, you must stick some renderer through subscribtion based model , [checkout this section](#how-it-works)
* What's required to have simplest renderer for hefe ?
  [Tiniest simplest renderer example here](#tiny-renderer)
* Is it only suitable for building file-explorers ?
  No, it pretty usefull for building navigations, wizards and maybe duck farm game, [checkout examples and perspecitves view](#perspective-and-examples)
* Is it prod ready ? How hardly it has been tested ?
It's been unit, property, e2e, model based tested technically, from production side , it's been working inside documentation of this lib. Aim to integrate in prod apps users would use everyday, [Checkout this section](#please-use-this)

## API
This section provides info about HEFE's apis functions and properties, If you're looking for how HEFE works overally and technical philosophy behind it, checkout [Why HEFE section](#why-hefe)

**FileExploreApi** 
Root api, which initiates all other HEFE api's and binds with each other, spreads user given properties.

#### `constructor(options: initOptions)`
`options` can contain follow props:
* `options.initialData`: Object `{}` containing: initial data for HEFE data structures, currently only supported prop is * `tree`, see [data structures in HEFE for more info](#data-structures-hefe)
* `options.props`:  Object `{}`  containing: `eventHandler` object `{}` for binding with HEFE subscription based model, `clipboardProvider` for handling copy/paste file operations. By default `eventHandler` is Object containing all event prop funcs with logs, `clipboardProvider` is `null`.

See [types for FEExploreApi.js](#FEExploreTypes), [FEExploreApi.js containing comments](#FEExploreApi.js)

Code snippets:
* Init FileExploreApi with sample `eventHandler` and `clipboardProvider` on web
`  const feApi = useState(new FileExploreApi(
    {
      initialData: {
        tree: feTree,
      },
      props: {
        clipboardProvider: navigator.clipboard,
        eventHandler: feEventHandler,
      }
    }
  ))`

**UserOperationApi**
Handles top level user operations: 
* Toggling item ( open, close )
* Create new item ( folder, file ) 
* Delete item, copy/paste content 
* Rename item

#### `contstructor(rootApi: RootApiInterface)`
`rootApi` - api binding all HEFE apis together, so UserOperationApi can handle operations succesfully via using any of the  HEFE apis, especially `treeApi`. see more info here, [how HEFE works](#how-hefe-works)

#### Contains following functions at top level:
* `toggleItem(id: treeItemId, options?: toggleItemOptions): void` 
* `create(createType: ItemTypes, id: treeItemId, opts?: createItemOptions = {})`
* `delete(id: treeItemId): void`
* `rename(id: treeItemId)`
* `copy(id: treeItemId): void`
* `paste(id: treeItemId, payload: pasteItemPayload, options?: pasteItemOptions): void`

#### Contains object called `CALLBACKS`, containg post operation callbacks:
* `CALLBACKS['RENAME'].finishTyping(item: basicTreeItem): void` 
* `CALLBACKS['CREATE'].finishTyping(item: basicTreeItem): void`

See [types for UserOperationsApi](#UserOperationApiTypes), [interfaces for apis](#api-interfaces-flow), [UserOperationApi.js with good comments](#userOperationApi.js)

**FEDataApi**
Api responsible for assigning correct type of data for each `type` of `tree` item.

#### `constructor(rootApi: RootApiInterface)`
`rootApi` - api binding all HEFE apis together, currently dataApi has no usage of rootApi, see more info here, [how HEFE works](#how-hefe-works)

#### Contains following static constants , basic `data` for each type of `tree` `item`
* `INPUT_SLOT_DATA`
* `NEW_FILE_DATA`
* `NEW_FOLDER_DATA`
* `STANDART_FOLDER_DATA`
* `STANDART_FILE_DATA`

#### `typeMap` Map object, mapping `tree` `item type` to it's matched basic data
`static typeMap: treeItemTypeDataMap = new Map<treeItemType, treeItemBasicData>`

`[
    [
      ItemTypes.INPUT_SLOT,
      FEDataApi.INPUT_SLOT_DATA,
    ],
    [
      ItemTypes.CFO_NEW_FILE,
      FEDataApi.NEW_FILE_DATA,
    ],
    [
      ItemTypes.CFO_NEW_FOLDER,
      FEDataApi.NEW_FOLDER_DATA
    ],
    [
      ItemTypes.STANDART_FOLDER,
      FEDataApi.STANDART_FOLDER_DATA,
    ],
    [
      ItemTypes.STANDART_FILE,
      FEDataApi.STANDART_FILE_DATA
    ]
  ]`

#### Follow functions for handling data operations
`static getDataForItem(type: treeItemType, prefilledData: Object): treeItemBasicFilledData` 
Matches basicData with `type` , merges it with `prefilleData` if provided and returns it. If `type` is non-existing than throws error.
* `type` tree item type, check [about tree item types](#link)
*  `prefilledData` - any already containtng data for item,  at the end it will merged with matched basic data and returned

See [dataApi flow types](#data-api-flow-types), [dataApi interface](#data-api-interface), [dataApi.js](#dataApi.js)

**FEStateApi**
Api responsible for assigning correct initial states for each item, transitiong between states, validating states...

HEFE uses 2 states for each item in tree, cstate and fstate, cstate for component state tracking ( like expanded or not ) , fstate for operation based states ( renaming, deleted ), this api handles state, transitioning betweens differents states, giving initial states for each item in tree, validating

#### `constructor(rootApi: RootApiInterface)`
`rootApi` - api binding all HEFE apis together, currently stateApi has no usage of rootApi, see more info here, [how HEFE works](#how-hefe-works)

#### Contains following static constants, for working with  states with each `type` of `tree` `item` 
* `static FOLDER_STATES: itemStateMachine`
* `static FILE_STATES: itemStateMachine`
* `static INPUT_STATES: itemStateMachine`

Each one has following structure `{ commands: Map([]), initialState: { fstate, cstate } }`  ( see [itemStateMachine type](#state-api-types-itemStateMachine-link) )

* `itemStateMachine.commands` - simple functions matched with `command` keys, taking `basicTreeItem` as argument and returning same `item` with `transitioned states`.

example, let's transition `folder item` to `rename state`,  `command` for transitioning `folder` into `rename state` is `GO_F_RENAME`, so we would:
`const transitionToRenameState = FEStateApi.FOLDER_STATES['commands']['GO_F_RENAME']`
  
* `itemStateMachine.initialState` - contains initial states for item, example usage [in creating item operation](#here)

#### Contains map[], matching `tree item types` with it's `itemStateMachine`
`  static treeItemMap: treeItemStateMap = new Map([
    [
      ItemTypes.INPUT_SLOT,
      FEStateApi.INPUT_STATES
    ],
    [
      ItemTypes.STANDART_FOLDER,
      FEStateApi.FOLDER_STATES
    ],
    [
      ItemTypes.STANDART_FILE,
      FEStateApi.FILE_STATES
    ],
    [
      ItemTypes.CFO_NEW_FILE,
      FEStateApi.INPUT_STATES
    ],
    [
      ItemTypes.CFO_NEW_FOLDER,
      FEStateApi.INPUT_STATES
    ],
  ]);`

#### Contains following `functions()` for working with `states` and `transitions`
`initState(item: treeItemSkeleton): itemInitialStates` 
returns initial states for matched `tree item type`, if none found in`treeItemMap` throws `error`
* `item: treeItemSkeleton` - `basic tree item skeleton`, at least containing `tree item type` field. See [tree flow types - treeItemSkeleton ](#tree-flow-types).

`transition(item: basicTreeItem, command: TreeItemCommand): basicTreeItem` 
* `item: basicTreeItem` - `tree basic item` containing `type` and `title` fields. see [tree flow types - basicTreeItem](#tree-flow-types)
* `command: TreeItemCommand` - `command` string for transitioning states, getting matched inside `treeItemMap[itemType].commands`, [see full command list here](#state-command-list)

See [stateApi types](#state-api-types), [stateApi interface](#state-api-interface), [stateApi.js](#stateApi.js)


**FETreeApi**
Api responsible for `item` storage and management, alongside with all related properties.

For `item` storage HEFE uses `tree` structure ([see tree flow type and comment](#tree-flow-type)) , `tree` gets synced with `treeIdMap hash map` ( [see flow type](#treeIdMap-flow-type)) for fast operations (find, update, delete).

HEFE keeps active `items` inside `activeTree hashMap`, `item` is active if it's in `active toggle state`.

HEFE uses `activeIndexTree` which is in sync with `activeTree` for keeping sorted indexes for active tree items.

#### `constructor(rootApi: RootApiInterface)`
`rootApi` - api binding all HEFE apis together, currently treeApi uses rootApi to get access to `eventsApi` to trigger proper `events` during each `operation`, see more info here, [how HEFE works](#how-hefe-works)

#### Contains following data structures 
* `tree: tree = []` - Main storage , on which HEFE depends on, all `tree items` are here , [see tree overview section](#tree-overview)
* `treeIdMap: treeIdMap = {}` - Hashmap, gets syneced with tree, so operations like: updating, deleting, finding item are fast
* `activeTree: activeTree = new Map([])` - 
* `activeIndexTree: activeIndexTree = new Map([])` - 

#### Contains following functions to work with `tree` and other related data structs
`setTree(tree: tree)`
* Takes `tree` as argument, iterates it through `withItemPaths(...)` to update each tree item's `itemPath` ( `id-s are already set`) 
* Updates `treeIdMap` to be in sync with, via `this.updateTreeIdMap()`
* Triggers `TE_TREE_UPDATED` `event` with following eventData: `{ tree, activeFileTree: this.activeTree }`

`updateTreeIdMap(tree: tree = this.tree)`
Recursively iterates through given `tree` and updates `this.treeIdMap[ item.id ] = item`

`insertTreeIdMap(item: basicTreeItem)`
Inserts item inside `treeIdMap` hashmap, `this.treeIdMap[item.id] = item`

`removeTreeIdMap(item: basicTreeItem)`
Removes item from `treeIdMap`

`updateActiveTree()`
Updates `this.activeTree` , `item` is considered `active` if it is in `active toggled state`
* First it updates `activeTree` via `collectActiveItems(...) func`
* Then it sorts `activeTree[]` via internal closure `sortActiveItems(itemType: ActiveTreeComponents) => sorts category => returns it`

`collectActiveItems(tree: tree): activeTree`
Recursively iterates given `tree`, collects seperately `activeItems` and `activeDirItems` , item is considered `active` if it is in `active toggled state`, returns Map containing `activeItems` and `activeDirItems`

`updateActiveIndexTreeItem(item: basicTreeItem, type: ActiveTreeComponents, isActive: boolean): void`
Updates `globalActiveIndex` of active item or deletes it from `this.activeIndexTree`, [see why activeTreeItems for more info](#why-activeTreeitems)

`findItem(id: treeItemId): basicTreeItem`
Returns item find by id inside treeIdMap, `this.treeIdMap[id]`, if item doesn't exist returns `error object`

`findItemByPath(path: treeItemPath): basicTreeItem`
Returns item found by `itemPath` inside `this.tree`, if item doesn't exist returns `error object`

`setItem(id: treeItemId, item: basicTreeItem)`
* Updates item inside `this.treeIdMap` via `id`, therefore updates inside `this.tree`, [see why/how `tree` and `treeIdMap` are in sync](#tree-id-sync)
* Triggers `TE_TREE_ITEM_SET` via `this.rootApi.eventsApi`

`createItem(itemPath: treeItemPath, item: basicTreeItem | treeItemSkeleton)`
* Creates item inside given `itemPath` in `this.tree`, [what is itemPath?](#itemPath)
* Triggers `TE_TREE_ITEM_SET` via `this.rootApi.eventsApi`

`deleteItem(id: treeItemId)`
* First it deletes `item` from `treeIdMap` via `id`
* Then it deletes `item` from `tree` via `itemPath`
* Finally it triggers `TE_TREE_ITEM_DELETE` via `this.rootApi.eventsApi`

`sortItem(id: treeItemId)`
Sorts items of `expandable item` by `.title`
* Sorts `item` found by `id` if it's `expandable item` otherwise it sorts it's `parent`
* Triggers `TE_TREE_ITEM_SORT` via `this.rootApi.eventsApi`

**FEEventsApi** 
Api responsible for creating, managaing, tracking, triggering `events` , actively used by `FEUserOperationApi` and `FETreeApi`

Events api responsibility is to track important events in lifecycle of HEFE and to allow `subscribers` to react on them. 

#### `constructor(rootApi: RootApiInterface)`
* `rootApi` - api binding all HEFE apis together, mainly `FEEventsApi` uses rootApi to get access to `eventHandler` object inside `rootApi.injectedProps` , see more info here, [how HEFE works](#how-hefe-works)

#### Contains following data structures
`eventLog: eventLogs = []` - Storage for event trigger history.  Example could be: `[ TREE_EVENT_ITEM_RENAME, TREE_UPDATE]`

#### Contains following `functions()` to work with `events`
`triggerEvent(ev: basicEvent | event, evData: eventData): void` 
Triggers appropriate `event callbacks` according to `ev.eventName` via `this.rootApi.injectedProps.eventHandler`, if there is missing `eventHandler` or no callback exists for given `eventName` throws `event error`

* `ev: basicEvent | event` - `event` object containg at least `eventName` or full fielded `event` object, [see flow types for it](#event-flow-type)
* `evData: eventData` - `object {}` containg extra data to pass with `event callback`. [see flow type for it](#event-flow-type)

`pushEvent(event: eventLog)`
Pushes new event name `string`, into `this.eventLog`
* event: eventLog - `string` containing `event name`, [flow type](#eventLog-flow-type)

`popEvent()`
Removes last `event` from `this.eventLog`

`getLastEvent(): TreeEvent`
Returns last `event` from `this.eventLog`

**FEPluginsApi**
Api responsible for plugins managament, communcation with HEFE. Plugin could be anything that is not part of the core of HEFE, gets attached later and gives HEFE extra functionality.

**FEUtils**
Toolbox for working with `tree` like structures and with `js objects`.
#### Contains following helper `funcs()`
`getRandomIntBetween = (min, max)`
Returns random integer between `min` and `max`

`MultiKeyValue = (keys, value)`
Returns `object`,  containg each `key` from `keys` with value of `value`
* `keys` - `array` of `strings`
* `value` - any javascript value, that can be set in `js object`

`MultiKeyMapValue = (keys, value)` 
Returns `js map[]`,  containg each `key` from `keys` with value of `value`
* `keys` - `array` of `strings`
* `value` - any javascript value, that can be set in `js object`

`mergeMaps = (map1, map2)`
Merges 2 maps and returns it

`mergeObjects = (obj1, obj2)`
Deep merges 2 objects and returns it

`deleteItemByPath = (path, obj)`
Finds item inside `obj` by `path` and deletes it.
* `path` - `array` of `strings`,  path to certain `object` inside `obj`,  for example: `obj = { names: [{ location: 'farfarfar away', age: 99 } ] }` `path = [ 'names', '0', 'age' ]` , would delete `obj.names[0].age` field.
* `obj` - any `js object`

`findItemByPath = (path, obj)`
Finds item inside `obj` by `path` and returns it
* `path` - `array` of `strings`,  path to certain `object` inside `obj`,  for example: `obj = { names: [{ location: 'farfarfar away', age: 99 } ] }` `path = [ 'names', '0', 'age' ]` , would return `obj.names[0].age` field.
* `obj` - any `js object`

`setItemByPath = (path, value, obj)`
Updates or creates item inside `obj` by `path` 
* `path` - `array` of `strings`,  path to certain `object` inside `obj`,  for example: `obj = { names: [{ location: 'farfarfar away' } ] }` `path = [ 'names', '0', 'age' ]` , would create `age` field inside `obj.names[0]`.
* `obj` - any `js object`
* `value` - any `js object value`

**DATA** 
Layer which contains all static data used inside HEFE and it's apis.

#### `CreateFileOptions` 
Exports `item types` for `creating new items inside tree` and `object` containing `presentation options` when creating new item.

#### `EditFileOptions`
Exports `item types` for `editing items inside tree` and `object` containing `presentation options` when editing item.

#### `TreeEvents`
Exports all possible `tree events`, event names, constants and `array` which contains all tree events. [See tree events](#tree-events)

#### `TreeItemOptions`
Exports all possible `tree item types` and `tree item modes`. [See tree item options](#tree-item-options)

#### `TreeItemStateCommands`
Exports all possible `tree item states` for all tree item types and `arrays` containing `state commands` for each item type, Checker `functions()` for checking if certain `string` is valid for being `command` for given `command type`.

`export const STATE_COMMAND_TYPE_FILE = 'F';
export const STATE_COMMAND_TYPE_COMPONENT = 'C';
export const STATE_COMMAND_TYPE_FC = 'FC';`


#### `TreeStateOptions`
* Exports all possible `tree item states`, `arrays` for each `tree item type` containing possible states.
* Exports `state types`
* Exports `object` mapping `tree item types` to `object` mapping `state types` to possible state options.

#### `WithItemPaths`
Exports `functions()` to work with generating unique id-s and wrapping `tree`-s with `ids` and `itemPaths`

`generateId = (): treeItemId`
Returns unique `id` string. [see how](#id-uniq-gen)

`withItemPaths = (treeData: tree, path: treeItemPath = [], opts: itemPathGeneratorOptions = {}): tree`
Recursively iterates `tree` , assigning unique `id` and `itemPath` for each item, returns `identifiable tree`.
* `treeData: tree` - `tree` as main storage of HEFE, which will be transformed into `identfiable tree`, [see what is identfiable tree](#wrapping-tree-with-ids)
* `path: treeItemPath = []` - initial `itemPath`, function uses this arg because of `recursion`
* `opts: itemPathGeneratorOptions = {}` - options to consider while transforming `tree`, can contain `generateIds: boolean` to enable/disable id generation for each item in tree, `generatePaths: itemPath` to enable/disable itemPath generation for each tree item. 

## Roadmap

## Contribute

