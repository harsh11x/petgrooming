export default function PrivacyPolicyPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">Last updated: January 1, 2025</p>

        <div className="prose prose-gray mt-8 dark:prose-invert">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">1. Introduction</h2>
            <p className="text-muted-foreground">
              PawPerfect ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains
              how we collect, use, disclose, and safeguard your information when you visit our website or use our
              grooming services.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">2. Information We Collect</h2>
            <h3 className="text-lg font-medium text-foreground">Personal Information</h3>
            <p className="text-muted-foreground">
              We may collect personal information that you voluntarily provide, including:
            </p>
            <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
              <li>Name, email address, and phone number</li>
              <li>Billing and shipping address</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Pet information (names, breeds, health conditions, vaccination records)</li>
            </ul>

            <h3 className="mt-4 text-lg font-medium text-foreground">Automatically Collected Information</h3>
            <p className="text-muted-foreground">When you visit our website, we may automatically collect:</p>
            <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
              <li>IP address and browser type</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website addresses</li>
              <li>Device information</li>
            </ul>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">3. How We Use Your Information</h2>
            <p className="text-muted-foreground">We use the information we collect to:</p>
            <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
              <li>Process and manage your appointments</li>
              <li>Send appointment confirmations and reminders</li>
              <li>Process payments and issue refunds</li>
              <li>Maintain records of your pets grooming history</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send promotional communications (with your consent)</li>
              <li>Improve our services and website</li>
            </ul>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">4. Information Sharing</h2>
            <p className="text-muted-foreground">
              We do not sell your personal information to third parties. We may share your information with:
            </p>
            <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
              <li>Service providers who assist in operating our business</li>
              <li>Payment processors for transaction processing</li>
              <li>Legal authorities when required by law</li>
            </ul>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">5. Data Security</h2>
            <p className="text-muted-foreground">
              We implement appropriate technical and organizational security measures to protect your personal
              information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee
              absolute security.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">6. Your Rights</h2>
            <p className="text-muted-foreground">You have the right to:</p>
            <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
              <li>Access and receive a copy of your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">7. Cookies</h2>
            <p className="text-muted-foreground">
              Our website uses cookies to enhance your experience. You can control cookie settings through your browser
              preferences. Disabling cookies may affect certain features of our website.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">8. Changes to This Policy</h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">9. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <div className="text-muted-foreground">
              <p>PawPerfect</p>
              <p>123 Pet Street</p>
              <p>Anytown, ST 12345</p>
              <p>Email: privacy@pawperfect.com</p>
              <p>Phone: (555) 123-4567</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
