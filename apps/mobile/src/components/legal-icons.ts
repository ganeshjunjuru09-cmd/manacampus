// Icon re-export used by legal-page and other screens, so files can import a
// single typed Ionicons name union without importing the component itself.
export { Ionicons } from '@expo/vector-icons';

export type IoniconName = ComponentProps<typeof Ionicons>['name'];

import type { ComponentProps } from 'react';
