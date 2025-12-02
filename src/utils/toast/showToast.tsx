import { CircleAlert, CircleCheck, CircleX, Info } from 'lucide-react';
import React from 'react';
import { toast } from 'react-toastify';

import ToastMessage from '@/components/toast/ToastMessage';
import type { ToastType } from '@/utils/constants';

/**
 * Given a ToastType, returns the corresponding Lucide icon.
 * @param {ToastType} type The type of toast
 * @returns {React.ReactNode} The icon
 */
const getIcon = (type: string): React.ReactNode => {
  switch (type.toLowerCase() as ToastType) {
    case 'info':
      return <Info size={20} />;
    case 'error':
      return <CircleX size={20} />;
    case 'success':
      return <CircleCheck size={20} />;
    case 'warning':
      return <CircleAlert size={20} />;
    default:
      return <CircleAlert size={20} />;
  }
};

/**
 * Show a toast message with the given type, title, and description.
 *
 * The type will determine the icon and color of the toast.
 *
 * The title and description will be displayed in the toast message.
 *
 * The toast will automatically close after 3 seconds.
 *
 * @param {ToastType} type The type of the toast.
 * @param {string} title The title of the toast.
 * @param {string} description The description of the toast.
 */
export const showToast = (type: ToastType, description: string): void => {
  toast[type](
    <ToastMessage type={type} description={description} icon={getIcon(type)} />,
    {
      autoClose: 3000,
    },
  );
};
