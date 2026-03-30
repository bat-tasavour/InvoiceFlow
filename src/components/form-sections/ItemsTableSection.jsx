
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from 'lucide-react';

const ItemsTableSection = ({ formData, updateFormData, calculateTotals }) => {
  const addItem = () => {
    const newItem = {
      sno: formData.items.length + 1,
      description: '',
      hsnSac: '',
      quantity: 1,
      rate: 0,
      unit: 'Unit',
      discount: 0,
      amount: 0
    };
    
    updateFormData({
      items: [...formData.items, newItem]
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    // Update serial numbers
    const updatedItems = newItems.map((item, i) => ({ ...item, sno: i + 1 }));
    updateFormData({ items: updatedItems });
    setTimeout(calculateTotals, 0);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Calculate amount for this item
    if (field === 'quantity' || field === 'rate' || field === 'discount') {
      const item = newItems[index];
      item.amount = item.quantity * item.rate * (1 - item.discount / 100);
    }
    
    updateFormData({ items: newItems });
    setTimeout(calculateTotals, 0);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-semibold">📦 Products/Services Table</CardTitle>
        <Button onClick={addItem} size="sm" className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 p-2 text-left">S.No</th>
                <th className="border border-gray-300 p-2 text-left">Description</th>
                <th className="border border-gray-300 p-2 text-left">HSN/SAC</th>
                <th className="border border-gray-300 p-2 text-left">Qty</th>
                <th className="border border-gray-300 p-2 text-left">Rate</th>
                <th className="border border-gray-300 p-2 text-left">Unit</th>
                <th className="border border-gray-300 p-2 text-left">Disc %</th>
                <th className="border border-gray-300 p-2 text-left">Amount</th>
                <th className="border border-gray-300 p-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {formData.items.map((item, index) => (
                <tr key={index}>
                  <td className="border border-gray-300 p-2">{item.sno}</td>
                  <td className="border border-gray-300 p-2">
                    <Input
                      value={item.description}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      placeholder="Item description"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <Input
                      value={item.hsnSac}
                      onChange={(e) => updateItem(index, 'hsnSac', e.target.value)}
                      placeholder="HSN/SAC"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      className="w-20"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <Input
                      type="number"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                      className="w-24"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <Select value={item.unit} onValueChange={(value) => updateItem(index, 'unit', value)}>
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Unit">Unit</SelectItem>
                        <SelectItem value="Kg">Kg</SelectItem>
                        <SelectItem value="Ltr">Ltr</SelectItem>
                        <SelectItem value="Pcs">Pcs</SelectItem>
                        <SelectItem value="Box">Box</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="border border-gray-300 p-2">
                    <Input
                      type="number"
                      step="0.01"
                      value={item.discount}
                      onChange={(e) => updateItem(index, 'discount', parseFloat(e.target.value) || 0)}
                      className="w-16"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <span className="font-semibold">₹{item.amount.toFixed(2)}</span>
                  </td>
                  <td className="border border-gray-300 p-2">
                    <Button
                      onClick={() => removeItem(index)}
                      size="sm"
                      variant="destructive"
                      disabled={formData.items.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default ItemsTableSection;
