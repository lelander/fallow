// Used by production code (src/index.ts).
export const liveHelper = () => 'used in production';

// Used only by a test file (src/utils.test.ts).
export const testOnlyHelper = () => 'only used in tests';

// Used nowhere at all: not by production, not in this file, not by tests.
export const deadHelper = () => 'used nowhere';
