/**
 * Module Federation Remote Type Declarations
 *
 * TypeScript cannot resolve remote MFE modules at compile time since they
 * are loaded dynamically at runtime from separate servers. These ambient
 * declarations tell the TS compiler to treat them as valid modules returning
 * React components, satisfying type checking without requiring the remotes
 * to be running locally.
 *
 * When a remote team ships proper typings (via @module-federation/dts or
 * a published types package), replace these stubs with the real types.
 */

declare module 'product/DynamicPDP' {
  import type React from 'react';
  export const DynamicPDP: React.FC;
  export default DynamicPDP;
}

declare module 'product/DynamicPLP' {
  import type React from 'react';
  export const DynamicPLP: React.FC;
  export default DynamicPLP;
}

declare module 'checkout/DynamicCheckout' {
  import type React from 'react';
  export const DynamicCheckout: React.FC;
  export default DynamicCheckout;
}
