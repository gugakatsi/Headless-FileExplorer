# Headless file-explorer 
[ Code coverage ] [ Very tested ] [ Frameworks also tested ]
[ Battle tested by XYZ ]  !!!!! How can we achieve this !!!!!

Headless explorer module, Dependless and simple. It is handy for building or picking already implemented TreeView with XYZ functionalities or navigation….

## Table Of Content

- [Packages](#packages)
    - [core packages](#core-packages)
    - [framework spec, built on top hefe](#framework-packages)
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

## Installation

    npm i @hefe/core @hefe/w3helpers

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
HEFE  is written in pure javascript and can be used on the web (esm) or on node (cjs) , From top level it has simple architecture: core - where core lib is, interface - where all communication interfaces are, this is the point where you can attach any js and suite your case.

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

Framework specific libraries are built on top of core, communicating via interface. For example React-File-explorer uses EventHandler {}, triggering react’s re-render inside core events of treeEvent so gui stays fresh.

    < code >
	< code2 >

### web example

// save active items in state 
       const [navigationFiles, setNavigationFiles] = useState([]);

// save whole tree in state, so it can  re-render later
  const [feTree, setFeTree] = useState(withItemPaths([[])
        
      const feEventHandler = FEUtils.mergeMaps(
        new Map([
          [
            TE_TREE_UPDATED,
            {
              default: (event, eventData) => {
                const { tree, activeTree } = event;
                console.log('Tree', tree, 'activeTree', activeTree);
                // setFeTree(tree);
                // setActiveFeTree(activeFileTree);
                // if (onTreeUpdate) onTreeUpdate(event, eventData);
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
            'TE_TREE_ITEM_DELETE',
            'TE_TREE_ITEM_SORT',
            TE_TREE_ITEM_SORT,
            TE_ITEM_PASTED,
            TE_ITEM_CREATED,
            TE_INPUT_CREATED,
            TE_ITEM_DELETED,
            TE_TREE_ITEM_DELETE,
            TE_ITEM_TOGGLED,
            TE_ITEM_RENAMED,
            TE_ITEM_PASTED_WITHOUT_KEYBOARD
          ],
          {
            default: (event, eventData) => {
              const { tree, activeTree } = event;
    
              setFeTree(withItemPaths(tree, [], { generateIds: false }));
              setActiveFeTree(activeTree);
    
              onFeTreeUpdate(event, eventData);
            }
          },
        ),

### game engine ( phaser example )

    HEFE.onChange(settings, (changes) => {})
    HEFE.checkForChanges()

    function draw() { 
		if (HEFE.checkForChanges()) {
		  renderTree(treeData);
		}
	}


## Support and contact

For issues and questions: [github issue tracker](https://github.com/gugakatsi/Headless-FileExplorer/issues) or [github disscussions](https://github.com/gugakatsi/Headless-FileExplorer/issues) 

Further more: [Twitter](https://github.com/gugakatsi/Headless-FileExplorer/issues) [discord](https://github.com/gugakatsi/Headless-FileExplorer/issues)

Checkout discord or [subscribe here](https://github.com/gugakatsi/Headless-FileExplorer/issues) if you want to get involved with project, sometimes we have discussions and weekly calls on specific subjects 
