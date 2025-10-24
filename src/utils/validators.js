export const validatePassword = (pwd) => {
const errors = [];
if (pwd.length < 6) errors.push("At least 6 characters");
if (!/[A-Z]/.test(pwd)) errors.push("At least one uppercase letter");
if (!/[a-z]/.test(pwd)) errors.push("At least one lowercase letter");
return errors;
};