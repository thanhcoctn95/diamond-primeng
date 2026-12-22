export const environment = {
  production: true,
  // Keep empty in production: nginx reverse-proxies /api/* and /ws/* to backend.
  // Using relative URLs allows same-origin requests behind the frontend gateway.
  apiBaseUrl: '',
};
