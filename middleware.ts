import createMiddleware from 'next-intl/middleware';
import {locales} from './i18n';

export default createMiddleware({
  locales,
  defaultLocale: 'en'
});

export const config = {
  matcher: ['/', '/(en|es|fr|de|it|pt|nl|ru|zh|ja|ko|ar|hi|ur|tr|id|th|vi|pl|sv)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']  
};
