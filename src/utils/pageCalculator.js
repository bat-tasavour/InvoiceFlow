
// Enhanced page calculator with accurate A4 measurements for all templates
export const calculatePages = (items, additionalContent = {}) => {
  // A4 dimensions at 96 DPI (794px x 1123px)
  const A4_HEIGHT_PX = 1123;
  const A4_WIDTH_PX = 794;
  
  // Optimized measurements for better text box sizing across all templates
  const HEADER_HEIGHT = 200;           // Company details, invoice info (increased for complex templates)
  const FOOTER_HEIGHT = 90;            // Amount in words, basic footer
  const DETAILED_FOOTER_HEIGHT = 160;  // Tax breakdown, signature, declaration (increased)
  const ITEM_ROW_HEIGHT = 24;          // Height per item row for better fit (increased)
  const TABLE_HEADER_HEIGHT = 45;      // Table header with padding (increased)
  const PAGE_PADDING = 45;             // Padding for content space (increased)
  const PAGE_NUMBER_HEIGHT = 25;       // Page number space (increased)
  const SAFETY_MARGIN = 25;            // Safety buffer (increased)
  
  // Filter out empty items
  const validItems = items.filter(item => 
    item && (item.name || item.description || item.quantity > 0 || item.amount > 0)
  );
  
  console.log('Valid items for pagination:', validItems.length, 'out of', items.length);
  
  // Calculate available height for items on first page
  const FIRST_PAGE_AVAILABLE_HEIGHT = A4_HEIGHT_PX - 
    HEADER_HEIGHT - 
    FOOTER_HEIGHT - 
    DETAILED_FOOTER_HEIGHT - 
    TABLE_HEADER_HEIGHT - 
    PAGE_PADDING - 
    PAGE_NUMBER_HEIGHT - 
    SAFETY_MARGIN;
  
  // Calculate available height for subsequent pages (no detailed footer)
  const SUBSEQUENT_PAGE_AVAILABLE_HEIGHT = A4_HEIGHT_PX - 
    HEADER_HEIGHT - 
    FOOTER_HEIGHT - 
    TABLE_HEADER_HEIGHT - 
    PAGE_PADDING - 
    PAGE_NUMBER_HEIGHT - 
    SAFETY_MARGIN;
  
  // Calculate maximum items per page with optimized spacing for all templates
  const maxItemsOnFirstPage = Math.max(8, Math.floor(FIRST_PAGE_AVAILABLE_HEIGHT / ITEM_ROW_HEIGHT));
  const maxItemsOnSubsequentPages = Math.max(12, Math.floor(SUBSEQUENT_PAGE_AVAILABLE_HEIGHT / ITEM_ROW_HEIGHT));
  
  console.log('Page calculations:', {
    maxItemsOnFirstPage,
    maxItemsOnSubsequentPages,
    totalValidItems: validItems.length,
    firstPageAvailableHeight: FIRST_PAGE_AVAILABLE_HEIGHT,
    subsequentPageAvailableHeight: SUBSEQUENT_PAGE_AVAILABLE_HEIGHT
  });
  
  if (validItems.length <= maxItemsOnFirstPage) {
    return {
      totalPages: 1,
      itemsPerPage: validItems.length,
      needsMultiplePages: false,
      pageBreaks: [validItems.length],
      maxItemsOnFirstPage,
      maxItemsOnSubsequentPages,
      validItems
    };
  }
  
  // Calculate page distribution
  let remainingItems = validItems.length - maxItemsOnFirstPage;
  let additionalPages = Math.ceil(remainingItems / maxItemsOnSubsequentPages);
  let totalPages = 1 + additionalPages;
  
  // Build page breaks array
  const pageBreaks = [maxItemsOnFirstPage];
  let itemsProcessed = maxItemsOnFirstPage;
  
  while (itemsProcessed < validItems.length) {
    const itemsOnThisPage = Math.min(maxItemsOnSubsequentPages, validItems.length - itemsProcessed);
    pageBreaks.push(itemsOnThisPage);
    itemsProcessed += itemsOnThisPage;
  }
  
  console.log('Multi-page breakdown:', {
    totalPages,
    pageBreaks,
    itemsProcessed,
    validItems: validItems.length
  });
  
  return {
    totalPages,
    itemsPerPage: maxItemsOnFirstPage,
    needsMultiplePages: true,
    pageBreaks,
    maxItemsOnFirstPage,
    maxItemsOnSubsequentPages,
    validItems
  };
};

export const splitItemsIntoPages = (items, pageBreaks) => {
  const pages = [];
  let startIndex = 0;
  
  pageBreaks.forEach(itemCount => {
    const pageItems = items.slice(startIndex, startIndex + itemCount);
    pages.push(pageItems);
    startIndex += itemCount;
  });
  
  console.log('Items split into pages:', pages.map(page => page.length));
  return pages;
};
