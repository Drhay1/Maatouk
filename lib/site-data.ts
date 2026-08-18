export const firm = { name: "Maatouks Law Group", phone: "02 9601 7222", phoneHref: "tel:+61296017222", urgent: "0414 300 303", urgentHref: "tel:+61414300303", email: "peter@maatouks.com.au", emailHref: "mailto:peter@maatouks.com.au", siteUrl: "https://maatouks.com.au" };
export const services = [
  ["conveyancing","Conveyancing","Buying or selling property is a significant decision. We help keep the process clear and considered."],
  ["mediation-family-law-dispute-resolution","Mediation & Family Law Dispute Resolution","Practical support for resolving family-law disputes with respect and clarity."],
  ["family-law","Family Law","Guidance through separation, parenting arrangements and property matters."],
  ["criminal-law","Criminal Law","Representation and clear advice when a criminal-law matter demands urgent attention."],
  ["traffic-law-driving-matters","Traffic Law & Driving Matters","Advice for traffic offences, licence issues and court appearances."],
  ["insurance-law","Insurance Law & Disputes","Help addressing insurance disputes and understanding the options available."],
  ["building-construction-law","Building & Construction Law","Clear legal support for building and construction disagreements."],
  ["debt-recovery","Debt Recovery","Measured assistance to pursue, respond to and resolve debt matters."],
  ["litigation-matters","Litigation Matters","Strategic legal support when a dispute needs formal resolution."],
  ["wills-estates","Wills & Estates","Thoughtful guidance for wills, estates, probate and estate disputes."],
  ["commercial-corporate-law","Commercial & Corporate Law","Practical legal support for business decisions, agreements and disputes."],
  ["property-law","Property Law","Advice for the legal issues that affect property ownership and transactions."],
  ["real-estate-property-services","Real Estate & Property Services","A connected legal perspective for real estate and property services."],
] as const;
export type Service = typeof services[number];
export const offices = [
  ["sydney-cbd","Sydney CBD","Shop 1/370 Pitt Street","Sydney NSW 2000"],
  ["liverpool","Liverpool","80 Terminus Street","Liverpool NSW 2170"],
  ["penrith","Penrith","Suite 4/86 Henry Street","Penrith NSW 2750"],
  ["narellan-macarthur","Narellan–Macarthur","Unit 2, 11 Blaxland Service Way","Campbelltown NSW 2560"],
] as const;
export type Office = typeof offices[number];
export const serviceBySlug = (slug:string) => services.find(s=>s[0]===slug);
export const officeBySlug = (slug:string) => offices.find(o=>o[0]===slug);
