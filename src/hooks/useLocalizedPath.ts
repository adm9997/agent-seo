export const useLocalizedPath = () => {
  return (path: string) => path.startsWith('/') ? path : `/${path}`;
};
