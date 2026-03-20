declare module '*.jsx' {
  import type { FC, ComponentProps } from 'react';
  const component: FC<ComponentProps<any>>;
  export default component;
}