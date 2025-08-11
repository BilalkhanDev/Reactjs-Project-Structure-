import { useLocation, Link, NavLink, useNavigate } from "react-router-dom";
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
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSpacer,
} from "components/sidebar";
import { SidebarLayout } from "components/sidebar-layout";

import {
  ArrowRightStartOnRectangleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  Cog8ToothIcon,
  LightBulbIcon,
  PlusIcon,
  ShieldCheckIcon,
  UserCircleIcon,
} from "@heroicons/react/16/solid";

import {
  Cog6ToothIcon,
  HomeIcon,
  QuestionMarkCircleIcon,
  SparklesIcon,
  Square2StackIcon,
  TicketIcon,
} from "@heroicons/react/20/solid";
import { SidebarGroupItem } from "components/nestedSidebarItems";
import logo from "/nemt-logo.png";
import { BriefcaseIcon } from "@heroicons/react/24/outline";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useAuth } from "../../context/authContext";


const useCachedUser = () => useMemo(() => {
  try {
    const raw = localStorage.getItem("auth:user");
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}, []);

function AccountDropdownMenu({ anchor }) {

  const navigate = useNavigate();
  const [, setAuthToken] = useLocalStorage("auth-token", null);
  const [, setRefreshToken] = useLocalStorage("refresh-token", null);
  const [, setExternalApiToken] = useLocalStorage("external-api-token", null);

  const { user, loading, logout } = useAuth();
  const cached = useCachedUser();
  const u = user ?? cached;

  const username = u?.username ?? (loading ? "Loading…" : "User");
  const email    = u?.email ?? (loading ? "…" : "—");

  const handleSignOut = () => {
    setAuthToken(null)
    setRefreshToken(null)
    setExternalApiToken(null)

    localStorage.removeItem('auth-token')
    localStorage.removeItem('refresh-token')
    localStorage.removeItem('external-api-token')
    navigate("/login")
  }
  return (
    <DropdownMenu className="min-w-64" anchor={anchor}>
      <div className="px-3 py-2">
        <div className="text-sm font-medium">{username}</div>
        <div className="text-xs text-zinc-500">{email}</div>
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
  const { user, loading } = useAuth();
  const cached = useCachedUser();
  const u = user ?? cached;

  const username = u?.username ?? (loading ? "Loading…" : "User");
  const email    = u?.email ?? (loading ? "…" : "—");

  const userKey = u?.id ?? `${username}|${email}`;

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
            <div className="flex justif-start items-center">
              <NavLink to="/" aria-label="Home">
                <img
                  src={logo}
                  alt="NEMT Fleets Logo"
                  className="h-12 w-auto" // auto width to preserve aspect ratio
                />
              </NavLink>
            </div>
          </SidebarHeader>

          <SidebarBody>
            <SidebarSection>
              <SidebarItem to="/" current={pathname === "/"} href="/">
                <HomeIcon />
                <SidebarLabel>Dashboard</SidebarLabel>
              </SidebarItem>
              <SidebarGroupItem
                icon={Square2StackIcon}
                label="Fleets"
                isActive={pathname.startsWith("/fleets")}
              >
                <SidebarItem
                  to="/fleets"
                  href="/fleets"
                  current={pathname === "/fleets"}
                >
                  Fleet List
                </SidebarItem>
                <SidebarItem
                  to="/drivers"
                  href="/drivers"
                  current={pathname === "/drivers"}
                >
                  Drivers
                </SidebarItem>
                <SidebarItem
                  to="/los"
                  href="/los"
                  current={pathname === "/los"}
                >
                  Level of Services
                </SidebarItem>
                <SidebarItem
                  to="/spaceType"
                  href="/spaceType"
                  current={pathname === "/spaceType"}
                >
                  Space Types
                </SidebarItem>
                <SidebarItem
                  to="/fundingSource"
                  href="/fundingSource"
                  current={pathname === "/fundingSource"}
                >
                  Funding Sources
                </SidebarItem>
                <SidebarItem
                  to="/service"
                  href="/service"
                  current={pathname === "/service"}
                >
                  Service Tasks
                </SidebarItem>
                

                <SidebarItem
                  to="/service-area"
                  href="/service-area"
                  current={pathname === "/service-area"}
                >
                  Service Areas
                </SidebarItem>

                <SidebarItem
                  to="/equipments"
                  href="/equipments"
                  current={pathname === "/equipments"}
                >
                  Equipments
                </SidebarItem>
              </SidebarGroupItem>
              <SidebarItem
                to="/documents"
                current={pathname === "/documents"}
                href="/documents"
              >
                <TicketIcon />
                <SidebarLabel>Documents</SidebarLabel>
              </SidebarItem>

              <SidebarItem
                to="/vendors"
                current={pathname === "/vendors"}
                href="/vendors"
              >
                <BriefcaseIcon/>
                <SidebarLabel>Vendors</SidebarLabel>
              </SidebarItem>

              <SidebarItem
                to="/assignments"
                current={pathname.startsWith("/assignments")}
              >
                <TicketIcon />
                <SidebarLabel>Assignments</SidebarLabel>
              </SidebarItem>
            </SidebarSection>

            <SidebarSpacer />
          </SidebarBody>

          <SidebarFooter className="max-lg:hidden">
            <Dropdown>
              <DropdownButton as={SidebarItem} key={`side-${userKey}`}>
                <span className="flex min-w-0 items-center gap-3">
                  <span className="min-w-0">
                    <span className="block truncate text-sm/5 font-medium text-white">
                      {username}
                    </span>
                    <span className="block truncate text-xs/5 font-normal text-white/80">
                      {email}
                    </span>
                  </span>
                </span>
                <ChevronUpIcon />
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
