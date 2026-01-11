export interface RangeSliderType {
  values: [number, number];
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (values: [number, number]) => void;
}