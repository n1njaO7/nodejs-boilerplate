// Return the current date.
export const getCurrentDate = (): Date => {
  return new Date();
};

// Format a date into ISO string.
export const formatDate = (date: Date): string => {
  return date.toISOString();
};

// Check whether a date is valid.
export const isValidDate = (date: Date): boolean => {
  return !Number.isNaN(date.getTime());
};

// Calculate the difference between two dates in days.
export const getDateDifference = (startDate: Date, endDate: Date): number => {
  const difference = Math.abs(endDate.getTime() - startDate.getTime());

  return Math.floor(difference / (1000 * 60 * 60 * 24));
};
