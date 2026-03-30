import React from 'react';

const Template10 = ({ data }) => {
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
      backgroundColor: 'white',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      {isFirstPage && (
        <div style={{ marginBottom: '25px' }}>
          <div style={{ 
            backgroundColor: '#2d5d3e',
            color: 'white',
            padding: '20px',
            borderRadius: '0',
            marginBottom: '20px',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '0',
              right: '0',
              width: '0',
              height: '0',
              borderLeft: '50px solid #f7fafc',
              borderTop: '50px solid transparent'
            }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {/* Company Logo */}
                {yourCompany.logo && (
                  <div style={{ 
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    padding: '8px',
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
                    fontSize: '26px', 
                    fontWeight: 'bold',
                    marginBottom: '5px'
                  }}>
                    {yourCompany.name || 'BUILDRITE CONSTRUCTION'}
                  </h1>
                  <div style={{ fontSize: '11px', opacity: '0.9', lineHeight: '1.4' }}>
                    {yourCompany.address || 'Construction Avenue, Builder City'}<br/>
                    License: {yourCompany.license || 'LIC-123456'} | {yourCompany.phone || '+1 (555) 123-4567'}
                  </div>
                </div>
              </div>
              <div style={{ 
                backgroundColor: 'rgba(255,255,255,0.15)', 
                padding: '15px 20px',
                borderRadius: '0',
                textAlign: 'center',
                border: '2px solid rgba(255,255,255,0.3)'
              }}>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold' }}>INVOICE</h2>
                <div style={{ fontSize: '11px', marginTop: '5px' }}>
                  No. {invoice.number || 'INV-001'}
                </div>
              </div>
            </div>
          </div>
          
          {/* Project Information */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '15px',
            marginBottom: '25px'
          }}>
            <div style={{ 
              backgroundColor: '#f0f4f8',
              padding: '15px',
              borderLeft: '4px solid #2d5d3e'
            }}>
              <div style={{ fontSize: '10px', color: '#2d5d3e', fontWeight: 'bold', marginBottom: '5px' }}>
                PROJECT DATE
              </div>
              <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#2d3748' }}>
                {invoice.date || new Date().toLocaleDateString()}
              </div>
            </div>
            <div style={{ 
              backgroundColor: '#f0f4f8',
              padding: '15px',
              borderLeft: '4px solid #2d5d3e'
            }}>
              <div style={{ fontSize: '10px', color: '#2d5d3e', fontWeight: 'bold', marginBottom: '5px' }}>
                COMPLETION DATE
              </div>
              <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#2d3748' }}>
                {invoice.dueDate || new Date().toLocaleDateString()}
              </div>
            </div>
            <div style={{ 
              backgroundColor: '#f0f4f8',
              padding: '15px',
              borderLeft: '4px solid #2d5d3e'
            }}>
              <div style={{ fontSize: '10px', color: '#2d5d3e', fontWeight: 'bold', marginBottom: '5px' }}>
                CONTRACT NO.
              </div>
              <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#2d3748' }}>
                {invoice.contract || 'CON-2024-001'}
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div style={{ display: 'flex', gap: '25px', marginBottom: '25px' }}>
            <div style={{ 
              flex: 1,
              backgroundColor: 'white',
              padding: '20px',
              border: '2px solid #e2e8f0',
              borderTop: '4px solid #2d5d3e'
            }}>
              <h3 style={{ 
                margin: '0 0 15px 0', 
                fontSize: '13px', 
                fontWeight: 'bold', 
                color: '#2d5d3e',
                textTransform: 'uppercase'
              }}>
                ⚡ Client Information
              </h3>
              <div style={{ fontSize: '11px', lineHeight: '1.5', color: '#4a5568' }}>
                <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#2d3748', marginBottom: '5px' }}>
                  {billTo.name || 'Client Name'}
                </div>
                {billTo.address || 'Project Address'}<br/>
                {billTo.city || 'City'}, {billTo.state || 'State'} {billTo.zip || 'ZIP'}<br/>
                <strong>Contact:</strong> {billTo.phone || 'Phone'}<br/>
                <strong>Email:</strong> {billTo.email || 'email@client.com'}
              </div>
            </div>
            
            {shipTo && shipTo.name && (
              <div style={{ 
                flex: 1,
                backgroundColor: 'white',
                padding: '20px',
                border: '2px solid #e2e8f0',
                borderTop: '4px solid #2d5d3e'
              }}>
                <h3 style={{ 
                  margin: '0 0 15px 0', 
                  fontSize: '13px', 
                  fontWeight: 'bold', 
                  color: '#2d5d3e',
                  textTransform: 'uppercase'
                }}>
                  🏗️ Job Site
                </h3>
                <div style={{ fontSize: '11px', lineHeight: '1.5', color: '#4a5568' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#2d3748', marginBottom: '5px' }}>
                    {shipTo.name}
                  </div>
                  {shipTo.address}<br/>
                  {shipTo.city}, {shipTo.state} {shipTo.zip}<br/>
                  <strong>Site Contact:</strong> {shipTo.phone}<br/>
                  <strong>Supervisor:</strong> {shipTo.supervisor || 'Site Supervisor'}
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
          border: '2px solid #e2e8f0',
          borderTop: '4px solid #2d5d3e'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#2d5d3e', color: 'white' }}>
                <th style={{ padding: '15px 10px', textAlign: 'left', fontSize: '11px', fontWeight: 'bold' }}>
                  Item #
                </th>
                <th style={{ padding: '15px 10px', textAlign: 'left', fontSize: '11px', fontWeight: 'bold' }}>
                  Description of Work/Materials
                </th>
                <th style={{ padding: '15px 10px', textAlign: 'center', fontSize: '11px', fontWeight: 'bold' }}>
                  Qty/Units
                </th>
                <th style={{ padding: '15px 10px', textAlign: 'right', fontSize: '11px', fontWeight: 'bold' }}>
                  Unit Rate
                </th>
                <th style={{ padding: '15px 10px', textAlign: 'right', fontSize: '11px', fontWeight: 'bold' }}>
                  Total Cost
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
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f7fafc',
                    borderBottom: '1px solid #e2e8f0'
                  }}>
                    <td style={{ 
                      padding: '12px 10px', 
                      fontSize: '10px',
                      textAlign: 'center',
                      color: '#2d5d3e',
                      fontWeight: 'bold'
                    }}>
                      {(index + 1).toString().padStart(3, '0')}
                    </td>
                    <td style={{ padding: '12px 10px', fontSize: '10px' }}>
                      <div style={{ fontWeight: 'bold', color: '#2d3748', marginBottom: '3px' }}>
                        {item.name || item.description || 'Construction Item'}
                      </div>
                      {item.description && item.name && (
                        <div style={{ color: '#718096', fontSize: '9px', lineHeight: '1.3' }}>
                          {item.description}
                        </div>
                      )}
                      {item.specifications && (
                        <div style={{ color: '#4a5568', fontSize: '9px', fontStyle: 'italic', marginTop: '2px' }}>
                          Specs: {item.specifications}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 10px', fontSize: '10px', textAlign: 'center', color: '#4a5568' }}>
                      {quantity} {item.unit || 'units'}
                    </td>
                    <td style={{ padding: '12px 10px', fontSize: '10px', textAlign: 'right', color: '#4a5568' }}>
                      {formatCurrency(rate)}
                    </td>
                    <td style={{ 
                      padding: '12px 10px', 
                      fontSize: '11px', 
                      textAlign: 'right',
                      color: '#2d3748',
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '25px' }}>
          <div style={{ 
            width: '380px',
            backgroundColor: 'white',
            border: '2px solid #e2e8f0',
            borderTop: '4px solid #2d5d3e'
          }}>
            <div style={{ 
              backgroundColor: '#f0f4f8',
              padding: '12px 20px', 
              fontSize: '12px', 
              fontWeight: 'bold',
              color: '#2d5d3e',
              borderBottom: '1px solid #e2e8f0'
            }}>
              🔨 PROJECT COST SUMMARY
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '11px' }}>
                <span style={{ color: '#718096' }}>Materials & Labor:</span>
                <span style={{ color: '#2d3748', fontWeight: 'bold' }}>{formatCurrency(subTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '11px' }}>
                <span style={{ color: '#718096' }}>Tax (18% GST):</span>
                <span style={{ color: '#2d3748', fontWeight: 'bold' }}>{formatCurrency(taxAmount)}</span>
              </div>
              <hr style={{ border: '1px solid #e2e8f0', margin: '12px 0' }} />
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                fontSize: '14px', 
                fontWeight: 'bold',
                backgroundColor: '#f0f4f8',
                padding: '10px',
                margin: '0 -20px -20px -20px'
              }}>
                <span style={{ color: '#2d5d3e' }}>TOTAL PROJECT COST:</span>
                <span style={{ color: '#2d3748' }}>{formatCurrency(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {isLastPage && showDetailedFooter && (
        <div style={{ 
          backgroundColor: '#f7fafc',
          padding: '25px',
          border: '2px solid #e2e8f0',
          borderTop: '4px solid #2d5d3e'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: '60%' }}>
              <h4 style={{ 
                margin: '0 0 15px 0', 
                fontSize: '12px', 
                color: '#2d5d3e', 
                fontWeight: 'bold'
              }}>
                🏗️ PROJECT TERMS & CONDITIONS
              </h4>
              <div style={{ fontSize: '10px', lineHeight: '1.6', color: '#4a5568' }}>
                • Payment due within 30 days of project completion<br/>
                • Materials warranty: 1 year from completion date<br/>
                • Workmanship warranty: 2 years from completion date<br/>
                • Change orders require written approval<br/>
                • Final payment due upon satisfactory completion
              </div>
              
              <div style={{ marginTop: '15px', fontSize: '10px', color: '#2d5d3e', fontWeight: 'bold' }}>
                License: {yourCompany.license || 'LIC-123456'} | Insured & Bonded
              </div>
            </div>
            <div style={{ width: '35%', textAlign: 'center' }}>
              <div style={{ marginBottom: '40px' }}>
                <div style={{ 
                  fontSize: '11px', 
                  color: '#2d5d3e', 
                  marginBottom: '10px',
                  fontWeight: 'bold'
                }}>
                  Project Manager
                </div>
                <div style={{ 
                  borderBottom: '2px solid #2d5d3e', 
                  width: '120px', 
                  margin: '30px auto 10px' 
                }}></div>
                <div style={{ fontSize: '9px', color: '#718096' }}>
                  {yourCompany.name || 'Construction Company'}
                </div>
                <div style={{ fontSize: '9px', color: '#718096', marginTop: '5px' }}>
                  Licensed Contractor
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template10;
