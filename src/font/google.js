// Font utility for DM_Sans - Vite compatible
export function DM_Sans({ subsets = ['latin'] }) {
  // For Vite, we'll load the font via CSS/HTML
  // This function returns an object with className for consistency
  return {
    className: 'font-dm-sans'
  };
}

