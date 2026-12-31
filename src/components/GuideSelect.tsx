"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Select, { components, type DropdownIndicatorProps, type Props, type StylesConfig } from "react-select";

export interface SelectOption {
  value: string;
  label: string;
}

function DropdownIndicator(props: DropdownIndicatorProps<SelectOption, false>) {
  const Chevron = props.selectProps.menuIsOpen ? ChevronUp : ChevronDown;
  return (
    <components.DropdownIndicator {...props}>
      <Chevron size={18} aria-hidden="true" />
    </components.DropdownIndicator>
  );
}

const selectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "var(--color-white)",
    border: "none",
    boxShadow: "none",
    outline: state.isFocused ? "2px solid var(--color-blue)" : "none",
    borderRadius: "8px",
    minHeight: "42px",
    fontSize: "0.9rem",
    cursor: "pointer",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "var(--color-white)",
    border: "1px solid color-mix(in srgb, var(--color-ink) 18%, transparent)",
    boxShadow: "none",
    borderRadius: "10px",
    padding: "4px",
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 1100,
  }),
  option: (base, state) => ({
    ...base,
    borderRadius: "6px",
    fontSize: "0.9rem",
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "var(--color-blue)"
      : state.isFocused
      ? "var(--color-blue-soft)"
      : "transparent",
    color: state.isSelected ? "var(--on-blue)" : "var(--color-ink)",
  }),
  singleValue: (base) => ({
    ...base,
    color: "var(--color-ink)",
    fontWeight: 500,
  }),
  placeholder: (base) => ({
    ...base,
    color: "var(--color-ink-muted)",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
};

export function GuideSelect(props: Props<SelectOption, false>) {
  return <Select classNamePrefix="guide-select" {...props} components={{ DropdownIndicator }} styles={selectStyles}
    menuPosition="fixed" menuPlacement="auto" maxMenuHeight={260}
    menuPortalTarget={typeof document === "undefined" ? undefined : document.body} />;
}
