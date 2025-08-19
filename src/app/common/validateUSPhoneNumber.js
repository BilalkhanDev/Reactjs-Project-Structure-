export function validateUSPhoneNumber(phone) {
  const cleaned = phone?.toString().trim();
  const usPhoneRegex = /^(\+1\s?)?(\([2-9][0-9]{2}\)|[2-9][0-9]{2})[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;
  if (!cleaned) {
    return { isValid: false, error: "Phone number is required" };
  }

  if (!usPhoneRegex.test(cleaned)) {
    return { isValid: false, error: "Valid Format is required" };
  }

  return { isValid: true, error: null };
}

export function onlyNumbersAndSymbols(value) {
  if (!value) return "";
  // Remove not allowed chars
  let cleaned = value.replace(/[^0-9+\-\s().]/g, "");
  // Remove leading/trailing spaces
  return cleaned.trim();
}


