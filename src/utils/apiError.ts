const DEFAULT_MESSAGE = 'Не удалось сохранить изменения. Попробуйте ещё раз.';

export function getApiErrorMessage(error: unknown, fallback = DEFAULT_MESSAGE): string {
  if (typeof error === 'object' && error !== null) {
    const data = 'data' in error ? error.data : undefined;
    if (typeof data === 'string' && data.trim()) {
      return data;
    }
    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string' &&
      data.message.trim()
    ) {
      return data.message;
    }
    if ('status' in error && error.status === 'FETCH_ERROR') {
      return 'Нет соединения с сервером. Проверьте сеть и попробуйте ещё раз.';
    }
  }
  return fallback;
}
