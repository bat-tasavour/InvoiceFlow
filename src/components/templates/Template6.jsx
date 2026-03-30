import React from 'react';

const Template6 = ({ data }) => {
  const {
    yourCompany = {},
    billTo = {},
    shipTo = {},
    invoice = {},
    items = [],
    subTotal = 0,
    taxAmount = 0,
    grandTotal = 0,
    isFirstPage = true,
    isLastPage = true,
    currentPage = 1,
    totalPages = 1,
    showDetailedFooter = true,
    showAmountInWords = true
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
      height: '100%', 
      fontFamily: 'Arial, sans-serif', 
      fontSize: '10px',
      color: '#000000',
      backgroundColor: '#ffffff',
      padding: '15px',
      boxSizing: 'border-box',
      lineHeight: '1.4'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{ marginBottom: '15px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            borderBottom: '3px solid #dc2626',
            paddingBottom: '12px'
          }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '15px' }}>
              {/* Company Logo */}
              {yourCompany.logo && (
                <div style={{ 
                  backgroundColor: '#ffffff',
                  padding: '8px',
                  border: '2px solid #dc2626',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <img 
                    src={yourCompany.logo} 
                    alt="Company Logo" 
                    style={{ 
                      maxHeight: '45px', 
                      maxWidth: '65px',
                      objectFit: 'contain'
                    }} 
                  />
                </div>
              )}
              <div>
                <h1 style={{ 
                  margin: 0, 
                  fontSize: '20px', 
                  fontWeight: 'bold',
                  color: '#dc2626',
                  marginBottom: '4px',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  {yourCompany.name || 'Sample Business Ltd'}
                </h1>
                <div style={{ fontSize: '9px', color: '#4b5563', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                  {yourCompany.address || '123 Business Avenue, Suite 100, City'}<br/>
                  <strong>Phone:</strong> {yourCompany.phone || '+1 (555) 000-0000'} | <strong>Email:</strong> {yourCompany.email || 'contact@samplebusiness.com'}<br/>
                  <strong>GST No:</strong> {yourCompany.gst || 'DEMO-GST-001'} | <strong>PAN:</strong> {yourCompany.pan || 'DEMO-PAN-001'}
                </div>
              </div>
            </div>
            <div style={{ 
              backgroundColor: '#dc2626', 
              color: '#ffffff', 
              padding: '12px 18px',
              borderRadius: '6px',
              textAlign: 'center'
            }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>INVOICE</h2>
              <div style={{ fontSize: '10px', marginTop: '3px', fontFamily: 'Arial, sans-serif' }}>
                #{invoice.number || 'INV-001'}
              </div>
            </div>
          </div>
          
          {/* Invoice Details */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            backgroundColor: '#f9fafb',
            padding: '12px',
            margin: '12px 0',
            borderLeft: '4px solid #dc2626'
          }}>
            <div>
              <div style={{ fontSize: '9px', color: '#dc2626', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Invoice Date:</div>
              <span style={{ fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>{invoice.date || new Date().toLocaleDateString()}</span>
            </div>
            <div>
              <div style={{ fontSize: '9px', color: '#dc2626', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Due Date:</div>
              <span style={{ fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>{invoice.dueDate || new Date().toLocaleDateString()}</span>
            </div>
            <div>
              <div style={{ fontSize: '9px', color: '#dc2626', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Payment Terms:</div>
              <span style={{ fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>Net 30 Days</span>
            </div>
          </div>

          {/* Bill To Section */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
            <div style={{ 
              flex: 1,
              backgroundColor: '#ffffff',
              padding: '12px',
              border: '1px solid #e5e7eb',
              borderRadius: '4px'
            }}>
              <h3 style={{ 
                margin: '0 0 8px 0', 
                fontSize: '11px', 
                fontWeight: 'bold', 
                color: '#dc2626',
                borderBottom: '1px solid #e5e7eb',
                paddingBottom: '4px',
                fontFamily: 'Arial, sans-serif'
              }}>
                BILL TO:
              </h3>
              <div style={{ fontSize: '9px', lineHeight: '1.5', fontFamily: 'Arial, sans-serif' }}>
                <div style={{ fontWeight: 'bold' }}>{billTo.name || 'Client Name'}</div>
                {billTo.address || 'Client Address'}<br/>
                {billTo.city || 'City'}, {billTo.state || 'State'} {billTo.zip || 'ZIP'}<br/>
                <strong>Phone:</strong> {billTo.phone || 'Phone'}<br/>
                <strong>Email:</strong> {billTo.email || 'email@client.com'}
              </div>
            </div>
            
            {shipTo && shipTo.name && (
              <div style={{ 
                flex: 1,
                backgroundColor: '#ffffff',
                padding: '12px',
                border: '1px solid #e5e7eb',
                borderRadius: '4px'
              }}>
                <h3 style={{ 
                  margin: '0 0 8px 0', 
                  fontSize: '11px', 
                  fontWeight: 'bold', 
                  color: '#dc2626',
                  borderBottom: '1px solid #e5e7eb',
                  paddingBottom: '4px',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  SHIP TO:
                </h3>
                <div style={{ fontSize: '9px', lineHeight: '1.5', fontFamily: 'Arial, sans-serif' }}>
                  <div style={{ fontWeight: 'bold' }}>{shipTo.name}</div>
                  {shipTo.address}<br/>
                  {shipTo.city}, {shipTo.state} {shipTo.zip}<br/>
                  <strong>Phone:</strong> {shipTo.phone}<br/>
                  <strong>Email:</strong> {shipTo.email}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Items Table */}
      <div style={{ marginBottom: '15px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#dc2626', color: '#ffffff' }}>
              <th style={{ padding: '8px 6px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', border: '1px solid #b91c1c', fontFamily: 'Arial, sans-serif' }}>
                #
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'left', fontSize: '9px', fontWeight: 'bold', border: '1px solid #b91c1c', fontFamily: 'Arial, sans-serif' }}>
                Description of Services/Products
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', border: '1px solid #b91c1c', fontFamily: 'Arial, sans-serif' }}>
                Qty
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'right', fontSize: '9px', fontWeight: 'bold', border: '1px solid #b91c1c', fontFamily: 'Arial, sans-serif' }}>
                Unit Price
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'right', fontSize: '9px', fontWeight: 'bold', border: '1px solid #b91c1c', fontFamily: 'Arial, sans-serif' }}>
                Total Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => {
              const quantity = parseFloat(item.quantity) || 0;
              const rate = parseFloat(item.amount) || 0;
              const amount = quantity * rate;
              
              return (
                <tr key={index}>
                  <td style={{ 
                    padding: '6px', 
                    fontSize: '9px', 
                    border: '1px solid #e5e7eb',
                    textAlign: 'center',
                    backgroundColor: '#fafafa',
                    fontFamily: 'Arial, sans-serif'
                  }}>
                    {index + 1}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e5e7eb', fontFamily: 'Arial, sans-serif' }}>
                    <div style={{ fontWeight: 'bold' }}>{item.name || item.description || 'Service/Product'}</div>
                    {item.description && item.name && (
                      <div style={{ color: '#6b7280', fontSize: '8px', marginTop: '2px' }}>
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e5e7eb', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
                    {quantity} {item.unit || 'units'}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e5e7eb', textAlign: 'right', fontFamily: 'Arial, sans-serif' }}>
                    {formatCurrency(rate)}
                  </td>
                  <td style={{ 
                    padding: '6px', 
                    fontSize: '9px', 
                    border: '1px solid #e5e7eb', 
                    textAlign: 'right',
                    backgroundColor: '#fef7f7',
                    fontFamily: 'Arial, sans-serif'
                  }}>
                    {formatCurrency(amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Totals Section */}
      {isLastPage && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '18px' }}>
          <div style={{ 
            width: '280px',
            border: '2px solid #dc2626',
            borderRadius: '6px',
            overflow: 'hidden'
          }}>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', padding: '8px', fontSize: '10px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
              INVOICE SUMMARY
            </div>
            <div style={{ padding: '12px', backgroundColor: '#ffffff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                <span><strong>Subtotal:</strong></span>
                <span><strong>{formatCurrency(subTotal)}</strong></span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                <span><strong>GST (18%):</strong></span>
                <span><strong>{formatCurrency(taxAmount)}</strong></span>
              </div>
              <hr style={{ border: '1px solid #e5e7eb', margin: '8px 0' }} />
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                fontSize: '11px', 
                fontWeight: 'bold',
                color: '#dc2626',
                fontFamily: 'Arial, sans-serif'
              }}>
                <span>Total Amount:</span>
                <span>{formatCurrency(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {isLastPage && showDetailedFooter && (
        <div style={{ 
          borderTop: '2px solid #dc2626', 
          paddingTop: '15px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: '60%' }}>
              <h4 style={{ margin: '0 0 8px 0', fontSize: '10px', color: '#dc2626', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                Payment Instructions:
              </h4>
              <div style={{ fontSize: '8px', lineHeight: '1.4', color: '#4b5563', fontFamily: 'Arial, sans-serif' }}>
                • Payment is due within 30 days of invoice date<br/>
                • Late payments subject to 1.5% monthly service charge<br/>
                • Make checks payable to: {yourCompany.name || 'Sample Business Ltd'}<br/>
                • Wire transfer details available upon request
              </div>
              
              <h4 style={{ margin: '12px 0 4px 0', fontSize: '10px', color: '#dc2626', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                Thank you for your business!
              </h4>
            </div>
            <div style={{ width: '35%', textAlign: 'right' }}>
              <div style={{ fontSize: '9px', fontWeight: 'bold', color: '#dc2626', marginBottom: '30px', fontFamily: 'Arial, sans-serif' }}>
                Authorized Signature
              </div>
              <div style={{ 
                borderBottom: '2px solid #dc2626', 
                width: '80%', 
                margin: '0 auto' 
              }}></div>
              <div style={{ fontSize: '8px', color: '#6b7280', marginTop: '4px', fontFamily: 'Arial, sans-serif' }}>
                {yourCompany.name || 'Sample Business Ltd'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template6;
