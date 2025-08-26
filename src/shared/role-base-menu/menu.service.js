
import { ROLES_TYPES } from '../../constant/enums/role';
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

    this.addMenu({
      title: 'Fleet',
      url: '/fleets',
      icon: 'fleet',
      key: 'fleet',
      position: 2,
      roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.DRIVER, ROLES_TYPES.OPERATOR],
    });

    this.addSubMenu('fleet', {
      title: 'Fleet List',
      url: '/fleets',
      position: 1,
      roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.DRIVER, ROLES_TYPES.OPERATOR],
    });

    this.addSubMenu('fleet', {
      title: 'Drivers',
      url: '/drivers',
      position: 2,
      roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.DRIVER],
    });

    // Additional nested items you had hard-coded
    this.addSubMenu('fleet', {
      title: 'Level of Services',
      url: '/los',
      position: 3,
      roles: [ROLES_TYPES.ADMIN],
    });
    this.addSubMenu('fleet', {
      title: 'Space Types',
      url: '/spaceType',
      position: 4,
      roles: [ROLES_TYPES.ADMIN],
    });
    this.addSubMenu('fleet', {
      title: 'Funding Sources',
      url: '/fundingSource',
      position: 5,
      roles: [ROLES_TYPES.ADMIN],
    });
    this.addSubMenu('fleet', {
      title: 'Service Tasks',
      url: '/service',
      position: 6,
      roles: [ROLES_TYPES.ADMIN],
    });
    this.addSubMenu('fleet', {
      title: 'Service Areas',
      url: '/service-area',
      position: 7,
      roles: [ROLES_TYPES.ADMIN],
    });
    this.addSubMenu('fleet', {
      title: 'Equipments',
      url: '/equipments',
      position: 8,
      roles: [ROLES_TYPES.ADMIN],
    });

    this.addMenu({
      title: 'Documents',
      url: '/documents',
      icon: 'documents',
      key: 'documents',
      position: 3,
      roles: [ROLES_TYPES.ADMIN],
    });

    this.addMenu({
      title: 'Vendors',
      url: '/vendors',
      icon: 'vendors',
      key: 'vendors',
      position: 3.5,
      roles: [ROLES_TYPES.ADMIN],
    });

    this.addMenu({
      title: 'Roles',
      url: '/roles',
      icon: 'roles',
      key: 'roles',
      position: 4,
      roles: [ROLES_TYPES.ADMIN],
    });
  }
}

export default new MenuService();
