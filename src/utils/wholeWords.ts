import { TextProps, useWindowDimensions } from 'react-native';

/** Thai, Lao, Myanmar, Khmer, Chinese, Japanese and Korean may break inside a "word". */
const BREAKS_ANYWHERE = /[\u0E00-\u0EFF\u1000-\u109F\u1780-\u17FF\u2E80-\uFAFF\uFF00-\uFFEF]/;

/**
 * Props for a short title that shrinks when it has no room, instead of breaking inside a
 * word. It gets at most a line for each word, and stays close to its size at normal text size.
 */
export function useWholeWords(): (text: string, maxLines?: number) => TextProps {
  const { fontScale } = useWindowDimensions();
  return (text, maxLines) => {
    if (BREAKS_ANYWHERE.test(text)) {
      return { numberOfLines: maxLines };
    }
    const words = text.trim().split(/\s+/).length;
    return {
      numberOfLines: Math.min(words, maxLines ?? words),
      adjustsFontSizeToFit: true,
      minimumFontScale: 0.8 / Math.max(1, fontScale),
    };
  };
}
