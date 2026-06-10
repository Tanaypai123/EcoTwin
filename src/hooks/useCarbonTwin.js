import { useEffect, useMemo, useState, useCallback } from 'react';
import { defaultInput } from '../data/defaultInput.js';
import { loadStoredInput, saveStoredInput } from '../services/storageService.js';
import { calculateCarbonResult } from '../services/carbonCalculator.js';
import { generateRecommendations } from '../services/recommendationEngine.js';
import { projectFutures } from '../services/futureProjection.js';
import { validateCarbonInput } from '../utils/validation.js';

/**
 * Manages the EcoTwin AI carbon profile and derived projections.
 * @returns {{ input: Record<string, unknown>, errors: Record<string, string>, validatedInput: Record<string, unknown>, carbonResult: ReturnType<typeof calculateCarbonResult>, recommendations: ReturnType<typeof generateRecommendations>, projections: ReturnType<typeof projectFutures>, updateField: (name: string, value: string | number) => void, resetInput: () => void }}
 */
export function useCarbonTwin() {
  const storedInput = useMemo(() => loadStoredInput(), []);
  const [input, setInput] = useState(() => ({ ...defaultInput, ...(storedInput ?? {}) }));

  const validation = useMemo(() => validateCarbonInput(input), [input]);
  const carbonResult = useMemo(() => calculateCarbonResult(validation.values), [validation.values]);
  const recommendations = useMemo(() => generateRecommendations(validation.values), [validation.values]);
  const projections = useMemo(() => projectFutures(validation.values, carbonResult, recommendations), [validation.values, carbonResult, recommendations]);

  useEffect(() => {
    saveStoredInput(validation.values);
  }, [validation.values]);

  /**
   * Updates a single field in the profile state.
   * @param {string} name
   * @param {string | number} value
   * @returns {void}
   */
  const updateField = useCallback((name, value) => {
    setInput((current) => {
      if (current[name] === value) return current;
      return { ...current, [name]: value };
    });
  }, []);

  /**
   * Restores the default carbon profile.
   * @returns {void}
   */
  const resetInput = useCallback(() => {
    setInput({ ...defaultInput });
  }, []);

  return useMemo(
    () => ({
      input,
      errors: validation.errors,
      validatedInput: validation.values,
      carbonResult,
      recommendations,
      projections,
      updateField,
      resetInput
    }),
    [input, validation.errors, validation.values, carbonResult, recommendations, projections, updateField, resetInput]
  );
}
