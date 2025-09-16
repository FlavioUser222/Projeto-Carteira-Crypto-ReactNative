import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import ptBR from '../locales/ptBR.json';
import en from '../locales/en.json';
import es from '../locales/es.json';

const supportedLanguages = ['pt', 'en', 'es'];
const language = (navigator.language || 'pt').split('-')[0];
const lng = supportedLanguages.includes(language) ? language : 'pt';

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    lng,
    fallbackLng: 'pt',
    resources: {
      pt: { translation: ptBR },
      en: { translation: en },
      es: { translation: es },
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
