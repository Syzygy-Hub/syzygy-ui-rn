/** Only `http` and `https` addresses with a host are loaded. */
export const isLoadableImageUri = (uri: string): boolean => /^https?:\/\/[^/?#\\]/i.test(uri);

/** The host of an address, without credentials or port; "" when it has none. */
export const imageHost = (uri: string): string => {
  const authority = /^[a-z][a-z0-9+.-]*:\/\/([^/?#\\]*)/i.exec(uri)?.[1] ?? '';
  const hostAndPort = authority.slice(authority.lastIndexOf('@') + 1);
  return /^\[[^\]]*\]|^[^:]*/.exec(hostAndPort)?.[0] ?? '';
};
