import { forwardRef } from "react";
import "../styles/Components.css";

const Button = forwardRef(function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  ariaLabel,
  ariaExpanded,
  ariaControls,
  className = "",
}, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={`button-component button-component--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
    >
      {children}
    </button>
  );
});

export default Button;
