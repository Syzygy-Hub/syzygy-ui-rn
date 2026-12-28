import React, { useCallback, useSyncExternalStore } from 'react';
import type { ConnectivityProvider } from 'syzygy-foundation-rn';

import { NetworkStatusBanner, NetworkStatusBannerProps } from './NetworkStatusBanner';

export interface ConnectivityBannerProps extends Pick<
  NetworkStatusBannerProps,
  'anchor' | 'message' | 'style' | 'theme'
> {
  /** Followed while the banner is shown. The banner never disposes it. */
  provider: ConnectivityProvider;
}

/** `NetworkStatusBanner` driven by a provider: shown only while it says `disconnected`. */
export const ConnectivityBanner: React.FC<ConnectivityBannerProps> = ({ provider, ...rest }) => {
  const subscribe = useCallback(
    (onChange: () => void) => provider.subscribe(() => onChange()),
    [provider],
  );
  const state = useSyncExternalStore(subscribe, () => provider.state);

  return <NetworkStatusBanner {...rest} isOffline={state === 'disconnected'} />;
};
