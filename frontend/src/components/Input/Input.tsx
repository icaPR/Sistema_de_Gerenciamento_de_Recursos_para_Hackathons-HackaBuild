import { InputField, InputGroup, InputLabel } from "./styles";

type InputProps = {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
};

export function Input({
  label,
  type = "text",
  value,
  onChange,
  disabled = false,
  placeholder,
  maxLength,
  required,
}: InputProps) {
  return (
    <InputGroup>
      <InputLabel>{label}</InputLabel>
      <InputField
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
      />
    </InputGroup>
  );
}
