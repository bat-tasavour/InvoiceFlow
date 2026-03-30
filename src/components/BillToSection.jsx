
import React from 'react';
import FloatingLabelInput from './FloatingLabelInput';
import LocationSelector from './LocationSelector';

const BillToSection = ({ billTo, handleInputChange }) => {
  const handleCountryChange = (countryName, countryCode) => {
    handleInputChange({ target: { name: "country", value: countryName } });
    // Reset state when country changes
    handleInputChange({ target: { name: "state", value: "" } });
    handleInputChange({ target: { name: "stateCode", value: "" } });
  };

  const handleStateChange = (stateName, stateCode) => {
    handleInputChange({ target: { name: "state", value: stateName } });
    handleInputChange({ target: { name: "stateCode", value: stateCode } });
  };

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold mb-4">Bill To</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FloatingLabelInput
          id="billToName"
          label="Name"
          value={billTo.name}
          onChange={handleInputChange}
          name="name"
        />
        <FloatingLabelInput
          id="billToPhone"
          label="Phone"
          value={billTo.phone}
          onChange={handleInputChange}
          name="phone"
        />
      </div>
      <FloatingLabelInput
        id="billToAddress"
        label="Address"
        value={billTo.address}
        onChange={handleInputChange}
        name="address"
        className="mt-4"
      />
      <div className="mt-4">
        <LocationSelector
          country={billTo.country}
          state={billTo.state}
          stateCode={billTo.stateCode}
          onCountryChange={handleCountryChange}
          onStateChange={handleStateChange}
        />
      </div>
      <FloatingLabelInput
        id="billToGST"
        label="GST Number"
        value={billTo.gst}
        onChange={handleInputChange}
        name="gst"
        className="mt-4"
      />
    </div>
  );
};

export default BillToSection;
