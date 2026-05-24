export function isValidUsername(str) {
  return str.trim().length >= 3
}

export function isExternal(path) {
  return /^(https?:|mailto:|tel:)/.test(path)
}
