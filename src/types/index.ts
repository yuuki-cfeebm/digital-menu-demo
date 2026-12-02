export type AddonOption = {
  id: string;
  name: string;
  /** Preço adicional em reais (0 = grátis) */
  price: number;
  description?: string;
};

export type AddonGroup = {
  id: string;
  title: string;
  subtitle?: string;
  /** "single" = escolha única (radio) · "multiple" = vários (checkbox) */
  type: "single" | "multiple";
  required?: boolean;
  /** Máximo de opções selecionáveis em grupos "multiple" */
  max?: number;
  options: AddonOption[];
};

export type Category = {
  id: string;
  name: string;
  description?: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  /** Preço "de" riscado (promoção) */
  oldPrice?: number;
  image: string;
  /** Aparece na seção "Destaques" */
  featured?: boolean;
  /** Selo no card, ex: "Mais pedido", "Novo" */
  badge?: string;
  /** Ex: "Serve 2 pessoas" */
  serves?: string;
  addonGroupIds?: string[];
  /** false = aparece como "Esgotado" */
  available?: boolean;
};

export type Neighborhood = {
  id: string;
  name: string;
  fee: number;
};

export type OpeningDay =
  | { label: string; open: string; close: string }
  | { label: string; closed: true };

export type PaymentMethod = "pix" | "card" | "cash";

export type StoreConfig = {
  slug: string;
  name: string;
  slogan: string;
  description: string;
  /** Somente números com DDI + DDD. Ex: 5511999999999 */
  whatsapp: string;
  phoneDisplay: string;
  instagram?: string;
  address: string;
  mapsUrl?: string;
  rating?: { value: number; count: string };
  images: {
    banner: string;
    /** Opcional — se vazio, é exibido o ícone padrão com as iniciais */
    logo?: string;
  };
  theme: {
    /** Cor de destaque (botões, abas ativas, preços) */
    primary: string;
    /** Cor do texto sobre a cor de destaque */
    primaryForeground: string;
  };
  delivery: {
    estimatedTime: string;
    pickupTime: string;
    minimumOrder: number;
    neighborhoods: Neighborhood[];
  };
  /** Índice 0 = Domingo … 6 = Sábado. Horários que viram a madrugada (ex: 18:00–01:00) são suportados. */
  openingHours: OpeningDay[];
  timezone: string;
  /** true = sempre exibe "Aberto agora" (útil para demonstração) */
  forceOpen: boolean;
  pix: { key: string; keyType: string; holder: string };
  paymentMethods: PaymentMethod[];
  featuredTitle: string;
  categories: Category[];
  addonGroups: Record<string, AddonGroup>;
  products: Product[];
};

export type SelectedOption = {
  groupId: string;
  groupTitle: string;
  optionId: string;
  name: string;
  price: number;
};

export type CartItem = {
  /** Chave única: produto + opções + observação (itens iguais são somados) */
  key: string;
  productId: string;
  name: string;
  image: string;
  basePrice: number;
  options: SelectedOption[];
  notes: string;
  quantity: number;
};
