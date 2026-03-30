
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const AdditionalOptionsSection = ({ formData, updateFormData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">⚙️ Additional Configurable Options</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="paymentReceived">Payment Received</Label>
            <Input
              id="paymentReceived"
              type="number"
              step="0.01"
              value={formData.paymentReceived}
              onChange={(e) => updateFormData({ paymentReceived: parseFloat(e.target.value) || 0 })}
              placeholder="Amount Received"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch
              id="reverseCharge"
              checked={formData.reverseCharge}
              onCheckedChange={(checked) => updateFormData({ reverseCharge: checked })}
            />
            <Label htmlFor="reverseCharge">Reverse Charge Applicable</Label>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="transportMode">Transportation Mode</Label>
            <Input
              id="transportMode"
              value={formData.transportMode}
              onChange={(e) => updateFormData({ transportMode: e.target.value })}
              placeholder="Transportation Mode"
            />
          </div>
          
          <div>
            <Label htmlFor="vehicleNo">Vehicle No.</Label>
            <Input
              id="vehicleNo"
              value={formData.vehicleNo}
              onChange={(e) => updateFormData({ vehicleNo: e.target.value })}
              placeholder="Vehicle Number"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="copyType">Invoice Copy Type</Label>
            <Select value={formData.copyType} onValueChange={(value) => updateFormData({ copyType: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Original">Original</SelectItem>
                <SelectItem value="Duplicate">Duplicate</SelectItem>
                <SelectItem value="Triplicate">Triplicate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="jurisdictionNotice">Jurisdiction Notice</Label>
            <Textarea
              id="jurisdictionNotice"
              value={formData.jurisdictionNotice}
              onChange={(e) => updateFormData({ jurisdictionNotice: e.target.value })}
              placeholder="Jurisdiction Notice"
              rows={2}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdditionalOptionsSection;
