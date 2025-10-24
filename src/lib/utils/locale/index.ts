export const switchLanguage = (locale: 'en' | 'es') => {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000`;

  localStorage.setItem('locale', locale);

  location.reload();
}
