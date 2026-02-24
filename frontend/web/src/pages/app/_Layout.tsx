import { ModeToggle } from "@/components/mode-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserButton } from "@clerk/clerk-react";
import {
  Caravan,
  Command,
  LayoutDashboard,
  Truck,
  UserCog,
  UserRound,
} from "lucide-react";
import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router";

const AppLayout = () => {
  return (
    <div className="flex h-screen w-full min-w-0 flex-col overflow-hidden">
      <SidebarProvider className="flex min-h-0 w-full flex-1 flex-col overflow-hidden">
        <AppLayoutContent />
      </SidebarProvider>
    </div>
  );
};

const AppLayoutContent = () => {
  const location = useLocation();
  const { isMobile } = useSidebar();

  const sidebarItems = [
    {
      title: "Dashboard",
      url: "/app/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Drivers",
      url: "/app/drivers",
      icon: UserRound,
    },
    {
      title: "Trucks",
      url: "/app/trucks",
      icon: Truck,
    },
    {
      title: "Trailers",
      url: "/app/trailers",
      icon: Caravan,
    },
    {
      title: "Profile",
      url: "/app/profile",
      icon: UserCog,
    },
  ];

  useEffect(() => console.log(isMobile), [isMobile]);

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden">
      {/* Start App Header Component */}
      <header className="flex h-14 w-full shrink-0 items-center border-b border-border bg-background px-4">
        <h6 className="mr-2 text-sm text-muted-foreground">Logo</h6>
        {isMobile && <SidebarTrigger />}
        <h1 className="text-lg font-semibold">FleetBinder</h1>

        <div className="ml-auto flex gap-2 items-center">
          <ModeToggle />
          <div className="ml-auto mr-2 flex">
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox:
                    "size-9! ring ring-2 ring-[color:var(--muted)]",
                },
              }}
            />
          </div>
        </div>
      </header>
      {/* End App Header Component */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="h-full">
          {/* class names here maybe uneeded ^ */}
          <Sidebar collapsible="icon" className="top-14 h-full">
            <SidebarHeader>
              <SidebarTrigger className="ml-auto" />
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg" asChild>
                    <a href="#">
                      <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                        <Command className="size-4" />
                      </div>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-medium">Acme Inc</span>
                        <span className="truncate text-xs">Enterprise</span>
                      </div>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            {/* main nav content */}
            <SidebarContent>
              {/*  */}
              <SidebarGroup>
                <SidebarGroupLabel>Platform</SidebarGroupLabel>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.title}
                        isActive={item.url === location.pathname}
                      >
                        <NavLink
                          to={item.url}
                          className="flex items-center gap-2 no-underline text-sidebar-foreground visited:text-sidebar-foreground"
                        >
                          <item.icon className="size-5" strokeWidth={2.5} />
                          <span className="truncate">{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
            {/* end main nav content */}
          </Sidebar>
        </aside>
        <SidebarInset className="min-h-0 overflow-auto bg-stone-50 p-2">
          <main className="p-0 rounded-lg border border-border bg-accent h-full overflow-hidden">
            <Outlet />
          </main>
        </SidebarInset>
      </div>
    </div>
  );
};

export default AppLayout;
