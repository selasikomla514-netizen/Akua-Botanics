export type PageRoute = '/' | '/about' | '/products' | '/gallery' | '/contact';

export interface NavigateOptions {
  category?: string;
}

export type NavigateFn = (route: PageRoute, options?: NavigateOptions) => void;
