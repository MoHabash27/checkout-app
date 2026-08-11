export function isRequired(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '');
}

export function isValidPostalCode(value) {
  return /^[A-Za-z0-9\- ]{3,10}$/.test(value || '');
}

export function isValidCardNumber(value) {
  const digits = (value || '').replace(/\s+/g, '');
  return /^\d{16}$/.test(digits);
}

export function isValidExpiry(value) {
  // MM/YY
  if (!/^\d{2}\/\d{2}$/.test(value || '')) return false;
  const [mm, yy] = value.split('/').map(Number);
  if (mm < 1 || mm > 12) return false;
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  if (yy < currentYear) return false;
  if (yy === currentYear && mm < currentMonth) return false;
  return true;
}

export function isValidCvv(value) {
  return /^\d{3,4}$/.test(value || '');
}

export function validateShipping(data) {
  const errors = {};
  if (!isRequired(data.fullName)) errors.fullName = 'الاسم الكامل مطلوب';
  if (!isValidEmail(data.email)) errors.email = 'بريد إلكتروني غير صالح';
  if (!isRequired(data.address)) errors.address = 'العنوان مطلوب';
  if (!isRequired(data.city)) errors.city = 'المدينة مطلوبة';
  if (!isValidPostalCode(data.postalCode)) errors.postalCode = 'رمز بريدي غير صالح';
  if (!isRequired(data.country)) errors.country = 'الدولة مطلوبة';
  return errors;
}

export function validatePayment(data) {
  const errors = {};
  if (!isRequired(data.cardName)) errors.cardName = 'اسم حامل البطاقة مطلوب';
  if (!isValidCardNumber(data.cardNumber)) errors.cardNumber = 'رقم بطاقة غير صالح (16 رقم)';
  if (!isValidExpiry(data.expiry)) errors.expiry = 'تاريخ انتهاء غير صالح (MM/YY)';
  if (!isValidCvv(data.cvv)) errors.cvv = 'CVV غير صالح';
  return errors;
}
