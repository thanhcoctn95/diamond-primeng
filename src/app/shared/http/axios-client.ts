import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { environment } from '../../../environments/environment';
import { getCurrentLocale } from '@/shared/i18n/locale-state';

/**
 * HTTP client dùng chung cho các shared component (tải file, preview...).
 * Không còn logic đăng nhập / refresh token của HRM — gắn auth ở đây khi nối backend mới.
 */
const axiosClient: AxiosInstance = axios.create({
  baseURL: `${environment.apiBaseUrl}/api/v1`,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  config.headers.set('Accept-Language', getCurrentLocale());
  return config;
});

export default axiosClient;
