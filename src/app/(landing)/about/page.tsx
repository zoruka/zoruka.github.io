import type { Metadata } from 'next';
import { About } from '@/components/about';
export const metadata: Metadata = { title: 'About · Felipe Mendes' };
export default function AboutPage() {
  return <About />;
}
