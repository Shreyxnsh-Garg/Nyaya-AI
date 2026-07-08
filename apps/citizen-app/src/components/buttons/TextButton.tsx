import React from 'react';

import { ActionButton } from './ActionButton';

type Props = React.ComponentProps<typeof ActionButton>;

export function TextButton(props: Omit<Props, 'variant'>) {
  return <ActionButton {...props} variant="text" />;
}