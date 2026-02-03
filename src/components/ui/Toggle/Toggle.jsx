import PropTypes from "prop-types";
import clsx from "clsx";
import "./Toggle.css";

/**
 * Toggle Switch component with smooth animations
 */
export function Toggle({
  checked = false,
  onChange,
  disabled = false,
  size = "medium",
  label,
  id,
  className = "",
  ...props
}) {
  const sizes = {
    small: "toggle--small",
    medium: "toggle--medium",
    large: "toggle--large",
  };

  const handleClick = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div className={clsx("toggle-wrapper", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        id={id}
        disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={clsx(
          "toggle",
          sizes[size],
          checked && "toggle--checked",
          disabled && "toggle--disabled",
        )}
        {...props}
      >
        <span className="toggle__track">
          <span className="toggle__thumb" />
        </span>
      </button>
      {label && (
        <label htmlFor={id} className="toggle__label" onClick={handleClick}>
          {label}
        </label>
      )}
    </div>
  );
}

Toggle.propTypes = {
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  label: PropTypes.string,
  id: PropTypes.string,
  className: PropTypes.string,
};

export default Toggle;
