export interface LandingVideo {
  videoId: string;
  title: string;
  caption: string;
  aspect: 'video' | 'short';
}

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingPain {
  title: string;
  text: string;
}

export interface LandingLink {
  slug: string;
  label: string;
}

export interface LandingChoice {
  productId: 'easy-restaurant' | 'mi-inventario';
  title: string;
  text: string;
}

export interface LandingPage {
  slug: string;
  productId: 'easy-restaurant' | 'mi-inventario';
  seo: {
    title: string;
    description: string;
  };
  title: string;
  lede: string;
  pains: [LandingPain, LandingPain, LandingPain];
  proofTitle: string;
  videos: LandingVideo[];
  proofNote?: string;
  faqs: [LandingFaq, LandingFaq, LandingFaq];
  related: LandingLink[];
  alternateSlug: string;
  whatsappText: string;
  choices?: [LandingChoice, LandingChoice];
  demo?: {
    href: string;
    label: string;
    text: string;
    hint?: string;
    note?: string;
  };
}
