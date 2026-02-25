import * as Sentry from '@sentry/sveltekit';

Sentry.init({
  dsn: 'https://3478e500167548b396e031544f130637@o4510791870447616.ingest.us.sentry.io/4510791871627264',

  tracesSampleRate: 1.0,

  environment: import.meta.env.NODE_ENV || 'development',

  // Enable logs to be sent to Sentry
  enableLogs: true,

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: import.meta.env.DEV,
});