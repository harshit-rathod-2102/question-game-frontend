import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, className = "", ...props }, ref) => {
    return (
      <>
        <input
          ref={ref}
          className={`w-full px-3 py-2 border ${error ? "border-red-500" : "border-gray-300"
            } rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
          {...props}
        />
        <div className="h-4 mt-1">
          {error && <p className="text-sm text-red-500 leading-tight">{error}</p>}
        </div>
      </>
    );
  }
);

Input.displayName = "Input";

export default Input;
