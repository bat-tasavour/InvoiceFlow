
import React from 'react';
import BaseTemplate from './BaseTemplate';
import { formatCurrency } from '../../utils/formatCurrency';

const Template1 = ({ data }) => {
  const { 
    billTo = {}, 
    shipTo = {}, 
    invoice = {}, 
    yourCompany = {}, 
    items = [], 
    taxPercentage = 0, 
    taxAmount = 0, 
    subTotal = 0, 
    grandTotal = 0, 
    notes = '',
    logo = '',
    isFirstPage = true,
    isLastPage = true,
    currentPage = 1,
    totalPages = 1,
    showTaxBreakdown = true,
    showFooter = true,
    showAmountInWords = true,
    showDetailedFooter = true,
    showPageNumber = false
  } = data || {};

  // Calculate item total with proper per field logic
  const calculateItemTotal = (item) => {
    const baseAmount = item.amount || 0;
    const quantity = item.quantity || 0;
    const discount = item.discount || 0;
    
    const totalBeforeDiscount = item.unit && item.unit.trim() !== '' 
      ? baseAmount * quantity 
      : baseAmount;
    
    const discountAmount = totalBeforeDiscount * (discount / 100);
    return totalBeforeDiscount - discountAmount;
  };

  // Calculate CGST and SGST (half of total tax each for Indian GST)
  const cgstRate = taxPercentage / 2;
  const sgstRate = taxPercentage / 2;
  const cgstAmount = (parseFloat(subTotal) * (cgstRate / 100)).toFixed(2);
  const sgstAmount = (parseFloat(subTotal) * (sgstRate / 100)).toFixed(2);

  // Calculate starting serial number for this page
  const getSerialNumber = (index) => {
    if (totalPages === 1) return index + 1;
    const itemsPerFirstPage = 8;
    const itemsPerSubsequentPage = 12;
    
    if (currentPage === 1) {
      return index + 1;
    } else {
      return itemsPerFirstPage + ((currentPage - 2) * itemsPerSubsequentPage) + index + 1;
    }
  };

  return (
    <BaseTemplate data={data}>
      <div className="bg-white max-w-4xl mx-auto" style={{ 
        fontFamily: 'Arial, sans-serif', 
        fontSize: '10px', 
        lineHeight: '1.1',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px'
      }}>
        {/* Header - optimized spacing */}
        <div className="flex justify-between items-start mb-3">
          <div className="text-center flex-1">
            <h1 className="text-base font-bold">Tax Invoice</h1>
          </div>
          <div className="text-right">
            <h2 className="text-sm font-bold">e-Invoice</h2>
            <div className="w-16 h-16 bg-gray-200 border flex items-center justify-center text-xs p-1">
              {logo ? (
                <img 
                  src={logo} 
                  alt="Company Logo" 
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-gray-500">Logo</span>
              )}
            </div>
          </div>
        </div>

        {/* IRN and Acknowledgment Details - compact spacing */}
        <div className="mb-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p><span className="font-semibold">IRN:</span> {yourCompany.gst || ''}</p>
              <p><span className="font-semibold">Ack No.:</span> {invoice.ackNo || ''}</p>
              <p><span className="font-semibold">Ack Date:</span> {invoice.date || ''}</p>
            </div>
          </div>
        </div>

        {/* Company and Customer Details - optimized text boxes */}
        <div className="border border-gray-400 mb-3">
          <div className="grid grid-cols-2">
            <div className="border-r border-gray-400 p-2">
              <div className="mb-2">
                <h3 className="font-bold text-xs">{yourCompany.name || ''}</h3>
                <p className="text-xs leading-tight">{yourCompany.address || ''}</p>
                <p className="text-xs"><span className="font-semibold">GSTIN/UIN:</span> {yourCompany.gst || ''}</p>
                <p className="text-xs"><span className="font-semibold">State Name:</span> {yourCompany.state || ''}, Code: {yourCompany.stateCode || ''}</p>
                <p className="text-xs font-semibold">Consignee (Ship to)</p>
              </div>
              
              <div className="border-t border-gray-400 pt-1 mb-2">
                <h4 className="font-bold text-xs">{billTo.name || ''}</h4>
                <p className="text-xs leading-tight">{billTo.address || ''}</p>
                <p className="text-xs"><span className="font-semibold">GSTIN/UIN:</span> {billTo.gst || ''}</p>
                <p className="text-xs"><span className="font-semibold">State Name:</span> {billTo.state || ''}, Code: {billTo.stateCode || ''}</p>
                <p className="text-xs font-semibold">Buyer (Bill to)</p>
              </div>
              
              <div className="border-t border-gray-400 pt-1">
                <h4 className="font-bold text-xs">{shipTo.name || billTo.name || ''}</h4>
                <p className="text-xs leading-tight">{shipTo.address || billTo.address || ''}</p>
                <p className="text-xs"><span className="font-semibold">GSTIN/UIN:</span> {shipTo.gst || billTo.gst || ''}</p>
                <p className="text-xs"><span className="font-semibold">State Name:</span> {shipTo.state || billTo.state || ''}, Code: {shipTo.stateCode || billTo.stateCode || ''}</p>
              </div>
            </div>

            <div className="p-2">
              <div className="grid grid-cols-2 gap-1 text-xs">
                <div><span className="font-semibold">Invoice No.</span></div>
                <div><span className="font-semibold">Dated</span></div>
                <div className="text-xs">{invoice.number || ''}</div>
                <div className="text-xs">{invoice.date || ''}</div>
                
                <div><span className="font-semibold">Delivery Note</span></div>
                <div><span className="font-semibold">Mode/Terms of Payment</span></div>
                <div className="text-xs">{invoice.deliveryNote || ''}</div>
                <div className="text-xs">{invoice.paymentTerms || ''}</div>
                
                <div><span className="font-semibold">Reference No. & Date.</span></div>
                <div><span className="font-semibold">Other References</span></div>
                <div className="text-xs">{invoice.referenceNo || ''}</div>
                <div className="text-xs">{invoice.otherReferences || ''}</div>
                
                <div><span className="font-semibold">Buyer's Order No.</span></div>
                <div><span className="font-semibold">Dated</span></div>
                <div className="text-xs">{invoice.buyerOrderNo || ''}</div>
                <div className="text-xs">{invoice.buyerOrderDate || ''}</div>
                
                <div><span className="font-semibold">Dispatch Doc No.</span></div>
                <div><span className="font-semibold">Delivery Note Date</span></div>
                <div className="text-xs">{invoice.dispatchDocNo || ''}</div>
                <div className="text-xs">{invoice.deliveryNoteDate || ''}</div>
                
                <div><span className="font-semibold">Dispatched through</span></div>
                <div><span className="font-semibold">Destination</span></div>
                <div className="text-xs">{invoice.dispatchedThrough || ''}</div>
                <div className="text-xs">{invoice.destination || ''}</div>
                
                <div className="col-span-2"><span className="font-semibold">Terms of Delivery</span></div>
                <div className="col-span-2 text-xs">{invoice.termsOfDelivery || ''}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Page indicator for multi-page invoices */}
        {totalPages > 1 && (
          <div className="text-center mb-2">
            <span className="font-semibold text-xs">Page {currentPage} of {totalPages}</span>
          </div>
        )}

        {/* Items Table - optimized for A4 */}
        <div className="border border-gray-400 mb-3 flex-1">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-400">
                <th className="border-r border-gray-400 p-1 text-left text-xs">Sl No.</th>
                <th className="border-r border-gray-400 p-1 text-left text-xs">Description of Goods</th>
                <th className="border-r border-gray-400 p-1 text-left text-xs">HSN/SAC</th>
                <th className="border-r border-gray-400 p-1 text-center text-xs">Quantity</th>
                <th className="border-r border-gray-400 p-1 text-right text-xs">Rate</th>
                <th className="border-r border-gray-400 p-1 text-center text-xs">per</th>
                <th className="border-r border-gray-400 p-1 text-center text-xs">Disc. %</th>
                <th className="p-1 text-right text-xs">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="border-b border-gray-400" style={{ height: '24px' }}>
                  <td className="border-r border-gray-400 p-1 text-xs">{getSerialNumber(index)}</td>
                  <td className="border-r border-gray-400 p-1">
                    <div className="font-semibold text-xs leading-tight">{item.name || ''}</div>
                    <div className="text-xs leading-tight">{item.description || ''}</div>
                  </td>
                  <td className="border-r border-gray-400 p-1 text-xs">{item.hsn || ''}</td>
                  <td className="border-r border-gray-400 p-1 text-center text-xs">{item.quantity || 0}</td>
                  <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(item.amount || 0)}</td>
                  <td className="border-r border-gray-400 p-1 text-center text-xs">{item.unit || ''}</td>
                  <td className="border-r border-gray-400 p-1 text-center text-xs">{item.discount || 0}%</td>
                  <td className="p-1 text-right text-xs">{formatCurrency(calculateItemTotal(item))}</td>
                </tr>
              ))}
              
              {/* Tax rows - only show on last page */}
              {isLastPage && showTaxBreakdown && (
                <>
                  <tr style={{ height: '24px' }}>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1 text-right font-semibold text-xs">CGST</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(cgstAmount)}</td>
                  </tr>
                  <tr style={{ height: '24px' }}>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1 text-right font-semibold text-xs">SGST</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(sgstAmount)}</td>
                  </tr>
                  
                  {/* Total row */}
                  <tr className="border-t border-gray-400 font-bold" style={{ height: '24px' }}>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1 text-center text-xs">
                      {items.reduce((sum, item) => sum + (item.quantity || 0), 0)}
                    </td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">Total</td>
                    <td className="p-1 text-right text-xs">₹ {parseFloat(grandTotal).toFixed(2)}</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer sections - compact spacing */}
        <div className="mt-auto">
          {/* Amount in words - compact */}
          {showAmountInWords && (
            <div className="mb-2">
              <p className="text-xs"><span className="font-semibold">Amount Chargeable (in words)</span> <span className="float-right font-semibold">E. & O.E</span></p>
              <p className="font-semibold text-xs">Indian Rupee {grandTotal ? convertNumberToWords(grandTotal) : ''}</p>
            </div>
          )}

          {/* Tax breakdown table - only show on last page */}
          {showDetailedFooter && showTaxBreakdown && (
            <div className="border border-gray-400 mb-2">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-400">
                    <th className="border-r border-gray-400 p-1 text-center text-xs">HSN/SAC</th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs">Taxable Value</th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs" colSpan="2">Central Tax</th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs" colSpan="2">State Tax</th>
                    <th className="p-1 text-center text-xs">Total Tax Amount</th>
                  </tr>
                  <tr className="border-b border-gray-400">
                    <th className="border-r border-gray-400 p-1"></th>
                    <th className="border-r border-gray-400 p-1"></th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs">Rate</th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs">Amount</th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs">Rate</th>
                    <th className="border-r border-gray-400 p-1 text-center text-xs">Amount</th>
                    <th className="p-1"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-r border-gray-400 p-1 text-center text-xs">{items[0]?.hsn || ''}</td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(subTotal)}</td>
                    <td className="border-r border-gray-400 p-1 text-center text-xs">{cgstRate}%</td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(cgstAmount)}</td>
                    <td className="border-r border-gray-400 p-1 text-center text-xs">{sgstRate}%</td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(sgstAmount)}</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(taxAmount)}</td>
                  </tr>
                  <tr className="border-t border-gray-400 font-bold">
                    <td className="border-r border-gray-400 p-1 text-center text-xs">Total</td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(subTotal)}</td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(cgstAmount)}</td>
                    <td className="border-r border-gray-400 p-1"></td>
                    <td className="border-r border-gray-400 p-1 text-right text-xs">{formatCurrency(sgstAmount)}</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(taxAmount)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Tax amount in words and signature - only show on last page */}
          {showDetailedFooter && (
            <div className="mb-2">
              <p className="text-xs"><span className="font-semibold">Tax Amount (in words):</span> Indian Rupee {taxAmount ? convertNumberToWords(taxAmount) : ''}</p>
              <div className="mt-3 text-right">
                <p className="font-semibold text-xs">for {yourCompany.name || ''}</p>
                <div className="mt-4">
                  <p className="font-semibold text-xs">Authorised Signatory</p>
                </div>
              </div>
            </div>
          )}

          {/* Declaration - only show on last page */}
          {showDetailedFooter && (
            <div className="mb-2">
              <p className="text-xs"><span className="font-semibold">Declaration</span></p>
              <p className="text-xs leading-tight">We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.</p>
            </div>
          )}

          {/* Footer - show on all pages */}
          <div className="text-center">
            <p className="font-semibold text-xs">This is a Computer Generated Invoice</p>
          </div>
        </div>
      </div>
    </BaseTemplate>
  );
};

// Helper function to convert numbers to words (simplified version)
const convertNumberToWords = (amount) => {
  const num = Math.floor(parseFloat(amount));
  if (num < 1000) return `${num} Only`;
  if (num < 100000) return `${Math.floor(num/1000)} Thousand ${num%1000 > 0 ? (num%1000) + ' ' : ''}Only`;
  return `${Math.floor(num/100000)} Lakh ${Math.floor((num%100000)/1000)} Thousand ${num%1000 > 0 ? (num%1000) + ' ' : ''}Only`;
};

export default Template1;
