import React, { memo, useCallback } from 'react';
import { CarbonFormField } from './CarbonFormField.jsx';

const DIET_OPTIONS = [
  { label: 'Vegan', value: 'vegan' },
  { label: 'Vegetarian', value: 'vegetarian' },
  { label: 'Pescatarian', value: 'pescatarian' },
  { label: 'Omnivore', value: 'omnivore' },
  { label: 'High-meat diet', value: 'highMeat' }
];

const fields = [
  { name: 'dailyCarKm', label: 'Daily car travel (km)', helperText: 'Approximate kilometers driven by car each day.' },
  { name: 'dailyPublicTransitKm', label: 'Daily public transit travel (km)', helperText: 'Bus, metro, or rail distance traveled each day.' },
  { name: 'dailyRideShareKm', label: 'Daily ride-share travel (km)', helperText: 'Distance covered through taxis or ride-share services.' },
  { name: 'monthlyFlights', label: 'Monthly flights', helperText: 'Number of short or medium-haul flights per month.', integer: true, min: 0, max: 40 },
  { name: 'electricityKwhPerDay', label: 'Daily electricity use (kWh)', helperText: 'Average electricity consumed per day.' },
  { name: 'acHoursPerDay', label: 'Air conditioning hours per day', helperText: 'Hours the cooling system is typically active.' },
  { name: 'dietType', label: 'Diet pattern', type: 'select', options: DIET_OPTIONS, helperText: 'Choose the closest match to your typical diet.' },
  { name: 'waterLitersPerDay', label: 'Daily water use (liters)', helperText: 'Estimated liters of water used each day.' },
  { name: 'shoppingTripsPerMonth', label: 'Shopping trips per month', helperText: 'How often you buy new goods or clothing.', integer: true, min: 0, max: 120 },
  { name: 'wasteKgPerWeek', label: 'Weekly waste generated (kg)', helperText: 'Approximate landfill waste produced each week.' },
  { name: 'householdSize', label: 'Household size', helperText: 'People sharing the household footprint.', integer: true, min: 1, max: 12 }
];

/**
 * Renders the carbon profile input form.
 * Delegates each field to `CarbonFormField` and forwards updates through a stable `onChange(name, value)` contract.
 */
export const InputForm = memo(function InputForm({ input, errors, onChange, onReset }) {
  const handleReset = useCallback(() => onReset(), [onReset]);
  const handleChange = useCallback((name, value) => onChange(name, value), [onChange]);

  return (
    <form className="panel form" aria-labelledby="profile-form-title">
      <div className="panel__header">
        <h2 id="profile-form-title">Lifestyle inputs</h2>
        <p>All data stays in your browser. Update values to refresh the projections instantly.</p>
      </div>

      <div className="form__grid">
        {fields.map((field) => (
          <CarbonFormField
            key={field.name}
            id={field.name}
            name={field.name}
            label={field.label}
            type={field.type ?? 'number'}
            value={String(input[field.name] ?? '')}
            onChange={handleChange}
            error={errors[field.name] ?? ''}
            min={field.min}
            max={field.max}
            step={field.integer ? '1' : 'any'}
            helperText={field.helperText}
            options={field.options}
          />
        ))}
      </div>

      <div className="form__actions">
        <button className="button button--secondary" type="button" onClick={handleReset}>Reset defaults</button>
      </div>
    </form>
  );
});
