'use client';
import { ThemeProvider as NextThemes } from 'next-themes';
export default function ThemeProvider(props) {
  return <NextThemes {...props} />;
}
