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

import { fc } from '@fast-check/jest';

// Will be wrapped in FC.record later
const treeItemTypesSettings = () => fc.constantFrom(STANDART_FILE, STANDART_FOLDER, INPUT_SLOT);

const treeCreateTypeSettings = () => fc.constantFrom(CFO_NEW_FILE, CFO_NEW_FOLDER);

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

const treeFileItemStateSettings = fc.record({
  cstate: fc.constantFrom(FILE_C_STATE_OPTIONS),
  fstate: fc.constantFrom(FILE_F_STATE_OPTIONS),
});

const treeFolderItemStateSettings = fc.record({
  cstate: fc.constantFrom(FOLDER_C_STATE_OPTIONS),
  fstate: fc.constantFrom(FOLDER_F_STATE_OPTIONS),
});

const treeInputItemStateSettings = fc.record({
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

const { tree } = fc.letrec((tie) => ({
  // Warning: In version 2.x and before, there is no automatic control over the depth of the generated data-structures.
  // As a consequence to avoid your data-structures to be too deep, it is highly recommended to add the constraint `depthFactor`
  // onto your usages of `option` and `oneof` and to put the arbitrary without recursion first.
  // In version 3.x, `depthSize` (previously `depthFactor`) and `withCrossShrink` will be enabled by default.
  tree: fc.oneof({ depthSize: 'medium', withCrossShrink: true }, tie('parentNode'), tie('childNode')),
  parentNode: fc.record({
    type: STANDART_FOLDER,
    title: fc.string(),
    children: fc.array(tie('tree'), { minLength: 0, maxLength: 50, depthSize: 'medium' }),
  }),
  childNode: fc.record({
    type: fc.oneof(STANDART_FILE, INPUT_SLOT),
    title: fc.string(),
  }),
}));

const treeSettings = () => fc.array(
  {
    minLength: 3,
    maxLength: 100,
    depthSize: 'medium', // MAYBE WILL NOT WORK FIXME
  }
);
