export function hashFromText(text) {
  return [...text].reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

export function coverGradient(title) {
  const palettes = [
    ['#2563EB', '#06B6D4'],
    ['#0EA5E9', '#8B5CF6'],
    ['#14B8A6', '#3B82F6'],
    ['#3B82F6', '#EC4899'],
    ['#06B6D4', '#2563EB']
  ];

  const index = hashFromText(title) % palettes.length;
  const [start, end] = palettes[index];
  return `linear-gradient(135deg, ${start}, ${end})`;
}

export function initials(title) {
  return title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}
