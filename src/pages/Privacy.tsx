import { useEffect } from "react";
import CompanyLine from "@/components/CompanyLine";

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 left-0 right-0 z-50 glass glass-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
          <a
            href="/"
            className="font-display text-lg font-bold tracking-tight text-foreground"
          >
            The Scalio<span className="text-primary">.</span>
          </a>
          <a
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
          >
            Back to Home
          </a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground font-body text-sm mb-12">
          Last updated: December 24, 2026
        </p>

        <div className="prose-custom space-y-8 font-body text-muted-foreground leading-[1.9] text-sm">
          <section>
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you use our website or contact us, we may collect the
              following information:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong className="text-foreground">
                  Contact Information:
                </strong>{" "}
                Name, email address, company name, and monthly revenue range
                that you provide through our contact form.
              </li>
              <li>
                <strong className="text-foreground">Usage Data:</strong> Pages
                visited, time spent on site, browser type, and device
                information collected through analytics tools.
              </li>
              <li>
                <strong className="text-foreground">Cookies:</strong> We use
                essential cookies for site functionality. Analytics cookies are
                only used if you consent.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              2. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Respond to your inquiries and provide the services you request.
              </li>
              <li>Schedule and conduct your free account audit.</li>
              <li>
                Send you relevant information about our services (only if you
                opt in).
              </li>
              <li>Improve our website and services based on usage patterns.</li>
            </ul>
            <p className="mt-2">
              We will never sell, rent, or share your personal information with
              third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              3. Data Storage & Security
            </h2>
            <p>
              Your contact form submissions are stored securely using Supabase,
              a SOC 2 compliant database platform. We implement
              industry-standard security measures to protect your data,
              including encryption in transit (HTTPS) and at rest.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              4. Your Rights
            </h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request correction or deletion of your personal data.</li>
              <li>Withdraw consent for data processing at any time.</li>
              <li>Request a copy of your data in a portable format.</li>
            </ul>
            <p className="mt-2">
              To exercise any of these rights, contact us at
              hello@thescalio.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              5. Third-Party Services
            </h2>
            <p>
              We may use the following third-party services that have their own
              privacy policies:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Google Analytics (website analytics)</li>
              <li>Supabase (data storage)</li>
              <li>Vercel (website hosting)</li>
            </ul>
          </section>

          <section id="amazon-data" className="scroll-mt-20">
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              6. Amazon Seller Data (Scalio Control Panel)
            </h2>
            <p>
              This section covers the business data we handle when you use our
              software, the{" "}
              <a href="/control-panel" className="text-primary underline">
                Scalio Control Panel
              </a>
              .
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>
                <strong className="text-foreground">What we collect:</strong>{" "}
                Products, stock levels and stock age, product size, sales
                totals, Amazon fees and payouts. We collect it only after you
                give permission. We do not request your customers&apos; names,
                addresses, emails or phone numbers.
              </li>
              <li>
                <strong className="text-foreground">How we use it:</strong> Only
                to show you stock, order and cash plans for your own account,
                and to provide the services you hired us for. We never sell it,
                use it for advertising, or use one seller&apos;s data to help
                another.
              </li>
              <li>
                <strong className="text-foreground">
                  How we store and protect it:
                </strong>{" "}
                Data travels over encrypted connections (HTTPS) and is kept in
                private, access-controlled storage. Amazon access keys are kept
                encrypted and are never shown in the software. Each person signs
                in with their own Google account. Clients see only their own
                account, and only our team members who need it can see client
                accounts.
              </li>
              <li>
                <strong className="text-foreground">Who we share it with:</strong>{" "}
                Only the companies that run the software for us: Vercel
                (hosting) and GitHub (private storage). If you or our team use
                the panel&apos;s optional connection to the Claude AI assistant,
                the figures needed to answer a question are sent to Anthropic,
                which provides Claude. We may also share data when the law
                requires it.
              </li>
              <li>
                <strong className="text-foreground">
                  How long we keep it and how we delete it:
                </strong>{" "}
                We keep it only while you use the software. You can remove our
                access at any time in Seller Central, or email us to ask for
                deletion. We permanently delete your Amazon data within 30 days
                after you remove access, stop using the software, or Amazon asks
                us to delete it, unless the law requires us to keep it longer.
              </li>
              <li>
                <strong className="text-foreground">If something goes wrong:</strong>{" "}
                If we find a security incident that involves Amazon data, we
                notify Amazon within 24 hours and tell affected clients.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">
              7. Contact Us
            </h2>
            <p>
              If you have questions about this privacy policy or how we handle
              your data, please contact us at:
            </p>
            <p className="mt-2">
              <strong className="text-foreground">Email:</strong>{" "}
              hello@thescalio.com
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-border py-6 text-center">
        <p className="text-xs text-muted-foreground/60 font-body">
          &copy; {new Date().getFullYear()} The Scalio. All rights reserved.
        </p>
        <CompanyLine />
      </footer>
    </div>
  );
};

export default Privacy;
