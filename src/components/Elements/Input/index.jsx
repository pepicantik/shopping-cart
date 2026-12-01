import { forwardRef } from "react";
import Input from "./Input";

const InputForm = forwardRef((props, ref) => {
  const { label, name, type, placeholder, autoFocus, error, ...rest } = props;

  return (
    <div className="mb-2">
      <Input
        label={label}
        name={name}
        type={type}
        placeholder={placeholder}
        autoFocus={autoFocus}
        error={error}
        ref={ref} // Oper ref ke Input
        {...rest} // Oper onChange & onBlur ke Input
      />
    </div>
  );
});

InputForm.displayName = "InputForm";
export default InputForm;
