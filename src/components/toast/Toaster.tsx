import '@/components/toast/toaster.css';

import { ToastContainer } from 'react-toastify';

// Default auto close duration
const DEFAULT_AUTO_CLOSE_DURATION = 3000;

type ToasterProps = {
  autoCloseTime?: number;
};

const Toaster = ({
  autoCloseTime = DEFAULT_AUTO_CLOSE_DURATION,
}: ToasterProps) => {
  return (
    <ToastContainer
      icon={false}
      position="top-right"
      hideProgressBar={true}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      draggable
      pauseOnHover
      autoClose={autoCloseTime}
      theme="colored"
      stacked
      limit={3}
    />
  );
};

export default Toaster;
