import { APP_STORAGE_KEY } from '../constants/appConfig.js';

/**
 * Loads persisted app state from local storage.
 * @returns {Record<string, unknown> | null}
 */
export function loadStoredInput() {
  try {
    const rawValue = localStorage.getItem(APP_STORAGE_KEY);
    return rawValue ? JSON.parse(rawValue) : null;
  } catch {
    return null;
  }
}

/**
 * Persists app state to local storage.
 * @param {Record<string, unknown>} input
 * @returns {void}
 */
export function saveStoredInput(input) {
  try {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(input));
  } catch {
    return;
  }
}

/**
 * Clears persisted app state.
 * @returns {void}
 */
export function clearStoredInput() {
  try {
    localStorage.removeItem(APP_STORAGE_KEY);
  } catch {
    return;
  }
}
