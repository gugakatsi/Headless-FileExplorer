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

## Shortcuts
You are:
* Who looks good file-tree library or tree-library which is heavily customizable
	* [Description and philosphy](#description)
	* [Packages](#packages) (How & Why HEFE is organized into core, plugins, tools)
	* [Why hefe and headless](#why-hefe-and-headless) (Benefits of using headless lib...) 
	* [Usage and examples](#usage-and-examples) (codesanbox demos for various usages in different environments)
	* [Getting started ](#getting-started) (Installation and setup flow to quickly get started or choose DIY way)
	* [TOC](#table-of-content)
* Who looks headless library to built own customized tool on it
	* [Features](#features) (What can HEFE really offer from dev perspective as well from consumer dev perspective?)
	* [Why hefe and headless](#why-hefe-and-headless)
	* [How hefe works](#how-hefe-works) (Quick overview how HEFE works internally with small code snippets)  
	* [Usage and examples](#usage-and-examples) 
	* [TOC](#table-of-content)
* Wonderer 
	* [Description and phisolophy](#description)
	* [Why HEFE and headless](#why-hefe)
	* [TOC](#TOC)

## Description 

HEFE is headless javascript module for building fileexplorer-tree like UI's (Other than fileexplorer tree ui's, we've built navigation, wizards and other tools on top of HEFE, quickly...), It gives you [skeleton](#skeleton) and [operations for working with that skeleton](#skeleton), on top of that you can built anything, starting from file-explore-tree to navigation till who knows... It's NODE and ESM friendly, you can use it in any js environment, it has plugin api, so you can expand it's functionalities with community built plugins ([w3tree accessibility support, drag n drop and more...](#plugin-list)). Everything while keeping small simple API and dumb simple code. 

Currently project has just started, I am trieng to gather small community and any kind of contribution is welcome, HEFE is used by it's documentation's exploring tree and navigation ([Checkout case here](#hefe-doc-website-case)),  there is also built few imporatant/usefull [plugins](#plugins) and [other tools like react-file-explorer-tree](#hefe-tools) on top of hefe, so HEFE is currently checking itself and seeking where it can grow and how, how it can be usefull for community and something new could come out of it. You can checkout more about it at [PROJECT STATUS](#project-status) and [ROADMAP](#roadmap).

Here is my 'philosophy' for this project:
* Good UI has logic separted from itself as much as possible, it's just RENDERER
* Good code = simple dumb code
* Good API = simple dumb api
* Any kind of tests are good 

To conclude:
 * It has pretty small API (1300 LOC) and dumb simple code. 
 * Tested from dev side (unit/property/model-based/e2e) and is in prod at <doc link
 * It's headless lib, basically provides logic to so you can provide your own heavilty costumized UI for any js environment, even game dev.
 * Not limited to build only file-tree like UI components
 * It also has plugin api, they extend its functionality (dragNdrop, w3tree accessiblity)
 * If you're looking for maybe full featured file-tree(with UI...) checkout [this list](#tools) for tools like: react-file-tree - description, domql-file-tree...


## Table Of Content
- [Features](#features)
- [Requirments](#requirments)
- [Getting started](#getting-started)
	- [Install core](#installation)  
	- [Install plugins (optional)](#installation) 
	- [Install community built tool or build your own](#installation) 
	- [What's next](#installation) 
- [Usage and examples](#usage)
    - [web framework file-tree example](#web-example)
    - [navigaiton example](#navigaiton-example)
    - [game-dev little farm example](#gamedev-example)
- [Packages](#packages)
    - [Core packages](#core-packages)
    - [Plugins](#plugins)
    - [Framework spec tools built on top of HEFE](#framework-packages)
- [Why HEFE and headless module?](#why)
- [How HEFE works overview](#how-hefe-works)
- [Frequently asked questions](#faq)
- [API](#API)
- [Roadmap](#roadmap)
- [Project status](#project-status)
- [Contribute](#contribute)
	- [Filling issues](#filling-issues)
	- [Asking questions](#asking-questions)
	- [Sending feedback](#sending-feedback)
	- [Sharing resources](#sharing-resources)
	- [Improving doc](#improving-doc)
	- [Code](#code)
	- [Developer plugin for HEFE](#develoepr-plugin)
	- [Develop tool on top of HEFE](#developer-tool)
- [Send feedback / Share your opinions](#send-feedback)
- [Support and contact](#support)
- [Notes](#notes)

## Features
* Fully tested code unit/property/model-based/e2e
* Simple dumb code and simple dumb api
* Flexible enough to be build tools like: file-explorer-tree, transitioned-web-navigation.
* Vanilla javascript with CJS and EJS support, use in any javascript environment.
* 0 dependencies and still small
* Plugin system (Extend functionality like w3 tree standart  tree accessibility support)
* Good documentation
* 1kb bundle size

## Requirments
Any environment ESM or Node friendly. HEFE comes with ejs, cjs support.

For more info [js environments](#js-envs)

## Getting started 
### Install core package
Install core package first, it's contains core apis of HEFE and all the necesseries helper tools, it gives developer tree mechanism skeleton and it's pure js (esm and node) 

    npm i @hefe/core 


### Install additional plugins (optional)
HEFE has plugin mechanism, so devs can write extra funcitonalities for HEFE, maybe in vanilla js (collecting data for navigation) or platform specific (web w3 accessibility helper...).

Example: If you're going to use it in web ecosystem, you might want W3 accessibility (voice and keyboard support, aria-labels) support, we could install @hefe/w3helper plugin for it, [see about w3 tree](#w3treeInfo)

    npm i @hefe/w3helper


### Install renderer (optional)
Let's say we want to have our explore tree for our doc website, at this stage we could built our own custom renderer in our favorite framework, maybe react, maybe svelte, maybe vanilla js + dom api or we could pick up one from already built tools from community, if you're interseted in build your own tool on top HEFE, checkout next section, for now let's test react-file-explore-tree, which is react explore-tree component, built on top of HEFE:

   `npm i react-hefe-explorer-renderer`
   
Renderer, will stick with skeleton packages with subscription based model and more, [checkout this section](#renderer)
[Codesandbox link](#Codesandbox-React-Link)

### Build your own tool on top of HEFE
You can build your own tool on top of HEFE , maybe renderer, maybe navigation... [see list for inspiration](#built-on-top-of-hefe)

Usually those renderer, navigations and other tools, communicate with HEFE via `subscription model`. Example:
` code snippet example of subscription model in use, maybe with react or simpler`

[Checkout building your tool on top of HEFE guide](#build-on-hefe)

### What's next
[Take a grasp how HEFE works overally](#how-hefe-works)
[Take a look at examples, starting from usages till built tool cases](#examples-and-cases)
[HEFE in game dev?](#phaser-example)

## Packages
HEFE packages are split into 3:
* Core which is **@hefe/core**, where core lib/api is and tools gets built on it
* Plugins which are extensions for **core**, they are named in format of **@hefe/plugin-name**
* Tools which are tools built on top of HEFE mostly built by community, they use @hefe/core and they might use any of @hefe plugins as well, like @hefe/w3-tree-accessibility for web-based tools, it grants w3accessibility to hefe-core.

HEFE packages work in sync, tools get built on top of HEFE, plugins get built to extend HEFE's functionality and therefore tool's funcitonalities as well.

### Core 
|name |  description | status |
|--|--|--|
| @hefe/core | core pure js api + interface | good

### Plugins
|name |  description | status |
|--|--|--|
|@hefe/w3helpers | w3 standart | good 


### Framework specific (built on top of HEFE)

|name |  description | status | preview link |
|--|--|--|--|
| react-tree-explorer | core pure js api + interface | good
|domq-file-explorer | w3 standart | good 
|domql-navigation | nav for domql web | good
|react-native-grid-file-explorer | nav for mobile | good 

## Why HEFE and headless module 
Headless modules like HEFE provide a foundation, or "skeleton", for building verious user interfaces or any other tool (maybe you're using it with node.js). This allows developer from HEFE consumder side (developer who knows only interface of HEFE and not internals etc...):
* Create custom UI components tailored to his specific needs, Whether you're building a file explorer, navigation menu, wizard, or any other complex UI, a HEFE can serve as a versatile starting point.
* You can use it in node environment as well, this makes HEFE suitable for a wide range of projects and development scenarios.
* The presence of a plugin API, as in HEFE, allows developers to expand the module's functionality by creating and integrating community-built plugins and all of these while code n modules being decoupled from each other, being ready for reusability.

For ecosystem overally it brings:
* Less communication barriers, simplifies subjects to talk, discuss to, Because layers are decoupled reasonably.
* Therefore easier to track what certain module needs and how and where to put it.

Overally, HEFE module is:
* Dead simple api and simple, dumb code
* Unit tested, Property tested, Model-based tested and e2e tested - Jest, fast-check, cyphress
* Type checked via flow.js
* Core api is 1300 LOC and 500 LOC is static data like hashmaps and constant for item types and state names


**Shortly it brings following**:
* Easy to use and fast to implement
* Releaves you of the bore in programming your own tree-explore logic
* Better custimzation
* Less bugs 
* More scalability
* More reusability
* More stable environent and happier devs

## How HEFE works

![arch](https://github.com/gugakatsi/Headless-FileExplorer/blob/testing-jest-pt-1/docs/assets/core-sketch-1.png?raw=true)

Presentation data for HEFE is in `FETreeApi`, `tree` array, which contains all the items (folders and files or whatever you call it). 

We have 5 `types of item` in HEFE:
* `STANDART_FILE` - represents for `file` like type of item, which can not have any children (sub-files or sub-folders).
* `STANDART_FOLDER` - represents `folder` like type of item, which can have children (sub-files or sub-folders).
* `INPUT_SLOT` - represents `input` like type of item, which is used to operations like: renaming item or creating new item.
* `CFO_NEW_FILE` - represents `input` like type of item, which's specially created to create `STANDART_FILE` kind of item.
* `CFO_NEW_FOLDER` - represents `input` like type of item, which's specially created to create `STANDART_FOLDER` kind of item.

Each item must have following attributes (see flow-types for it>):
* `type` to represent what kind of item is
* `title` title for that item

If it is `STANDART_FOLDER`, it must have 3rd attribute, `children` as well.

Each item in HEFE can be in many different states, like being idle, about to rename, selected, expanded, each type of item has it's own kind of states, we represent item's state in 2 attributes `fstate` and `cstate`, `fstate` represents file state, `cstate` - component state, here is the list:
* `STANDART_FOLDER`: `cstate`-s could be: `FOLDER_STATE_IDLE`, `FOLDER_STATE_RENAME`, `FOLDER_STATE_DELETED`  `fstate`-s: `FOLDER_C_STATE_IDLE`, `FOLDER_C_STATE_EXPANDED`.

To easily perceive this, let's say you've just loaded `tree` component inside your app, and all of your tree items are collapsed, that means all of those item's fstates are in `FOLDER_STATE_IDLE` state and cstate in `FOLDER_C_STATE_IDLE`, If you clicked one folders, it would `transition` to `FOLDER_C_STATE_EXPANDED`, than if you clicked to rename item, it would transition item's fstate into `FOLDER_STATE_RENAME`, cstate would remain same. For more info checkout link>.

To conclude so far, HEFE relies it's presentation data on `tree` array structure which contains nested items, there is 5 types of tree items, each one has some must-have attributes and some extra data inside it, they have 2 attributes to represent state: fstate and cstate, item's change their cstate and fstate via `transitions`.

Everything in HEFE works around this `tree` and `items` inside it, so from this point of view, HEFE has to handle this things well:
* Handle `tree` operations like: updating item, creating item, deleting item , which could be inside any depth of tree, considering any folder can sub-folders and that sub-folders as well sub-folders etc...
* Assign correct type of data for each item
* Assign correct initial states for each item and transitions to move between states correctly.
* Make each important operation `trackeable`, track each important operation overally .

So HEFE can offer user/developer:
* Ability to have all necessery operations like: create, update, rename, copy/paste. 
* Ability to subscribe events.

Let's explain API simply. We have root instance of API called 'FEExplorerApi', which holds following API instances (all):
* FEDataApi - responsible for assigning correct type of data for each `type` of `tree` item.
* FEStateApi - responsible for assigning correct initial states for each item, transitiong between states, validating states...
* FETreeApi - responsible for `item` storage and management, alongside with all related properties.
* FEEventsApi -Api responsible for creating, managaing, tracking, triggering `events` , actively used by `FEUserOperationApi` and `FETreeApi`
* FEUserOperationsApi - handles top level user operations: create item, toggle item, rename, delete, copy/paste...
* FEPluginsApi - responsible for plugins managament, communcation with HEFE. Plugin could be anything that is not part of the core of HEFE, gets attached later and gives HEFE extra functionality.

Root API initiates following API-s and pass itself in constructors, so each API instance has access to root api and therefore to each other.  Constructor of root FEExploreApi.js:

      constructor(options: initOptions) {
        this.eventsApi = new FEEventsApi(this);
        this.fileApi = new FEFilesApi(this);
        this.treeApi = new FETreeApi(this);
        this.stateApi = new FEStateApi(this);
    
        const {
          initialData: { tree },
          props, // k, v
        } = options;
    
        this.spreadProps(props || {});
        this.treeApi.setTree(tree || []);
      }

It also takes argument `options: initOptions`([see flow type](#options-flow-type)), `options.initialData` can contain initial datas for `FETreeApi` structures, `option.props` can contain `eventHandler` object for subscribing on `HEFE events`,  `clipboardProvider` to succesfully do `copy/paste` operation from FEUserOperationApi. 

Let's focus on `eventHandler: eventHandler`([see flow type](#eventhandler-flow-type)), we pass it as arg, so we can subscribe `HEFE events` from tree events like: `TE_TREE_ITEM_UPDATED` triggered when item's data changes inside `treeApi.tree` or `TE_ITEM_RENAMED`, triggered when `item.title` is about to change (see full list of events here), here is example:

    const feEventHandler = FEUtils.mergeMaps(
        new Map([
          [
            TE_TREE_UPDATED,
            {
              default: (event, eventData) => {
                const { tree, activeTree } = event;
                console.log('Tree', tree, 'activeTree', activeTree);
              }
            }
          ],
          [
            TE_ITEM_COPIED,
            {
              default: () => {
                toast({
                  title: 'Copied',
                  description: "Content <type> copied to your clipboard",
                  status: 'success',
                  duration: 900,
                  isClosable: true,
                })
              },
            }
          ]
        ]),
        FEUtils.MultiKeyMapValue(
          [
            TE_TREE_ITEM_DELETE, // Triggers when item get deleted
            TE_TREE_ITEM_SORT, // Triggers when some item(expandable) gets sorted
            TE_TREE_ITEM_SORT,
            TE_ITEM_PASTED, // Triggers when item gets content pasted via user's clipboard
            TE_ITEM_CREATED, // Triggers when item gets created
            TE_INPUT_CREATED, // Triggers when some kind of INPUT item get created
            TE_ITEM_DELETED, // Triggers when user deleted item
            TE_TREE_ITEM_DELETE, // Triggers when item gets deleted inside tree permnamently (see difference)
            TE_ITEM_TOGGLED, // Triggers when item gets toggled active/inactive/expanded/not-expanded
            TE_ITEM_RENAMED, // Triggers when item gets renamed 
            TE_ITEM_PASTED_WITHOUT_KEYBOARD // Triggers when item gets content pasted directly via impertaive call to API , not via user's clipboard...
          ],
          {
            default: (event, eventData) => {
              const { tree, activeTree } = event;
    
              // Flow types for event and eventData
			  // <link>  
  
              updateStateAndRedrawTree(event, eventData);
            }
          },
        ),
      )

And let's initiate our HEFE instace via root api FETExplorerApi:

    const hefeRootApi = new FETExplorerApi({
    	initialData: {
    		tree: [],
        },
        props: {
    		eventHandler: feEventHandler,
    		clipboardProvider: navigator.clipboard, // web browsers clipboard API instance
       },
    });

We have subscribed `events` of HEFE, on important events, where we think it's crucial to update/refresh UI we update UI and state, we also pass `navigator.clipboard` as `clipboardProvider` in props, so when HEFE's copy/paste operations it rely on it.

Under the hood, passed `eventHandler` gets merged with `FEEXplore.defaultProps.eventHandler` and saved in `FEExplore.injectedProps`, `FEUserOperationApi` and `FETreeApi` do most crucial operations for HEFE(contain crucial functions), they use`FEEventsApi` to trigger proper events on each operation, `FEEventsApi` contains function `triggerEvent(ev: basicEvent | event, evData: eventData): void` which extracts `eventName` from `ev` and tries to find callback for given event inside `rootApi.eventHandler`, if finds one calls it, otherwise throws error. 

      if (!this.rootApi.injectedProps.eventHandler) {
          throw Error('Missing eventHandler prop in ROOT');
        }
    
        if (!this.rootApi.injectedProps.eventHandler.get(eventName)) {
          throw Error('FEEvents Error no such event');
        }
    
        // $FlowIgnore
        this.rootApi.injectedProps.eventHandler.get(eventName).default(
          {
            lastEventName: this.rootApi.eventsApi.getLastEvent(),
            tree: this.rootApi.treeApi.tree,
            activeTree: this.rootApi.treeApi.activeTree,
            ...ev,
          },
          {
            ...evData
          }
        );

For example, `UserOperationApi` `rename(id: treeItemId)` triggers `TE_ITEM_RENAMED` event:

    rename(id: treeItemId) {
        let itemToUpdate = this.rootApi.treeApi.findItem(id);
    
        // FIXME map for such kind of things to be flowy
        let command = itemToUpdate.type === ItemTypes.STANDART_FOLDER ? DirItemCommand.GO_F_RENAME : ItemCommand.GO_F_RENAME;
        itemToUpdate = this.rootApi.stateApi.transition(itemToUpdate, command);
    
        this.rootApi.treeApi.setItem(id, itemToUpdate);
    
        //
        this.rootApi.eventsApi.triggerEvent(
          {
            eventName: TreeRenameEvents.TE_ITEM_RENAMED,
            subEventName: TreeRenameEvents.TE_INPUT_RENAMED, // FIXME
          },
          {
            itemToRename: itemToUpdate,
          }
        )

And at the end , we have DATA layer, which contains all the static constants and mapper for STATE, BASIC DATA, TRANSITION handling: link to data layer>

Basically that's it, Checkout following links to get more sense of it: 
* link to explaining events>
* link to interfaces of each api>
* link to flow types 

## Usage and examples 


## Frequently asked questions

* Which frameowrk hefe uses for rendering ( react, angular ... )? 
   HEFE is pure js skeleton, is not based on any framework, you must stick some renderer through subscribtion based model , [checkout this section](#how-it-works)
* What's required to have simplest renderer for hefe?
  [Tiniest simplest renderer example here](#tiny-renderer)
* Is it only suitable for building file-explorers?
  No, it pretty usefull for building navigations, wizards and maybe duck farm game, [checkout examples and perspecitves view](#perspective-and-examples)
* Is it prod ready? How hardly it has been tested?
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
Currently HEFE is used in [documentation website](#doc-website) for exploring tree and as well for navigation, I've built personally these packages: react-tree-renderer, choo-renderer ([checkout demos here](#roadmap-demos)), Such condition makes HEFE experimental so far.

Goals for HEFE are: 
* Be battle-tested prod ready library
* Be sweden knife for what it's main purpose is ([PURPOSE](#purpose)), while staying simple as possible
* Be perfomance aware, so it could possible to easily build perfomance first libraries 
* Build ecosystem/community around it which builds/maintains HEFE and tools on top of it 

Current doc/design/communication tasks are:
* Improve documentation
* Gather feedback from any channels

Current coding/design tasks are:
* Typescript types (we have flow types)
* TreeExplorer libraries for: Angular, Vue, Svelte, Vanilla DOM
* Navigation libraries for: React, Vanilla DOM
* Drag n drop plugin
* Lazy loading plugin
* Garbage collection plugin 


## Project status

| Project | description | maintanance status | completeness |
|--|--|--|--|
| @hefe/core | core of HEFE | very active | 95% 
| @hefe/w3helper | w3 tree accessibility support | active | 0% 
| @hefe/drugNdrop | dragndrop plugin | inactive | 0%
| @hefe/lazyloading | lazy load plugin | inactive | 0%
| @hefe/garbage-collection | garbage collection plugin | inactive | 0%

To checkout community built tool statuses, [checkout here](#community-built-tools)

Overally: Actively maintained, [Looking for contributers, anyone who can help (contribute to code, doc , give valuable feedback).](#contributing)

Current project is tested, type checked and simple tree version is running inside doc of this library, there is stable versions of React, DOMQL, Choo, 

Project is not yet stable in this ways:
- Very nested trees 
- Dragndrop support
- Lazy loading

I(and hope soon community) try to help any tool/plugin maker, making their lib tested, type checked, more stable, [checkout framework contirbuters section](#contribute)

Checkout roadmap [here](#roadmap)

**Note: Personally me I spend weekends on the project and 1-2 hrs per day, I'd be happy to find someone also interseted where this could project could go and be usefull in any ways.**

## Contribute
First of all thanks for scrolling till this section and maybe even thinking about contribution? 
You can contribute by [asking questions](#asking-questions), [sending any kind of feedback](#send-feedback),  [sharing usefull resources](#share-resources),  [improving documentation](#improve-documentation),  [code, it can be contribution to core, maybe plugin, maybe tool on top of HEFE](#contribute-with-code).

Right now I am trieng to test out library in many different environments for different purposes, spread the word in communities, gather some feedback and most importantly people who will have a bit intereset in project, so somethng good can come out for everyone involving in this small project. [See more info at PROJECT STATUS](#project-status).

### Filling issues
Fill issues in [issue tracker](#issue-tracker), before filling an issue search if it already exists, if not just fill the given template. You can also chat in [discord](#discord-chat) in #issue channel.

### Asking questions
Ask any question you like, Search for [github discussions](#gh-discussions) if similiar issue exists. 
* If you think question is worth [archiving](#question-archiving), start discussion in [github discussion](#gh-discussions) 
* Otherwise hop in [discord](#discord) or email me at [MY EMAIL](#my-email)

### Sending feedback
You can send feedback via:
* [Github discussions](#gh-discussions), **don't forget to pickup tag 'feedback'**
* [Discord](#discord) 
* [Email me](#my-email)

### Sharing resources
You can share feedback via:
* [Github discussions](#gh-discussions), **don't forget to pickup tag 'feedback'**
* [Discord](#discord) 
* [Email me](#my-email)

### Improving documentation
Improve documentation or suggest changes for it (maybe structure is not good etc...), [checkout documentation contribute guideline for more info](#doc-contribute)

### Code 
You can pickup issues from [issue tracker](#issue-tracker), make a new issue, or start discussing in [discord](#discord) and [github discussions](#gh-discussions), maybe you found a bug, you have some new idea, feature, anything...

#### Do a code review and suggest changes
If you've read a code and you have some good feedback about it, analysis, you can suggest changes and gives us feedback at [discord](#discord) or [github discussions](#gh-discussions).

#### Contribute to core of HEFE
[Checkout CORE_CONTRIBUTE_GUIDE](#core-contribute-guide)

#### Develop plugin for HEFE
[Checkout PLUGIN_CONTRIBUTE_GUIDE](#core-contribute-guide)

#### Develop a tool on of HEFE 
[Checkout TOOL_CONTRIBUTE_GUIDE](#core-contribute-guide)



## Support and contact

For issues and questions and must archived discussions: [github issue tracker](https://github.com/gugakatsi/Headless-FileExplorer/issues) and [github disscussions](https://github.com/gugakatsi/Headless-FileExplorer/issues) 

Faster community: [Twitter](https://github.com/gugakatsi/Headless-FileExplorer/issues) [discord](https://github.com/gugakatsi/Headless-FileExplorer/issues)

Checkout discord or [subscribe here](https://github.com/gugakatsi/Headless-FileExplorer/issues) if you want to get involved with project, sometimes we have discussions and weekly calls on specific subjects 

Join community. 
"I dont like this certain feature"
"That'd be better, it's kind of itch"
"Good morning, why you made this like that"

## Notes

### Technical
headless - 

simple dumb code - 

### Documentation
Tool makers - devs who are building tools on top of HEFE.

Must archived discussion - diccussions like making design decision, new feature, important question, any dicussion that is worth archiving to have easily lookup later,  such discussions must be started at [github dicusssions](#github-dicussions).
