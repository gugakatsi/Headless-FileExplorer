# Headless File Explorer

A framework-independent, headless file explorer engine for building custom file explorers, IDE-like interfaces, and hierarchical data editors.

Headless File Explorer separates file operations, tree management, state transitions, and event handling from the presentation layer, allowing developers to build their own interfaces without reimplementing the underlying behavior.

## Motivation

Building a file explorer involves more than rendering a hierarchical tree. File operations, state management, input validation, clipboard interactions, and synchronization between components can quickly become complex.

This project explores an approach where these responsibilities are handled by an independent engine, leaving rendering and visual representation entirely up to the consumer.

## Features

- Framework-independent architecture
- Hierarchical file and folder management
- Indexed tree lookup
- File and folder creation, deletion, and renaming
- Clipboard-based copy and paste operations
- Folder expansion and item toggling
- Command-driven state transitions
- Configurable event handlers
- Event history
- Custom input validation hooks
- Active file and folder tracking
- Flow type definitions

## Architecture

The library is organized into several interconnected APIs, each responsible for a specific part of the file explorer's behavior.

```text
          Presentation Layer
       React / DOMQL / Material UI
                  |
           FileExploreApi
                  |
    +---------+---+---+---------+
    |         |       |         |
 Tree API  Files API State API Events API
```

| Module | Responsibility |
|---|---|
| `FileExploreApi` | Initialization, configuration, and coordination |
| `FETreeApi` | Tree manipulation, indexing, and item lookup |
| `FEFilesApi` | High-level file and folder operations |
| `FEStateApi` | Item initialization and command-driven state transitions |
| `FEEventsApi` | Event dispatching and event history |

The core does not depend on a particular rendering framework.

## Getting Started

Clone the repository and build the library:

```bash
npm install
npm run build
```

The source is written in JavaScript with Flow type annotations and compiled using Babel.

## Basic Usage

```javascript
import FileExploreApi from "headless-fileexplorer/lib/apis/FileExploreApi";

import {
  STANDART_FOLDER,
  STANDART_FILE,
  FILE_STATE_IDLE,
  FILE_C_STATE_IDLE,
  FOLDER_STATE_IDLE,
  FOLDER_C_STATE_IDLE,
  TE_ITEM_TOGGLED,
  withItemPaths,
} from "headless-fileexplorer";

const tree = withItemPaths([
  {
    title: "src",
    type: STANDART_FOLDER,
    fstate: FOLDER_STATE_IDLE,
    cstate: FOLDER_C_STATE_IDLE,
    children: [
      {
        title: "index.js",
        type: STANDART_FILE,
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
        payload: "",
      },
    ],
  },
]);

const explorer = new FileExploreApi({
  initialData: {
    tree,
  },
  props: {
    clipboardProvider: navigator.clipboard,
    eventHandler: new Map([
      [
        TE_ITEM_TOGGLED,
        {
          default: (event, eventData) => {
            console.log(event.tree);
          },
        },
      ],
    ]),
  },
});
```

Access the underlying APIs to perform operations:

```javascript
const folderId = tree[0].id;
const fileId = tree[0].children[0].id;

// Find an item
explorer.treeApi.findItem(fileId);

// Toggle a folder
explorer.fileApi.toggleItem(folderId);

// Initiate renaming
explorer.fileApi.rename(fileId);

// Copy a file
explorer.fileApi.copy(fileId);

// Delete a file
explorer.fileApi.delete(fileId);
```

## State Management

File explorer items maintain two state dimensions:

- `fstate` — functional state
- `cstate` — interaction state

State transitions are handled through commands associated with different item types.

```javascript
explorer.stateApi.transition(item, command);
```

This approach separates interaction logic from rendering and provides a centralized mechanism for handling item behavior.

## Event System

The engine dispatches events in response to file operations and tree updates.

Some of the available events include:

| Event | Description |
|---|---|
| `TE_ITEM_CREATED` | An item is created |
| `TE_ITEM_DELETED` | An item is deleted |
| `TE_ITEM_RENAMED` | An item is renamed |
| `TE_ITEM_COPIED` | An item is copied |
| `TE_ITEM_PASTED` | An item is pasted |
| `TE_ITEM_TOGGLED` | An item is toggled |
| `TE_TREE_UPDATED` | The tree is updated |
| `TE_ACTIVE_TREE_UPDATED` | Active items are updated |

Consumers can provide custom event handlers to synchronize their interfaces with the underlying engine.

## Examples

The repository contains several example implementations exploring different rendering approaches.

| Example | Description |
|---|---|
| [React](./examples/react/sample) | File explorer with CodeMirror integration, file navigation tabs, and image previews |
| [Material UI](./examples/mui-lab-treeview/mui-lab) | Integration with Material UI TreeView |
| [DOMQL](./examples/domql) | Custom rendering components and data transformers |
| [Vanilla JavaScript](./examples/vanilla/accesibility-sample) | Accessible tree interaction experiment |

To run the React example:

```bash
cd examples/react/sample
npm install
npm start
```

## Project Structure

```text
src/
├── apis/
│   ├── FileExploreApi.js
│   ├── FEDataApi.js
│   ├── FEEventsApi.js
│   ├── FEFilesApi.js
│   ├── FEStateApi.js
│   └── FETreeApi.js
├── data/
├── interfaces/
├── types/
├── utils/
└── index.js

examples/
├── domql/
├── mui-lab-treeview/
├── react/
└── vanilla/
```

## Project Status

Originally developed in 2023 as an exploration of headless UI architecture, hierarchical data structures, event-driven systems, and framework-independent state management.

The repository preserves the original implementation and serves as an experimental foundation for building reusable file explorer engines.

The library is not currently considered production-ready. Its API and internal architecture may change in future versions.

> **Note:** This is the original experimental implementation from 2023. A modern, production-ready rewrite is planned with improved architecture, TypeScript support, and comprehensive test coverage. Stay tuned.


## License

See the [LICENSE](./LICENSE) file for licensing information.

## Author

Guga Katsiashvili
