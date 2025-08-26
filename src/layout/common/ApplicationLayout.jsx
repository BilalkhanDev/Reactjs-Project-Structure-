// ApplicationLayout.jsx
import { useLocation, NavLink, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { Avatar } from "components/avatar";
import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from "components/dropdown";
import {
  Navbar,
  NavbarItem,
  NavbarSection,
  NavbarSpacer,
} from "components/navbar";
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSpacer,
} from "components/sidebar";
import { SidebarLayout } from "components/sidebar-layout";

import {
  ArrowRightStartOnRectangleIcon,
  UserCircleIcon,
} from "@heroicons/react/16/solid";

import {
  HomeIcon as Home20,
  Square2StackIcon as Square2Stack20,
  TicketIcon as Ticket20,
} from "@heroicons/react/20/solid";
import { BriefcaseIcon, UserGroupIcon } from "@heroicons/react/24/outline";

import { SidebarGroupItem } from "components/nestedSidebarItems";
import logo from "/fleetio.png";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useDispatch, useSelector } from "react-redux";
import { clearUserProfile } from "../../store/slices/userSlice";
import menuService from "../../shared/role-base-menu/menu.service";

const ICONS = {
  home: <Home20 />,
  fleet: <Square2Stack20 />,
  documents: <Ticket20 />,
  vendors: <BriefcaseIcon />,
  roles: <UserGroupIcon />,
};

function AccountDropdownMenu({ anchor }) {
  const userProfile = useSelector((state) => state.user.profile);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [, setAuthToken] = useLocalStorage("accessToken", null);
  const [, setRefreshToken] = useLocalStorage("refreshToken", null);

  const handleSignOut = () => {
    dispatch(clearUserProfile());
    setAuthToken(null);
    setRefreshToken(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  return (
    <DropdownMenu className="min-w-64" anchor={anchor}>
      <div className="px-3 py-2">
        <div className="text-sm font-medium">{userProfile?.username}</div>
        <div className="text-xs text-zinc-500">{userProfile?.email}</div>
      </div>
      <DropdownDivider />
      <DropdownItem to="/account">
        <UserCircleIcon />
        <DropdownLabel>My account</DropdownLabel>
      </DropdownItem>
      <DropdownDivider />
      <DropdownItem onClick={handleSignOut}>
        <ArrowRightStartOnRectangleIcon />
        <DropdownLabel>Sign out</DropdownLabel>
      </DropdownItem>
    </DropdownMenu>
  );
}

export function ApplicationLayout({ children }) {
  const { pathname } = useLocation();
  const userProfile = useSelector((state) => state.user.profile);

  const menus = useMemo(() => {
    const map = menuService.getMenu(userProfile);
    return Object.values(map).sort(
      (a, b) => (a.position ?? 0) - (b.position ?? 0)
    );
  }, [userProfile]);

  const isNodeActive = (node) => {
    if (node.url && pathname === node.url) return true;
    if (node.subMenus?.length) {
      //here we prefom recurssion 
      return (
        node.subMenus.some((s) => isNodeActive(s)) ||
        node.subMenus.some((s) => s.url && pathname.startsWith(s.url))
      );
    }
    return node.url ? pathname.startsWith(node.url) : false;
  };

  return (
    <SidebarLayout
      navbar={
        <Navbar>
          <NavbarSpacer />
          <NavbarSection>
            <Dropdown>
              <DropdownButton as={NavbarItem}>
                <Avatar src="/users/erica.jpg" square />
              </DropdownButton>
              <AccountDropdownMenu anchor="bottom end" />
            </Dropdown>
          </NavbarSection>
        </Navbar>
      }
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <NavLink to="/" aria-label="Home" className="flex items-center gap-2">
                <img src={logo} alt="NEMT Fleets Logo" className="h-14 w-auto rounded-2xl" />
                <span className="text-lg font-semibold text-white">NEMT Fleets</span>
              </NavLink>
            </div>
          </SidebarHeader>

          <SidebarBody>
            <SidebarSection>
              {menus.map((menu) => {
                const hasChildren = menu.subMenus?.length > 0;
                const iconNode = ICONS[menu.icon];

                if (!hasChildren) {
                  const current =
                    pathname === menu.url ||
                    (menu.key === "dashboard" && pathname === "/");
                  return (
                    <SidebarItem
                      key={menu.key}
                      to={menu.url}
                      href={menu.url}
                      current={current}
                    >
                      {iconNode}
                      <SidebarLabel>{menu.title}</SidebarLabel>
                    </SidebarItem>
                  );
                }

                const children = [...menu.subMenus].sort(
                  (a, b) => (a.position ?? 0) - (b.position ?? 0)
                );
                const isActive = isNodeActive(menu);

                return (
                  <SidebarGroupItem
                    key={menu.key}
                    icon={() => iconNode}
                    label={menu.title}
                    isActive={isActive}
                  >
                    {children.map((child) => {
                      const childCurrent = pathname === child.url;
                      return (
                        <SidebarItem
                          key={child.url}
                          to={child.url}
                          href={child.url}
                          current={childCurrent}
                        >
                          {child.title}
                        </SidebarItem>
                      );
                    })}
                  </SidebarGroupItem>
                );
              })}
            </SidebarSection>

            <SidebarSpacer />
          </SidebarBody>

          <SidebarFooter className="max-lg:hidden">
            <Dropdown>
              <DropdownButton as={SidebarItem}>
                <span className="flex min-w-0 items-center gap-3">
                  <span className="min-w-0">
                    <span className="block truncate text-sm/5 font-medium text-white">
                      {userProfile?.username}
                    </span>
                    <span className="block truncate text-xs/5 font-normal text-white/80">
                      {userProfile?.email}
                    </span>
                  </span>
                </span>
              </DropdownButton>
              <AccountDropdownMenu anchor="top start" />
            </Dropdown>
          </SidebarFooter>
        </Sidebar>
      }
    >
      {children}
    </SidebarLayout>
  );
}
