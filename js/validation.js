/**
 * Validation Module - Handles real-time form validation for Student inputs.
 */
const Validation = (() => {
  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const REGEX_PHONE = /^\d{10}$/;

  /**
   * Helper to set validation styling
   */
  const showFeedback = (inputEl, isValid, errorMessage = '') => {
    const parent = inputEl.closest('.form-group');
    if (!parent) return;

    let errorEl = parent.querySelector('.error-message');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'error-message';
      parent.appendChild(errorEl);
    }

    if (isValid) {
      inputEl.classList.remove('is-invalid');
      inputEl.classList.add('is-valid');
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    } else {
      inputEl.classList.remove('is-valid');
      inputEl.classList.add('is-invalid');
      errorEl.textContent = errorMessage;
      errorEl.style.display = 'block';
    }
  };

  /**
   * Field validators
   */
  const validators = {
    id: (val, isEditMode = false) => {
      if (!val || val.trim() === '') return { isValid: false, msg: 'Student ID is required.' };
      if (!isEditMode) {
        const exists = Storage.getStudentById(val.trim());
        if (exists) return { isValid: false, msg: 'Student ID must be unique. Already exists.' };
      }
      return { isValid: true };
    },
    name: (val) => {
      if (!val || val.trim() === '') return { isValid: false, msg: 'Name is required.' };
      if (val.trim().length < 3) return { isValid: false, msg: 'Name must be at least 3 characters.' };
      return { isValid: true };
    },
    email: (val, originalEmail = null) => {
      if (!val || val.trim() === '') return { isValid: false, msg: 'Email is required.' };
      if (!REGEX_EMAIL.test(val.trim())) return { isValid: false, msg: 'Please enter a valid email address.' };
      
      // Check duplicate
      const students = Storage.getAllStudents();
      const duplicate = students.some(s => {
        if (originalEmail && s.email.toLowerCase() === originalEmail.toLowerCase()) {
          return false;
        }
        return s.email.toLowerCase() === val.trim().toLowerCase();
      });
      if (duplicate) {
        return { isValid: false, msg: 'This email is already in use by another student.' };
      }
      return { isValid: true };
    },
    phone: (val) => {
      if (!val || val.trim() === '') return { isValid: false, msg: 'Phone number is required.' };
      if (!REGEX_PHONE.test(val.trim())) return { isValid: false, msg: 'Phone number must be exactly 10 digits.' };
      return { isValid: true };
    },
    department: (val) => {
      if (!val || val === '') return { isValid: false, msg: 'Department selection is required.' };
      return { isValid: true };
    },
    course: (val) => {
      if (!val || val.trim() === '') return { isValid: false, msg: 'Course name is required.' };
      return { isValid: true };
    },
    year: (val) => {
      if (!val || val === '') return { isValid: false, msg: 'Academic Year selection is required.' };
      return { isValid: true };
    },
    gender: (val) => {
      if (!val || val === '') return { isValid: false, msg: 'Gender selection is required.' };
      return { isValid: true };
    },
    dob: (val) => {
      if (!val || val === '') return { isValid: false, msg: 'Date of birth is required.' };
      // Check if future date
      const selectedDate = new Date(val);
      const today = new Date();
      if (selectedDate > today) return { isValid: false, msg: 'Date of birth cannot be in the future.' };
      return { isValid: true };
    },
    address: (val) => {
      if (!val || val.trim() === '') return { isValid: false, msg: 'Address is required.' };
      return { isValid: true };
    }
  };

  return {
    /**
     * Set up real-time event listeners on a form
     */
    setupLiveValidation: (formElement, isEditMode = false, originalEmail = null) => {
      const inputs = formElement.querySelectorAll('input, select, textarea');
      
      inputs.forEach(input => {
        const fieldName = input.getAttribute('name');
        if (!validators[fieldName]) return; // Skip if no validator

        const validateField = () => {
          let res;
          if (fieldName === 'id') {
            res = validators[fieldName](input.value, isEditMode);
          } else if (fieldName === 'email') {
            res = validators[fieldName](input.value, originalEmail);
          } else {
            res = validators[fieldName](input.value);
          }
          showFeedback(input, res.isValid, res.msg);
          return res.isValid;
        };

        // Validate on input/change and blur
        input.addEventListener('input', validateField);
        input.addEventListener('blur', validateField);
        input.addEventListener('change', validateField);
      });
    },

    /**
     * Validate entire form. Returns boolean indicating if valid.
     */
    validateForm: (formElement, isEditMode = false, originalEmail = null) => {
      let isFormValid = true;
      const inputs = formElement.querySelectorAll('input, select, textarea');

      inputs.forEach(input => {
        const fieldName = input.getAttribute('name');
        if (!validators[fieldName]) return;

        let res;
        if (fieldName === 'id') {
          res = validators[fieldName](input.value, isEditMode);
        } else if (fieldName === 'email') {
          res = validators[fieldName](input.value, originalEmail);
        } else {
          res = validators[fieldName](input.value);
        }

        showFeedback(input, res.isValid, res.msg);
        if (!res.isValid) {
          isFormValid = false;
        }
      });

      return isFormValid;
    }
  };
})();
