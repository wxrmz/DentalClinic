import { createContext, useContext } from 'react';
import { nativeScrollTo, type ScrollTarget, type ScrollToOptions } from './scrollTo';

type SmoothScrollApi = {
  scrollTo(target: ScrollTarget, opts?: ScrollToOptions): void;
};

export const SmoothScrollContext = createContext<SmoothScrollApi>({ scrollTo: nativeScrollTo });

export function useSmoothScroll(): SmoothScrollApi {
  return useContext(SmoothScrollContext);
}
