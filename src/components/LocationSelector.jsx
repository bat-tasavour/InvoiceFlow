
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { countries, getStatesByCountry } from '../utils/locationData';

const LocationSelector = ({ 
  country, 
  state, 
  stateCode, 
  onCountryChange, 
  onStateChange,
  prefix = "",
  disabled = false
}) => {
  const handleCountryChange = (countryCode) => {
    const selectedCountry = countries.find(c => c.code === countryCode);
    onCountryChange(selectedCountry?.name || "", countryCode);
    // Reset state when country changes
    onStateChange("", "");
  };

  const handleStateChange = (stateName) => {
    const availableStates = getStatesByCountry(
      countries.find(c => c.name === country)?.code
    );
    const selectedState = availableStates.find(s => s.name === stateName);
    onStateChange(stateName, selectedState?.code || "");
  };

  const availableStates = getStatesByCountry(
    countries.find(c => c.name === country)?.code
  );

  const selectedCountryCode = countries.find(c => c.name === country)?.code || "";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Country</label>
        <Select value={selectedCountryCode} onValueChange={handleCountryChange} disabled={disabled}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select country" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-300 shadow-lg z-50">
            {countries.map((countryOption) => (
              <SelectItem key={countryOption.code} value={countryOption.code}>
                {countryOption.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">State</label>
        <Select 
          value={state} 
          onValueChange={handleStateChange}
          disabled={disabled || !country || availableStates.length === 0}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select state" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-300 shadow-lg z-50">
            {availableStates.map((stateOption) => (
              <SelectItem key={stateOption.code} value={stateOption.name}>
                {stateOption.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">State Code</label>
        <input
          type="text"
          value={stateCode}
          readOnly
          disabled={disabled}
          className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
          placeholder="Auto-filled"
        />
      </div>
    </div>
  );
};

export default LocationSelector;
