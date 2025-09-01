
import { canAccess } from '../../utils/validateAccess';
import { Menu, SubMenu } from './menuModels'
class MenuService {
  constructor() {
    this.menus = {};   // { [key]: Menu }
    this.userRoles = [];
  }

  getMenu(user) {
    this.userRoles =user?.role?.type;
    this.menus = {};
    this.addMenus();
    return this.menus; // dict keyed by menu.key
  }

  addMenu(menuConfig) {
    if (this.hasAccess(menuConfig.roles)) {
      const menu = new Menu(menuConfig);
      menu.subMenus = menu.subMenus || [];
      this.menus[menu.key] = menu;
    }
  }

  addSubMenu(parentKey, subMenuConfig) {
    if (this.menus[parentKey] && this.hasAccess(subMenuConfig.roles)) {
      const subMenu = new SubMenu(subMenuConfig);
      this.menus[parentKey].subMenus.push(subMenu);
    }
  }

  hasAccess(roles = []) {
    return canAccess(roles, this.userRoles);
  }

  addMenus() {
    // Keep service UI-agnostic: use icon keys (strings)
    this.addMenu({
      title: 'Dashboard',
      url: '/',
      icon: 'home',
      key: 'dashboard',
      position: 1,
      roles: [], // everyone
    });

  
  }
}

export default new MenuService();
