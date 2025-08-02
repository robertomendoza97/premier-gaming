export const setImagePrefix = (thumbnail: string): string => {
  const thumbnailUrl = `https:${thumbnail}`;
  return thumbnailUrl;
};
