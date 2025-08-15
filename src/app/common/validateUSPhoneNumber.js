export function validateUSPhoneNumber(phone) {
  // Trim spaces
  const cleaned = phone?.toString().trim();
  const usPhoneRegex = /^(\+1\s?)?(\([2-9][0-9]{2}\)|[2-9][0-9]{2})[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;
  if (!cleaned) {
    return { isValid: false, error: "Phone number is required" };
  }

  if (!usPhoneRegex.test(cleaned)) {
    return { isValid: false, error: "Invalid US phone number format" };
  }

  return { isValid: true, error: null };
}
