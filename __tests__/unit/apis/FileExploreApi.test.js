// Things to test how to test

/*
                More static
*/
// 1. Contains valid api(s)
// 2. Contains injectedProps {}
// 3. Contains propToMerge []
// 4. Contains defaultProps - valid inputValidators{} eventHandler{}
// 5. Constructor() - throws error if any of api is missing
// 6. Constructor() - throws error if options.tree is provided and not valid
// 7. Constructor() - throws error if
// 8. spreadProps is valid func

/*
                More dynamic
*/
// 1. spreadProps() - throws error if any of merge prop is not merge-able, gives dev warning , "maybe you meant?"
// 2. spreadProps() - throws error if props not iterable
// 3. spreadProps() - throws error if not suitable , eventHandler - notHandler...
// 4. spreadProps() - spreads and merges correctly

/*

Has valid skeleton at a glance
  contains required other API instances

  contains valid props and funcs

  throws error if provided tree{} is not valid

  throws error if has no required prop

spreadProps() works correctly at a glance
  throws error if merge prop is not mergeable, give dev warning with a TIP

  throws error if props not iterable

  spreads correctly

  merges correctly

*/

describe('Has valid skeleton at a glance', () => {
  test('contains required other API instances', () => {
    //
  });

  test('contains valid props and funcs', () => {
    //
  });

  test('throws error if provided tree{} is not valid', () => {
    //
  });

  test('throws error if has no required prop', () => {
    //
  });
});

describe('spreadProps() works correctly at a glance', () => {
  test('throws error if merge prop is not mergeable, give dev warning with a TIP', () => {
    //
  });

  test('throws error if props not iterable', () => {
    //
  });

  test('spreads correctly', () => {
    //
  });

  test('merges correctly', () => {
    //
  });
});

