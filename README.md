# Headless file-explorer 
[ Code coverage ] [ Very tested ] [ Frameworks also tested ]
[ Battle tested by XYZ ]  !!!!! How can we achieve this !!!!!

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

## Roadmap

## Contribute

