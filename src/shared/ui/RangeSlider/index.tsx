import { useState } from "react";
import { Range } from "react-range";
import type { RangeSliderType } from './type'
import style from './style.module.scss'

const RangeSlider = ({
  values: initialValues,
  min,
  max,
  step,
  unit = '',
  onChange
}: RangeSliderType) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (newValues: number[]) => {
    setValues(newValues as [number, number]);
    onChange(newValues as [number, number]);
  };

  return (
    <div className={style.rangeSlider}>
      <Range
        step={step}
        min={min}
        max={max}
        values={values}
        onChange={handleChange}
        renderTrack={({ props, children }) => {
          return (
            <div
              {...props}
              style={{
                ...props.style,
                height: "6px",
                background: "#ccc",
                borderRadius: "3px",
              }}
            >
              {children}
            </div>
          );
        }}
        renderThumb={({ props, index }) => {
          const { key, ...restProps } = props;
          return (
            <div
              key={index}
              {...restProps}
              style={{
                ...restProps.style,
                height: "20px",
                width: "20px",
                backgroundColor: "#999",
                borderRadius: "50%",
              }}
            />
          );
        }}
      />
      <div className={style.values}>
        <span>{values[0]}{unit}</span>
        <span>{values[1]}{unit}</span>
      </div>
    </div>
  );
};

export default RangeSlider;
