export interface Games {
  title: string;
  slug: string;
  id: number;
  link: string;
  url: string;
  date: Date;
  date_game_thumbnail: Date;
  game_thumbnail: string;
  game_background: string;
  game_id: string;
  game_id_netent: string;
  game_mobile_id: string;
  game_mobile_id_netent: string;
  game_solidgaming_id: string;
  content: string;
  include_country: string;
  exclude_country: string;
  device_type: DeviceType[];
  game_width: string;
  game_height: string;
  game_type: number[];
  game_provider: GameProvider;
}

export enum DeviceType {
  Desktop = "desktop",
  Mobile = "mobile"
}

export interface GameProvider {
  name: string;
  slug: string;
  link: string;
  count: number;
  id: number;
}
