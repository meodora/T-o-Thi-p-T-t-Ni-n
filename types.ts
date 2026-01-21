
export enum InvitationTheme {
  CLASSIC = 'Trang trọng',
  MODERN = 'Hiện đại',
  GOLDEN = 'Hoàng kim',
  NEON = 'Sôi động',
  COZY = 'Ấm cúng'
}

export interface InvitationData {
  title: string;
  host: string;
  guestName: string;
  date: string;
  time: string;
  location: string;
  description: string;
  theme: InvitationTheme;
  imageUrl?: string;
}

export interface AICardContent {
  headline: string;
  body: string;
  slogan: string;
}
