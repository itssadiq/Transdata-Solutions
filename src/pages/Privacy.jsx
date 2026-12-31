import PageHero from "../components/PageHero";
import dataCenterImage from "../assets/Data-center-relocation.webp";

const policySections = [
  {
    title: "Information We Collect",
    paragraphs: [],
    items: [
      <>
        <strong>Inquiry &amp; Consultation Data:</strong> When you submit a
        consultation form, request a quote, or contact us, we collect your name,
        business email, phone number, company details, and project requirements.
      </>,
      <>
        <strong>Newsletter &amp; Talent Inquiries:</strong> If you subscribe to
        our updates or apply through <strong>Transdata Talent Solutions</strong>
        , we collect your email address and any professional details or CVs you
        voluntarily submit.
      </>,
      <>
        <strong>Website &amp; Technical Data:</strong> We automatically collect
        basic browsing data—such as your IP address, browser type, device
        details, and pages visited—to keep our website secure and running
        smoothly.
      </>,
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "We process your personal data strictly for legitimate business purposes, including to:",
    ],
    items: [
      "Respond to your IT inquiries, prepare proposals, and deliver contracted services (such as IT AMC, datacenter, cloud, networking, and cybersecurity support).",
      "Send service updates or security advisories when you have opted in to our communications.",
      "Improve website performance, prevent spam or abuse, and meet legal obligations in the UAE.",
    ],
  },
  {
    title: "Sharing & Cross-Border Transfers",
    paragraphs: [
      <>
        We <strong>never sell or rent</strong> your personal data. We only share
        information with:
      </>,
      "Because we work with global enterprise vendors, data may occasionally be processed outside the UAE using secure, compliant safeguards.",
    ],
    items: [
      <>
        <strong>Technology &amp; Cloud Partners:</strong> Authorized hardware,
        software, or cybersecurity vendors when needed to scope, license, or
        support your project.
      </>,
      <>
        <strong>Service Providers:</strong> Trusted hosting, analytics, and
        email delivery providers bound by strict confidentiality agreements.
      </>,
      <>
        <strong>Legal Authorities:</strong> UAE regulatory or government bodies
        when required by law.
      </>,
    ],
  },
  {
    title: "Cookies & Third-Party Links",
    paragraphs: [
      "Our website uses cookies to remember preferences and analyze site traffic. You can disable cookies anytime through your browser settings. Our site also includes links and feeds from third-party platforms (such as LinkedIn, Instagram, and Facebook), which are governed by their own privacy policies.",
    ],
    items: [],
  },
  {
    title: "Security & Data Retention",
    paragraphs: [
      "As a cybersecurity-focused IT provider, we use encryption, access controls, and secure infrastructure to protect your information. We retain personal data only as long as necessary to fulfill your request, manage active contracts, or meet UAE statutory record-keeping rules.",
    ],
    items: [],
  },
  {
    title: "Your Privacy Rights",
    paragraphs: [
      "Under the UAE PDPL, you have the right to request access to, correction of, or deletion of your personal data, as well as the right to restrict processing or opt out of marketing emails at any time.",
    ],
    items: [],
  },
];

const Privacy = () => (
  <div>
    <PageHero
      subtitle="Legal & Compliance"
      title="Privacy Policy"
      highlight="& Data Protection."
      description="How TransData Solutions collects, protects, and manages your personal and business information across our digital infrastructure services in the UAE."
      bgImage={dataCenterImage}
    />

    <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-16">
      <div className="mb-12 rounded-lg border border-gray-200 border-l-4 border-l-td-yellow bg-td-dark p-6 text-gray-300 md:p-8">
        <p className="mb-3">
          <strong className="text-white">Effective Date:</strong> December 22,
          2026
        </p>
        <p>
          Transdata Solutions (&quot;we,&quot; &quot;our,&quot; or
          &quot;us&quot;) respects your privacy and is committed to safeguarding
          your personal data. This Privacy Policy explains how we handle
          information when you visit{" "}
          <strong className="text-white">www.transdata-solutions.com</strong> or
          engage with our IT solutions in the United Arab Emirates (UAE), in
          accordance with{" "}
          <strong className="text-white">
            UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal
            Data (PDPL)
          </strong>
          .
        </p>
      </div>

      <div className="space-y-8">
        {policySections.map((section, index) => (
          <article
            key={section.title}
            className={`rounded-lg border border-gray-200 border-l-4 border-l-td-yellow p-6 md:p-8 ${
              index % 2 === 0
                ? "bg-white text-gray-800"
                : "bg-black text-gray-300"
            }`}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-td-yellow text-sm font-extrabold text-black">
                {index + 1}
              </span>
              <h2
                className={`text-xl font-bold md:text-2xl ${
                  index % 2 === 0 ? "text-black" : "text-white"
                }`}
              >
                {section.title}
              </h2>
            </div>
            <div className="space-y-4 leading-relaxed">
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {section.items.length > 0 && (
                <ul className="list-disc space-y-2 pl-6">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}

        <article className="rounded-lg border border-gray-200 border-l-4 border-l-td-yellow bg-white p-6 text-gray-800 md:p-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-td-yellow text-sm font-extrabold text-black">
              7
            </span>
            <h2 className="text-xl font-bold text-black md:text-2xl">
              Contact Us
            </h2>
          </div>
          <p>
            To exercise your privacy rights or ask questions about this policy,
            reach out to our Dubai team:
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-td-black p-5 text-white">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-td-yellow">
                Office Address
              </span>
              <p>
                Office No. F-107, Mohammed Ahmed Al Wajdi Building, Khalid Bin
                Waleed Street, Dubai, UAE
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-td-black p-5 text-white">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-td-yellow">
                Email Support
              </span>
              <a
                className="break-all hover:text-td-yellow"
                href="mailto:info@transdata-solutions.com"
              >
                info@transdata-solutions.com
              </a>
            </div>
            <div className="rounded-lg border border-white/10 bg-td-black p-5 text-white">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-td-yellow">
                Phone
              </span>
              <a className="hover:text-td-yellow" href="tel:+97143807338">
                +971-4-380 7338
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
);

export default Privacy;
