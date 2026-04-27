import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { token, functionsVersion, appBaseUrl } = appParams;

export const base44 = createClient({
  appId: import.meta.env.VITE_BASE44_APP_ID,
  token,
  functionsVersion,
  requiresAuth: false,
  appBaseUrl
});