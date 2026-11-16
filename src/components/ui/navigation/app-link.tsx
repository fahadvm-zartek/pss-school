import type { ComponentProps, FC } from 'react';

/** Native links preserve fragment navigation, browser history, and modified clicks. */
const AppLink: FC<ComponentProps<'a'>> = (props) => <a {...props} />;

export default AppLink;
