// Header Component Types
export interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

// News Card Types
export interface NewsItem {
  id: number;
  tag: string;
  title: string;
  author: string;
  time: string;
  hot: boolean;
  image: string;
}

export interface NewsCardProps extends NewsItem {}

// Party Card Types
export interface PartyItem {
  id: number;
  date: string;
  month: string;
  title: string;
  location: string;
  price: string;
}

export interface PartyCardProps extends PartyItem {}

// Confession Types
export interface ConfessionItem {
  id: number;
  text: string;
  time: string;
}

// App Component Types
export interface AppState {
  activeTab: string;
}
