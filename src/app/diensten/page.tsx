import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SunlightField } from '@/components/SunlightField'

export default function Services() {
  const services = [
    {
      icon: "🎯",
      title: "Marketplace SEO",
      description: "Verhoog je zichtbaarheid op platforms zoals Bol.com, Amazon, eBay en meer. We optimaliseren productlijsten, metadata en rankings met bewezen strategieën.",
      features: [
        "Productfiche optimalisatie",
        "Keyword research & implementatie",
        "Review management",
        "Ranking monitoring",
        "Conversie optimalisatie"
      ]
    },
    {
      icon: "🤖",
      title: "AI Zichtbaarheid (GEO)",
      description: "Zorg dat je bedrijf gevonden wordt door AI-zoekmachines zoals ChatGPT, Perplexity en Claude. We structureren je content voor optimale AI-vindbaarheid.",
      features: [
        "AI-geoptimaliseerde content",
        "Semantische structurering",
        "Generatieve AI indexatie",
        "Conversational search optimization",
        "AI visibility tracking"
      ]
    },
    {
      icon: "📱",
      title: "Social Media SEO",
      description: "Optimaliseer je zichtbaarheid op TikTok, YouTube, Instagram en Reddit. Deze platforms zijn zoekmachines geworden — wij zorgen dat je bovenaan verschijnt.",
      features: [
        "Platform-specifieke optimalisatie",
        "Hashtag strategie",
        "Algoritme-optimalisatie",
        "Content structurering",
        "Engagement maximalisatie"
      ]
    },
    {
      icon: "📊",
      title: "Traffic Services",
      description: "Versterk je online aanwezigheid met gerichte, echte bezoekers. Van web traffic tot YouTube views — we leveren kwaliteit die converteert.",
      features: [
        "Gerichte web traffic",
        "YouTube video promotie",
        "Airbnb listing traffic",
        "Platform-specifieke campaigns",
        "Meetbare resultaten"
      ]
    }
  ];

  const platforms = [
    { name: "Bol.com", category: "Marketplace" },
    { name: "Amazon", category: "Marketplace" },
    { name: "eBay", category: "Marketplace" },
    { name: "Etsy", category: "Marketplace" },
    { name: "ChatGPT", category: "AI Search" },
    { name: "Perplexity", category: "AI Search" },
    { name: "Claude", category: "AI Search" },
    { name: "YouTube", category: "Social" },
    { name: "TikTok", category: "Social" },
    { name: "Instagram", category: "Social" }
  ];

  return (
    <div className="min-h-screen bg-[#fef9ed]">
      <Header lang="nl" />
      
      {/* Hero Section with Sunlight */}
      <section className="relative w-full h-[600px] overflow-hidden">
        <SunlightField />
        
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="max-w-[800px] mx-auto text-center">
            <p className="text-eyebrow text-[#fef9ed] mb-4">Expertise</p>
            <h1 className="text-section-statement text-[#fef9ed] mb-8">
              SEO & AI Zichtbaarheidsdiensten
            </h1>
            <p className="text-statement-support text-[#fef9ed]">
              Van marketplace rankings tot AI-zoekresultaten — we zorgen dat je bedrijf gevonden wordt waar je klanten zoeken
            </p>
          </div>
        </div>
      </section>

      {/* Why Optimize Section */}
      <section className="py-[120px] px-4">
        <div className="max-w-[1150px] mx-auto">
          <div className="text-center mb-[120px] max-w-[800px] mx-auto">
            <h2 className="text-heading text-[#5d524b] mb-6">
              Waarom Marketplace & AI Zichtbaarheid Optimaliseren?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-[120px]">
            <div className="editorial-card p-8">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="text-editorial-title text-[#5d524b] mb-4">
                Verhoog Je Zichtbaarheid
              </h3>
              <p className="text-body text-[#5d524b]/80">
                Platforms zoals Bol.com en Amazon gebruiken specifieke algoritmes. Een goede positionering zorgt ervoor dat je bovenaan verschijnt en meer kopers aantrekt.
              </p>
            </div>

            <div className="editorial-card p-8">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-editorial-title text-[#5d524b] mb-4">
                Maximaliseer Conversies
              </h3>
              <p className="text-body text-[#5d524b]/80">
                Gestructureerde content, duidelijke beschrijvingen en geoptimaliseerde metadata vergemakkelijken de besluitvorming en verhogen je verkopen.
              </p>
            </div>

            <div className="editorial-card p-8">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-editorial-title text-[#5d524b] mb-4">
                Klaar Voor AI-Search
              </h3>
              <p className="text-body text-[#5d524b]/80">
                ChatGPT, Perplexity en andere AI-zoekmachines worden steeds belangrijker. Wij zorgen dat je content vindbaar is in dit nieuwe zoeklandschap.
              </p>
            </div>

            <div className="editorial-card p-8">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-editorial-title text-[#5d524b] mb-4">
                Versterk Je Reputatie
              </h3>
              <p className="text-body text-[#5d524b]/80">
                Reviews en verkoperprestaties beïnvloeden direct je positionering. Actief reputatiemanagement verhoogt je geloofwaardigheid en rankings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-[120px] px-4 bg-[#f7f1e3]">
        <div className="max-w-[1150px] mx-auto">
          <div className="text-center mb-16 max-w-[800px] mx-auto">
            <h2 className="text-heading text-[#5d524b] mb-6">
              Onze Diensten
            </h2>
            <p className="text-body text-[#5d524b]/80">
              Expertise in marketplace rankings, AI-zichtbaarheid, social media SEO en gerichte traffic
            </p>
          </div>

          <div className="space-y-[21.7px]">
            {services.map((service, idx) => (
              <div key={idx} className="capability-row">
                <div className="watercolor-symbol flex-shrink-0 text-6xl flex items-center justify-center">
                  {service.icon}
                </div>
                
                <div className="flex-1 px-8">
                  <h3 className="text-heading text-[#5d524b] mb-4">
                    {service.title}
                  </h3>
                  <div className="space-y-2">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#D62D3A] rounded-full" />
                        <span className="text-caption text-[#5d524b]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="w-[333px] flex-shrink-0">
                  <p className="text-body text-[#5d524b]/80">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-[120px] px-4">
        <div className="max-w-[1150px] mx-auto">
          <div className="text-center mb-16 max-w-[800px] mx-auto">
            <h2 className="text-heading text-[#5d524b] mb-6">
              Onze Aanpak
            </h2>
            <p className="text-body text-[#5d524b]/80">
              Een bewezen proces voor duurzame resultaten
            </p>
          </div>

          <div className="space-y-[21.7px]">
            {[
              {
                step: "01",
                title: "Analyse & Audit",
                description: "Diepgaande analyse van je huidige posities, rankings en zichtbaarheid op alle relevante platforms."
              },
              {
                step: "02",
                title: "Strategie Ontwikkeling",
                description: "Op maat gemaakte strategie gebaseerd op je doelstellingen, markt en platform-specifieke algoritmes."
              },
              {
                step: "03",
                title: "Optimalisatie & Implementatie",
                description: "Technische optimalisaties, content verbetering, en metadata verrijking volgens best practices."
              },
              {
                step: "04",
                title: "Monitoring & Rapportage",
                description: "Continue opvolging van rankings, verkeer en conversies met transparante rapportage."
              },
              {
                step: "05",
                title: "Bijsturing & Groei",
                description: "Data-gedreven optimalisaties en strategische aanpassingen voor blijvende groei."
              }
            ].map((item, idx) => (
              <div key={idx} className="capability-row">
                <div className="flex-shrink-0 w-20">
                  <div className="text-[56.9px] leading-none font-serif text-[#D62D3A] font-semibold">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1 px-8">
                  <h3 className="text-editorial-title text-[#5d524b] mb-2">{item.title}</h3>
                  <p className="text-body text-[#5d524b]/80">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-[120px] px-4 bg-[#f7f1e3]">
        <div className="max-w-[1150px] mx-auto">
          <div className="text-center mb-16 max-w-[800px] mx-auto">
            <h2 className="text-heading text-[#5d524b] mb-6">
              Platforms Waar We Expertise Hebben
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {platforms.map((platform, idx) => (
              <div key={idx} className="text-center">
                <div className="text-eyebrow text-[#5d524b] mb-1">{platform.name}</div>
                <div className="text-caption text-[#5d524b]/60">{platform.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[120px] px-4">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="text-heading text-[#5d524b] mb-6">
            Klaar Om Je Zichtbaarheid Te Vergroten?
          </h2>
          <p className="text-body text-[#5d524b]/80 mb-8">
            Neem contact op voor een vrijblijvend gesprek over hoe we jouw bedrijf kunnen helpen groeien
          </p>
          <a href="/contact-us" className="btn-dark text-action">
            Neem contact op
          </a>
        </div>
      </section>

      <Footer lang="nl" />
    </div>
  )
}
