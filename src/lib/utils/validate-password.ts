const validatePassword = (password: string): boolean => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasSpecialCharacter = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return password.length >= minLength && (hasUpperCase || hasSpecialCharacter);
};

export default validatePassword;
