import axios from 'axios';

const BASE_URL = 'https://batsu-wise-api.onrender.com/api';


// LOGIN
export const loginUser = async (email, password) => {
  const res = await axios.post(`${BASE_URL}/users/login`, {
    email,
    password,
  });
  return res.data;
};


// REGISTER
export const registerUser = async (userData) => {
  const res = await axios.post(`${BASE_URL}/users/register`, userData);
  return res.data;
};


// SEND OTP
export const sendOtp = async (email) => {
  const res = await axios.post(`${BASE_URL}/users/send-otp`, {
    email,
  });
  return res.data;
};


// VERIFY OTP
export const verifyOtp = async (email, token) => {
  const res = await axios.post(`${BASE_URL}/users/verify-otp`, {
    email,
    token,
  });
  return res.data;
};


// CHANGE PASSWORD
export const changePassword = async (email, password) => {
  const res = await axios.post(`${BASE_URL}/users/update-password`, {
    email,
    password,
  });
  return res.data;
};