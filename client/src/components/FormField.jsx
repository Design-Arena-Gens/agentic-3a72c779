export const FormField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  options,
}) => {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-forest">
      <span>{label}</span>
      {type === "select" ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
        >
          <option value="">Select {label}</option>
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
        />
      )}
    </label>
  );
};
