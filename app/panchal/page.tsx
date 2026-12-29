import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, Tabs } from '@/components/inside/parts';
import HubGate from '@/components/ui/HubGate';

export const metadata: Metadata = {
  title: 'Panchal',
  // Nothing links here. You get here by spelling it.
  robots: { index: false, follow: false },
};

const PICTURE = { art: 'hill', tall: 'hill-tall' };

export default function PanchalPage() {
  return (
    <Inside look="crab" {...PICTURE}>
      <Tabs />
      <Open {...PICTURE} title="That’s my name." lead="Up this hill is everything I’m working on. The crab only lets me through." className="mild">
        <HubGate />
      </Open>
      <End look="crab" />
      <Menu />
    </Inside>
  );
}
