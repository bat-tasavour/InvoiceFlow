
import React from 'react';
import FloatingLabelInput from './FloatingLabelInput';
import { Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";

const ItemDetails = ({ items, handleItemChange, addItem, removeItem }) => {
  const calculateItemTotal = (item) => {
    const baseAmount = item.amount || 0;
    const quantity = item.quantity || 0;
    const discount = item.discount || 0;
    
    // If "per" field has a value, multiply by quantity, otherwise just use the rate
    const totalBeforeDiscount = item.unit && item.unit.trim() !== '' 
      ? baseAmount * quantity 
      : baseAmount;
    
    const discountAmount = totalBeforeDiscount * (discount / 100);
    return (totalBeforeDiscount - discountAmount).toFixed(2);
  };

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold mb-4">Item Details</h2>
      {items.map((item, index) => (
        <div key={index} className="mb-6 relative border p-4 rounded">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
            <FloatingLabelInput
              id={`itemName${index}`}
              label="Description of Goods"
              value={item.name || ''}
              onChange={(e) => handleItemChange(index, 'name', e.target.value)}
            />
            <FloatingLabelInput
              id={`itemHsn${index}`}
              label="HSN/SAC"
              value={item.hsn || ''}
              onChange={(e) => handleItemChange(index, 'hsn', e.target.value)}
            />
            <FloatingLabelInput
              id={`itemQuantity${index}`}
              label="Quantity"
              type="number"
              value={item.quantity || ''}
              onChange={(e) => handleItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-2">
            <FloatingLabelInput
              id={`itemRate${index}`}
              label="Rate (₹)"
              type="number"
              value={item.amount || ''}
              onChange={(e) => handleItemChange(index, 'amount', parseFloat(e.target.value) || 0)}
            />
            <FloatingLabelInput
              id={`itemUnit${index}`}
              label="Per (Unit)"
              value={item.unit || ''}
              onChange={(e) => handleItemChange(index, 'unit', e.target.value)}
              placeholder="e.g., Nos, Kg, Meter"
            />
            <FloatingLabelInput
              id={`itemDiscount${index}`}
              label="Discount %"
              type="number"
              value={item.discount || ''}
              onChange={(e) => handleItemChange(index, 'discount', parseFloat(e.target.value) || 0)}
            />
            <FloatingLabelInput
              id={`itemTotal${index}`}
              label="Amount (₹)"
              type="number"
              value={calculateItemTotal(item)}
              disabled
            />
          </div>
          <FloatingLabelInput
            id={`itemDescription${index}`}
            label="Additional Description"
            value={item.description || ''}
            onChange={(e) => handleItemChange(index, 'description', e.target.value)}
          />
          {index > 0 && (
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2"
              onClick={() => removeItem(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      ))}
      <Button type="button" onClick={addItem} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add Item</Button>
    </div>
  );
};

export default ItemDetails;
