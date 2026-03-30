
import React from 'react';

const Template3 = ({ data }) => {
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

  const convertToWords = (amount) => {
    // Simple number to words conversion
    return `${Math.floor(amount)} RUPEES ONLY`;
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100%',
      backgroundColor: 'white',
      fontFamily: 'Arial, sans-serif',
      fontSize: '10px',
      lineHeight: '1.2',
      padding: '0',
      margin: '0'
    }}>
      {/* Header Section */}
      {isFirstPage && (
        <div style={{
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 25%, #4caf50 50%, #2196f3 75%, #9c27b0 100%)',
          color: 'white',
          padding: '15px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                background: 'linear-gradient(45deg, #ff6b35, #f7931e, #4caf50, #2196f3)',
                width: '70px',
                height: '70px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '8px'
              }}>
                LOGO
              </div>
            </div>
            <div>
              <h1 style={{ margin: '0', fontSize: '24px', fontWeight: 'bold' }}>
                {yourCompany.name || 'Sample Business Ltd'}
              </h1>
              <div style={{ fontSize: '11px', marginTop: '5px' }}>
                <div>Mob. : {yourCompany.phone || '+1 (555) 000-0000'} Tel. : {yourCompany.phone || '+1 (555) 000-0000'}</div>
                <div>E-mail. : {yourCompany.email || 'contact@samplebusiness.com'}</div>
                <div>Address : {yourCompany.address || '123 Business Avenue, Suite 100, City'}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Header Info */}
      <div style={{ display: 'flex', marginBottom: '15px' }}>
        <div style={{
          flex: '1',
          border: '1px solid #ccc',
          padding: '8px',
          backgroundColor: '#f5f5f5'
        }}>
          <table style={{ width: '100%', fontSize: '9px' }}>
            <tbody>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold', background: '#e0e0e0' }}>GSTIN :</td>
                <td style={{ padding: '2px' }}>{yourCompany.gstin || ''}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Name</td>
                <td style={{ padding: '2px' }}>{billTo.name || 'Customer Name'}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Address</td>
                <td style={{ padding: '2px' }}>{billTo.address || 'Customer Address'}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>PHONE</td>
                <td style={{ padding: '2px' }}>{billTo.phone || '-'}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>GSTIN</td>
                <td style={{ padding: '2px' }}>{billTo.gstin || ''}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>State</td>
                <td style={{ padding: '2px' }}>{billTo.state || 'Maharashtra ( 27 )'}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Place of Supply</td>
                <td style={{ padding: '2px' }}>{billTo.state || 'Maharashtra ( 27 )'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{
          flex: '1',
          border: '1px solid #ccc',
          borderLeft: 'none',
          padding: '8px'
        }}>
          <div style={{
            textAlign: 'center',
            fontSize: '16px',
            fontWeight: 'bold',
            color: '#2196f3',
            marginBottom: '10px',
            borderBottom: '2px solid #2196f3',
            paddingBottom: '5px'
          }}>
            TAX INVOICE
          </div>
          <div style={{ fontSize: '8px', textAlign: 'right', marginBottom: '5px' }}>
            ORIGINAL FOR RECIPIENT
          </div>
          <table style={{ width: '100%', fontSize: '9px' }}>
            <tbody>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Invoice No.</td>
                <td style={{ padding: '2px' }}>{invoice.number || 'INV/71/2019-20'}</td>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Invoice Date</td>
                <td style={{ padding: '2px' }}>{invoice.date || '22-May-2019'}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Challan No.</td>
                <td style={{ padding: '2px' }}>{invoice.challanNo || ''}</td>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Challan Date</td>
                <td style={{ padding: '2px' }}>{invoice.challanDate || ''}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>P.O. No</td>
                <td style={{ padding: '2px' }}>{invoice.poNo || ''}</td>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Reverse Charge</td>
                <td style={{ padding: '2px' }}>No</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>P.O. Date</td>
                <td style={{ padding: '2px' }}>{invoice.poDate || ''}</td>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>D.L. No</td>
                <td style={{ padding: '2px' }}>{invoice.dlNo || ''}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Transport</td>
                <td style={{ padding: '2px' }}>{invoice.transport || ''}</td>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Vehicle Number</td>
                <td style={{ padding: '2px' }}>{invoice.vehicleNumber || ''}</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Transport ID</td>
                <td style={{ padding: '2px' }}>{invoice.transportId || ''}</td>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Total Outstanding</td>
                <td style={{ padding: '2px' }}>0.00</td>
              </tr>
              <tr>
                <td style={{ padding: '2px', fontWeight: 'bold' }}>Payment Received</td>
                <td style={{ padding: '2px' }}>14,607.00</td>
                <td></td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Items Table */}
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        border: '1px solid #000',
        marginBottom: '15px',
        fontSize: '9px'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#e3f2fd' }}>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '30px' }}>Sr. No.</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '200px' }}>Name of Product / Service</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '80px' }}>HSN / SAC</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '50px' }}>Grams</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '50px' }}>Rate</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '70px' }}>Taxable Value</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }} colSpan="2">CGST</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }} colSpan="2">SGST</th>
            <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center', width: '70px' }}>Total</th>
          </tr>
          <tr style={{ backgroundColor: '#e3f2fd' }}>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
            <th style={{ border: '1px solid #000', padding: '3px', textAlign: 'center', width: '30px' }}>%</th>
            <th style={{ border: '1px solid #000', padding: '3px', textAlign: 'center', width: '50px' }}>Amount</th>
            <th style={{ border: '1px solid #000', padding: '3px', textAlign: 'center', width: '30px' }}>%</th>
            <th style={{ border: '1px solid #000', padding: '3px', textAlign: 'center', width: '50px' }}>Amount</th>
            <th style={{ border: '1px solid #000', padding: '3px' }}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{index + 1}</td>
              <td style={{ border: '1px solid #000', padding: '4px' }}>
                <div style={{ fontWeight: 'bold' }}>{item.name || `Item ${index + 1}`}</div>
                <div style={{ fontSize: '8px', color: '#666' }}>{item.description || ''}</div>
              </td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{item.hsn || '84807900'}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{item.quantity || '12.000'}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{parseFloat(item.rate || item.amount || 0).toFixed(4)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{parseFloat(item.amount || 0).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>14.00</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{(parseFloat(item.amount || 0) * 0.14).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>14.00</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{(parseFloat(item.amount || 0) * 0.14).toFixed(2)}</td>
              <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>{(parseFloat(item.amount || 0) * 1.28).toFixed(2)}</td>
            </tr>
          ))}
          
          {/* Total Row */}
          <tr style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }} colSpan="5">Total</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{parseFloat(subTotal || 0).toFixed(2)}</td>
            <td style={{ border: '1px solid #000', padding: '6px' }}></td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.14).toFixed(2)}</td>
            <td style={{ border: '1px solid #000', padding: '6px' }}></td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.14).toFixed(2)}</td>
            <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{parseFloat(grandTotal || 0).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      {/* Bottom Section */}
      {isLastPage && showDetailedFooter && (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          {/* Left Column */}
          <div style={{ flex: '1' }}>
            <div style={{
              border: '1px solid #000',
              padding: '8px',
              marginBottom: '10px',
              backgroundColor: '#f9f9f9'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Total in words</div>
              <div style={{ textTransform: 'uppercase', fontSize: '10px', fontWeight: 'bold' }}>
                {convertToWords(parseFloat(grandTotal || 0))}
              </div>
            </div>

            <div style={{
              border: '1px solid #000',
              padding: '8px',
              backgroundColor: '#e3f2fd'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '8px', textAlign: 'center' }}>Bank Details</div>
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
                    <td style={{ padding: '2px', fontWeight: 'bold' }}>Bank Account Number</td>
                    <td style={{ padding: '2px' }}>{yourCompany.accountNumber || ''}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '2px', fontWeight: 'bold' }}>Bank Branch IFSC</td>
                    <td style={{ padding: '2px' }}>{yourCompany.ifscCode || ''}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{
              border: '1px solid #000',
              borderTop: 'none',
              padding: '8px',
              fontSize: '8px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Terms and Conditions</div>
              <div>1. Subject to our Ahmedabad Jurisdiction</div>
              <div>2. Thank You For Your Business</div>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ flex: '1' }}>
            <table style={{
              width: '100%',
              border: '1px solid #000',
              borderCollapse: 'collapse',
              fontSize: '10px',
              marginBottom: '10px'
            }}>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Taxable Amount</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{parseFloat(subTotal || 0).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Add : CGST</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.14).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Add : SGST</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.14).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Total Tax</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right' }}>{(parseFloat(subTotal || 0) * 0.28).toFixed(2)}</td>
                </tr>
                <tr style={{ backgroundColor: '#4caf50', color: 'white' }}>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>Total Amount After Tax</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'right', fontWeight: 'bold' }}>₹ {parseFloat(grandTotal || 0).toFixed(2)}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontSize: '8px' }} colSpan="2">(E & O.E.)</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '6px', fontWeight: 'bold' }}>GST Payable on Reverse Charge</td>
                  <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }}>N.A.</td>
                </tr>
              </tbody>
            </table>

            <div style={{
              border: '1px solid #000',
              padding: '8px',
              textAlign: 'center',
              fontSize: '8px',
              marginBottom: '10px'
            }}>
              Certified that the particulars given above are true and correct
            </div>

            <div style={{
              border: '1px solid #000',
              padding: '15px',
              textAlign: 'center',
              backgroundColor: '#f9f9f9'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>For Demo</div>
              <div style={{
                width: '60px',
                height: '40px',
                background: 'linear-gradient(45deg, #4caf50, #8bc34a)',
                margin: '10px auto',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '8px',
                fontWeight: 'bold'
              }}>
                Company
              </div>
              <div style={{ fontSize: '8px', fontWeight: 'bold', marginTop: '15px' }}>Authorised Signatory</div>
            </div>
          </div>
        </div>
      )}

      {/* Separator line */}
      <div style={{
        borderBottom: '2px dashed #000',
        margin: '20px 0',
        textAlign: 'center'
      }}></div>
    </div>
  );
};

export default Template3;
