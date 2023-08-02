// TODO diff changes here
import { stringToObject, diff } from '@domql/utils'

export const TOP_FOLDER_NAMING_MAP = {
  '>': {
    // 'PROJECT_COMPONENTS': 'COMPONENTS',
    'PROJECT_DESIGN_SYSTEM': 'DESIGN_SYSTEM',
    'PROJECT_PAGES': 'PAGES',
    // 'PROJECT_SNIPPETS': 'SNIPPETS',
    'PROJECT_STATE': 'STATE',
  },
  '<': {
    // 'COMPONENTS': 'PROJECT_COMPONENTS',
    'Design system': 'PROJECT_DESIGN_SYSTEM',
    'PAGES': 'PROJECT_PAGES',
    // 'SNIPPETS': 'PROJECT_SNIPPETS',
    'STATE': 'PROJECT_STATE'
  },
};

const update = () => {
  const newProjStateData = {
    '/essays': {},
  };
  // state.update({
  //   'PROJECT_STATE': {
  //     ...newProjStateData,
  //   }
  // })
  // BECAUSE NO SHALLOW OVERWRITE
}

export const FileTreeToSymbols = (tree) => {
  const changes = {};

  tree.forEach((folder, i) => {
    const mappedKey = TOP_FOLDER_NAMING_MAP['<'][folder.title];
    if (mappedKey) {
      changes[mappedKey] = childrenToSymbols(folder.children);
    }
  });

  console.log('CHANGES TO ROOT STATE', changes);

  return changes;
};

const childrenToSymbols = (children) => {
  const symbolsChildren = {};

  children.forEach((child, i) => {
    let component;

    try {
      component = stringToObject(child.payload);
    } catch (error) {
      console.log('Error stringing object', child.title, 'error', error);
    }

    if (component) symbolsChildren[child.title] = component || child.payload;
  });

  return symbolsChildren;
};

//
const isReadOnly = (obj) => {
  if (Object.isFrozen(obj) || Object.isSealed(obj)) {
    return true;
  }

  const descriptors = Object.getOwnPropertyDescriptors(obj);
  for (let key in descriptors) {
    const descriptor = descriptors[key];
    if ((descriptor.writable === true) ||
      (descriptor.set)) {  // If a setter exists, it's not read-only
      return false;
    }
  }

  return true;
}

// DIFF
const getChangedFolders = () => {};



