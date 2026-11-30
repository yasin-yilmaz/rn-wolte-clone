declare module "@react-native-segmented-control/segmented-control" {
  import type { ComponentType } from "react";
  import type { ViewProps } from "react-native";

  export interface SegmentedControlProps extends ViewProps {
    values: string[];
    selectedIndex?: number;
    onValueChange?: (value: string) => void;
    onChange?: (event: any) => void;
    tintColor?: string;
    backgroundColor?: string;
    appearance?: "dark" | "light";
    fontStyle?: {
      color?: string;
      fontSize?: number;
      fontWeight?: string;
      fontFamily?: string;
    };
    activeFontStyle?: {
      color?: string;
      fontSize?: number;
      fontWeight?: string;
      fontFamily?: string;
    };
    tabStyle?: object;
    sliderStyle?: object;
    enabled?: boolean;
    momentary?: boolean;
  }

  const SegmentedControl: ComponentType<SegmentedControlProps>;

  export default SegmentedControl;
}
