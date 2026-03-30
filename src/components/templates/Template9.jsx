
import React from 'react';

const Template9 = ({ data }) => {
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
    showAmountInWords = true,
    notes = '',
    terms = ''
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
      padding: '18px',
      boxSizing: 'border-box',
      lineHeight: '1.4'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            marginBottom: '18px',
            paddingBottom: '15px',
            borderBottom: '3px solid #06b6d4'
          }}>
            <div style={{ 
              width: '45px',
              height: '45px',
              backgroundColor: '#06b6d4',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px',
              color: '#ffffff',
              fontSize: '18px',
              fontWeight: 'bold',
              fontFamily: 'Arial, sans-serif'
            }}>
              {(yourCompany.name || 'SAMPLE').charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ 
                margin: 0, 
                fontSize: '20px', 
                fontWeight: 'bold',
                color: '#2d3748',
                marginBottom: '4px',
                fontFamily: 'Arial, sans-serif'
              }}>
                {yourCompany.name}
              </h1>
              <div style={{ fontSize: '9px', color: '#718096', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                {yourCompany.address}<br/>
                {yourCompany.phone} • {yourCompany.email}
              </div>
            </div>
            <div style={{ 
              textAlign: 'right',
              padding: '12px 15px',
              backgroundColor: '#cffafe',
              borderRadius: '12px',
              border: '2px solid #06b6d4'
            }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#0891b2', fontFamily: 'Arial, sans-serif' }}>
                INVOICE
              </h2>
              <div style={{ fontSize: '9px', color: '#0e7490', marginTop: '4px', fontFamily: 'Arial, sans-serif' }}>
                #{invoice.number}
              </div>
            </div>
          </div>
          
          {/* Date Information */}
          <div style={{ 
            display: 'flex', 
            gap: '15px',
            marginBottom: '18px',
            backgroundColor: '#f0fdfa',
            padding: '12px',
            borderRadius: '8px',
            borderLeft: '5px solid #06b6d4'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '8px', color: '#0e7490', fontWeight: 'bold', marginBottom: '2px', fontFamily: 'Arial, sans-serif' }}>
                INVOICE DATE
              </div>
              <div style={{ fontSize: '10px', color: '#2d3748', fontFamily: 'Arial, sans-serif' }}>
                {invoice.date}
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '8px', color: '#0e7490', fontWeight: 'bold', marginBottom: '2px', fontFamily: 'Arial, sans-serif' }}>
                DUE DATE
              </div>
              <div style={{ fontSize: '10px', color: '#2d3748', fontFamily: 'Arial, sans-serif' }}>
                {invoice.dueDate}
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '8px', color: '#0e7490', fontWeight: 'bold', marginBottom: '2px', fontFamily: 'Arial, sans-serif' }}>
                SERVICE PERIOD
              </div>
              <div style={{ fontSize: '10px', color: '#2d3748', fontFamily: 'Arial, sans-serif' }}>
                {invoice.servicePeriod || 'Current Month'}
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div style={{ display: 'flex', gap: '18px', marginBottom: '18px' }}>
            <div style={{ 
              flex: 1,
              backgroundColor: '#ffffff',
              padding: '15px',
              borderRadius: '12px',
              border: '2px solid #cffafe',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '-8px',
                left: '15px',
                backgroundColor: '#06b6d4',
                color: '#ffffff',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '8px',
                fontWeight: 'bold',
                fontFamily: 'Arial, sans-serif'
              }}>
                BILL TO
              </div>
              <div style={{ fontSize: '9px', lineHeight: '1.5', color: '#4a5568', marginTop: '8px', fontFamily: 'Arial, sans-serif' }}>
                <div style={{ fontWeight: 'bold', fontSize: '11px', color: '#2d3748', marginBottom: '4px' }}>
                  {billTo.name}
                </div>
                {billTo.address}<br/>
                {billTo.city}, {billTo.state} {billTo.zip}<br/>
                <strong>Phone:</strong> {billTo.phone}<br/>
                <strong>Email:</strong> {billTo.email}
              </div>
            </div>
            
            {shipTo && shipTo.name && (
              <div style={{ 
                flex: 1,
                backgroundColor: '#ffffff',
                padding: '15px',
                borderRadius: '12px',
                border: '2px solid #cffafe',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  left: '15px',
                  backgroundColor: '#06b6d4',
                  color: '#ffffff',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '8px',
                  fontWeight: 'bold',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  SHIP TO
                </div>
                <div style={{ fontSize: '9px', lineHeight: '1.5', color: '#4a5568', marginTop: '8px', fontFamily: 'Arial, sans-serif' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '11px', color: '#2d3748', marginBottom: '4px' }}>
                    {shipTo.name}
                  </div>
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
      <div style={{ marginBottom: '18px' }}>
        <div style={{ 
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '2px solid #cffafe'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#06b6d4', color: '#ffffff' }}>
                <th style={{ padding: '10px 8px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                  #
                </th>
                <th style={{ padding: '10px 8px', textAlign: 'left', fontSize: '9px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                  Description
                </th>
                <th style={{ padding: '10px 8px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                  Qty
                </th>
                <th style={{ padding: '10px 8px', textAlign: 'right', fontSize: '9px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                  Rate
                </th>
                <th style={{ padding: '10px 8px', textAlign: 'right', fontSize: '9px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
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
                  <tr key={index} style={{ 
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f0fdfa',
                    borderBottom: '1px solid #cffafe'
                  }}>
                    <td style={{ 
                      padding: '8px', 
                      fontSize: '9px',
                      textAlign: 'center',
                      color: '#06b6d4',
                      fontWeight: 'bold',
                      fontFamily: 'Arial, sans-serif'
                    }}>
                      {index + 1}
                    </td>
                    <td style={{ padding: '8px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                      <div style={{ fontWeight: 'bold', color: '#2d3748', marginBottom: '2px' }}>
                        {item.name || item.description}
                      </div>
                      {item.description && item.name && (
                        <div style={{ color: '#718096', fontSize: '8px' }}>
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '8px', fontSize: '9px', textAlign: 'center', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                      {quantity} {item.unit || ''}
                    </td>
                    <td style={{ padding: '8px', fontSize: '9px', textAlign: 'right', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                      {formatCurrency(rate)}
                    </td>
                    <td style={{ 
                      padding: '8px', 
                      fontSize: '9px', 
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
      </div>

      {/* Totals Section */}
      {isLastPage && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
          <div style={{ 
            width: '280px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '2px solid #cffafe'
          }}>
            <div style={{ 
              backgroundColor: '#06b6d4',
              color: '#ffffff', 
              padding: '10px 12px', 
              fontSize: '10px', 
              fontWeight: 'bold',
              fontFamily: 'Arial, sans-serif'
            }}>
              INVOICE TOTAL
            </div>
            <div style={{ padding: '15px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                <span style={{ color: '#718096' }}><strong>Subtotal:</strong></span>
                <span style={{ color: '#2d3748', fontWeight: 'bold' }}>{formatCurrency(subTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                <span style={{ color: '#718096' }}><strong>Tax (18% GST):</strong></span>
                <span style={{ color: '#2d3748', fontWeight: 'bold' }}>{formatCurrency(taxAmount)}</span>
              </div>
              <div style={{ 
                borderTop: '2px solid #cffafe',
                paddingTop: '12px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontSize: '11px', 
                  fontWeight: 'bold',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  <span style={{ color: '#06b6d4' }}>Total Amount:</span>
                  <span style={{ color: '#2d3748' }}>{formatCurrency(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {isLastPage && showDetailedFooter && (
        <div style={{ 
          backgroundColor: '#f0fdfa',
          borderRadius: '12px',
          padding: '18px',
          border: '2px solid #cffafe'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: '60%' }}>
              <h4 style={{ 
                margin: '0 0 10px 0', 
                fontSize: '10px', 
                color: '#06b6d4', 
                fontWeight: 'bold',
                fontFamily: 'Arial, sans-serif'
              }}>
                Terms & Conditions
              </h4>
              <div style={{ fontSize: '8px', lineHeight: '1.6', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                {terms || 'Payment due within 30 days. Late payments subject to fees. Thank you for your business.'}
              </div>
              {notes && (
                <div style={{ marginTop: '8px' }}>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#06b6d4', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Notes:</h4>
                  <div style={{ fontSize: '8px', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                    {notes}
                  </div>
                </div>
              )}
            </div>
            <div style={{ width: '35%', textAlign: 'center' }}>
              <div style={{ marginBottom: '35px' }}>
                <div style={{ 
                  fontSize: '9px', 
                  color: '#718096', 
                  marginBottom: '8px',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  Authorized Signature
                </div>
                <div style={{ 
                  borderBottom: '2px solid #06b6d4', 
                  width: '100px', 
                  margin: '20px auto 8px' 
                }}></div>
                <div style={{ fontSize: '8px', color: '#718096', fontFamily: 'Arial, sans-serif' }}>
                  {yourCompany.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template9;
