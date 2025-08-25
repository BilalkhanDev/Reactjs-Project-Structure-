// menuService.js
import { ROLES_TYPES } from '../../constant/enums/role';
import { Menu, SubMenu } from './menuModels';

class MenuService {
  constructor() {
    this.menus = {};
    this.userRoles = [];
  }

  getMenu(user) {
    this.userRoles = user?.role?.type || [];
    this.menus = {};
    this.addMenus();
    return this.menus;
  }

  addMenu(menuConfig) {
    if (this.hasAccess(menuConfig.roles)) {
      const menu = new Menu(menuConfig);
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
    if (roles.length === 0) return true;
    return roles.some(role => this.userRoles.includes(role));
  }

  addMenus() {
    this.addMenu({
      title: 'Dashboard',
      url: '/dashboard',
      icon: '🏠',

      key: 'dashboard',
      position: 1,
   
    });

    this.addMenu({
      title: 'Fleet',
      url: '/fleets',
      icon: '🚚',
      key: 'fleet',
      position: 2,
      roles: [ROLES_TYPES.ADMIN,ROLES_TYPES.DRIVER,ROLES_TYPES.OPERTAOR]
    });

    this.addSubMenu('fleet', {
      title: 'Fleet List',
      url: '/fleets',
      position: 1,
      roles: [ROLES_TYPES.ADMIN,ROLES_TYPES.DRIVER,ROLES_TYPES.OPERTAOR]
    });

    this.addSubMenu('fleet', {
      title: 'Drivers',
      url: '/drivers',
      position: 2,
       roles: [ROLES_TYPES.ADMIN,ROLES_TYPES.DRIVER]
    });

    this.addMenu({
      title: 'Documents',
      url: '/documents',
      icon: '📄',
      key: 'documents',
      position: 3,
       roles: [ROLES_TYPES.ADMIN]
    });

    this.addMenu({
      title: 'Roles',
      url: '/roles',
      icon: '👥',
      key: 'roles',
      position: 4,
       roles: [ROLES_TYPES.ADMIN]
    });
  }
}

export default new MenuService();
