import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, FileCheck, Bell, BarChart3 } from "lucide-react";
import landingVideo from "@/assets/NDSU-FBP-Landing-Page-web.mp4";
import MN from "@/assets/MN.svg";

const Landing = () => {
  const salesEmail = "sales@fleetbinderpro.com";

  return (
    <div className="min-h-screen w-full max-w-full min-w-0 flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="flex h-14 w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-foreground hover:text-primary transition-colors"
          >
            <span className="text-lg">FleetBinder Pro</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" type="button" aria-label="Contact sales">
              <Link to={`mailto:${salesEmail}`}>Contact Sales</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/auth/sign-in">Log in</Link>
            </Button>
            <Button asChild>
              <Link to="/auth/sign-up">Sign up</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Video block - full width */}
      <section
        className="relative w-full aspect-video max-h-[50vh] overflow-hidden bg-muted pointer-events-none select-none"
        aria-disabled="true"
        tabIndex={-1}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover pointer-events-none select-none"
          src={landingVideo}
          aria-label="FleetBinder product demo loop"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent pointer-events-none"
          aria-hidden
        />
      </section>

      {/* Hero */}
      <section className="w-full px-4 py-16 sm:px-6 md:py-24 lg:px-8 xl:px-12">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
            Truck compliance, simplified
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Keep your fleet DOT-ready with inspections, alerts, and reporting in
            one place. Less paperwork, more confidence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button asChild size="lg">
              <Link to="/auth/sign-up">Get started</Link>
            </Button>
            <Button variant="ghost" size="lg" type="button">
              <Link to={`mailto:${salesEmail}`}>Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="w-full border-t bg-primary/5 py-16 md:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <ClipboardCheck className="size-8" aria-hidden />
              </div>
              <h3 className="font-semibold text-foreground">DOT compliance</h3>
              <p className="text-sm text-muted-foreground">
                Stay on top of regulations and required documentation.
              </p>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <FileCheck className="size-8" aria-hidden />
              </div>
              <h3 className="font-semibold text-foreground">Inspections</h3>
              <p className="text-sm text-muted-foreground">
                Digital inspection forms and history at a glance.
              </p>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <Bell className="size-8" aria-hidden />
              </div>
              <h3 className="font-semibold text-foreground">Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Get notified before renewals and deadlines.
              </p>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <BarChart3 className="size-8" aria-hidden />
              </div>
              <h3 className="font-semibold text-foreground">Reporting</h3>
              <p className="text-sm text-muted-foreground">
                Clear reports for your fleet and audits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t bg-muted/40 py-8">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col items-center gap-6 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:items-center">
            <Link
              to="/"
              className="font-semibold text-foreground hover:text-primary transition-colors order-1 sm:order-0"
            >
              FleetBinder Pro
            </Link>
            <span className="order-3 sm:order-0 text-center sm:text-left">
              © {new Date().getFullYear()} FleetBinder Pro. All rights reserved.
            </span>
            <div className="order-2 flex items-center gap-6 sm:order-0">
              <Link
                to={`mailto:${salesEmail}`}
                className="text-muted-foreground hover:text-foreground font-medium hover:underline"
              >
                Contact Sales
              </Link>
              <div className="flex items-center gap-0.5  px-2.5 py-1">
                <img
                  src={MN}
                  alt="Minnesota"
                  className="h-3.5 w-3.5 object-contain mb-0.25"
                />
                <span className=" font-medium text-xs">Made in Minnesota</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
