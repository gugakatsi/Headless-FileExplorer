const exportStaticPropsFromClass = (CLASS) => {
  const staticProps = Object.keys(CLASS);
  const staticFuncs = Object.getOwnPropertyNames(CLASS).filter((prop) => typeof CLASS[prop] === 'function');

  return {
    staticProps,
    staticFuncs,
  }
};

const exportPropsFromClassInstance = (CLASS_INSTANCE) => {
  const instanceProps = Object.keys(CLASS_INSTANCE);
  const instanceFuncs = Object.getOwnPropertyNames(Object.getPrototypeOf(CLASS_INSTANCE));

  return {
    instanceProps,
    instanceFuncs
  }
};

module.exports = {
  exportStaticPropsFromClass,
  exportPropsFromClassInstance,
}
