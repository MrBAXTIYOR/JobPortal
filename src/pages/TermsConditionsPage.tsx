const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-sm font-medium" id="page-title">Terms & Conditions</h1>
          <nav aria-label="Breadcrumb">
            <ul className="flex space-x-4 text-sm" role="list">
              <li>
                <a href="/" className="text-gray-700 hover:text-gray-900" aria-label="Go to Home Page">
                  Home
                </a>
              </li>
              <li>
                <span className="text-gray-500">/</span>
              </li>
              <li>
                <span className="text-gray-900" aria-current="page">Terms & Conditions</span>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Content */}
          <div className="lg:col-span-8">
            <div className="space-y-12">
              {/* Terms & Condition Section */}
              <section id="terms" aria-labelledby="terms-heading">
                <h2 className="text-xl font-semibold mb-4" id="terms-heading">01. Terms & Condition</h2>
                <div className="text-gray-700 space-y-4">
                  <p>Praesent placerat dictum elementum...</p>
                  <ul className="space-y-2 list-disc pl-5" role="list">
                    <li>In ac turpis mi. Donec quis semper neque.</li>
                    <li>Curabitur luctus sapien augue, mattis faucibus nisi.</li>
                  </ul>
                </div>
              </section>

              {/* Limitations Section */}
              <section id="limitations" aria-labelledby="limitations-heading">
                <h2 className="text-xl font-semibold mb-4" id="limitations-heading">02. Limitations</h2>
                <div className="text-gray-700 space-y-4">
                  <p>In pretium est sit amet diam feugiat eleifend...</p>
                  <ul className="space-y-2 list-disc pl-5" role="list">
                    <li>In ac turpis mi. Donec quis semper neque.</li>
                    <li>Curabitur luctus sapien augue.</li>
                  </ul>
                </div>
              </section>

              {/* Security Section */}
              <section id="security" aria-labelledby="security-heading">
                <h2 className="text-xl font-semibold mb-4" id="security-heading">03. Security</h2>
                <p className="text-gray-700">Lorem ipsum dolor sit amet...</p>
              </section>

              {/* Privacy Policy Section */}
              <section id="privacy" aria-labelledby="privacy-heading">
                <h2 className="text-xl font-semibold mb-4" id="privacy-heading">04. Privacy Policy</h2>
                <div className="text-gray-700 space-y-4">
                  <p>Praesent non sem facilisis, hendrerit nisi vitae...</p>
                  <ul className="space-y-2 list-disc pl-5" role="list">
                    <li>In ac turpis mi. Donec quis semper neque.</li>
                    <li>Mauris at scelerisque lorem.</li>
                  </ul>
                </div>
              </section>
            </div>
          </div>

          {/* Table of Contents - Right Side */}
          <aside className="lg:col-span-4">
            <nav aria-label="Table of Contents" className="sticky top-8">
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">
                Table of Contents
              </h3>
              <ul className="space-y-1" role="list">
                <li>
                  <a href="#terms" className="block text-sm text-gray-700 hover:text-gray-900">
                    01. Terms & Condition
                  </a>
                </li>
                <li>
                  <a href="#limitations" className="block text-sm text-gray-700 hover:text-gray-900">
                    02. Limitations
                  </a>
                </li>
                <li>
                  <a href="#security" className="block text-sm text-gray-700 hover:text-gray-900">
                    03. Security
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="block text-sm text-gray-700 hover:text-gray-900">
                    04. Privacy Policy
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default TermsConditionsPage;
