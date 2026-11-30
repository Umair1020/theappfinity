export const caseStudyCategories = ['All', 'Mobile Apps', 'CRM', 'ERP'];

export function caseStudyCategoryUrl(category) {
  return category === 'All' ? '/case-studies' : `/case-studies?category=${category.toLowerCase().replaceAll(' ', '-')}`;
}
