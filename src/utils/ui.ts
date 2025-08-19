import { toast } from 'react-toastify';

export const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
  toast[type](message);
};

export const confirmDialog = (message: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const confirmed = window.confirm(message);
    resolve(confirmed);
  });
};