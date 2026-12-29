// Options are stored by name: "Colour / Size" when a product has both, otherwise just the one value.
export const SIZE_GROUPS = [
  ['Clothing', ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']],
  ['Shoes', ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46']],
  ['Storage', ['64GB', '128GB', '256GB', '512GB', '1TB']],
];
export const COLOURS = [
  ['Black', '#111827'], ['White', '#ffffff'], ['Grey', '#9ca3af'], ['Red', '#dc2626'], ['Blue', '#2563eb'], ['Navy', '#1e3a8a'],
  ['Green', '#16a34a'], ['Yellow', '#facc15'], ['Orange', '#ff6b35'], ['Pink', '#ec4899'], ['Purple', '#9333ea'], ['Brown', '#92400e'],
  ['Beige', '#e7d8b1'], ['Gold', '#d4a017'], ['Silver', '#c0c0c0'],
];

const SIZES = SIZE_GROUPS.flatMap(([, list]) => list);
export const swatch = (name) => COLOURS.find(([c]) => c.toLowerCase() === String(name).toLowerCase())?.[1];

export function parseName(name) {
  const parts = String(name).split(' / ');
  if (parts.length === 2) return { colour: parts[0], size: parts[1] };
  if (swatch(name)) return { colour: name, size: '' };
  if (SIZES.includes(String(name).toUpperCase())) return { colour: '', size: name };
  return { colour: '', size: '', other: name };
}

export const makeSku = (name) =>
  `${name.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'OPT'}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
