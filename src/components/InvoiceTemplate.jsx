
import React from 'react';
import { getTemplate, normalizeTemplateData } from '../utils/templateRegistry';
import MultiPageTemplate from './templates/MultiPageTemplate';

const InvoiceTemplate = ({ data, templateNumber }) => {
  // Normalize the data structure to ensure consistency across all templates
  const normalizedData = normalizeTemplateData(data);
  
  console.log('InvoiceTemplate normalized data:', normalizedData);
  
  const Template = getTemplate(templateNumber);
  return <MultiPageTemplate data={normalizedData} TemplateComponent={Template} templateNumber={templateNumber} />;
};

export default InvoiceTemplate;
