import React from 'react';

const Template5 = ({ data }) => {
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

  const numberToWords = (amount) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    
    const convertHundreds = (num) => {
      let result = '';
      if (Math.floor(num / 100) > 0) {
        result += ones[Math.floor(num / 100)] + ' Hundred ';
        num %= 100;
      }
      if (num >= 10 && num < 20) {
        result += teens[num - 10] + ' ';
      } else {
        result += tens[Math.floor(num / 10)] + ' ';
        result += ones[num % 10] + ' ';
      }
      return result;
    };

    if (amount === 0) return 'Zero Rupees Only';
    
    const crores = Math.floor(amount / 10000000);
    const lakhs = Math.floor((amount % 10000000) / 100000);
    const thousands = Math.floor((amount % 100000) / 1000);
    const hundreds = Math.floor(amount % 1000);
    
    let result = '';
    if (crores > 0) result += convertHundreds(crores) + 'Crore ';
    if (lakhs > 0) result += convertHundreds(lakhs) + 'Lakh ';
    if (thousands > 0) result += convertHundreds(thousands) + 'Thousand ';
    if (hundreds > 0) result += convertHundreds(hundreds);
    
    return result.trim() + ' Rupees Only';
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
        <div style={{ marginBottom: '12px' }}>
          <div style={{ 
            backgroundColor: '#f97316', 
            color: '#ffffff', 
            padding: '12px',
            borderRadius: '6px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {/* Company Logo */}
                {yourCompany.logo && (
                  <div style={{ 
                    backgroundColor: '#ffffff',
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
                        maxHeight: '40px', 
                        maxWidth: '60px',
                        objectFit: 'contain'
                      }} 
                    />
                  </div>
                )}
                <div>
                  <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>
                    {yourCompany.name}
                  </h1>
                  <p style={{ margin: '3px 0', fontSize: '10px', fontFamily: 'Arial, sans-serif' }}>
                    {yourCompany.address}
                  </p>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
                    <span><strong>Phone:</strong> {yourCompany.phone}</span>
                    <span><strong>Email:</strong> {yourCompany.email}</span>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>INVOICE</h2>
                <p style={{ margin: '3px 0', fontSize: '10px', fontFamily: 'Arial, sans-serif' }}>
                  <strong>Invoice #:</strong> {invoice.number}
                </p>
                <p style={{ margin: '3px 0', fontSize: '10px', fontFamily: 'Arial, sans-serif' }}>
                  <strong>Date:</strong> {invoice.date}
                </p>
              </div>
            </div>
          </div>
          
          {/* Bill To Section */}
          <div style={{ 
            display: 'flex', 
            gap: '20px',
            backgroundColor: '#f8fafc',
            padding: '12px',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            marginTop: '8px'
          }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '11px', fontWeight: 'bold', color: '#ea580c', fontFamily: 'Arial, sans-serif' }}>
                BILL TO:
              </h3>
              <div style={{ fontSize: '9px', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                <div style={{ fontWeight: 'bold' }}>{billTo.name}</div>
                {billTo.address}<br/>
                <strong>Phone:</strong> {billTo.phone}<br/>
                <strong>Email:</strong> {billTo.email}
              </div>
            </div>
            
            {shipTo && shipTo.name && (
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '11px', fontWeight: 'bold', color: '#ea580c', fontFamily: 'Arial, sans-serif' }}>
                  SHIP TO:
                </h3>
                <div style={{ fontSize: '9px', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                  <div style={{ fontWeight: 'bold' }}>{shipTo.name}</div>
                  {shipTo.address}<br/>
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
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ backgroundColor: '#ea580c', color: '#ffffff' }}>
              <th style={{ padding: '8px 6px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', border: '1px solid #e2e8f0', fontFamily: 'Arial, sans-serif' }}>
                S.No
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'left', fontSize: '9px', fontWeight: 'bold', border: '1px solid #e2e8f0', fontFamily: 'Arial, sans-serif' }}>
                Description
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', border: '1px solid #e2e8f0', fontFamily: 'Arial, sans-serif' }}>
                Qty
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'right', fontSize: '9px', fontWeight: 'bold', border: '1px solid #e2e8f0', fontFamily: 'Arial, sans-serif' }}>
                Rate
              </th>
              <th style={{ padding: '8px 6px', textAlign: 'right', fontSize: '9px', fontWeight: 'bold', border: '1px solid #e2e8f0', fontFamily: 'Arial, sans-serif' }}>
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
                <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e2e8f0', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
                    {index + 1}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e2e8f0', fontFamily: 'Arial, sans-serif' }}>
                    <div style={{ fontWeight: 'bold' }}>{item.name || item.description}</div>
                    {item.description && item.name && (
                      <div style={{ color: '#6b7280', fontSize: '8px', marginTop: '1px' }}>
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e2e8f0', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
                    {quantity} {item.unit || ''}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e2e8f0', textAlign: 'right', fontFamily: 'Arial, sans-serif' }}>
                    {formatCurrency(rate)}
                  </td>
                  <td style={{ padding: '6px', fontSize: '9px', border: '1px solid #e2e8f0', textAlign: 'right', fontFamily: 'Arial, sans-serif' }}>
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
          <div style={{ width: '250px', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
              <span><strong>Subtotal:</strong></span>
              <span><strong>{formatCurrency(subTotal)}</strong></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>
              <span><strong>Tax (18% GST):</strong></span>
              <span><strong>{formatCurrency(taxAmount)}</strong></span>
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontSize: '11px', 
              fontWeight: 'bold',
              borderTop: '2px solid #ea580c',
              paddingTop: '6px',
              color: '#ea580c',
              fontFamily: 'Arial, sans-serif'
            }}>
              <span>Total:</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Amount in Words */}
      {isLastPage && showAmountInWords && (
        <div style={{ 
          backgroundColor: '#fef3c7', 
          padding: '10px', 
          borderRadius: '6px',
          border: '1px solid #f59e0b',
          marginBottom: '15px'
        }}>
          <span style={{ fontSize: '9px', color: '#ea580c', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Amount in Words: </span>
          <span style={{ fontSize: '9px', fontFamily: 'Arial, sans-serif' }}>{numberToWords(parseFloat(grandTotal))}</span>
        </div>
      )}

      {/* Footer */}
      {isLastPage && showDetailedFooter && (
        <div style={{ 
          borderTop: '2px solid #ea580c', 
          paddingTop: '10px',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <div style={{ width: '48%' }}>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '10px', color: '#ea580c', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Terms & Conditions:</h4>
            <div style={{ fontSize: '8px', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
              {terms || 'Payment is due within 30 days. Late payments may incur additional charges. All disputes subject to local jurisdiction.'}
            </div>
            {notes && (
              <div style={{ marginTop: '8px' }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#ea580c', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Notes:</h4>
                <div style={{ fontSize: '8px', lineHeight: '1.4', fontFamily: 'Arial, sans-serif' }}>
                  {notes}
                </div>
              </div>
            )}
          </div>
          <div style={{ width: '48%', textAlign: 'right' }}>
            <div style={{ marginBottom: '30px' }}>
              <div style={{ fontSize: '9px', fontWeight: 'bold', color: '#ea580c', fontFamily: 'Arial, sans-serif' }}>
                Authorized Signature
              </div>
              <div style={{ borderBottom: '1px solid #ea580c', width: '150px', marginLeft: 'auto', marginTop: '20px' }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template5;
