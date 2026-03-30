import React from 'react';

const Template7 = ({ data }) => {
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
      color: '#2d3748',
      backgroundColor: '#ffffff',
      padding: '20px',
      boxSizing: 'border-box',
      lineHeight: '1.4'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '18px' }}>
            {/* Company Logo */}
            {yourCompany.logo && (
              <div style={{ 
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '12px'
              }}>
                <img 
                  src={yourCompany.logo} 
                  alt="Company Logo" 
                  style={{ 
                    maxHeight: '50px', 
                    maxWidth: '80px',
                    objectFit: 'contain'
                  }} 
                />
              </div>
            )}
            <h1 style={{ 
              margin: 0, 
              fontSize: '24px', 
              fontWeight: 'normal',
              color: '#2d3748',
              letterSpacing: '1px',
              marginBottom: '6px',
              fontFamily: 'Arial, sans-serif'
            }}>
              {yourCompany.name || 'ELEGANT DESIGNS'}
            </h1>
            <div style={{ 
              width: '80px', 
              height: '1px', 
              backgroundColor: '#e2e8f0', 
              margin: '0 auto',
              marginBottom: '10px'
            }}></div>
            <div style={{ fontSize: '9px', color: '#718096', lineHeight: '1.6', fontFamily: 'Arial, sans-serif' }}>
              {yourCompany.address || 'Business Address'}<br/>
              {yourCompany.phone || 'Phone'} • {yourCompany.email || 'email@company.com'}
            </div>
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '20px',
            paddingBottom: '15px',
            borderBottom: '1px solid #e2e8f0'
          }}>
            <div>
              <h2 style={{ 
                margin: 0, 
                fontSize: '20px', 
                fontWeight: 'normal',
                color: '#2d3748',
                letterSpacing: '0.5px',
                fontFamily: 'Arial, sans-serif'
              }}>
                Invoice
              </h2>
            </div>
            <div style={{ textAlign: 'right', fontSize: '9px', color: '#718096', fontFamily: 'Arial, sans-serif' }}>
              <div style={{ marginBottom: '4px' }}>
                <strong>Invoice Number:</strong> {invoice.number || 'INV-001'}
              </div>
              <div style={{ marginBottom: '4px' }}>
                <strong>Date:</strong> {invoice.date || new Date().toLocaleDateString()}
              </div>
              <div>
                <strong>Due Date:</strong> {invoice.dueDate || new Date().toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Bill To Section */}
          <div style={{ display: 'flex', gap: '30px', marginBottom: '20px' }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ 
                margin: '0 0 10px 0', 
                fontSize: '11px', 
                fontWeight: 'normal', 
                color: '#2d3748',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontFamily: 'Arial, sans-serif'
              }}>
                Bill To
              </h3>
              <div style={{ fontSize: '9px', lineHeight: '1.6', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>
                  {billTo.name || 'Client Name'}
                </div>
                {billTo.address || 'Client Address'}<br/>
                {billTo.city || 'City'}, {billTo.state || 'State'} {billTo.zip || 'ZIP'}<br/>
                {billTo.phone || 'Phone'}<br/>
                {billTo.email || 'email@client.com'}
              </div>
            </div>
            
            {shipTo && shipTo.name && (
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  margin: '0 0 10px 0', 
                  fontSize: '11px', 
                  fontWeight: 'normal', 
                  color: '#2d3748',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  Ship To
                </h3>
                <div style={{ fontSize: '9px', lineHeight: '1.6', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                  <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>
                    {shipTo.name}
                  </div>
                  {shipTo.address}<br/>
                  {shipTo.city}, {shipTo.state} {shipTo.zip}<br/>
                  {shipTo.phone}<br/>
                  {shipTo.email}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Items Table */}
      <div style={{ marginBottom: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ 
                padding: '10px 0', 
                textAlign: 'left', 
                fontSize: '9px', 
                fontWeight: 'normal',
                color: '#2d3748',
                borderBottom: '2px solid #e2e8f0',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontFamily: 'Arial, sans-serif'
              }}>
                Description
              </th>
              <th style={{ 
                padding: '10px 0', 
                textAlign: 'center', 
                fontSize: '9px', 
                fontWeight: 'normal',
                color: '#2d3748',
                borderBottom: '2px solid #e2e8f0',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontFamily: 'Arial, sans-serif'
              }}>
                Qty
              </th>
              <th style={{ 
                padding: '10px 0', 
                textAlign: 'right', 
                fontSize: '9px', 
                fontWeight: 'normal',
                color: '#2d3748',
                borderBottom: '2px solid #e2e8f0',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontFamily: 'Arial, sans-serif'
              }}>
                Rate
              </th>
              <th style={{ 
                padding: '10px 0', 
                textAlign: 'right', 
                fontSize: '9px', 
                fontWeight: 'normal',
                color: '#2d3748',
                borderBottom: '2px solid #e2e8f0',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontFamily: 'Arial, sans-serif'
              }}>
                Amount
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
                    padding: '10px 0', 
                    fontSize: '9px', 
                    borderBottom: '1px solid #f7fafc',
                    color: '#4a5568',
                    fontFamily: 'Arial, sans-serif'
                  }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '2px', color: '#2d3748' }}>
                      {item.name || item.description || 'Item'}
                    </div>
                    {item.description && item.name && (
                      <div style={{ fontSize: '8px', color: '#718096' }}>
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td style={{ 
                    padding: '10px 0', 
                    fontSize: '9px', 
                    borderBottom: '1px solid #f7fafc', 
                    textAlign: 'center',
                    color: '#4a5568',
                    fontFamily: 'Arial, sans-serif'
                  }}>
                    {quantity} {item.unit || ''}
                  </td>
                  <td style={{ 
                    padding: '10px 0', 
                    fontSize: '9px', 
                    borderBottom: '1px solid #f7fafc', 
                    textAlign: 'right',
                    color: '#4a5568',
                    fontFamily: 'Arial, sans-serif'
                  }}>
                    {formatCurrency(rate)}
                  </td>
                  <td style={{ 
                    padding: '10px 0', 
                    fontSize: '9px', 
                    borderBottom: '1px solid #f7fafc', 
                    textAlign: 'right',
                    color: '#2d3748',
                    fontWeight: 'bold',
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '25px' }}>
          <div style={{ width: '250px' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              padding: '8px 0',
              fontSize: '9px',
              color: '#4a5568',
              borderBottom: '1px solid #f7fafc',
              fontFamily: 'Arial, sans-serif'
            }}>
              <span><strong>Subtotal</strong></span>
              <span><strong>{formatCurrency(subTotal)}</strong></span>
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              padding: '8px 0',
              fontSize: '9px',
              color: '#4a5568',
              borderBottom: '1px solid #f7fafc',
              fontFamily: 'Arial, sans-serif'
            }}>
              <span><strong>Tax (18% GST)</strong></span>
              <span><strong>{formatCurrency(taxAmount)}</strong></span>
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              padding: '12px 0',
              fontSize: '11px', 
              fontWeight: 'bold',
              color: '#2d3748',
              borderTop: '2px solid #e2e8f0',
              marginTop: '8px',
              fontFamily: 'Arial, sans-serif'
            }}>
              <span>Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {isLastPage && showDetailedFooter && (
        <div style={{ 
          borderTop: '1px solid #e2e8f0', 
          paddingTop: '20px',
          marginTop: '20px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ width: '60%' }}>
              <h4 style={{ 
                margin: '0 0 10px 0', 
                fontSize: '10px', 
                color: '#2d3748', 
                fontWeight: 'normal',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontFamily: 'Arial, sans-serif'
              }}>
                Terms & Conditions
              </h4>
              <div style={{ fontSize: '8px', lineHeight: '1.6', color: '#718096', fontFamily: 'Arial, sans-serif' }}>
                Payment is due within 30 days. Late payments may be subject to fees. 
                Thank you for your business.
              </div>
            </div>
            <div style={{ width: '35%', textAlign: 'center' }}>
              <div style={{ marginBottom: '35px' }}>
                <div style={{ 
                  fontSize: '9px', 
                  color: '#718096', 
                  marginBottom: '4px',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  Authorized Signature
                </div>
                <div style={{ 
                  borderBottom: '1px solid #e2e8f0', 
                  width: '120px', 
                  margin: '25px auto 0' 
                }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template7;
