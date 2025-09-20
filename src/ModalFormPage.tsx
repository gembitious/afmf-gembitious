import { useState } from "react";
import FormModal from "./components/FormModal";
import { useModal } from "./hooks/useModal";
import "./ModalFormPage.css";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormRecord extends FormData {
  id: string;
  timestamp: Date;
}

const ModalFormPage = () => {
  const { isModalOpen, openFormModal, closeModal, submitForm } = useModal();
  const [submittedList, setSubmittedList] = useState<FormRecord[]>([]);

  const handleOpenModal = () => {
    openFormModal()
      .then((result) => {
        if (result) {
          const newRecord: FormRecord = {
            ...result,
            id: Date.now().toString(),
            timestamp: new Date(),
          };
          setSubmittedList((prev) => [newRecord, ...prev]);
        }
      })
      .catch((error) => {
        console.error("모달 오류:", error);
      });
  };

  const handleFormSubmit = (data: FormData) => {
    submitForm(data);
  };

  return (
    <div className="page-container">
      <div className="content">
        <h1>접근성 모달 폼 데모</h1>
        <p>아래 버튼을 클릭하여 접근성을 고려한 모달 폼 표시</p>
        <button
          onClick={handleOpenModal}
          className="open-modal-btn"
          type="button"
        >
          연락처 정보 입력
        </button>

        {submittedList.length > 0 && (
          <div className="result-section">
            <div className="result-header">
              <h2>제출된 정보 목록 ({submittedList.length}개)</h2>
              <button
                onClick={() => setSubmittedList([])}
                className="clear-all-btn"
                type="button"
              >
                전체 삭제
              </button>
            </div>

            <div className="result-list">
              {submittedList.map((record) => (
                <div key={record.id} className="result-card">
                  <div className="result-card-header">
                    <span className="result-timestamp">
                      {record.timestamp.toLocaleString("ko-KR")}
                    </span>
                    <button
                      onClick={() =>
                        setSubmittedList((prev) =>
                          prev.filter((item) => item.id !== record.id)
                        )
                      }
                      className="delete-btn"
                      type="button"
                      aria-label={`${record.name} 항목 삭제`}
                    >
                      ×
                    </button>
                  </div>
                  <div className="result-content">
                    <p>
                      <strong>이름:</strong> {record.name}
                    </p>
                    <p>
                      <strong>이메일:</strong> {record.email}
                    </p>
                    <p>
                      <strong>메시지:</strong> {record.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <FormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
};

export default ModalFormPage;
