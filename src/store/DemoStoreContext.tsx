import { createContext, useContext, useState } from 'react';

export type RecordKind = 'sweets' | 'hair' | 'flowers' | 'gloss' | 'collab';
export type RecordStatus = 'New' | 'Paid' | 'Confirmed' | 'Shipped' | 'Completed';

export interface DemoRecord {
  id: string;
  kind: RecordKind;
  customer: string;
  summary: string;
  meta: string;
  amount: number;
  status: RecordStatus;
  createdAt: string;
  isLive?: boolean;
}

export interface SoldOutKeyInfo {
  key: 'mango-rimdip' | '50-dome' | 'rose-nectar';
  label: string;
  brand: string;
}

export const CONTROLLABLE_ITEMS: SoldOutKeyInfo[] = [
  { key: 'mango-rimdip', label: 'Mango Chamoy Rimdip', brand: 'DamGudSweets' },
  { key: '50-dome', label: '50 Luxe Dome', brand: 'Eternal Bouquets' },
  { key: 'rose-nectar', label: 'Rose Nectar Peptide Gloss', brand: 'Lip Gloss' },
];

const INITIAL_RECORDS: DemoRecord[] = [
  {
    id: 'ord-1042',
    kind: 'sweets',
    customer: 'Sofia G.',
    summary: 'Large Candy Platter (6 varieties + rimdip cups)',
    meta: 'HTX Local Pickup • Sat 2:00 PM',
    amount: 60,
    status: 'Paid',
    createdAt: '12m ago',
  },
  {
    id: 'apt-2081',
    kind: 'hair',
    customer: 'Camila R.',
    summary: 'Silk Press & Hydration Treatment',
    meta: 'Fri • 1:00 PM • 90 mins',
    amount: 85,
    status: 'New',
    createdAt: '28m ago',
  },
  {
    id: 'flw-3015',
    kind: 'flowers',
    customer: 'Daniel V.',
    summary: '50 Luxe Dome + Custom Name Sash',
    meta: 'Event Date: Next Saturday',
    amount: 175,
    status: 'Confirmed',
    createdAt: '1h ago',
  },
  {
    id: 'ord-1041',
    kind: 'sweets',
    customer: 'Maya L.',
    summary: '16oz Tub (Gushers, Peach Rings) • Mango • Extra Chamoy • Spicy + Gloss',
    meta: 'U.S. Shipping • ZIP 77002',
    amount: 34,
    status: 'Shipped',
    createdAt: '3h ago',
  },
  {
    id: 'col-4009',
    kind: 'collab',
    customer: 'Solace Beauty Co.',
    summary: 'IG Reel Promo • $500 to $1,000',
    meta: '@solacebeautyco',
    amount: 500,
    status: 'New',
    createdAt: '4h ago',
  },
  {
    id: 'gls-5012',
    kind: 'gloss',
    customer: 'Valeria T.',
    summary: '2x Champagne Shimmer Gloss',
    meta: 'U.S. Shipping',
    amount: 28,
    status: 'Paid',
    createdAt: '5h ago',
  },
];

export const STATUS_FLOW: Record<RecordStatus, RecordStatus> = {
  New: 'Paid',
  Paid: 'Confirmed',
  Confirmed: 'Shipped',
  Shipped: 'Completed',
  Completed: 'New',
};

interface DemoStoreValue {
  records: DemoRecord[];
  liveCount: number;
  soldOut: Record<string, boolean>;
  addRecord: (input: Omit<DemoRecord, 'id' | 'status' | 'createdAt' | 'isLive'>) => void;
  advanceStatus: (id: string) => void;
  toggleSoldOut: (key: string) => void;
  resetDemo: () => void;
  totalRevenue: number;
}

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = useState<DemoRecord[]>(INITIAL_RECORDS);
  const [soldOut, setSoldOut] = useState<Record<string, boolean>>({});

  const addRecord = (
    input: Omit<DemoRecord, 'id' | 'status' | 'createdAt' | 'isLive'>
  ) => {
    const newRecord: DemoRecord = {
      ...input,
      id: `live-${Date.now()}`,
      status: 'New',
      createdAt: 'Just now',
      isLive: true,
    };
    setRecords((prev) => [newRecord, ...prev]);
  };

  const advanceStatus = (id: string) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === id ? { ...rec, status: STATUS_FLOW[rec.status] } : rec
      )
    );
  };

  const toggleSoldOut = (key: string) => {
    setSoldOut((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetDemo = () => {
    setRecords(INITIAL_RECORDS);
    setSoldOut({});
  };

  const liveCount = records.filter((r) => r.isLive && r.status === 'New').length;
  const totalRevenue = records
    .filter((r) => r.kind !== 'collab')
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <DemoStoreContext.Provider
      value={{
        records,
        liveCount,
        soldOut,
        addRecord,
        advanceStatus,
        toggleSoldOut,
        resetDemo,
        totalRevenue,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) throw new Error('useDemoStore must be used within DemoStoreProvider');
  return ctx;
}
