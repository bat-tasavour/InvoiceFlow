
import React from 'react';

const Template4 = ({ data }) => {
  const {
    yourCompany = {},
    billTo = {},
    shipTo = {},
    invoice = {},
    items = [],
    taxRate = 18,
    subTotal = 0,
    taxAmount = 0,
    grandTotal = 0,
    notes = '',
    isFirstPage = true,
    isLastPage = true,
    currentPage = 1,
    totalPages = 1,
    showDetailedFooter = true
  } = data;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100%',
      backgroundColor: 'white',
      fontFamily: 'Arial, sans-serif',
      fontSize: '11px',
      lineHeight: '1.3',
      padding: '20px',
      margin: '0',
      border: '2px solid #000'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{
          textAlign: 'center',
          borderBottom: '1px solid #000',
          paddingBottom: '15px',
          marginBottom: '15px'
        }}>
          <div style={{ fontSize: '8px', marginBottom: '5px' }}>
            || Shree Ganeshay Namah ||
          </div>
          <h1 style={{ 
            margin: '0', 
            fontSize: '20px', 
            fontWeight: 'bold',
            marginBottom: '5px'
          }}>
            {yourCompany.name || 'A.B.C Company'}
          </h1>
          <div style={{ fontSize: '10px' }}>
            <div>Address:</div>
            <div>Mobile & Email</div>
            <div style={{ fontWeight: 'bold' }}>GSTIN: {yourCompany.gstin || '24ABCDE1234F1ZT'}</div>
          </div>
        </div>
      )}

      {/* Invoice Header */}
      <div style={{ display: 'flex', marginBottom: '15px' }}>
        <div style={{ flex: '1', textAlign: 'center' }}>
          <h2 style={{
            margin: '0',
            fontSize: '16px',
            fontWeight: 'bold',
            border: '1px solid #000',
            padding: '8px',
            backgroundColor: '#f0f0f0'
          }}>
            GST INVOICE
          </h2>
        </div>
        <div style={{
          width: '150px',
          border: '1px solid #000',
          marginLeft: '10px'
        }}>
          <div style={{
            backgroundColor: '#f0f0f0',
            padding: '4px',
            textAlign: 'center',
            fontSize: '8px',
            borderBottom: '1px solid #000'
          }}>
            Original for Recipient<br/>
            Duplicate for Supplier/Transporter<br/>
            Triplicate for Supplier
          </div>
        </div>
      </div>

      {/* Invoice Details */}
      <div style={{ display: 'flex', marginBottom: '15px' }}>
        <div style={{ flex: '1', marginRight: '10px' }}>
          <table style={{ width: '100%', fontSize: '10px', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold', backgroundColor: '#f0f0f0' }}>Reverse Charge</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>YES _____ NO ____</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>Invoice No.</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>{invoice.number || 'ABC/17-18/00000'}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>Invoice Date</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>{invoice.date || 'DD/MM/YYYY'}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>State & Code</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>Gujarat (24)</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }} colSpan="2">
                  Electronic Reference Number:
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style={{ flex: '1' }}>
          <table style={{ width: '100%', fontSize: '10px', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>Transportation Mode</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>{invoice.transportMode || ''}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>Vehicle Number</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>{invoice.vehicleNumber || ''}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>Date of Supply</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>{invoice.supplyDate || ''}</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #000', padding: '4px', fontWeight: 'bold' }}>Place of Supply</td>
                <td style={{ border: '1px solid #000', padding: '4px' }}>{billTo.state || ''}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bill To and Ship To */}
      <div style={{ display: 'flex', marginBottom: '15px' }}>
        <div style={{ flex: '1', marginRight: '5px' }}>
          <div style={{
            border: '1px solid #000',
            backgroundColor: '#f0f0f0',
            padding: '4px',
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            Details of Receiver | Billed to:
          </div>
          <div style={{ border: '1px solid #000', borderTop: 'none', padding: '8px', minHeight: '80px' }}>
            <div style={{ fontWeight: 'bold' }}>Name</div>
            <div>{billTo.name || ''}</div>
            <div style={{ fontWeight: 'bold', marginTop: '5px' }}>Address</div>
            <div>{billTo.address || ''}</div>
            <div style={{ fontWeight: 'bold', marginTop: '5px' }}>GSTIN/UIN</div>
            <div>{billTo.gstin || ''}</div>
            <div style={{ fontWeight: 'bold', marginTop: '5px' }}>State & Code</div>
            <div>{billTo.state || ''}</div>
          </div>
        </div>
        <div style={{ flex: '1', marginLeft: '5px' }}>
          <div style={{
            border: '1px solid #000',
            backgroundColor: '#f0f0f0',
            padding: '4px',
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            Details of Consignee | Shipped to:
          </div>
          <div style={{ border: '1px solid #000', borderTop: 'none', padding: '8px', minHeight: '80px' }}>
            <div style={{ fontWeight: 'bold' }}>Name</div>
            <div>{shipTo.name || billTo.name || ''}</div>
            <div style={{ fontWeight: 'bold', marginTop: '5px' }}>Address</div>
            <div>{shipTo.address || billTo.address || ''}</div>
            <div style={{ fontWeight: 'bold', marginTop: '5px' }}>GSTIN / UIN</div>
            <div>{shipTo.gstin || billTo.gstin || ''}</div>
            <div style={{ fontWeight: 'bold', marginTop: '5px' }}>State & Code</div>
            <div>{shipTo.state || billTo.state || ''}</div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        border: '1px solid #000',
        marginBottom: '15px',
        fontSize: '10px'
      }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>S. No.</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Name of Product / Service</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>HSN/SAC</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>UOM</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Qty</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Rate</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Amount</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Less: Discount</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Taxable Value</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }} colSpan="2">CGST</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }} colSpan="2">SGST</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }} colSpan="2">IGST</th>
            <th style={{ border: '1px solid #000', padding: '6px', backgroundColor: '#f0f0f0' }}>Total</th>
          </tr>
          <tr>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0', fontSize: '8px' }}>Rate</th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0', fontSize: '8px' }}>Amount</th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0', fontSize: '8px' }}>Rate</th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0', fontSize: '8px' }}>Amount</th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0', fontSize: '8px' }}>Rate</th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0', fontSize: '8px' }}>Amount</th>
            <th style={{ border: '1px solid #000', padding: '3px', backgroundColor: '#f0f0f0' }}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{index + 1}</td>
              <td style={{ border: '1px solid #000', padding: '4px' }}>{item.name || item.description || ''}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{item.hsn || ''}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{item.unit || ''}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{item.quantity || ''}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{parseFloat(item.rate || item.amount || 0).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{parseFloat(item.amount || 0).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{parseFloat(item.discount || 0).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{parseFloat(item.amount || 0).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>9%</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{(parseFloat(item.amount || 0) * 0.09).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>9%</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{(parseFloat(item.amount || 0) * 0.09).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>-</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>-</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{(parseFloat(item.amount || 0) * 1.18).toFixed(2)}</td>
            </tr>
          ))}
          
          {/* Total Row */}
          <tr style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
            <td style={{ border: '1px solid #000', padding: '6px' }} colSpan="8">Total</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{parseFloat(subTotal || 0).toFixed(2)}</td>
            <td style={{ border: '1px solid #000', padding: '6px' }}>-</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.09).toFixed(2)}</td>
            <td style={{ border: '1px solid #000', padding: '6px' }}>-</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.09).toFixed(2)}</td>
            <td style={{ border: '1px solid #000', padding: '6px' }}>-</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>-</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{parseFloat(grandTotal || 0).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      {/* Bottom Section */}
      {isLastPage && showDetailedFooter && (
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* Left Column */}
          <div style={{ flex: '1' }}>
            <div style={{
              border: '1px solid #000',
              padding: '8px',
              marginBottom: '10px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Total Invoice Amount in Words:</div>
              <div style={{ textTransform: 'uppercase', fontSize: '10px' }}>
                {/* Convert amount to words */}
                AMOUNT IN WORDS
              </div>
            </div>

            <div style={{
              border: '1px solid #000',
              padding: '8px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '8px', textAlign: 'center' }}>: Bank Details :</div>
              <table style={{ width: '100%', fontSize: '9px' }}>
                <tbody>
                  <tr>
                    <td style={{ padding: '2px', fontWeight: 'bold' }}>Bank Name</td>
                    <td style={{ padding: '2px' }}>{yourCompany.bankName || ''}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '2px', fontWeight: 'bold' }}>Branch Name</td>
                    <td style={{ padding: '2px' }}>{yourCompany.branchName || ''}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '2px', fontWeight: 'bold' }}>Account Number</td>
                    <td style={{ padding: '2px' }}>{yourCompany.accountNumber || ''}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '2px', fontWeight: 'bold' }}>IFSC Code</td>
                    <td style={{ padding: '2px' }}>{yourCompany.ifscCode || ''}</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ marginTop: '10px', fontSize: '8px' }}>
                <div style={{ fontWeight: 'bold' }}>: Terms and Conditions :</div>
                <div>Certified that the particulars given above are true and correct</div>
                <div style={{ textAlign: 'center', marginTop: '20px' }}>For, ABC</div>
                <div style={{
                  width: '80px',
                  height: '40px',
                  border: '1px solid #000',
                  margin: '10px auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '8px',
                  backgroundColor: '#f9f9f9'
                }}>
                  J.A
                </div>
                <div style={{ textAlign: 'center', fontSize: '8px' }}>Authorised Signatory</div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ flex: '1' }}>
            <table style={{
              width: '100%',
              border: '1px solid #000',
              borderCollapse: 'collapse',
              fontSize: '10px'
            }}>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Total Amount Before Tax</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{parseFloat(subTotal || 0).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Add : CGST</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.09).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Add : SGST</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.09).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Add : IGST</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>0</td>
                </tr>
                <tr style={{ backgroundColor: '#f0f0f0' }}>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Total Amount After Tax</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right', fontWeight: 'bold' }}>{parseFloat(grandTotal || 0).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>GST Payable on Reverse Charge :</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }}>-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template4;
