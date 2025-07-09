import React from 'react';
import Select, { components } from 'react-select';
import chroma from 'chroma-js';

// Custom styles
const colourStyles = {
  control: (styles) => ({
    ...styles,
    backgroundColor: 'white',
    borderColor: '#d1d5db',
    boxShadow: 'none',
    minHeight: '40px',
  }),
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    const color = chroma(data.color);
    return {
      ...styles,
      backgroundColor: isSelected
        ? data.color
        : isFocused
        ? color.alpha(0.1).css()
        : undefined,
      color: isDisabled ? '#ccc' : isSelected ? 'white' : data.color,
      cursor: isDisabled ? 'not-allowed' : 'default',
      display: 'flex',
      alignItems: 'center',
      ':active': {
        ...styles[':active'],
        backgroundColor: !isDisabled
          ? isSelected
            ? data.color
            : color.alpha(0.3).css()
          : undefined,
      },
    };
  },
  multiValue: (styles, { data }) => {
    const color = chroma(data.color);
    return {
      ...styles,
      backgroundColor: color.alpha(0.1).css(),
    };
  },
  multiValueLabel: (styles, { data }) => ({
    ...styles,
    color: data.color,
  }),
  multiValueRemove: (styles, { data }) => ({
    ...styles,
    color: data.color,
    ':hover': {
      backgroundColor: data.color,
      color: 'white',
    },
  }),
};

// Custom option with checkbox
const Option = (props) => {
  return (
    <components.Option {...props}>
      <input
        type="checkbox"
        checked={props.isSelected}
        onChange={() => null}
        className="mr-2"
      />
      {props.label}
    </components.Option>
  );
};

// Reusable MultiSelect with checkbox component
const MultiSelect = ({
  options,
  value,
  onChange,
  placeholder = 'Select options...',
  label,
}) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium mb-1">{label}</label>}
      <Select
        isMulti
        closeMenuOnSelect={false}
        hideSelectedOptions={false}
        options={options}
        value={value}
        onChange={(selected) => onChange(selected || [])}
        components={{ Option }}
        styles={colourStyles}
        placeholder={placeholder}
      />
    </div>
  );
};

export default MultiSelect;
