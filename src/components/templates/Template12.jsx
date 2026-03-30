
import React from 'react';

const Template12 = ({ data }) => {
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
      color: '#1a202c',
      backgroundColor: 'white',
      padding: '25px',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{ marginBottom: '30px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 50%, #8b5cf6 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            marginBottom: '25px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '100px',
              height: '100px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '50%'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-30px',
              left: '-30px',
              width: '60px',
              height: '60px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '50%'
            }}></div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
              <div>
                <h1 style={{ 
                  margin: 0, 
                  fontSize: '28px', 
                  fontWeight: 'bold',
                  marginBottom: '8px'
                }}>
                  {yourCompany.name}
                </h1>
                <div style={{ fontSize: '12px', opacity: '0.9', lineHeight: '1.4' }}>
                  {yourCompany.address}<br/>
                  📞 {yourCompany.phone} | ✉️ {yourCompany.email}
                </div>
              </div>
              <div style={{ 
                backgroundColor: 'rgba(255,255,255,0.95)', 
                color: '#5b21b6',
                padding: '20px',
                borderRadius: '15px',
                textAlign: 'center',
                minWidth: '150px'
              }}>
                <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>INVOICE</h2>
                <div style={{ fontSize: '12px', marginTop: '8px', fontWeight: 'bold' }}>
                  #{invoice.number}
                </div>
              </div>
            </div>
          </div>
          
          {/* Invoice Details Grid */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px',
            marginBottom: '25px'
          }}>
            <div style={{ 
              backgroundColor: '#f3e8ff',
              padding: '15px',
              borderRadius: '10px',
              borderLeft: '4px solid #7c3aed'
            }}>
              <div style={{ fontSize: '10px', color: '#5b21b6', fontWeight: 'bold', marginBottom: '5px' }}>
                📅 INVOICE DATE
              </div>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#1a202c' }}>
                {invoice.date}
              </div>
            </div>
            <div style={{ 
              backgroundColor: '#f0f9ff',
              padding: '15px',
              borderRadius: '10px',
              borderLeft: '4px solid #0ea5e9'
            }}>
              <div style={{ fontSize: '10px', color: '#0284c7', fontWeight: 'bold', marginBottom: '5px' }}>
                📋 DUE DATE
              </div>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#1a202c' }}>
                {invoice.dueDate}
              </div>
            </div>
            <div style={{ 
              backgroundColor: '#fef3c7',
              padding: '15px',
              borderRadius: '10px',
              borderLeft: '4px solid #f59e0b'
            }}>
              <div style={{ fontSize: '10px', color: '#d97706', fontWeight: 'bold', marginBottom: '5px' }}>
                💼 SERVICE PERIOD
              </div>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#1a202c' }}>
                {invoice.servicePeriod || 'Current Month'}
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div style={{ display: 'flex', gap: '25px', marginBottom: '25px' }}>
            <div style={{ 
              flex: 1,
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
              border: '1px solid #e5e7eb'
            }}>
              <h3 style={{ 
                margin: '0 0 15px 0', 
                fontSize: '14px', 
                fontWeight: 'bold', 
                color: '#7c3aed',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                👤 CLIENT DETAILS
              </h3>
              <div style={{ fontSize: '11px', lineHeight: '1.6', color: '#4a5568' }}>
                <div style={{ fontWeight: 'bold', fontSize: '13px', color: '#1a202c', marginBottom: '8px' }}>
                  {billTo.name}
                </div>
                📍 {billTo.address}<br/>
                🏙️ {billTo.city}, {billTo.state} {billTo.zip}<br/>
                📞 {billTo.phone}<br/>
                ✉️ {billTo.email}
              </div>
            </div>
            
            {shipTo && shipTo.name && (
              <div style={{ 
                flex: 1,
                backgroundColor: 'white',
                padding: '25px',
                borderRadius: '15px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
                border: '1px solid #e5e7eb'
              }}>
                <h3 style={{ 
                  margin: '0 0 15px 0', 
                  fontSize: '14px', 
                  fontWeight: 'bold', 
                  color: '#0ea5e9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  🚚 DELIVERY ADDRESS
                </h3>
                <div style={{ fontSize: '11px', lineHeight: '1.6', color: '#4a5568' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '13px', color: '#1a202c', marginBottom: '8px' }}>
                    {shipTo.name}
                  </div>
                  📍 {shipTo.address}<br/>
                  🏙️ {shipTo.city}, {shipTo.state} {shipTo.zip}<br/>
                  📞 {shipTo.phone}<br/>
                  ✉️ {shipTo.email}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Items Table */}
      <div style={{ marginBottom: '25px' }}>
        <div style={{ 
          backgroundColor: 'white',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
          border: '1px solid #e5e7eb'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'linear-gradient(90deg, #7c3aed 0%, #5b21b6 100%)', color: 'white' }}>
                <th style={{ padding: '18px 15px', textAlign: 'left', fontSize: '11px', fontWeight: 'bold' }}>
                  #
                </th>
                <th style={{ padding: '18px 15px', textAlign: 'left', fontSize: '11px', fontWeight: 'bold' }}>
                  Service Description
                </th>
                <th style={{ padding: '18px 15px', textAlign: 'center', fontSize: '11px', fontWeight: 'bold' }}>
                  Quantity
                </th>
                <th style={{ padding: '18px 15px', textAlign: 'right', fontSize: '11px', fontWeight: 'bold' }}>
                  Unit Price
                </th>
                <th style={{ padding: '18px 15px', textAlign: 'right', fontSize: '11px', fontWeight: 'bold' }}>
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
                  <tr key={index} style={{ 
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc',
                    borderBottom: '1px solid #e5e7eb'
                  }}>
                    <td style={{ 
                      padding: '15px', 
                      fontSize: '11px',
                      textAlign: 'center',
                      color: '#7c3aed',
                      fontWeight: 'bold'
                    }}>
                      {index + 1}
                    </td>
                    <td style={{ padding: '15px', fontSize: '10px' }}>
                      <div style={{ fontWeight: 'bold', color: '#1a202c', marginBottom: '5px', fontSize: '11px' }}>
                        {item.name || item.description}
                      </div>
                      {item.description && item.name && (
                        <div style={{ color: '#718096', fontSize: '9px', lineHeight: '1.4' }}>
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '15px', fontSize: '10px', textAlign: 'center', color: '#4a5568' }}>
                      {quantity} {item.unit || 'units'}
                    </td>
                    <td style={{ padding: '15px', fontSize: '10px', textAlign: 'right', color: '#4a5568' }}>
                      {formatCurrency(rate)}
                    </td>
                    <td style={{ 
                      padding: '15px', 
                      fontSize: '11px', 
                      textAlign: 'right',
                      color: '#1a202c',
                      fontWeight: 'bold'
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '30px' }}>
          <div style={{ 
            width: '400px',
            backgroundColor: 'white',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ 
              background: 'linear-gradient(90deg, #7c3aed 0%, #5b21b6 100%)',
              color: 'white', 
              padding: '15px 20px', 
              fontSize: '13px', 
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              💰 INVOICE SUMMARY
            </div>
            <div style={{ padding: '25px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '11px' }}>
                <span style={{ color: '#718096' }}>Subtotal:</span>
                <span style={{ color: '#1a202c', fontWeight: 'bold' }}>{formatCurrency(subTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '11px' }}>
                <span style={{ color: '#718096' }}>Tax (18% GST):</span>
                <span style={{ color: '#1a202c', fontWeight: 'bold' }}>{formatCurrency(taxAmount)}</span>
              </div>
              <div style={{ 
                borderTop: '2px solid #e5e7eb',
                paddingTop: '15px',
                backgroundColor: '#f3e8ff',
                margin: '15px -20px -25px -20px',
                padding: '20px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontSize: '16px', 
                  fontWeight: 'bold'
                }}>
                  <span style={{ color: '#7c3aed' }}>TOTAL AMOUNT:</span>
                  <span style={{ color: '#1a202c' }}>{formatCurrency(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {isLastPage && showDetailedFooter && (
        <div style={{ 
          backgroundColor: '#f8fafc',
          borderRadius: '15px',
          padding: '30px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: '65%' }}>
              <h4 style={{ 
                margin: '0 0 20px 0', 
                fontSize: '14px', 
                color: '#7c3aed', 
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                📋 Terms & Conditions
              </h4>
              <div style={{ fontSize: '10px', lineHeight: '1.8', color: '#4a5568' }}>
                {terms || 'Net 30 days from invoice date. 1.5% monthly service charge applies to late payments. Any disputes must be raised within 7 days. 100% satisfaction guarantee on all services.'}
              </div>
              {notes && (
                <div style={{ marginTop: '15px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#7c3aed', fontWeight: 'bold' }}>Notes:</h4>
                  <div style={{ fontSize: '10px', lineHeight: '1.6', color: '#4a5568' }}>
                    {notes}
                  </div>
                </div>
              )}
            </div>
            <div style={{ width: '30%', textAlign: 'center' }}>
              <div style={{ marginBottom: '50px' }}>
                <div style={{ 
                  fontSize: '12px', 
                  color: '#7c3aed', 
                  marginBottom: '15px',
                  fontWeight: 'bold'
                }}>
                  Authorized Representative
                </div>
                <div style={{ 
                  borderBottom: '2px solid #7c3aed', 
                  width: '120px', 
                  margin: '35px auto 15px' 
                }}></div>
                <div style={{ fontSize: '10px', color: '#718096' }}>
                  {yourCompany.name}
                </div>
                <div style={{ fontSize: '9px', color: '#a0aec0', marginTop: '5px' }}>
                  Consulting Services Division
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template12;
