const Companies = () => {
  const companies = [
    { name: 'MPT (Myanma Posts and Telecommunications)', logo: '/assets/mpt.png' },
    { name: 'Ooredoo', logo: '/assets/ooredoo.png' },
    { name: 'Telenor', logo: '/assets/telenor.png' },
    { name: 'Unilever', logo: '/assets/unilever.png' },
    { name: 'British American Tobacco (BAT)', logo: '/assets/bat.png' },
    { name: 'Ovaltine', logo: '/assets/ovaltine.jpeg' },
    { name: 'Johnson & Johnson (J&J)', logo: '/assets/johnson.png' },
    { name: 'Singha & Leo Beer', logo: '/assets/singha-leo.png' },
    // { name: 'DSFM Cambodia Singha Sales Team', logo: '/assets/dsfm-cambodia.png' },
  ];

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="heading-section">Past Experience</h2>
          <p className="text-lead max-w-3xl mx-auto">
            Trusted by leading organizations across various industries to deliver
            transformational results and drive business growth.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className={`card-professional p-8 h-32 flex items-center justify-center group transition-all duration-300 hover:scale-105 fade-in-delay-${Math.min(
                index % 3 + 1,
                3
              )}`}
              style={{
                background: `linear-gradient(145deg, hsl(var(--primary) / ${
                  0.05 + (index % 3) * 0.02
                }) 0%, hsl(var(--accent) / ${
                  0.08 + (index % 3) * 0.02
                }) 100%)`,
                boxShadow: 'var(--shadow-card), 0 0 8px hsl(var(--accent) / 0.2)',
              }}
            >
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                className="max-w-full max-h-full object-contain transition-all duration-300 group-hover:scale-110"
                onError={(e) => {
                  // Fallback to company name if logo doesn't load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.company-name')) {
                    const nameDiv = document.createElement('div');
                    nameDiv.className =
                      'company-name text-foreground/70 font-medium text-sm text-center';
                    nameDiv.textContent = company.name;
                    parent.appendChild(nameDiv);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Companies;
