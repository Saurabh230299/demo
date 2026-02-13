// app/login/useLoginForm.ts
import { useState, useCallback, useMemo } from 'react';
import { LoginFormData, LoginErrors } from './types';

const initialForm: LoginFormData = {
  email: '',
  password: '',
};

export function useLoginForm() {
  const [formData, setFormData] = useState<LoginFormData>(initialForm);
  const [errors, setErrors] = useState<LoginErrors>({});

  // Stable change handler
  const handleChange = useCallback(
    (name: keyof LoginFormData, value: string) => {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    },
    []
  );

  // Validation logic
  const validate = useCallback((): boolean => {
    const newErrors: LoginErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Derived state (useMemo)
  const isFormValid = useMemo(() => {
    return (
      formData.email.length > 0 &&
      formData.password.length >= 6 &&
      Object.keys(errors).length === 0
    );
  }, [formData, errors]);

  return {
    formData,
    errors,
    handleChange,
    validate,
    isFormValid,
  };
}
