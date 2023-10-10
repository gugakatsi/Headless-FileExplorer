// Things to test, how to test

// More static tests
// 1. Has valid RootApi
// 2. Each Basic Data Holds right set of data
// 3. typeMap k,v is set up correctly

// Dynamic
// 1. getDataForItem is static method
// 2. getDataForItem throws error if any of arguments not provided
// 3. getDataForItem throws error if typeMap doesn't contain any value for it
// 4. getDataForItem returns data for all types of tree items
// 5. getDataForItem is capable of merging data as well

// Integrated
// 1. What if dev/user added new 'type' of item
// 2. What if dev just adds new typed data
// 3. What if dev removes some data from typeMap


// text2jest

// FEDataApi has valid rootApi instance
// Checks required props for rootApi instance
//
// FEDataApi holds the correct set of primary static data(s) for each type of tree item
// Checks each static data key with mapped value
//
// FEDataApi has mapped the primary static data(s) to correctly paired type of tree items
// Checks TreeItemTypes sync with FEDataApi.typeMap
//
//
//
//   Dynamic
// getDataForItem is static method
// getDataForItem throws error if any of arguments not provided
// getDataForItem throws error if typeMap doesn't contain any value for it
// getDataForItem returns data for all types of tree items
// getDataForItem is capable of merging data as well
//
// Integrated
// What if dev/user added new 'type' of item
// What if dev just adds new typed data
// What if dev removes some data from typeMap

const {INPUT_SLOT, STANDART_FILE, STANDART_FOLDER} = require("../../../packages/hefe-node/data/TreeItemOptions");
const {CFO_NEW_FILE, CFO_NEW_FOLDER} = require("../../../packages/hefe-node/data/CreateFileOptions");
const FileExploreApi = require("../../../packages/hefe-node/apis/FileExploreApi").default;
const FEDataApi = require("../../../packages/hefe-node/apis/FEDataApi").default;

const exploreApi = new FileExploreApi({
  initialData: {},
  props: {
    eventHandler: new Map(),
  } // eventHandler, clipboardProvider... see <link>
})
const feDataApi = new FEDataApi(exploreApi);

describe('FEDataApi has valid rootApi instance and at glance valid skeleton', () => {
  test('Checks required props for rootApi instance', () => {
    const requiredProps = [ 'injectedProps', 'eventsApi', 'fileApi', 'treeApi', 'stateApi' ];
    const requiredInstanceFuncs = [ 'constructor', 'spreadProps' ];

    const rootApiProps = Object.keys(feDataApi.rootApi);
    const rootApiInstanceFuncs = Object.getOwnPropertyNames(Object.getPrototypeOf(feDataApi.rootApi));

    expect(rootApiProps).toEqual(expect.arrayContaining(requiredProps));
    expect(rootApiInstanceFuncs).toEqual(expect.arrayContaining(requiredInstanceFuncs));
  });

  test('Has valid skeleton overall at glance', () => {
    // console.log
    // static [
    //   'INPUT_SLOT_DATA',
    //     'NEW_FILE_DATA',
    //     'NEW_FOLDER_DATA',
    //     'STANDART_FOLDER_DATA',
    //     'STANDART_FILE_DATA',
    //     'typeMap'
    // ] props [ 'rootApi' ] instance [ 'constructor' ]

    const requiredStaticProps = [
      'INPUT_SLOT_DATA',
      'NEW_FILE_DATA',
      'NEW_FOLDER_DATA',
      'STANDART_FOLDER_DATA',
      'STANDART_FILE_DATA',
      'typeMap'
    ];
    const requiredStaticFuncs = [
      'getDataForItem'
    ];
    const requiredInstanceProps = [ 'rootApi' ];
    const requiredInstanceFuncs = [ 'constructor' ];

    const feDataApiStaticProps = Object.keys(FEDataApi);
    const feDataApiStaticFuncs = Object.getOwnPropertyNames(FEDataApi).filter((prop) => typeof FEDataApi[prop] === 'function');
    const feDataApiProps = Object.keys(feDataApi);
    const feDataApiInstanceFuncs = Object.getOwnPropertyNames(Object.getPrototypeOf(feDataApi));

    expect(feDataApiProps).toEqual(expect.arrayContaining(requiredInstanceProps));
    expect(feDataApiInstanceFuncs).toEqual(expect.arrayContaining(requiredInstanceFuncs));
    expect(feDataApiStaticProps).toEqual(expect.arrayContaining(requiredStaticProps));
    expect(feDataApiStaticFuncs).toEqual(expect.arrayContaining(requiredStaticFuncs));
  });
});

describe('FEDataApi holds the correct set of primary static data(s) for each type of tree item', () => {
  test('Checks each static data key with mapped value', () => {

    expect(FEDataApi.INPUT_SLOT_DATA).toEqual(expect.objectContaining({
      type: INPUT_SLOT,
      title: '...',
    }))

    expect(FEDataApi.STANDART_FILE_DATA).toEqual(expect.objectContaining({
      type: STANDART_FILE,
      title: 'Sample file title',
    }))

    expect(FEDataApi.STANDART_FOLDER_DATA).toEqual(expect.objectContaining({
      type: STANDART_FOLDER,
      title: 'Sample folder title',
      children: []
    }))

    expect(FEDataApi.NEW_FILE_DATA).toEqual(expect.objectContaining({
      type: CFO_NEW_FILE,
      title: 'Create new file',
    }))

    expect(FEDataApi.NEW_FOLDER_DATA).toEqual(expect.objectContaining({
      type: CFO_NEW_FOLDER,
      title: 'Create new folder',
    }))

  });
});

describe('FEDataApi has mapped the primary static data(s) to correctly paired type of tree items', () => {
  test('Checks TreeItemTypes sync with FEDataApi.typeMap', () => {

    expect(FEDataApi.typeMap.get(INPUT_SLOT)).toEqual(expect.objectContaining({
      type: INPUT_SLOT,
      title: '...',
    }))

    expect(FEDataApi.typeMap.get(STANDART_FILE)).toEqual(expect.objectContaining({
      type: STANDART_FILE,
      title: 'Sample file title',
    }))

    expect(FEDataApi.typeMap.get(STANDART_FOLDER)).toEqual(expect.objectContaining({
      type: STANDART_FOLDER,
      title: 'Sample folder title',
      children: []
    }))

    expect(FEDataApi.typeMap.get(CFO_NEW_FILE)).toEqual(expect.objectContaining({
      type: CFO_NEW_FILE,
      title: 'Create new file',
    }))

    expect(FEDataApi.typeMap.get(CFO_NEW_FOLDER)).toEqual(expect.objectContaining({
      type: CFO_NEW_FOLDER,
      title: 'Create new folder',
    }))

  });
});

describe('Dynamic', () => {
  test('getDataForItem throws error if any of arguments not provided', () => {
    const withoutArg = () => FEDataApi.getDataForItem(undefined, { title: '...', type: INPUT_SLOT });
    const withoutArg2 = () => FEDataApi.getDataForItem(INPUT_SLOT, undefined);

    expect(withoutArg).toThrow();
    expect(withoutArg2).toThrow();
  });

  test("getDataForItem throws error if typeMap doesn't contain any value for it", () => {
    const nonExistingTreeItemType = () => FEDataApi.getDataForItem('NEW_NON_EXISTING_TYPE', { title: 'hello' });
    expect(nonExistingTreeItemType).toThrow();
  });

  test('getDataForItem returns data for all types of tree items', () => {

    expect(FEDataApi.getDataForItem(INPUT_SLOT, {})).toEqual(expect.objectContaining({
      type: INPUT_SLOT,
      title: '...',
    }))

    expect(FEDataApi.getDataForItem(STANDART_FILE, {})).toEqual(expect.objectContaining({
      type: STANDART_FILE,
      title: 'Sample file title',
    }))

    expect(FEDataApi.getDataForItem(STANDART_FOLDER, {})).toEqual(expect.objectContaining({
      type: STANDART_FOLDER,
      title: 'Sample folder title',
      children: []
    }))

    expect(FEDataApi.getDataForItem(CFO_NEW_FILE, {})).toEqual(expect.objectContaining({
      type: CFO_NEW_FILE,
      title: 'Create new file',
    }))

    expect(FEDataApi.getDataForItem(CFO_NEW_FOLDER, {})).toEqual(expect.objectContaining({
      type: CFO_NEW_FOLDER,
      title: 'Create new folder',
    }))

  });

  test('getDataForItem is capable of merging data as well', () => {
    const fakePreffiledData = { merge: 'this' }; // FIXME

    expect(FEDataApi.getDataForItem(INPUT_SLOT, fakePreffiledData)).toEqual(expect.objectContaining({
      ...fakePreffiledData,
      ...{
        type: INPUT_SLOT,
        title: '...',
      }
    }))

    expect(FEDataApi.getDataForItem(STANDART_FILE, fakePreffiledData)).toEqual(expect.objectContaining({
      ...fakePreffiledData,
      ...{
        type: STANDART_FILE,
        title: 'Sample file title',
      }
    }))

    expect(FEDataApi.getDataForItem(STANDART_FOLDER, fakePreffiledData)).toEqual(expect.objectContaining({
      ...fakePreffiledData,
      ...{
        type: STANDART_FOLDER,
        title: 'Sample folder title',
        children: []
      }
    }))

    expect(FEDataApi.getDataForItem(CFO_NEW_FILE, fakePreffiledData)).toEqual(expect.objectContaining({
      ...fakePreffiledData,
      ...{
        type: CFO_NEW_FILE,
        title: 'Create new file',
      },
    }))

    expect(FEDataApi.getDataForItem(CFO_NEW_FOLDER, fakePreffiledData)).toEqual(expect.objectContaining({
      ...fakePreffiledData,
      ...{
        type: CFO_NEW_FOLDER,
        title: 'Create new folder',
      }
    }))

  });
});

// TODO PRIOR features
describe('Integrated', () => {
  test("What if dev/user added new 'type' of item", () => {
    //
  });

  test('What if dev just adds new typed data', () => {
    //
  });

  test('What if dev removes some data from typeMap', () => {
    //
  });
});
