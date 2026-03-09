import {getRequestConfig} from 'next-intl/server';

export const locales = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'ru', 'zh', 'ja', 'ko', 'ar', 'hi', 'ur', 'tr', 'id', 'th', 'vi', 'pl', 'sv'] as const;

export default getRequestConfig(async ({requestLocale}) => {
  const locale = await requestLocale;
  
  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default
  };
});
