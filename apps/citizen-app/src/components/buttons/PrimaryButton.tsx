import React from 'react';

import { ActionButton } from './ActionButton';

type Props = React.ComponentProps<typeof ActionButton>;

export function PrimaryButton(props: Omit<Props, 'variant'>) {
  return <ActionButton {...props} variant="primary" />;
}