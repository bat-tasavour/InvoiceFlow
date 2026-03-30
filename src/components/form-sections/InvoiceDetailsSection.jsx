
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const InvoiceDetailsSection = ({ formData, updateFormData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">📋 Invoice Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="invoiceNumber">Invoice No.</Label>
            <Input
              id="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={(e) => updateFormData({ invoiceNumber: e.target.value })}
              placeholder="Invoice Number"
            />
          </div>
          
          <div>
            <Label htmlFor="invoiceDate">Invoice Date</Label>
            <Input
              id="invoiceDate"
              type="date"
              value={formData.invoiceDate}
              onChange={(e) => updateFormData({ invoiceDate: e.target.value })}
            />
          </div>
          
          <div>
            <Label htmlFor="deliveryNote">Delivery Note</Label>
            <Input
              id="deliveryNote"
              value={formData.deliveryNote}
              onChange={(e) => updateFormData({ deliveryNote: e.target.value })}
              placeholder="Delivery Note"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="paymentTerms">Mode/Terms of Payment</Label>
            <Select value={formData.paymentTerms} onValueChange={(value) => updateFormData({ paymentTerms: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Credit">Credit</SelectItem>
                <SelectItem value="Cheque">Cheque</SelectItem>
                <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="referenceNo">Reference No.</Label>
            <Input
              id="referenceNo"
              value={formData.referenceNo}
              onChange={(e) => updateFormData({ referenceNo: e.target.value })}
              placeholder="Reference Number"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="referenceDate">Reference Date</Label>
            <Input
              id="referenceDate"
              type="date"
              value={formData.referenceDate}
              onChange={(e) => updateFormData({ referenceDate: e.target.value })}
            />
          </div>
          
          <div>
            <Label htmlFor="otherReferences">Other References</Label>
            <Input
              id="otherReferences"
              value={formData.otherReferences}
              onChange={(e) => updateFormData({ otherReferences: e.target.value })}
              placeholder="Other References"
            />
          </div>
          
          <div>
            <Label htmlFor="buyerOrderNo">Buyer's Order No.</Label>
            <Input
              id="buyerOrderNo"
              value={formData.buyerOrderNo}
              onChange={(e) => updateFormData({ buyerOrderNo: e.target.value })}
              placeholder="Order Number"
            />
          </div>
          
          <div>
            <Label htmlFor="orderDate">Order Date</Label>
            <Input
              id="orderDate"
              type="date"
              value={formData.orderDate}
              onChange={(e) => updateFormData({ orderDate: e.target.value })}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="dispatchDocNo">Dispatch Document No.</Label>
            <Input
              id="dispatchDocNo"
              value={formData.dispatchDocNo}
              onChange={(e) => updateFormData({ dispatchDocNo: e.target.value })}
              placeholder="Dispatch Doc No."
            />
          </div>
          
          <div>
            <Label htmlFor="dispatchDate">Dispatch Date</Label>
            <Input
              id="dispatchDate"
              type="date"
              value={formData.dispatchDate}
              onChange={(e) => updateFormData({ dispatchDate: e.target.value })}
            />
          </div>
          
          <div>
            <Label htmlFor="dispatchedThrough">Dispatched Through</Label>
            <Input
              id="dispatchedThrough"
              value={formData.dispatchedThrough}
              onChange={(e) => updateFormData({ dispatchedThrough: e.target.value })}
              placeholder="Dispatch Method"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="destination">Destination</Label>
            <Input
              id="destination"
              value={formData.destination}
              onChange={(e) => updateFormData({ destination: e.target.value })}
              placeholder="Destination"
            />
          </div>
          
          <div>
            <Label htmlFor="termsOfDelivery">Terms of Delivery</Label>
            <Input
              id="termsOfDelivery"
              value={formData.termsOfDelivery}
              onChange={(e) => updateFormData({ termsOfDelivery: e.target.value })}
              placeholder="Terms of Delivery"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoiceDetailsSection;
