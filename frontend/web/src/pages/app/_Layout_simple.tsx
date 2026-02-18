import { Link, Outlet } from "react-router";

const AppLayout = () => {
  return (
    <div className="flex h-screen flex-col w-screen">
      <header className="flex h-14 shrink-0 items-center border-b px-4">
        <h1 className="text-lg font-semibold">FleetBinder</h1>
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="w-52 shrink-0 border-r p-4">
          <nav>
            <ul className="space-y-1">
              <li>
                <Link
                  to="/app/dashboard"
                  className="block rounded px-3 py-2 hover:bg-muted"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/app/profile"
                  className="block rounded px-3 py-2 hover:bg-muted"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </nav>
        </aside>
        <main className="min-w-0 flex-1 overflow-auto p-4 bg-stone-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
