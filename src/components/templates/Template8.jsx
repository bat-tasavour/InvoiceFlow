
import React from 'react';

const Template8 = ({ data }) => {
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
      color: '#1a202c',
      backgroundColor: '#ffffff',
      padding: '15px',
      boxSizing: 'border-box',
      lineHeight: '1.4'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{ marginBottom: '18px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#ffffff',
            padding: '18px',
            borderRadius: '8px',
            marginBottom: '15px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ 
                  margin: 0, 
                  fontSize: '18px', 
                  fontWeight: 'bold',
                  marginBottom: '4px',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  {yourCompany.name || 'TECH INNOVATIONS'}
                </h1>
                <div style={{ fontSize: '9px', opacity: '0.9', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                  {yourCompany.address || 'Innovation Hub, Tech City'}<br/>
                  {yourCompany.phone || '+1 (555) 123-4567'} | {yourCompany.email || 'hello@techinnovations.com'}
                </div>
              </div>
              <div style={{ 
                backgroundColor: 'rgba(255,255,255,0.2)', 
                padding: '12px 15px',
                borderRadius: '6px',
                textAlign: 'center',
                backdropFilter: 'blur(10px)'
              }}>
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>INVOICE</h2>
                <div style={{ fontSize: '9px', marginTop: '3px', fontFamily: 'Arial, sans-serif' }}>
                  #{invoice.number || 'INV-001'}
                </div>
              </div>
            </div>
          </div>
          
          {/* Invoice Info Cards */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ 
              flex: 1,
              backgroundColor: '#f7fafc',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #667eea'
            }}>
              <div style={{ fontSize: '8px', color: '#718096', marginBottom: '4px', fontFamily: 'Arial, sans-serif' }}>INVOICE DATE</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#2d3748', fontFamily: 'Arial, sans-serif' }}>
                {invoice.date || new Date().toLocaleDateString()}
              </div>
            </div>
            <div style={{ 
              flex: 1,
              backgroundColor: '#f7fafc',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #764ba2'
            }}>
              <div style={{ fontSize: '8px', color: '#718096', marginBottom: '4px', fontFamily: 'Arial, sans-serif' }}>DUE DATE</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#2d3748', fontFamily: 'Arial, sans-serif' }}>
                {invoice.dueDate || new Date().toLocaleDateString()}
              </div>
            </div>
            <div style={{ 
              flex: 1,
              backgroundColor: '#f7fafc',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #48bb78'
            }}>
              <div style={{ fontSize: '8px', color: '#718096', marginBottom: '4px', fontFamily: 'Arial, sans-serif' }}>PAYMENT TERMS</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#2d3748', fontFamily: 'Arial, sans-serif' }}>
                Net 30 Days
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div style={{ display: 'flex', gap: '18px', marginBottom: '18px' }}>
            <div style={{ 
              flex: 1,
              backgroundColor: '#ffffff',
              padding: '15px',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ 
                margin: '0 0 10px 0', 
                fontSize: '10px', 
                fontWeight: 'bold', 
                color: '#667eea',
                textTransform: 'uppercase',
                letterSpacing: '0.3px',
                fontFamily: 'Arial, sans-serif'
              }}>
                Bill To
              </h3>
              <div style={{ fontSize: '9px', lineHeight: '1.5', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                <div style={{ fontWeight: 'bold', fontSize: '10px', color: '#2d3748', marginBottom: '4px' }}>
                  {billTo.name || 'Client Company'}
                </div>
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
                padding: '15px',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                border: '1px solid #e2e8f0'
              }}>
                <h3 style={{ 
                  margin: '0 0 10px 0', 
                  fontSize: '10px', 
                  fontWeight: 'bold', 
                  color: '#764ba2',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3px',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  Ship To
                </h3>
                <div style={{ fontSize: '9px', lineHeight: '1.5', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '10px', color: '#2d3748', marginBottom: '4px' }}>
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
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          border: '1px solid #e2e8f0'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)', color: '#ffffff' }}>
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
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc',
                    borderBottom: '1px solid #e2e8f0'
                  }}>
                    <td style={{ 
                      padding: '8px', 
                      fontSize: '9px',
                      textAlign: 'center',
                      color: '#667eea',
                      fontWeight: 'bold',
                      fontFamily: 'Arial, sans-serif'
                    }}>
                      {index + 1}
                    </td>
                    <td style={{ padding: '8px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                      <div style={{ fontWeight: 'bold', color: '#2d3748', marginBottom: '2px' }}>
                        {item.name || item.description || 'Service/Product'}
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
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ 
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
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
                borderTop: '2px solid #e2e8f0',
                paddingTop: '12px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontSize: '11px', 
                  fontWeight: 'bold',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  <span style={{ color: '#667eea' }}>Total Amount:</span>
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
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          padding: '18px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: '60%' }}>
              <h4 style={{ 
                margin: '0 0 10px 0', 
                fontSize: '10px', 
                color: '#667eea', 
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.3px',
                fontFamily: 'Arial, sans-serif'
              }}>
                Payment Information
              </h4>
              <div style={{ fontSize: '8px', lineHeight: '1.6', color: '#4a5568', fontFamily: 'Arial, sans-serif' }}>
                • Payment due within 30 days of invoice date<br/>
                • Accepted payment methods: Bank transfer, Credit card<br/>
                • For questions, contact: {yourCompany.email || 'billing@company.com'}<br/>
                • Late payments subject to 1.5% monthly fee
              </div>
            </div>
            <div style={{ width: '35%', textAlign: 'center' }}>
              <div style={{ marginBottom: '35px' }}>
                <div style={{ 
                  fontSize: '9px', 
                  color: '#718096', 
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3px',
                  fontFamily: 'Arial, sans-serif'
                }}>
                  Authorized Signature
                </div>
                <div style={{ 
                  borderBottom: '2px solid #667eea', 
                  width: '100px', 
                  margin: '20px auto 8px' 
                }}></div>
                <div style={{ fontSize: '8px', color: '#718096', fontFamily: 'Arial, sans-serif' }}>
                  {yourCompany.name || 'Company Name'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template8;
