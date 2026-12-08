export type DemoFlow = 'atun' | 'mantequilla';

export interface ProductInfo {
  id: string;
  name: string;
  price: string;
  priceNumeric: number;
  expiry: string;
  magnifierDate: string;
  spokenResult: string;
  spokenDate: string;
  badge?: string;
  isBestValue?: boolean;
}

export const DEMO_FLOWS: Record<
  DemoFlow,
  {
    label: string;
    primary: ProductInfo;
    compareOptions: [ProductInfo, ProductInfo];
  }
> = {
  atun: {
    label: 'Flujo 1 · Atún Real',
    primary: {
      id: 'atun-real',
      name: 'ATÚN REAL',
      price: '$1.25',
      priceNumeric: 1.25,
      expiry: '20-NOV',
      magnifierDate: '20 / NOV / 26',
      spokenResult: 'Atún Real. Un dólar con veinticinco centavos. Vence el 20 de noviembre.',
      spokenDate: 'Fecha de caducidad: 20 de noviembre de 2026.',
      isBestValue: true,
      badge: 'Mejor precio',
    },
    compareOptions: [
      {
        id: 'atun-real',
        name: 'ATÚN REAL',
        price: '$1.25',
        priceNumeric: 1.25,
        expiry: '20-NOV',
        magnifierDate: '20 / NOV / 26',
        spokenResult: 'Atún Real. Un dólar con veinticinco centavos. Vence el 20 de noviembre.',
        spokenDate: 'Fecha de caducidad: 20 de noviembre de 2026.',
        isBestValue: true,
        badge: 'Mejor precio',
      },
      {
        id: 'atun-clasico',
        name: 'ATÚN CLÁSICO',
        price: '$1.55',
        priceNumeric: 1.55,
        expiry: '15-DIC',
        magnifierDate: '15 / DIC / 26',
        spokenResult: 'Atún Clásico. Un dólar con cincuenta y cinco centavos. Vence el 15 de diciembre.',
        spokenDate: 'Fecha de caducidad: 15 de diciembre de 2026.',
      },
    ],
  },
  mantequilla: {
    label: 'Flujo 2 · Mantequilla',
    primary: {
      id: 'mantequilla-con-sal',
      name: 'MANTEQUILLA CON SAL',
      price: '$1.10',
      priceNumeric: 1.1,
      expiry: '12-DIC',
      magnifierDate: '12 / DIC / 26',
      spokenResult: 'Mantequilla con sal. Un dólar con diez centavos. Vence el 12 de diciembre.',
      spokenDate: 'Fecha de caducidad: 12 de diciembre de 2026.',
      isBestValue: true,
      badge: 'Mejor precio',
    },
    compareOptions: [
      {
        id: 'mantequilla-con-sal',
        name: 'MANTEQUILLA CON SAL',
        price: '$1.10',
        priceNumeric: 1.1,
        expiry: '12-DIC',
        magnifierDate: '12 / DIC / 26',
        spokenResult: 'Mantequilla con sal. Un dólar con diez centavos. Vence el 12 de diciembre.',
        spokenDate: 'Fecha de caducidad: 12 de diciembre de 2026.',
        isBestValue: true,
        badge: 'Mejor precio',
      },
      {
        id: 'mantequilla-sin-sal',
        name: 'MANTEQUILLA SIN SAL',
        price: '$1.45',
        priceNumeric: 1.45,
        expiry: '18-DIC',
        magnifierDate: '18 / DIC / 26',
        spokenResult: 'Mantequilla sin sal. Un dólar con cuarenta y cinco centavos. Vence el 18 de diciembre.',
        spokenDate: 'Fecha de caducidad: 18 de diciembre de 2026.',
      },
    ],
  },
};
