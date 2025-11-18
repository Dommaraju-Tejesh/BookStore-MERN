// frontend/src/utils/validators.js

/**
 * Validate book form fields.
 * @param {{ title: string, author: string, description?: string, price?: any, publisherYear?: any }} form
 * @returns {{ errors: Record<string,string>, isValid: boolean }}
 */
export function validateBookForm(form) {
  const errors = {};
  const nowYear = new Date().getFullYear();

  // Title & author required
  if (!form.title || String(form.title).trim() === '') {
    errors.title = 'Title is required';
  }

  if (!form.author || String(form.author).trim() === '') {
    errors.author = 'Author is required';
  }

  // Description optional, but limit length if provided
  if (form.description && String(form.description).length > 1000) {
    errors.description = 'Description must be at most 1000 characters';
  }

  // Price: optional, but if provided must be a non-negative number
  if (form.price !== undefined && form.price !== null && String(form.price).trim() !== '') {
    const priceNum = Number(form.price);
    if (Number.isNaN(priceNum)) {
      errors.price = 'Price must be a number';
    } else if (priceNum < 0) {
      errors.price = 'Price cannot be negative';
    }
  }

  // Publisher year: optional, if provided must be an integer within a reasonable range
  if (form.publisherYear !== undefined && form.publisherYear !== null && String(form.publisherYear).trim() !== '') {
    const yearNum = parseInt(form.publisherYear, 10);
    if (Number.isNaN(yearNum)) {
      errors.publisherYear = 'Publisher year must be a valid year';
    } else if (yearNum < 1000 || yearNum > nowYear + 1) {
      errors.publisherYear = `Publisher year must be between 1000 and ${nowYear + 1}`;
    }
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}
