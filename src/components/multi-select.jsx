import React from 'react';
import Select, { components } from 'react-select';
import chroma from 'chroma-js';

// Custom styles
const colourStyles = {
  control: (base, state) => ({
    ...base,
    backgroundColor: 'transparent',
    borderColor: state.isFocused ? 'rgb(59 130 246)' : 'rgb(24 24 27 / 0.1)', // zinc-950/10 or blue-500
    boxShadow: state.isFocused ? '0 0 0 2px rgba(59, 130, 246, 0.3)' : 'none',
    borderWidth: '1px',
    borderRadius: '0.5rem', // rounded-lg
    fontSize: '0.875rem',
    color: '#0f172a', // zinc-950
    '&:hover': {
      borderColor: 'rgb(39 39 42 / 0.2)', // zinc-950/20
    },
  }),
  menu: (base) => ({
    ...base,
    borderRadius: '0.5rem',
    zIndex: 30,
    fontSize: '0.875rem',
    backgroundColor: 'white',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  }),
  placeholder: (base) => ({
    ...base,
    color: '#71717a', // zinc-500
    fontSize: '0.85rem',
  }),
  input: (base) => ({
    ...base,
    color: '#0f172a',
    margin: 0,
    padding: 0,
  }),
  option: (base, { isSelected, isFocused, data }) => {
    const color = chroma(data.color || '#3b82f6'); // fallback color
    return {
      ...base,
      backgroundColor: isSelected
        ? data.color
        : isFocused
        ? color.alpha(0.1).css()
        : 'white',
      color: isSelected ? 'white' : data.color,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
    };
  },
  multiValue: (base, { data }) => ({
    ...base,
    backgroundColor: chroma(data.color || '#3b82f6').alpha(0.1).css(),
    borderRadius: '0.375rem',
  }),
  multiValueLabel: (base, { data }) => ({
    ...base,
    color: data.color,
  }),
  multiValueRemove: (base, { data }) => ({
    ...base,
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
