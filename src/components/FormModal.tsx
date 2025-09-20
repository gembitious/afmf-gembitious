import { useState, useRef } from "react";
import Modal from "./Modal";
import "./FormModal.css";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}

const FormModal = ({ isOpen, onClose, onSubmit }: FormModalProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const errorAnnouncementRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "이름을 입력해주세요.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "올바른 이메일 형식을 입력해주세요.";
    }
    return newErrors;
  };

  // 오류 메시지를 스크린리더에 알리는 함수
  const announceErrors = (errors: FormErrors) => {
    const errorMessages = Object.keys(errors)
      .map((key) => errors[key as keyof FormErrors])
      .filter(Boolean);
    if (errorMessages.length > 0 && errorAnnouncementRef.current) {
      errorAnnouncementRef.current.textContent = `폼 검증 오류: ${errorMessages.join(
        ", "
      )}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      announceErrors(validationErrors);
      setIsSubmitting(false);

      // 첫 번째 오류 필드 포커스
      const firstErrorField = Object.keys(validationErrors)[0];
      const errorElement = document.querySelector(
        `[name="${firstErrorField}"]`
      ) as HTMLElement;
      errorElement?.focus();

      return;
    }

    // 실제 제출 로직: 서버 요청 가정
    setTimeout(() => {
      onSubmit(formData);

      // form 초기화
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
      setIsSubmitting(false);
    }, 500);
  };

  // 모달 닫기 시 form 초기화
  const handleClose = () => {
    setFormData({ name: "", email: "", message: "" });
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="연락처 정보"
      aria-describedby="form-description"
    >
      <div id="form-description" className="form-description">
        아래 정보를 입력하여 연락처를 등록해주세요.
      </div>
      {/* 스크린리더를 위한 오류 알림 영역 */}
      <div
        ref={errorAnnouncementRef}
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      />
      <form onSubmit={handleSubmit} className="modal-form" noValidate>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            이름 <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={`form-input ${errors.name ? "error" : ""}`}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
            required
          />
          {errors.name && (
            <div id="name-error" className="error-message" role="alert">
              {errors.name}
            </div>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            이메일 <span className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`form-input ${errors.email ? "error" : ""}`}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
            required
          />
          {errors.email && (
            <div id="email-error" className="error-message" role="alert">
              {errors.email}
            </div>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="message" className="form-label">
            메시지
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            className="form-input"
          />
        </div>
        <div className="form-actions">
          <button
            type="button"
            onClick={handleClose}
            className="btn btn-secondary"
            disabled={isSubmitting}
          >
            취소
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "제출 중..." : "제출"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default FormModal;
