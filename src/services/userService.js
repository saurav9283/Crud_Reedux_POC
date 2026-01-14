const STORAGE_KEY = "crud_users_data";

export const loadUsers = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const saveUsers = (users) => {
  return localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const emailValidate = (email) => {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
}