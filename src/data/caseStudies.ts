import case001 from "@/assets/images/case_001.jpg";
import case002 from "@/assets/images/case_002.jpg";
import case003 from "@/assets/images/case_003.jpg";
import case004 from "@/assets/images/case_004.jpg";
import case005 from "@/assets/images/case_005.jpg";
import case006 from "@/assets/images/case_006.jpg";

export const CASE_STUDIES = [
  {
    id: "corporate-compliance",
    category: "Corporate Law",
    title: "Corporate Compliance Optimization",
    excerpt:
      "Advised a mid-sized enterprise on regulatory compliance restructuring, reducing legal risk exposure while streamlining internal governance processes for long-term scalability.",
    image: case001,
    // ── Detail fields ──
    client: "A mid-sized Nigerian manufacturing group (name withheld)",
    duration: "8 months",
    outcome: "40% reduction in compliance overhead; zero regulatory sanctions in the following 24 months",
    overview:
      "Our client — a manufacturing group operating across five Nigerian states — had grown rapidly through acquisition. Each subsidiary carried its own compliance framework, creating overlapping obligations, reporting gaps and significant regulatory exposure. The board engaged Adedeji & Co. to conduct a full compliance audit and deliver a unified governance structure.",
    challenge:
      "The group operated under a patchwork of legacy compliance programmes inherited from acquired entities. Several subsidiaries were filing duplicate regulatory reports, others were missing obligations entirely. The group's general counsel lacked the bandwidth to map, rationalise and rebuild the framework while continuing day-to-day operations.",
    approach: [
      "Conducted a comprehensive compliance audit across all five subsidiaries, mapping every regulatory obligation against current practice.",
      "Identified 23 distinct gaps, ranging from missed CAMA filings to incomplete environmental reporting under NESREA guidelines.",
      "Designed a unified compliance calendar and accountability matrix with clear ownership at board and management level.",
      "Drafted updated board charters, delegation-of-authority policies and a group-wide code of conduct.",
      "Delivered a two-day training programme for senior management and the compliance function.",
    ],
    result:
      "Within eight months the group operated under a single, consolidated compliance framework. Annual compliance costs fell by 40% through elimination of duplication. The group received a clean bill of health on its next CAC and SEC examinations, and no regulatory sanctions have been issued in the two years since implementation.",
    relatedIds: ["employment-contracts", "ip-safeguard"],
  },
  {
    id: "property-dispute",
    category: "Real Estate Law",
    title: "High-Value Property Dispute Resolution",
    excerpt:
      "Successfully represented a commercial property owner in a complex ownership dispute, achieving a favourable settlement without prolonged litigation.",
    image: case002,
    client: "A Lagos-based commercial property developer (name withheld)",
    duration: "14 months",
    outcome: "Full title vested in client; ₦2.4 billion claim resolved without trial",
    overview:
      "A commercial developer came to us after a rival claimant filed a competing deed of assignment over a prime Victoria Island property with an estimated market value of ₦4.8 billion. The claimant alleged a prior sale and sought an injunction to halt construction.",
    challenge:
      "The dispute turned on conflicting chain-of-title documentation, a forged notarial certificate, and an alleged prior agreement predating our client's purchase. The claimant had obtained an ex parte injunction halting construction, causing our client ₦35 million per month in carrying costs.",
    approach: [
      "Applied immediately to discharge the ex parte injunction, securing a stay within three weeks by demonstrating balance-of-convenience in our client's favour.",
      "Commissioned an independent forensic document examination that identified markers of forgery in the claimant's notarial certificate.",
      "Traced the full chain of title through the Lands Registry, establishing an unbroken sequence of valid instruments in our client's favour.",
      "Engaged the claimant's counsel in structured mediation, presenting the forensic evidence to demonstrate the weakness of the opposing case.",
      "Negotiated a settlement under which the claimant withdrew all claims, vacated the property and received no payment.",
    ],
    result:
      "The matter was resolved by consent order fourteen months after instruction. Our client's title was formally vested, construction resumed and the development completed on schedule. The claimant's legal team acknowledged the forensic evidence and advised their client against proceeding to trial.",
    relatedIds: ["corporate-compliance", "criminal-defence"],
  },
  {
    id: "employment-contracts",
    category: "Employment & Labour Law",
    title: "Employment Contract Risk Mitigation",
    excerpt:
      "Reviewed and restructured employment contracts for a growing tech firm, minimising future disputes and ensuring compliance with updated labour regulations.",
    image: case003,
    client: "A Series B Nigerian fintech company (name withheld)",
    duration: "3 months",
    outcome: "Full contract suite refreshed; two legacy disputes resolved; nil new disputes in following 18 months",
    overview:
      "A fast-growing Lagos fintech preparing for a Series B raise discovered that its employment contracts — drafted at founding — were materially non-compliant with the Labour Act as amended, contained unenforceable restrictive covenants and lacked IP assignment clauses critical to investor due diligence.",
    challenge:
      "The company had 140 employees across engineering, product and operations. Two former engineers had already filed claims for unpaid entitlements. Investor counsel had flagged the contract suite as a red-flag item that needed resolution before close. The company had six weeks before the due diligence data room opened.",
    approach: [
      "Conducted a full audit of all 140 employment contracts, classifying employees by role, seniority and exposure level.",
      "Drafted a new standard contract suite covering permanent staff, contractors and executive directors, with role-specific schedules.",
      "Redrafted IP assignment, confidentiality and post-termination restriction clauses to meet enforceability standards under Nigerian law.",
      "Resolved both legacy claims through negotiated exit agreements, avoiding Employment Tribunal proceedings.",
      "Delivered a manager briefing pack and FAQ document to support the rollout across departments.",
    ],
    result:
      "All 140 contracts were refreshed and executed within five weeks — ahead of the data room deadline. Investor counsel cleared the employment workstream. The Series B closed successfully. No new employment disputes have arisen in the eighteen months since.",
    relatedIds: ["corporate-compliance", "family-assets"],
  },
  {
    id: "family-assets",
    category: "Family Law",
    title: "Family Asset Protection Case",
    excerpt:
      "Provided strategic legal guidance in a sensitive family asset division case, ensuring equitable outcomes while prioritising confidentiality and client well-being.",
    image: case004,
    client: "A senior executive and business owner (name withheld)",
    duration: "11 months",
    outcome: "Equitable division agreed; business interests preserved; children's arrangements secured by consent",
    overview:
      "Our client, a senior executive with significant business interests, sought our representation following the breakdown of a twenty-year marriage. The matrimonial estate included shares in two private companies, a portfolio of investment properties, offshore accounts and pension interests. Both parties had children and wished to avoid contested court proceedings.",
    challenge:
      "Valuing the business interests was contentious — the opposing party's expert significantly overstated enterprise value by applying an inappropriate comparables methodology. The property portfolio included a jointly owned development with active planning consent, the disposal of which had timing implications for both parties.",
    approach: [
      "Instructed a specialist forensic accountant to provide an independent business valuation using an earnings-based methodology appropriate to the companies' stage and sector.",
      "Commissioned separate valuations of each investment property at current market and development-uplift values to inform negotiation.",
      "Proposed a structured settlement framework that preserved the client's operational control of the businesses while offering the other party a clean cash and property exit.",
      "Negotiated a consent order covering the full matrimonial estate, children arrangements and spousal maintenance in a series of round-table sessions over four months.",
      "All proceedings conducted without press exposure; comprehensive confidentiality provisions built into the consent order.",
    ],
    result:
      "A comprehensive consent order was agreed and sealed by the court eleven months after our first instruction. Our client retained full control of both businesses. The property portfolio was divided in accordance with the agreed framework. Children's arrangements were settled by consent with no contested hearing.",
    relatedIds: ["employment-contracts", "criminal-defence"],
  },
  {
    id: "ip-safeguard",
    category: "Intellectual Property Law",
    title: "Startup IP Safeguard",
    excerpt:
      "Helped a startup secure trademarks and IP rights, preventing infringement risks and strengthening the company's valuation ahead of investor negotiations.",
    image: case005,
    client: "An early-stage Nigerian SaaS company (name withheld)",
    duration: "5 months",
    outcome: "Full IP portfolio secured; infringement threat neutralised; valuation uplift acknowledged by lead investor",
    overview:
      "A Lagos-based SaaS startup developing a B2B payments platform approached us six months before a planned seed raise. A competitor had filed a similar trademark in the TRADEMARKS, PATENTS AND DESIGNS REGISTRY and was making public statements suggesting our client's brand was derivative. The startup's IP was entirely unprotected.",
    challenge:
      "The startup's codebase, brand assets and product name were all unregistered. The competitor's conduct created a reputational risk and potential passing-off exposure. Investor counsel for the lead investor had indicated that a clean IP ownership structure was a precondition of term sheet issuance.",
    approach: [
      "Filed applications to register the company's wordmark, logo and product name across the relevant NICE classes at the Nigerian Trademarks Registry.",
      "Filed a formal opposition to the competitor's conflicting trademark application, supported by evidence of prior use.",
      "Drafted a full IP assignment agreement vesting all pre-existing IP — including the codebase and design assets — from the founders into the company.",
      "Produced a comprehensive IP schedule for the investor data room, mapping every asset, registration and ownership instrument.",
      "Issued a cease-and-desist to the competitor regarding the passing-off statements; no further statements were made.",
    ],
    result:
      "Trademark registrations were accepted within the standard examination period. The competitor's conflicting application was successfully opposed and subsequently withdrawn. The investor's IP workstream was cleared and the seed round closed on schedule. The lead investor's counsel noted that the IP structure was among the cleanest they had reviewed at seed stage.",
    relatedIds: ["corporate-compliance", "employment-contracts"],
  },
  {
    id: "criminal-defence",
    category: "Criminal Defence",
    title: "Criminal Defence & Case Dismissal",
    excerpt:
      "Defended a client against serious allegations through meticulous evidence review, resulting in case dismissal at the preliminary hearing stage.",
    image: case006,
    client: "A senior banking executive (name withheld)",
    duration: "6 months",
    outcome: "Charges dismissed at no-case submission; client's reputation and career preserved",
    overview:
      "A senior banking executive was charged with conspiracy to commit financial fraud following an EFCC investigation into his former employer. The prosecution alleged he had authorised transactions that facilitated a N780 million fraud. He maintained his complete innocence and engaged Adedeji & Co. at the point of arraignment.",
    challenge:
      "The prosecution's case rested on internal approval records that appeared to bear our client's authorisation. The EFCC had conducted a lengthy investigation and the charge sheet carried serious potential consequences. Media coverage at the point of arraignment had been damaging. The case was set before a Federal High Court with a reputation for expeditious management.",
    approach: [
      "Conducted a granular forensic review of all transaction approval records, identifying metadata inconsistencies suggesting post-hoc alteration of the documents.",
      "Retained a digital forensics expert to produce a report on the metadata evidence, demonstrating that the approval timestamps had been modified after the alleged transaction dates.",
      "Filed a detailed no-case submission at the close of the prosecution's evidence, arguing that the forensic evidence fundamentally undermined the reliability of the prosecution's key exhibits.",
      "Made oral submissions over two days, cross-referencing the metadata evidence with the bank's own system logs which showed no approval activity from our client's credentials on the relevant dates.",
      "Maintained a strict no-comment media strategy throughout; issued a measured public statement immediately following dismissal.",
    ],
    result:
      "The court upheld the no-case submission and dismissed all charges six months after arraignment. The judge's ruling expressly noted the serious concerns about the integrity of the prosecution's documentary evidence. Our client returned to executive practice and no further proceedings have been brought.",
    relatedIds: ["property-dispute", "family-assets"],
  },
] as const;

export type CaseStudy = typeof CASE_STUDIES[number];