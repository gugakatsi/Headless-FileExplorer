// Generate Tree depth levels
// Generate id-s and itemPaths ( existing and non-existing ) from given tree

// Tree Item Types - check
// Tree Item Create Types - check
// Tree Item Basic datas - check
// Tree Item XYZ - fstate, cstate - check

// Tree gen rules
// 1. Type STANDART_FILE can't have children: []
// 2. Type STANDART_FOLDER can't have payload ? ( at this time for a while, it could be at least all the data together, or list of filenames etc... )
// 3. Valid title is more than 3 chars
// 4. You can't have multi CREATE_TYPE items ( how are we gonna see this )
// 5. Payload can be anything JSON.stringify-able

const { test, fc } = require('@fast-check/jest');

const {
  STANDART_FILE,
  STANDART_FOLDER,
  INPUT_SLOT,
} = require("../../../packages/hefe-node/data/TreeItemOptions");
const {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER,
} = require("../../../packages/hefe-node/data/CreateFileOptions");
const {
  FILE_C_STATE_OPTIONS,
  FILE_F_STATE_OPTIONS,
  FOLDER_F_STATE_OPTIONS,
  FOLDER_C_STATE_OPTIONS,
  INPUT_F_STATE_OPTIONS,
  INPUT_C_STATE_OPTIONS, TREE_ITEM_TYPE_MAPPED_STATES, STATE_TYPE_F, STATE_TYPE_C,
} = require("../../../packages/hefe-node/data/TreeStateOptions");
const {
  TREE_EVENTS,
} = require("../../../packages/hefe-node/data/TreeEvents");
const {TREE_TYPE_MAPPED_STATE_COMMANDS, filterStateCommandsByType} = require("../../../packages/hefe-node/data/TreeItemStateCommands");



// Will be wrapped in FC.record later
const randomTreeItemTypeArbs = () => {
  return fc.oneof(
    fc.constantFrom(STANDART_FILE),
    fc.constantFrom(STANDART_FOLDER),
    fc.constantFrom(INPUT_SLOT)
  )
}

const randomTreeCreateItemTypeArbs = () => {
  return fc.oneof(
    fc.constantFrom(CFO_NEW_FOLDER),
    fc.constantFrom(CFO_NEW_FILE),
  )
}

const randomTreeEvent = () => {
  const randomEventsFC = TREE_EVENTS.map((eventName) => {
    return fc.constantFrom(eventName)
  });
  return fc.oneof(...randomEventsFC);
}

// TODO what if i want from all states
const randomTreeItemState = (itemType, stateType) => { // stateType 'COMPONENT' or 'FILE'
  const states = TREE_ITEM_TYPE_MAPPED_STATES[itemType][stateType];
  const fcStates = states.map((state) => {
    return fc.constantFrom(state);
  });

  return fc.oneof(...fcStates);
}

const randomTreeItemCommand = (itemType, commandType = 'all') => { // filter = 'all', 'c', 'f'
  // TODO extract command as well
  const commands = TREE_TYPE_MAPPED_STATE_COMMANDS[itemType];
  const filteredCommands = commandType === 'all' ?
    commands : filterStateCommandsByType(commandType);
  // TODO maybe extract out
  const fcCommands = filteredCommands.map((command) => {
    return fc.constantFrom(command);
  })

  return fc.oneof(...fcCommands);
};

const basicTreeItemWithRandomStateAndData = (itemType) => {
  return fc.record({
    type: fc.constantFrom(itemType),
    title: fc.string({ minLength: 3 }),
    fstate: randomTreeItemState(itemType, STATE_TYPE_F),
    cstate: randomTreeItemState(itemType, STATE_TYPE_C),
    children: fc.constantFrom([]), // not required anywhere else other than sfolder but hack it
  })
};

const treeBasicDataSettingsGenerator = (itemType) => {
  switch (itemType) {
    case STANDART_FILE:
      return {
        type: STANDART_FILE,
        title: fc.string(),
      };
    case STANDART_FOLDER:
      return {
        type: STANDART_FOLDER,
        title: fc.string(),
        children: [],
      };
    case INPUT_SLOT:
      return {
        type: INPUT_SLOT,
        title: fc.string(),
      };
    case CFO_NEW_FILE:
      return {
        type: CFO_NEW_FILE,
        title: fc.string(),
      };
    case CFO_NEW_FOLDER:
      return {
        type: CFO_NEW_FOLDER,
        title: fc.string(),
      };
    default:
      return {
        type: STANDART_FILE,
        title: fc.string(),
      }
  }
}

const treeBasicDataSettings = (dataSettings) => fc.record(dataSettings);

const treeFileItemStateSettings = () => fc.record({
  cstate: fc.constantFrom(FILE_C_STATE_OPTIONS),
  fstate: fc.constantFrom(FILE_F_STATE_OPTIONS),
});

const treeFolderItemStateSettings = () => fc.record({
  cstate: fc.constantFrom(FOLDER_C_STATE_OPTIONS),
  fstate: fc.constantFrom(FOLDER_F_STATE_OPTIONS),
});

const treeInputItemStateSettings = () => fc.record({
  cstate: fc.constantFrom(INPUT_C_STATE_OPTIONS),
  fstate: fc.constantFrom(INPUT_F_STATE_OPTIONS),
});

const treeFileItemPayload = () => fc.oneof(fc.string(), fc.integer(), fc.object(), fc.array());


// We want recursive func
// Gen Parents and File Nodes -> In Parent nodes Gen children -> inside children gen Parent and file nodes
//
// fc.letrec((tie) => ({
//   self: fc.record({
//     value: fc.nat(),
//     children: fc.oneof(
//       { depthSize: 'small', depthIdentifier: 'id:self' },
//       fc.constant([]),
//       fc.array(tie('self'), { depthIdentifier: 'id:self' }),
//     ),
//   }),
// })).self;

const binaryTreeWithMaxDepth = (maxDepth) => {
  const { tree } = fc.letrec((tie) => ({
    leaf: fc.record({
      value: fc.integer(),
      left: fc.constant(null),
      right: fc.constant(null),
    }),
    node: fc.record({ value: fc.integer(), left: tie('tree'), right: tie('tree') }),
    tree: fc.oneof({ maxDepth }, tie('leaf'), tie('node')),
  }));
  return tree;
};

const treeWithMaxDepth = (maxDepth = 0) => {
  const { tree } = fc.letrec((tie) => ({
    // Warning: In version 2.x and before, there is no automatic control over the depth of the generated data-structures.
    // As a consequence to avoid your data-structures to be too deep, it is highly recommended to add the constraint `depthFactor`
    // onto your usages of `option` and `oneof` and to put the arbitrary without recursion first.
    // In version 3.x, `depthSize` (previously `depthFactor`) and `withCrossShrink` will be enabled by default.
    tree: fc.oneof({ maxDepth, depthSize: "small", depthIdentifier: "tree" }, tie('parentNode'), tie('childNode')),
    parentNode: fc.record({
      type: fc.constantFrom(STANDART_FOLDER),
      title: fc.string(),
      children: fc.constantFrom([]),
    }),
    childNode: fc.record({
      type: fc.oneof(fc.constantFrom(STANDART_FILE), fc.constantFrom(INPUT_SLOT)),
      title: fc.string(),
    },),
  }))

  return tree;
}

const treeSettings = () => fc.array(
  {
    minLength: 3,
    maxLength: 100,
    depthSize: 'medium', // MAYBE WILL NOT WORK FIXME
  }
);

module.exports = {
  randomTreeItemState,
  randomTreeItemCommand,
  basicTreeItemWithRandomStateAndData,
  randomTreeEvent,

  randomTreeItemTypeArbs,
  randomTreeCreateItemTypeArbs,
  treeBasicDataSettingsGenerator,

  treeBasicDataSettings,
  treeWithMaxDepth,

  binaryTreeWithMaxDepth,
  treeFileItemStateSettings,
  treeFolderItemStateSettings,
  treeInputItemStateSettings,
  treeFileItemPayload
}
