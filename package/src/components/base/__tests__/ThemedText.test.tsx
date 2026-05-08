import { render } from "@testing-library/react-native";
import * as React from "react";

import { ThemedText } from "../ThemedText";

it(`renders correctly`, () => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const tree = render(<ThemedText>Snapshot test!</ThemedText>).toJSON();

  expect(tree).toMatchSnapshot();
});
