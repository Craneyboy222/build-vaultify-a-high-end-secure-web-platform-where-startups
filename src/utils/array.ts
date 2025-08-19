export const uniqueArray = (array: any[]) => {
  return [...new Set(array)];
};

export const flattenArray = (array: any[]) => {
  return array.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
};