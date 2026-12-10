import type { JSX as ReactJSX } from 'react'

// @types/react 19 dropped the global JSX namespace; react-markdown 8 and state/ still use it.
declare global {
  namespace JSX {
    type Element = ReactJSX.Element
    type IntrinsicElements = ReactJSX.IntrinsicElements
  }
}
