import axios from 'axios';

// Konfigurasi Axios Base URL ke Laravel Backend Server
const api = axios.create({
  baseURL: 'http://localhost:8000', // Sesuaikan URL dengan backend Laravel Anda
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/* 
 * A. API REGISTRASI TUKANG
 */
export const registerTukang = async (formData) => {
  // Karena mengirim file, kita paksa Content-Type multipart/form-data
  return await api.post('/api/tukang/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

/* 
 * B. API ADMIN VERIFICATION
 */
export const fetchPendingTukang = async () => {
  return await api.get('/api/tukang/pending');
};

export const approveTukang = async (id) => {
  return await api.post(`/api/tukang/approve/${id}`);
};

export const rejectTukang = async (id) => {
  return await api.post(`/api/tukang/reject/${id}`);
};

/* 
 * C. API BLACKLIST SYSTEM
 */
export const blacklistTukang = async (id) => {
  return await api.post(`/api/tukang/blacklist/${id}`);
};

export const unblacklistTukang = async (id) => {
  return await api.post(`/api/tukang/unblacklist/${id}`);
};

/* 
 * D. API MAPS DATA
 */
export const fetchVerifiedTukangs = async () => {
  // Hanya ambil tukang yang sudah diverifikasi untuk tampil di peta
  return await api.get('/api/tukang');
};

export default api;
