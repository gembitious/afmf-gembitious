import { useState, useCallback } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface ModalState {
  isOpen: boolean;
  resolve?: (value: FormData | null) => void;
}

export const useModal = () => {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
  });

  const openFormModal = useCallback((): Promise<FormData | null> => {
    return new Promise((resolve) => {
      setModalState({
        isOpen: true,
        resolve,
      });
    });
  }, []);

  const closeModal = useCallback(() => {
    if (modalState.resolve) {
      modalState.resolve(null);
    }
    setModalState({ isOpen: false });
  }, [modalState.resolve]);

  const submitForm = useCallback(
    (data: FormData) => {
      if (modalState.resolve) {
        modalState.resolve(data);
      }
      setModalState({ isOpen: false });
    },
    [modalState.resolve]
  );

  return {
    isModalOpen: modalState.isOpen,
    openFormModal,
    closeModal,
    submitForm,
  };
};

export default useModal;
