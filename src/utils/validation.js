export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9+\-\s()]+$/;
  return phone.length >= 8 && re.test(phone);
};

export const validateContact = (contact) => {
  const errors = {};

  if (!contact.firstName || contact.firstName.trim() === '') {
    errors.firstName = 'First name is required';
  }

  if (!contact.lastName || contact.lastName.trim() === '') {
    errors.lastName = 'Last name is required';
  }

  if (!contact.email || contact.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!validateEmail(contact.email)) {
    errors.email = 'Invalid email format';
  }

  if (!contact.phone || contact.phone.trim() === '') {
    errors.phone = 'Phone is required';
  } else if (!validatePhone(contact.phone)) {
    errors.phone = 'Invalid phone format';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};