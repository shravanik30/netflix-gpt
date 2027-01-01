export const checkValidData = (email,password,fullName) => {
const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
const isFullNameValid = /^[\p{L}]+([ '-][\p{L}]+)*\.?$/u.test(fullName);
if(!isEmailValid) return "Email is not valid";
if (!isPasswordValid) return "Password is not valid";
if(!isFullNameValid) return "Full name is not valid";
return null;
};
