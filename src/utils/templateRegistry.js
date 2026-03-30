
// Template registry with all available templates
import Template1 from '../components/templates/Template1';
import Template2 from '../components/templates/Template2';
import Template3 from '../components/templates/Template3';
import Template4 from '../components/templates/Template4';
import Template5 from '../components/templates/Template5';
import Template6 from '../components/templates/Template6';
import Template7 from '../components/templates/Template7';
import Template8 from '../components/templates/Template8';
import Template9 from '../components/templates/Template9';
import Template10 from '../components/templates/Template10';
import Template11 from '../components/templates/Template11';
import Template12 from '../components/templates/Template12';

export const templates = [
  { name: 'Template 1', description: 'Classic Business', component: Template1 },
  { name: 'Template 2', description: 'Modern Clean', component: Template2 },
  { name: 'Template 3', description: 'Professional Blue', component: Template3 },
  { name: 'Template 4', description: 'Elegant Simple', component: Template4 },
  { name: 'Template 5', description: 'Corporate Orange', component: Template5 },
  { name: 'Template 6', description: 'Bold Red', component: Template6 },
  { name: 'Template 7', description: 'Minimal Gray', component: Template7 },
  { name: 'Template 8', description: 'Creative Purple', component: Template8 },
  { name: 'Template 9', description: 'Fresh Green', component: Template9 },
  { name: 'Template 10', description: 'Industrial Dark', component: Template10 },
  { name: 'Template 11', description: 'Luxury Gold', component: Template11 },
  { name: 'Template 12', description: 'Tech Blue', component: Template12 },
];

export const getTemplate = (templateNumber) => {
  const index = templateNumber - 1;
  return templates[index]?.component || Template1;
};

export const getTemplateInfo = (templateNumber) => {
  const index = templateNumber - 1;
  return templates[index] || templates[0];
};

export const normalizeTemplateData = (formData) => {
  console.log('Normalizing template data:', formData);
  
  // Normalize the data structure for templates
  const normalized = {
    // Company information with logo
    yourCompany: {
      name: formData.companyName || 'Sample Business Ltd',
      address: formData.companyAddress || '',
      phone: formData.companyPhone || '',
      email: formData.companyEmail || '',
      gst: formData.companyGSTIN || '',
      pan: formData.companyPAN || '',
      logo: formData.companyLogo || null, // Add logo here
      stateName: formData.companyStateName || '',
      stateCode: formData.companyStateCode || ''
    },
    
    // Bill To information
    billTo: {
      name: formData.buyerName || '',
      address: formData.buyerAddress || '',
      phone: formData.companyPhone || '',
      email: formData.companyEmail || '',
      gst: formData.buyerGSTIN || '',
      stateName: formData.buyerStateName || '',
      stateCode: formData.buyerStateCode || ''
    },
    
    // Ship To information
    shipTo: {
      name: formData.consigneeName || '',
      address: formData.consigneeAddress || '',
      phone: formData.companyPhone || '',
      email: formData.companyEmail || '',
      gst: formData.consigneeGSTIN || '',
      stateName: formData.consigneeStateName || '',
      stateCode: formData.consigneeStateCode || ''
    },
    
    // Invoice details
    invoice: {
      number: formData.invoiceNumber || '',
      date: formData.invoiceDate || '',
      dueDate: formData.referenceDate || '',
      type: formData.invoiceType || 'Tax Invoice',
      irn: formData.irn || '',
      acknowledgementNo: formData.acknowledgementNo || '',
      acknowledgementDate: formData.acknowledgementDate || ''
    },
    
    // Items
    items: formData.items || [],
    
    // Financial totals
    subTotal: formData.subTotal || 0,
    taxAmount: formData.totalTaxAmount || 0,
    grandTotal: formData.totalInvoiceValue || 0,
    cgstRate: formData.cgstRate || 0,
    cgstAmount: formData.cgstAmount || 0,
    sgstRate: formData.sgstRate || 0,
    sgstAmount: formData.sgstAmount || 0,
    igstRate: formData.igstRate || 0,
    igstAmount: formData.igstAmount || 0,
    
    // Bank details
    bankDetails: {
      bankName: formData.bankName || '',
      branchName: formData.branchName || '',
      accountNumber: formData.accountNumber || '',
      ifscCode: formData.ifscCode || ''
    },
    
    // Declaration and terms
    declaration: formData.declarationText || '',
    terms: formData.paymentTerms || '',
    notes: formData.otherReferences || '',
    
    // Additional options
    paymentReceived: formData.paymentReceived || 0,
    reverseCharge: formData.reverseCharge || false,
    transportMode: formData.transportMode || '',
    vehicleNo: formData.vehicleNo || '',
    copyType: formData.copyType || 'Original'
  };
  
  console.log('Normalized data with logo:', normalized);
  return normalized;
};
