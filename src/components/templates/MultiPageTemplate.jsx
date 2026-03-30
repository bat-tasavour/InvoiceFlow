
import React from 'react';
import { calculatePages, splitItemsIntoPages } from '../../utils/pageCalculator';

const MultiPageTemplate = ({ data, TemplateComponent, templateNumber }) => {
  const { items = [] } = data || {};
  
  console.log('MultiPageTemplate rendering with items:', items.length);
  
  const { totalPages, needsMultiplePages, pageBreaks, validItems } = calculatePages(items);
  
  if (!needsMultiplePages) {
    console.log('Single page template');
    return (
      <div className="page-container" style={{
        width: '794px',
        minHeight: '1123px',
        backgroundColor: 'white',
        color: 'black',
        padding: '30px',
        margin: 0,
        boxSizing: 'border-box',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Arial, sans-serif',
        fontSize: '11px',
        lineHeight: '1.2'
      }}>
        <div className="page-content" style={{ 
          flex: 1, 
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: 'white',
          color: 'black'
        }}>
          <TemplateComponent data={{ ...data, items: validItems }} />
        </div>
      </div>
    );
  }
  
  const itemPages = splitItemsIntoPages(validItems, pageBreaks);
  console.log('Multi-page template with pages:', itemPages.length);
  
  return (
    <div className="multi-page-invoice" style={{ 
      fontFamily: 'Arial, sans-serif', 
      fontSize: '11px', 
      lineHeight: '1.2',
      backgroundColor: 'white',
      color: 'black'
    }}>
      {itemPages.map((pageItems, pageIndex) => {
        const isLastPage = pageIndex === itemPages.length - 1;
        const isFirstPage = pageIndex === 0;
        
        // Calculate totals for current page items
        const pageSubTotal = pageItems.reduce((sum, item) => {
          const baseAmount = parseFloat(item.amount) || 0;
          const quantity = parseFloat(item.quantity) || 0;
          const discount = parseFloat(item.discount) || 0;
          
          const totalBeforeDiscount = item.unit && item.unit.trim() !== '' 
            ? baseAmount * quantity 
            : baseAmount;
          
          const discountAmount = totalBeforeDiscount * (discount / 100);
          return sum + (totalBeforeDiscount - discountAmount);
        }, 0);
        
        const pageData = {
          ...data,
          items: pageItems,
          subTotal: isLastPage ? data.subTotal : pageSubTotal.toFixed(2),
          taxAmount: isLastPage ? data.taxAmount : 0,
          grandTotal: isLastPage ? data.grandTotal : pageSubTotal.toFixed(2),
          isFirstPage: isFirstPage,
          isLastPage: isLastPage,
          currentPage: pageIndex + 1,
          totalPages: totalPages,
          showTaxBreakdown: isLastPage,
          showFooter: true,
          showAmountInWords: true,
          showDetailedFooter: isLastPage,
          showPageNumber: totalPages > 1
        };
        
        return (
          <div 
            key={pageIndex} 
            className="page-container"
            style={{
              width: '794px',
              minHeight: '1123px',
              backgroundColor: 'white',
              color: 'black',
              padding: '30px',
              margin: 0,
              boxSizing: 'border-box',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              pageBreakAfter: pageIndex < itemPages.length - 1 ? 'always' : 'avoid',
              fontFamily: 'Arial, sans-serif',
              fontSize: '11px',
              lineHeight: '1.2'
            }}
          >
            <div className="page-content" style={{ 
              flex: 1, 
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              backgroundColor: 'white',
              color: 'black'
            }}>
              <TemplateComponent data={pageData} />
            </div>
            
            {/* Page number */}
            {totalPages > 1 && (
              <div 
                className="page-number" 
                style={{
                  position: 'absolute',
                  bottom: '15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '10px',
                  color: '#666',
                  textAlign: 'center',
                  width: '100%',
                  fontFamily: 'Arial, sans-serif'
                }}
              >
                Page {pageIndex + 1} of {totalPages}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MultiPageTemplate;
