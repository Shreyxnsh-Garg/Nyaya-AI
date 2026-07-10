import { useWindowDimensions } from 'react-native';

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= 768;
  const isDesktop = width >= 1024;
  const isLargeDesktop = width >= 1280;

  return {
    width,
    height,
    isTablet,
    isDesktop,
    isLargeDesktop,
    pagePadding: isDesktop ? 40 : isTablet ? 28 : 18,
    contentMaxWidth: isLargeDesktop ? 1400 : isDesktop ? 1280 : isTablet ? 960 : undefined,
    gutter: isDesktop ? 24 : 16,
    columnGap: isDesktop ? 24 : 16,
  };
}