import React from "react";

export interface ToastMessageProps {
  type: string;
  description: string;
  icon?: React.ReactNode;
}

const ToastMessage: React.FC<ToastMessageProps> = ({
  type,
  description,
  icon,
}) => {
  return (
    <div className="flex flex-col items-start justify-center">
      <div className="flex items-center gap-2">
        {icon && <div className="text-white">{icon}</div>}
        <strong className="text-white font-semibold">{type}</strong>
      </div>
      {description && (
        <div className="text-white/90 text-sm mt-1">{description}</div>
      )}
    </div>
  );
};

export default ToastMessage;
