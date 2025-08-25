// menuModels.js

export class Menu {
  constructor({ title, url, icon, key, position, subMenus = [], roles = [] }) {
    this.title = title;
    this.url = url;
    this.icon = icon;
    this.key = key;
    this.position = position;
    this.subMenus = subMenus;
    this.roles = roles; // roles allowed to access this menu
  }
}

export class SubMenu {
  constructor({ title, url, position, roles = [] }) {
    this.title = title;
    this.url = url;
    this.position = position;
    this.roles = roles; // roles allowed to access this submenu
  }
}
