import { forwardRef } from "react";

const Input = forwardRef((props, ref) => {
  const {
    label,
    type,
    placeholder,
    name,
    autoFocus,
    error,
    ...rest // Menangkap onChange, onBlur, dll dari register()
  } = props;

  return (
    <div className="mb-1">
      {label && (
        <label htmlFor={name} className="block text-slate-700 text-sm font-bold mb-2">
          {label}
        </label>
      )}

      <input
        type={type}
        className={`text-sm border rounded w-full py-2 px-3 text-slate-700 placeholder:opacity-50 ${
          error ? "border-red-500" : ""
        }`}
        placeholder={placeholder}
        name={name}
        id={name}
        autoFocus={autoFocus}
        ref={ref} // Wajib diteruskan ke sini
        {...rest} // Wajib diteruskan ke sini
      />

      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
});

Input.displayName = "Input";
export default Input;
