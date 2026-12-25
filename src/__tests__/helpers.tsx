import React from 'react';
import renderer, { act, ReactTestInstance, ReactTestRenderer } from 'react-test-renderer';

const mounted: ReactTestRenderer[] = [];

afterEach(() => {
  act(() => {
    mounted.splice(0).forEach((tree) => tree.unmount());
  });
});

/** Renders inside `act` (required by React 19) and unmounts after the test. */
export const render = (element: React.ReactElement): ReactTestRenderer => {
  let tree!: ReactTestRenderer;
  act(() => {
    tree = renderer.create(element);
  });
  mounted.push(tree);
  return tree;
};

export const update = (tree: ReactTestRenderer, element: React.ReactElement) => {
  act(() => tree.update(element));
};

/** The merged style of a node. */
export const styleOf = (node: ReactTestInstance): Record<string, unknown> => {
  const { StyleSheet } = jest.requireActual('react-native');
  return StyleSheet.flatten(node.props.style) ?? {};
};

/** Host (native) elements with the given testID. */
export const byTestID = (tree: ReactTestRenderer, testID: string): ReactTestInstance[] =>
  tree.root.findAll((node) => typeof node.type === 'string' && node.props.testID === testID);

/** Every string rendered. */
export const texts = (tree: ReactTestRenderer): string => JSON.stringify(tree.toJSON());
