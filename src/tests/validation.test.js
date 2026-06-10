import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { defaultInput } from '../data/defaultInput.js';
import { InputForm } from '../components/InputForm.jsx';
import { validateCarbonInput } from '../utils/validation.js';

describe('validation', () => {
  it('clamps invalid values into safe ranges', () => {
    const { values } = validateCarbonInput({
      ...defaultInput,
      dailyCarKm: -10,
      electricityKwhPerDay: 'not-a-number',
      householdSize: 99,
      dietType: 'unknown'
    });

    expect(values.dailyCarKm).toBe(0);
    expect(values.electricityKwhPerDay).toBe(0);
    expect(values.householdSize).toBe(12);
    expect(values.dietType).toBe('omnivore');
  });

  it('renders labeled form controls for accessibility', () => {
    render(React.createElement(InputForm, { input: defaultInput, errors: {}, onChange: () => {}, onReset: () => {} }));

    expect(screen.getByLabelText('Daily car travel (km)')).toBeInTheDocument();
    expect(screen.getByLabelText('Diet pattern')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reset defaults/i })).toBeInTheDocument();
  });
});
