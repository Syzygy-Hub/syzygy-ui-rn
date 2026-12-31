/** The host of an address, without credentials, port or IPv6 brackets; "" when it has none. */
export const imageHost = (uri: string): string => {
  const authority = /^[a-z][a-z0-9+.-]*:\/\/([^/?#\\]*)/i.exec(uri)?.[1] ?? '';
  const hostAndPort = authority.slice(authority.lastIndexOf('@') + 1);
  const host = /^\[([^\]]*)\]|^[^:]*/.exec(hostAndPort);
  return host?.[1] ?? host?.[0] ?? '';
};

/** Only `http` and `https` addresses with a host, and no leading white space, are loaded. */
export const isLoadableImageUri = (uri: string): boolean =>
  /^https?:\/\//i.test(uri) && /^\S+$/.test(imageHost(uri));
