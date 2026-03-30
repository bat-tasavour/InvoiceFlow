
import React, { useState } from 'react';
import FloatingLabelInput from './FloatingLabelInput';
import LocationSelector from './LocationSelector';
import { Checkbox } from "@/components/ui/checkbox";

const ShipToSection = ({ shipTo, handleInputChange, billTo }) => {
  const [sameAsBillTo, setSameAsBillTo] = useState(false);

  const handleSameAsBillToChange = (checked) => {
    setSameAsBillTo(checked);
    if (checked) {
      handleInputChange({ target: { name: "name", value: billTo.name } });
      handleInputChange({ target: { name: "address", value: billTo.address } });
      handleInputChange({ target: { name: "phone", value: billTo.phone } });
      handleInputChange({ target: { name: "gst", value: billTo.gst } });
      handleInputChange({ target: { name: "country", value: billTo.country } });
      handleInputChange({ target: { name: "state", value: billTo.state } });
      handleInputChange({ target: { name: "stateCode", value: billTo.stateCode } });
    }
  };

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
      <div className="flex items-center space-x-2 mb-4">
        <h2 className="text-2xl font-semibold">Ship To</h2>
        <div className="flex items-center space-x-2 ml-4">
          <Checkbox
            id="sameAsBillTo"
            checked={sameAsBillTo}
            onCheckedChange={handleSameAsBillToChange}
          />
          <label htmlFor="sameAsBillTo" className="text-sm">
            Same as Bill To
          </label>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FloatingLabelInput
          id="shipToName"
          label="Name"
          value={shipTo.name}
          onChange={handleInputChange}
          name="name"
          disabled={sameAsBillTo}
        />
        <FloatingLabelInput
          id="shipToPhone"
          label="Phone"
          value={shipTo.phone}
          onChange={handleInputChange}
          name="phone"
          disabled={sameAsBillTo}
        />
      </div>
      <FloatingLabelInput
        id="shipToAddress"
        label="Address"
        value={shipTo.address}
        onChange={handleInputChange}
        name="address"
        className="mt-4"
        disabled={sameAsBillTo}
      />
      <div className="mt-4">
        <LocationSelector
          country={shipTo.country}
          state={shipTo.state}
          stateCode={shipTo.stateCode}
          onCountryChange={handleCountryChange}
          onStateChange={handleStateChange}
          disabled={sameAsBillTo}
        />
      </div>
      <FloatingLabelInput
        id="shipToGST"
        label="GST Number"
        value={shipTo.gst}
        onChange={handleInputChange}
        name="gst"
        className="mt-4"
        disabled={sameAsBillTo}
      />
    </div>
  );
};

export default ShipToSection;
