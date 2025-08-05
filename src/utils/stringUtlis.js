// utils/stringUtils.js
export const toSentenceCase=(str)=> {
  if (!str) return ''
  return String(str)
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const capitalize=(str)=> {
  return String(str)
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
