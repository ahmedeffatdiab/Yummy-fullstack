// components/utils.js

export function isDataChanged(original, current) {
  if (!original) return true;
  return (
    original.duration !== current.duration ||
    original.price !== current.price ||
    original.discount !== current.discount ||
    original.description !== current.description
  );
}
