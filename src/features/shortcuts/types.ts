export enum ShortcutType {

  INTERNAL = "INTERNAL",

  EXTERNAL = "EXTERNAL",

}

export interface Shortcut {

  id: string;

  title: string;

  url: string;

  icon: string;

  order: number;

  type: ShortcutType;

  isPinned: boolean;

}

export interface CreateShortcut {

  title: string;

  url: string;

  type: ShortcutType;

}

export interface UpdateShortcut {

  title?: string;

  url?: string;

  icon?: string;

  order?: number;

  isPinned?: boolean;

}