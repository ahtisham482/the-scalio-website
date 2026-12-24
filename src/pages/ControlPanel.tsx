import { useEffect } from "react";
import { Boxes, CalendarClock, Wallet, Package, Bell, SlidersHorizontal } from "lucide-react";
import CompanyLine from "@/components/CompanyLine";

const features = [
  {
    icon: Boxes,
    title: "Stock forecast",
    text: "See how many days of stock each product has left, day by day, and the date it would run out.",
  },
  {
    icon: CalendarClock,
    title: "Order planning",
    text: "Know when to place the next supplier order and how many units to order, using your real production and shipping times.",
  },
  {
    icon: Wallet,
    title: "Cash forecast",
    text: "See if cash will last after supplier bills, freight, monthly costs and Amazon payouts.",
  },
  {
    icon: Package,
    title: "Money per product",
    text: "See what each unit earns after product cost, Amazon fees and ads.",
  },
  {
    icon: Bell,
    title: "Clear alarms",
    text: "Get a warning for low stock, low cash or thin margins, with the cause and the fixes to test.",
  },
  {
    icon: SlidersHorizontal,
    title: "What-if tests",
    text: "Try a new order date, price or ad budget and see the effect before you change anything.",
  },
];

const steps = [
  "We open an account for your brand. You sign in with your own Google account and see only your own data.",
  "Today, sales and stock data comes from Sellerboard or a spreadsheet. Direct connection through Amazon's Selling Partner API will start after Amazon approves our application.",
  "With the direct connection, you give permission on Amazon's own page. We never ask for your Amazon password, and you can remove access at any time in Seller Central.",
];

const ControlPanel = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = "Scalio Control Panel — Stock and Cash Planning";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 left-0 right-0 z-50 glass glass-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
          <a
            href="/"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground"
          >
            <img src="/favicon.svg" alt="" className="w-7 h-7" />
            <span>
              The Scalio<span className="text-primary">.</span>
            </span>
          </a>
          <a
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
          >
            Back to Home
          </a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        <header className="max-w-3xl mb-16">
          <p className="text-[11px] tracking-[0.2em] uppercase text-primary font-mono mb-4">
            Software by The Scalio
          </p>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-[1.05] mb-6">
            Scalio Control Panel
          </h1>
          <p className="text-lg text-muted-foreground font-body leading-[1.8]">
            Planning software for brands that sell on Amazon. It answers two
            questions: when and how much to order, and will the cash last.
          </p>
        </header>

        <section className="mb-20" aria-labelledby="features">
          <h2 id="features" className="text-2xl md:text-3xl font-display font-bold mb-8">
            What it does
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="p-6 rounded-2xl border border-border bg-card">
                <Icon className="w-5 h-5 text-primary mb-4" aria-hidden="true" />
                <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 max-w-3xl" aria-labelledby="who">
          <h2 id="who" className="text-2xl md:text-3xl font-display font-bold mb-4">
            Who it is for
          </h2>
          <p className="text-muted-foreground font-body leading-[1.8]">
            Amazon brands that work with The Scalio and buy their own stock. It
            helps owners and their buying team avoid empty shelves without
            spending cash they will need later.
          </p>
        </section>

        <section className="mb-20 max-w-3xl" aria-labelledby="how">
          <h2 id="how" className="text-2xl md:text-3xl font-display font-bold mb-6">
            How it connects
          </h2>
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="w-8 h-8 shrink-0 rounded-lg bg-primary/10 text-primary font-mono text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-muted-foreground font-body leading-[1.8]">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="mb-20 p-8 rounded-2xl border border-primary/30 bg-card"
          aria-labelledby="price"
        >
          <h2 id="price" className="text-2xl md:text-3xl font-display font-bold mb-3">
            Price
          </h2>
          <p className="text-xl font-display font-semibold mb-3">
            Included for Scalio clients. No extra charge.
          </p>
          <p className="text-muted-foreground font-body leading-[1.8]">
            The panel is part of our agency plans and is not sold separately.
            Starter plans begin at $2,500 per month for brands under $50K in
            monthly revenue. Growth and Enterprise plans are quoted by number of
            products, ad spend and marketplaces.
          </p>
        </section>

        <section className="max-w-3xl" aria-labelledby="support">
          <h2 id="support" className="text-2xl md:text-3xl font-display font-bold mb-4">
            Your data and support
          </h2>
          <p className="text-muted-foreground font-body leading-[1.8]">
            Read{" "}
            <a href="/privacy#amazon-data" className="text-primary underline">
              how we handle Amazon seller data
            </a>
            . For questions or help, email{" "}
            <a href="mailto:hello@thescalio.com" className="text-primary underline">
              hello@thescalio.com
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="border-t border-border py-6 px-6 text-center space-y-2">
        <p className="text-xs text-muted-foreground font-body">
          &copy; {new Date().getFullYear()} The Scalio. All rights reserved.
        </p>
        <CompanyLine />
        <p className="text-xs text-muted-foreground font-body">
          Amazon is a trademark of Amazon.com, Inc. or its affiliates. The Scalio
          is independent and is not endorsed by Amazon.
        </p>
      </footer>
    </div>
  );
};

export default ControlPanel;
