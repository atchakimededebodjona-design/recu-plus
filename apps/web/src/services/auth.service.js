import api, { setTokens, clearTokens } from './api';

// Module Authentification — appels vers /api/v1/auth.
export const authService = {
  register: async (body) => {
    const { data } = await api.post('/auth/register', body);
    if (data?.data?.tokens) setTokens(data.data.tokens);
    return data;
  },
  login: async (body) => {
    const { data } = await api.post('/auth/login', body);
    if (data?.data?.tokens) setTokens(data.data.tokens);
    return data;
  },
  logout: () => clearTokens(),
};
