import { AnalyticsProvider, createAnalyticsEvent, LoggerProtocol } from 'syzygy-foundation-rn';

/** Optional logging and tracking of a control. Nothing is recorded unless these are passed. */
export interface TrackingProps {
  /** Names the control in logs and analytics. Without it, or blank, a tap records nothing. */
  trackingName?: string;
  logger?: LoggerProtocol;
  analytics?: AnalyticsProvider;
}

/** `onPress`, recording the tap first when the control has a tracking name. */
export const withTracking = <A extends unknown[]>(
  onPress: (...args: A) => void,
  { trackingName, logger, analytics }: TrackingProps,
): ((...args: A) => void) => {
  if (!trackingName?.trim()) return onPress;
  return (...args: A) => {
    logger?.info('Button tapped', { button: trackingName });
    analytics?.track(createAnalyticsEvent('button_tap', { button: trackingName }));
    onPress(...args);
  };
};
