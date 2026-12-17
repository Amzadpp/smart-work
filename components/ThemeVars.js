import { themeCss } from '@/lib/colors';
// lib/colors.js ke colors ko CSS variables me badalta hai
export default function ThemeVars() {
  return <style dangerouslySetInnerHTML={{ __html: themeCss() }} />;
}
