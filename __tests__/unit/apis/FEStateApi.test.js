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

/*
Basic skeleton of class is valid
  contains valid root api instance

  has Valid skeleton

State holders are valid
  each basic state holder contains valid transitions, the initial state

  each basic state holder transition function behaves correctly

The state is mapped correctly for getters
   TreeItemMap{} has correctly mapped k,v-s

initState() checking
   throws an error if no valid shape item ( like no item type )

   throws error for unknown TreeItemType

   returns correct initial state for XYZ

transition() checking
   throws error if no valid shape

   throws error if no valid states

   throws error if no transition for unknown type

   throws error if no valid command for unknown command

   returns correctly transition item for XYZ

In flow tests
   transitions from x to y because of toggle()

   developer adds custom states for STANDART_FOLDER -> transition must occur

   //change initial state

   //change command props
*/
const { deepClone } = require("@domql/utils");

const { TE_ITEM_TOGGLED, TE_ITEM_DELETED } = require("../../../packages/hefe-node/data/TreeEvents");
const { exportPropsFromClassInstance, exportStaticPropsFromClass} = require("../helpers/data/ClassTestingUtils");
const {
  FOLDER_STATE_IDLE,
  FOLDER_C_STATE_IDLE,
  FILE_STATE_IDLE,
  FILE_C_STATE_IDLE,
  INPUT_STATE_IDLE,
  INPUT_C_STATE_IDLE,
  FILE_C_STATE_ACTIVE,
  FILE_STATE_RENAME
} = require("../../../packages/hefe-node/data/TreeStateOptions");
const {STANDART_FOLDER, STANDART_FILE, INPUT_SLOT} = require("../../../packages/hefe-node/data/TreeItemOptions");
const FEStateApi = require("../../../packages/hefe-node/apis/FEStateApi").default;
const FEExploreApi = require("../../../packages/hefe-node/apis/FileExploreApi").default;

const rootApi = new FEExploreApi({
  initialData: {},
  props: {
    eventHandler: new Map(),
  }
});
const feStateApi = new FEStateApi(rootApi);

describe('Basic skeleton of class is valid', () => {
  test('contains valid root api instance', () => {
    const requiredProps = [ 'injectedProps', 'eventsApi', 'fileApi', 'treeApi', 'stateApi' ];
    const requiredInstanceFuncs = [ 'constructor', 'spreadProps' ];

    const {
      instanceFuncs,
      instanceProps,
    } = exportPropsFromClassInstance(feStateApi.rootApi);

    expect(instanceProps).toEqual(expect.arrayContaining(requiredProps));
    expect(instanceFuncs).toEqual(expect.arrayContaining(requiredInstanceFuncs));
  });

  test('has Valid skeleton at glance', () => {
    const reqInstanceFuncs = [ 'initState', 'transition', 'constructor' ];
    const reqInstanceProps = [ 'rootApi' ];
    const reqStaticFuncs = [];
    const reqStaticProps = [
      'FOLDER_STATES',
      'FILE_STATES',
      'INPUT_STATES',
      'treeItemMap',
    ];

    const {
      instanceFuncs,
      instanceProps
    } = exportPropsFromClassInstance(feStateApi);
    const {
      staticFuncs,
      staticProps,
    } = exportStaticPropsFromClass(FEStateApi);

    expect(instanceFuncs).toEqual(expect.arrayContaining(reqInstanceFuncs));
    expect(instanceProps).toEqual(expect.arrayContaining(reqInstanceProps));
    expect(staticFuncs).toEqual(expect.arrayContaining(reqStaticFuncs));
    expect(staticProps).toEqual(expect.arrayContaining(reqStaticProps));
  });
});

describe('State holders are valid', () => {
  test('each basic state holder contains valid initial states', () => {
    expect(FEStateApi.FOLDER_STATES).toEqual(expect.objectContaining({
      initialState: {
        fstate: FOLDER_STATE_IDLE,
        cstate: FOLDER_C_STATE_IDLE,
      }
    }));

    expect(FEStateApi.FILE_STATES).toEqual(expect.objectContaining({
      initialState: {
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
      }
    }));

    expect(FEStateApi.INPUT_STATES).toEqual(expect.objectContaining({
      initialState: {
        fstate: INPUT_STATE_IDLE,
        cstate: INPUT_C_STATE_IDLE,
      }
    }));
  });

  test('each basic state holder contains valid transition commands', () => {
    const folderStateRequiredCommands = [ "GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_EXPAND", "GO_FC_DELETED" ];
    const folderStateCommand = Array.from(FEStateApi.FOLDER_STATES.commands.keys());
    expect(folderStateCommand).toEqual(expect.arrayContaining(folderStateRequiredCommands));

    const fileStateRequiredCommands = ["GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_ACTIVE", "GO_FC_DELETED"];
    const fileStateCommand = Array.from(FEStateApi.FILE_STATES.commands.keys());
    expect(fileStateCommand).toEqual(expect.arrayContaining(fileStateRequiredCommands));

    const inputStateRequiredCommands = ["GO_F_IDLE", "GO_F_VALID", "GO_F_INVALID", "GO_C_IDLE", "GO_C_TYPING", "GO_FC_IDLE", "GO_FC_HIDDEN"];
    const inputStateCommand = Array.from(FEStateApi.INPUT_STATES.commands.keys());
    expect(inputStateCommand).toEqual(expect.arrayContaining(inputStateRequiredCommands));
  });

  test('FOLDER_STATE commands behave correctly at glance', () => {
    // Get what should be changed
    // Run command
    // Compare changes if happened
    const folderStateRequiredCommands = [ "GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_EXPAND", "GO_FC_DELETED" ];
    const sampleTreeItemObj = {
      type: STANDART_FOLDER,
      children: [],
      ...FEStateApi.FOLDER_STATES.initialState
    }

    for (let command of folderStateRequiredCommands) {
      const changeObj = FEStateApi.FOLDER_STATES.commands.get(command)({});
      let cloneSampleObj = deepClone(sampleTreeItemObj);

      cloneSampleObj = feStateApi.transition(sampleTreeItemObj, command);

      expect(cloneSampleObj).toEqual(expect.objectContaining(changeObj));
    }
  });

  test('FILE_STATE commands behave correctly at glance', () => {
    // Get what should be changed
    // Run command
    // Compare changes if happened
    const fileStateRequiredCommands = ["GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_ACTIVE", "GO_FC_DELETED"];
    const sampleTreeItemObj = {
      type: STANDART_FILE,
      children: [],
      ...FEStateApi.FILE_STATES.initialState
    }

    for (let command of fileStateRequiredCommands) {
      const changeObj = FEStateApi.FILE_STATES.commands.get(command)({});
      let cloneSampleObj = deepClone(sampleTreeItemObj);

      cloneSampleObj = feStateApi.transition(sampleTreeItemObj, command);

      expect(cloneSampleObj).toEqual(expect.objectContaining(changeObj));
    }
  });

  test('INPUT_STATE commands behave correctly at glance', () => {
    // Get what should be changed
    // Run command
    // Compare changes if happened
    const inputStateRequiredCommands = ["GO_F_IDLE", "GO_F_VALID", "GO_F_INVALID", "GO_C_IDLE", "GO_C_TYPING", "GO_FC_IDLE", "GO_FC_HIDDEN"];
    const sampleTreeItemObj = {
      type: INPUT_SLOT,
      children: [],
      ...FEStateApi.INPUT_STATES.initialState
    }

    for (let command of inputStateRequiredCommands) {
      const changeObj = FEStateApi.INPUT_STATES.commands.get(command)({});
      let cloneSampleObj = deepClone(sampleTreeItemObj);

      cloneSampleObj = feStateApi.transition(sampleTreeItemObj, command);

      expect(cloneSampleObj).toEqual(expect.objectContaining(changeObj));
    }
  });
});

describe('The state is mapped correctly for getters at glance', () => {

  test('TreeItemMap{} has correctly mapped [k, v] - s', () => {
    const ITEM_TYPES = [
      STANDART_FOLDER,
      STANDART_FILE,
      INPUT_SLOT,
    ];

    const itemTypeInitStateChecker = {
      [STANDART_FOLDER]: {
        fstate: FOLDER_STATE_IDLE,
        cstate: FOLDER_C_STATE_IDLE,
      },
      [STANDART_FILE]: {
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
      },
      [INPUT_SLOT]: {
        fstate: INPUT_STATE_IDLE,
        cstate: INPUT_C_STATE_IDLE,
      },
    };

    const itemTypeCommandsChecker = {
      [STANDART_FOLDER]: [ "GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_EXPAND", "GO_FC_DELETED" ],
      [STANDART_FILE]: [ "GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_ACTIVE", "GO_FC_DELETED" ],
      [INPUT_SLOT]: [ "GO_F_IDLE", "GO_F_VALID", "GO_F_INVALID", "GO_C_IDLE", "GO_C_TYPING", "GO_FC_IDLE", "GO_FC_HIDDEN" ],
    };

    for (const treeItemType of ITEM_TYPES) {
      const matchedObj = FEStateApi.treeItemMap.get(treeItemType);

      expect(matchedObj.initialState).toEqual(expect.objectContaining(
        itemTypeInitStateChecker[treeItemType]
      ));
      expect(Array.from(matchedObj.commands.keys())).toEqual(expect.arrayContaining(
        itemTypeCommandsChecker[treeItemType]
      ));
    }
  });

});

describe('initState() checking', () => {

  test('throws an error if no valid shape item ( like no item type )', () => {
    //
  });

  test('throws error for unknown TreeItemType', () => {
    const initStateFor = () => { feStateApi.initState({ type: 'NON_EXISTING_TYPE', title: '...' }) }
    expect(initStateFor).toThrow();
  });

  test('returns correct initial state for XYZ', () => {
    const initStateFor = feStateApi.initState({ type: STANDART_FILE, title: '...' });
    expect(initStateFor).toEqual(expect.objectContaining({
      fstate: FILE_STATE_IDLE,
      cstate: FILE_C_STATE_IDLE,
    }))
  });

});

describe('transition() checking', () => {
  test('throws error if basicTreeItem no valid shape', () => {
    const basicItemCorrupt = {
      title: 'crosstown traffic',
    };
    const transitionObj = () => feStateApi.transition(basicItemCorrupt, 'GO_F_IDLE');
    expect(transitionObj).toThrow();
  });

  test('throws error if no transition for unknown type', () => {
    const basicItemCorrupt = {
      type: 'UNKNOWN_TREE_ITEM_TYPE',
      title: 'crosstown traffic',
    };
    const transitionObj = () => feStateApi.transition(basicItemCorrupt, 'GO_F_IDLE');
    expect(transitionObj).toThrow();
  });

  test('throws error if command is not valid', () => {
    const basicItemCorrupt = {
      type: STANDART_FILE,
      title: 'crosstown traffic.txt',
    };
    const transitionObj = () => feStateApi.transition(basicItemCorrupt, 'GO_NOT_REGISTERED_COMMAND');
    expect(transitionObj).toThrow();
  });

  test('throws error if no required state fields in item', () => {
    let basicItemCorrupt = {
      type: STANDART_FILE,
      title: 'crosstown traffic.txt',
      // fstate: FILE_STATE_IDLE,
      // cstate: FILE_C_STATE_IDLE,
    };

    const transFStateToRename = () => feStateApi.transition(basicItemCorrupt, 'GO_F_RENAME');

    expect(transFStateToRename).toThrow();
  });

  test('returns correctly transition item for XYZ', () => {
    let basicItemCorrupt = {
      type: STANDART_FILE,
      title: 'crosstown traffic.txt',
      fstate: FILE_STATE_IDLE,
      cstate: FILE_C_STATE_IDLE,
    };

    const transFStateToRename = () => feStateApi.transition(basicItemCorrupt, 'GO_F_RENAME');
    basicItemCorrupt = { ...basicItemCorrupt, ...transFStateToRename() };
    const transCStateToActive = () => feStateApi.transition(basicItemCorrupt, 'GO_C_ACTIVE');
    basicItemCorrupt = { ...basicItemCorrupt, ...transCStateToActive() }

    expect(basicItemCorrupt).toEqual(expect.objectContaining({
      'fstate': FILE_STATE_RENAME,
      'cstate': FILE_C_STATE_ACTIVE,
    }));
  });
});

// TODO features: dynamically add custom states...
describe('In flow tests', () => {
  test('transitions from x to y because of toggle()', () => {
    //
  });

  test('developer adds custom states for STANDART_FOLDER -> transition must occur', () => {
    //
  });

  test('//change initial state', () => {
    //
  });

  test('//change command props', () => {
    //
  });
});

