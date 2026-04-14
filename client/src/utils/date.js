export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatMonth = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
};

export const formatDay = (dateStr) => {
  return new Date(dateStr).getDate();
};
