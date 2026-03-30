
import React from 'react';
import BaseTemplate from './BaseTemplate';
import { formatCurrency } from '../../utils/formatCurrency';

const Template2 = ({ data }) => {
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
        <div className="text-center mb-3">
          <h1 className="text-base font-bold">Tax Invoice</h1>
        </div>

        {/* Company and Invoice Details Section - optimized text boxes */}
        <div className="border border-black mb-3">
          <div className="grid grid-cols-2">
            <div className="border-r border-black p-3">
              <div className="flex items-start mb-3">
                {logo && (
                  <div className="w-12 h-12 mr-3 flex-shrink-0">
                    <img 
                      src={logo} 
                      alt="Company Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <div>
                  <h2 className="text-sm font-bold">{yourCompany.name || ''}</h2>
                  <p className="text-xs leading-tight">{yourCompany.address || ''}</p>
                  <p className="text-xs"><span className="font-semibold">GSTIN/UIN:</span> {yourCompany.gst || ''}</p>
                  <p className="text-xs"><span className="font-semibold">State Name:</span> {yourCompany.state || ''}, Code: {yourCompany.stateCode || ''}</p>
                </div>
              </div>

              <div className="border-t border-black pt-2">
                <h3 className="font-bold mb-1 text-xs">Buyer</h3>
                <h4 className="font-bold text-xs">{billTo.name || ''}</h4>
                <p className="text-xs leading-tight">{billTo.address || ''}</p>
                <p className="text-xs"><span className="font-semibold">GSTIN/UIN:</span> {billTo.gst || ''}</p>
                <p className="text-xs"><span className="font-semibold">State Name:</span> {billTo.state || ''}, Code: {billTo.stateCode || ''}</p>
              </div>
            </div>

            <div className="p-3">
              <div className="grid grid-cols-3 gap-1 text-xs mb-3">
                <div className="font-semibold">Invoice No.</div>
                <div className="font-semibold">Dated</div>
                <div className="font-semibold">Mode/Terms of Payment</div>
                
                <div className="text-xs">{invoice.number || ''}</div>
                <div className="text-xs">{invoice.date || ''}</div>
                <div className="text-xs">{invoice.paymentTerms || ''}</div>
                
                <div className="font-semibold">Delivery Note</div>
                <div className="font-semibold">Supplier's Ref.</div>
                <div className="font-semibold">Other Reference(s)</div>
                
                <div className="text-xs">{invoice.deliveryNote || ''}</div>
                <div className="text-xs">{invoice.referenceNo || ''}</div>
                <div className="text-xs">{invoice.otherReferences || ''}</div>
                
                <div className="font-semibold">Buyer's Order No.</div>
                <div className="font-semibold">Dated</div>
                <div></div>
                
                <div className="text-xs">{invoice.buyerOrderNo || ''}</div>
                <div className="text-xs">{invoice.buyerOrderDate || ''}</div>
                <div></div>
                
                <div className="font-semibold">Despatch Document No.</div>
                <div className="font-semibold">Delivery Note Date</div>
                <div></div>
                
                <div className="text-xs">{invoice.dispatchDocNo || ''}</div>
                <div className="text-xs">{invoice.deliveryNoteDate || ''}</div>
                <div></div>
                
                <div className="font-semibold">Despatched through</div>
                <div className="font-semibold">Destination</div>
                <div></div>
                
                <div className="text-xs">{invoice.dispatchedThrough || ''}</div>
                <div className="text-xs">{invoice.destination || ''}</div>
                <div></div>
                
                <div className="font-semibold col-span-3">Terms of Delivery</div>
                <div className="col-span-3 text-xs">{invoice.termsOfDelivery || ''}</div>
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
        <div className="border border-black mb-3 flex-1">
          <table className="w-full">
            <thead>
              <tr className="border-b border-black">
                <th className="border-r border-black p-1 text-center text-xs">Sl</th>
                <th className="border-r border-black p-1 text-left text-xs">Description of Goods</th>
                <th className="border-r border-black p-1 text-center text-xs">HSN/SAC</th>
                <th className="border-r border-black p-1 text-center text-xs">Quantity</th>
                <th className="border-r border-black p-1 text-center text-xs">Rate</th>
                <th className="border-r border-black p-1 text-center text-xs">per</th>
                <th className="border-r border-black p-1 text-center text-xs">Disc. %</th>
                <th className="p-1 text-right text-xs">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="border-b border-black" style={{ height: '24px' }}>
                  <td className="border-r border-black p-1 text-center text-xs">{getSerialNumber(index)}</td>
                  <td className="border-r border-black p-1">
                    <div className="font-semibold text-xs leading-tight">{item.name || ''}</div>
                    <div className="text-xs leading-tight">{item.description || ''}</div>
                  </td>
                  <td className="border-r border-black p-1 text-center text-xs">{item.hsn || ''}</td>
                  <td className="border-r border-black p-1 text-center text-xs">{item.quantity || 0}</td>
                  <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(item.amount || 0)}</td>
                  <td className="border-r border-black p-1 text-center text-xs">{item.unit || ''}</td>
                  <td className="border-r border-black p-1 text-center text-xs">{item.discount || 0}%</td>
                  <td className="p-1 text-right text-xs">{formatCurrency(calculateItemTotal(item))}</td>
                </tr>
              ))}
              
              {/* Tax rows - only show on last page */}
              {isLastPage && showTaxBreakdown && (
                <>
                  <tr className="border-b border-black" style={{ height: '24px' }}>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1 text-right font-semibold text-xs">CGST</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(cgstAmount)}</td>
                  </tr>
                  
                  <tr className="border-b border-black" style={{ height: '24px' }}>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1 text-right font-semibold text-xs">SGST</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(sgstAmount)}</td>
                  </tr>
                  
                  {/* Total row */}
                  <tr className="border-t border-black font-bold" style={{ height: '24px' }}>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1 text-center text-xs">
                      {items.reduce((sum, item) => sum + (item.quantity || 0), 0)}
                    </td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1 text-right text-xs">Total</td>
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
              <p className="text-xs"><span className="font-semibold">Amount Chargeable (in words)</span></p>
              <p className="font-semibold text-xs">INR {grandTotal ? convertNumberToWords(grandTotal) : ''}</p>
            </div>
          )}

          {/* Tax breakdown table - only show on last page */}
          {showDetailedFooter && showTaxBreakdown && (
            <div className="border border-black mb-2">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-black">
                    <th className="border-r border-black p-1 text-center text-xs">HSN/SAC</th>
                    <th className="border-r border-black p-1 text-center text-xs">Taxable Value</th>
                    <th className="border-r border-black p-1 text-center text-xs" colSpan="2">Central Tax</th>
                    <th className="border-r border-black p-1 text-center text-xs" colSpan="2">State Tax</th>
                    <th className="p-1 text-center text-xs">Total Tax Amount</th>
                  </tr>
                  <tr className="border-b border-black">
                    <th className="border-r border-black p-1"></th>
                    <th className="border-r border-black p-1"></th>
                    <th className="border-r border-black p-1 text-center text-xs">Rate</th>
                    <th className="border-r border-black p-1 text-center text-xs">Amount</th>
                    <th className="border-r border-black p-1 text-center text-xs">Rate</th>
                    <th className="border-r border-black p-1 text-center text-xs">Amount</th>
                    <th className="p-1"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-r border-black p-1 text-center text-xs">{items[0]?.hsn || ''}</td>
                    <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(subTotal)}</td>
                    <td className="border-r border-black p-1 text-center text-xs">{cgstRate}%</td>
                    <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(cgstAmount)}</td>
                    <td className="border-r border-black p-1 text-center text-xs">{sgstRate}%</td>
                    <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(sgstAmount)}</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(taxAmount)}</td>
                  </tr>
                  <tr className="border-t border-black font-bold">
                    <td className="border-r border-black p-1 text-center text-xs">Total</td>
                    <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(subTotal)}</td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(cgstAmount)}</td>
                    <td className="border-r border-black p-1"></td>
                    <td className="border-r border-black p-1 text-right text-xs">{formatCurrency(sgstAmount)}</td>
                    <td className="p-1 text-right text-xs">{formatCurrency(taxAmount)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Tax amount in words and signature - only show on last page */}
          {showDetailedFooter && (
            <div className="mb-2">
              <p className="text-xs"><span className="font-semibold">Tax Amount (in words):</span> INR {taxAmount ? convertNumberToWords(taxAmount) : ''}</p>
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
              <div className="text-center mt-2">
                <p className="font-semibold text-xs">This is a Computer Generated Invoice</p>
              </div>
            </div>
          )}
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

export default Template2;
