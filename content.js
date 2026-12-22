// Home and Personal • edit the text inside each pair of quotation marks.
const biography = "I am a health economist and health service researcher. I use applied microeconomics to study how patients, providers, and payers interact to shape care and health, and how policy changes these outcomes. My current work focuses on hospital productivity, structural reforms, innovation and child health. I also work with health care partners in Upper Austria on questions that arise in everyday care.";
const personal = {
  intro: "Outside my research, I enjoy hosting a wide range of events, including readings and poetry slams.",
  event: "In December 2026, I hosted the tenth “Poetry Slam Against Violence Against Women” at Musiktheater Linz. This event is funded by the City of Linz’s Women’s Office and was organized in collaboration with Musiktheater Linz and voiceevents. ",
  video: "https://dorftv.at/video/49489",
  photo: "Foto_moderation.png",
  alt: "Katrin Zocher speaking into a microphone on stage at Musiktheater Linz"
};

const jku = "https://www.jku.at/en/department-of-economics/";
const contact = jku+"team/katrin-zocher/";
const project = jku+"research/research-projects/health-services-research/";
const portal = "https://research.jku.at/en/";
const partnerText="I work with the health service research advisory board in Upper Austria and other partners to study questions that arise in everyday health care. Recent reports examine inequalities in access to care and eye care for children with diabetes.";

// Research • Work in progress, listed in display order within each group.
const researchProjects = [
 {id:"hospital-innovation",section:"work",grant:"hospitals",meta:"Hospital innovation",title:"The role of innovation in providing care",
 authors:"Gerald Pruckner, Simon Reif & Katrin Zocher",
 description:"Do patients benefit when the hospital ward treating them also conducts clinical research? We study how research activity changed when three hospitals in Linz merged to form a university hospital. We link clinical trial records to patient data to examine whether research-intensive wards adopt new treatments sooner and whether patients fare better."},
 {id:"hospital-occupancy",section:"work",grant:"hospitals",meta:"Hospital crowding",title:"Hospital occupancy and patient outcomes",
 authors:"Wolfgang Frimmel, Felix Glaser, Gerald J. Pruckner & Katrin Zocher",
 description:"Does it matter how full a ward is when a patient arrives for acute care? We study how daily fluctuations in occupancy affect treatment, follow-up care and patients’ health and employment over the next two years. Our preliminary estimates suggest that wards at their lowest occupancy levels use about 30 more inpatient days per 100 admissions than at typical occupancy. We find no corresponding improvement in patient outcomes."},
 {id:"bed-reductions",section:"work",grant:"hospitals",meta:"Hospital bed reductions",title:"Structural reforms and the effect on hospitals and patients",
 authors:"Wolfgang Frimmel, Julian Hartl & Katrin Zocher",
 description:"How do hospitals reorganise care when they have fewer beds? We study the 2012–2013 reduction in hospital beds in Upper Austria, comparing wards that lost beds with those whose capacity remained stable. We examine how the reform changed staffing, bed occupancy and the number of patients each physician treated."},
 {id:"rehabilitation-case-management",section:"work",meta:"Health and employment",title:"From Sick Leave to Work: Short-Term Case Management in Austria",
 authors:"Flora Stiftinger & Katrin Zocher",
 description:"Did Austria’s 2014 rehabilitation reform help people return to work after a prolonged illness? We compare workers born just before and after the January 1964 eligibility cutoff to study the combined effect of the new benefit and case management. We also use records from Upper Austria to examine whether the length of rehabilitation and subsequent employment differ when clients and case managers share the same gender."},
 {id:"school-examinations",section:"work",meta:"Child health",title:"Health Screening and Treatment Uptake: Evidence from Mandatory School Health Examinations",
 authors:"Dominika Kocanova, Johanna L. Reuter & Katrin Zocher",
 description:"When a school doctor identifies a health problem, do children get the care they need? We link mandatory school examination records in Upper Austria to insurance claims and track visits to the relevant specialists. Children use more care after an examination, especially when the doctor identifies a problem. Yet more than half of children with tooth decay do not see a dentist within six months."},
 {id:"heat-mental-health",section:"work",meta:"Climate and health",title:"How Much Does Heat Affect Mental Health? Evidence from Administrative Health Records",
 authors:"Valeriya Azarova, Martin Halla, Gerald J. Pruckner & Katrin Zocher",
 description:"Does a single hot day affect mental health care spending in the same way as a persistently hot summer? We link local weather to hospital stays, outpatient visits and prescriptions for 1.3 million people in Upper Austria. For an additional hot day, we find small and generally statistically insignificant changes in total mental health care spending. Unusually hot summers are associated with larger increases, driven mainly by hospital care."},
 {id:"sponsored-trials",section:"work",meta:"Pharmaceutical markets",title:"Seeding the Market: Sponsored Clinical Trials and Drug Prescribing Behavior in Hospitals",
 authors:"Katrin Zocher",
 description:"Are patients more likely to leave hospital with a prescription for a company’s drug if their ward runs a trial sponsored by that company? We compare discharge prescriptions for acute patients assigned to wards that do and do not conduct the sponsor’s trials. We examine when prescribing patterns change and what those changes mean for generic use, spending and patient outcomes."},
 {id:"physician-firm",section:"work",meta:"Pharmaceutical markets",title:"Big Pharma: Physician–Firm Relationships and Market Power in Pharmaceutical Markets",
 authors:"Alexander Ahammer, Flora Stiftinger & Katrin Zocher",
 description:"Do relationships with physicians give pharmaceutical firms market power? We use drug approval and prescribing records to identify physicians who consistently favour a firm’s products after accounting for active ingredients, available alternatives and patient characteristics. We ask whether these physicians adopt the firm’s new drugs sooner, whether that depends on how innovative the drug is, and whether they switch more slowly when competitors or generics enter. We then compare patient outcomes and spending to assess when these ties speed access to valuable treatments and when they delay a switch to less expensive alternatives."}
];
const initial = [
 ...researchProjects,
 {section:"work",meta:"ISAAC · 2025–2027",title:"Stroke risk and climate change in Austria",
 description:"Which combinations of risk factors make a stroke more likely? In the ISAAC study, we link health, employment and environmental records for adults in Upper Austria from 2005 to 2021. We study how risk profiles differ between types of stroke and how sensitive they are to environmental conditions.",
 url:portal+"projects/investigating-stroke-risk-profiles-in-austria-and-their-sensitivi/"},

 // Publications • The first paper is also featured on Home.
 {section:"papers",meta:"BMJ Public Health · 2026", title:"Uptake of and adherence to diabetic retinopathy screening in an opportunistic setting: a quasi-experimental cohort study from Upper Austria",
 authors:"Katrin Zocher, Marina Casazza, Matthias Bolz, Gerald Pruckner & Josef Huemer",url:"https://doi.org/10.1136/bmjph-2025-004784",
 visual:"screen",caption:"Ophthalmology visits after diabetes diagnosis."},
 {section:"papers",meta:"Journal of Health Economics · 2025",title:"When women take over: Physician gender and health care provision",authors:"Gerald Pruckner, Flora Stiftinger & Katrin Zocher",url:"https://doi.org/10.1016/j.jhealeco.2025.103000",visual:"practice",caption:"Practice-level estimates for female compared with male primary care providers."},
 {section:"papers",meta:"Health Economics · 2024",title:"Exiting primary care providers",authors:"Katrin Zocher",url:"https://doi.org/10.1002/hec.4800",
 description:"What happens to patients’ care when their family doctor retires or moves away? Using health insurance records from Upper Austria, I compare patients whose doctors left at different times. Care began to change even before the handover, as departing doctors provided more services, particularly to high-risk patients. Their successors provided more preventive care and referred patients to specialists more often than doctors who stayed in practice."},
 {section:"papers",meta:"International Migration Review · 2022",title:"Health care utilization of refugees",authors:"Thomas Schober & Katrin Zocher",url:"https://doi.org/10.1177/01979183211061091",
 description:"We follow refugees and economic migrants through their first five years in Austria and compare their health care spending with that of Austrian citizens with no recorded migration history. Spending was higher for refugees, especially in the first year, with hospital stays accounting for most of the gap. The gap narrowed over time. We also find a sharp drop in health care use after refugees were granted asylum."},
 {section:"papers",meta:"The European Journal of Health Economics · 2020",title:"The company you keep: health behavior among work peers",authors:"Gerald Pruckner, Thomas Schober & Katrin Zocher",url:"https://doi.org/10.1007/s10198-019-01124-4",
 description:"Do new colleagues influence whether we get screened? We follow workers who change employers and compare their screening decisions with those of their new colleagues. Workers were more likely to participate when more of their colleagues did so, a pattern we found for general health checks, mammograms and prostate-specific antigen tests. The association was stronger among colleagues with similar characteristics."},

 // Research • Reports with health care partners.
 {section:"reports",meta:"Research report · 2025 · German",title:"Ungleichheit im oö. Gesundheitssystem: Eine Befundaufnahme anhand aktueller Registerdaten",authors:"Wolfgang Frimmel, Gerald Pruckner & Katrin Zocher",url:"https://doi.org/10.35011/brrr-7736"},
 {section:"reports",meta:"Research report · 2025 · German",title:"Augengesundheit bei Kindern mit Diabetes",authors:"Katrin Zocher",url:portal+"publications/augengesundheit-bei-kindern-mit-diabetes/"},
 {id:"child-health-austria",section:"reports",meta:"Research report · 2024 · German",title:"Kindergesundheit in (Ober-)Österreich",
 authors:"Katrin Zocher & Gerald J. Pruckner",description:"Report for the health service research advisory board in Upper Austria.",url:"https://research.jku.at/de/publications/kindergesundheit-in-ober%C3%B6sterreich/"},
 {id:"kirchdorf-paediatrics",section:"reports",meta:"Research report · German",title:"Pädiatrisches Pilotprojekt in Kirchdorf",
 authors:"Katrin Zocher, Gerald J. Pruckner & Thomas Schober",description:"Report for the Austrian Health Insurance Fund (ÖGK), the Medical Association of Upper Austria and Pyhrn-Eisenwurzen Klinikum Kirchdorf."},

 // Publications • Book chapters.
 {id:"austrian-healthcare",section:"chapters",meta:"Emerald Publishing · 2021",title:"The Austrian Healthcare System: Changes and Challenges",
 authors:"Alexander Ahammer, Rene Wiesinger & Katrin Zocher",
 description:"In B. H. Baltagi & F. Moscone (eds.), The Sustainability of Health Care Systems in Europe, Contributions to Economic Analysis, vol. 295, pp. 153–166.",
 url:"https://doi.org/10.1108/S0573-855520210000295014"}
];
