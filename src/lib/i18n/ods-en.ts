/**
 * Objetivos e indicadores ODS em inglês, na redação oficial da ONU (Global
 * indicator framework for the Sustainable Development Goals). Chaves: o número
 * do objetivo e o código do indicador, como em `public/data/seed-ods.json`.
 *
 * O ODS 18 (Igualdade Étnico-Racial) é um objetivo nacional brasileiro, sem
 * redação oficial da ONU; a tradução é livre.
 *
 * Código que faltar aqui cai no texto em português.
 */

export const OBJETIVOS_ODS_EN: Record<number, string> = {
  1: "No poverty",
  2: "Zero hunger",
  3: "Good health and well-being",
  4: "Quality education",
  5: "Gender equality",
  6: "Clean water and sanitation",
  7: "Affordable and clean energy",
  8: "Decent work and economic growth",
  9: "Industry, innovation and infrastructure",
  10: "Reduced inequalities",
  11: "Sustainable cities and communities",
  12: "Responsible consumption and production",
  13: "Climate action",
  14: "Life below water",
  15: "Life on land",
  16: "Peace, justice and strong institutions",
  17: "Partnerships for the goals",
  18: "Ethnic and racial equality",
};

const DESASTRES =
  "Number of deaths, missing persons and directly affected persons attributed to disasters per 100,000 population";
const DISCRIMINACAO =
  "Proportion of the population reporting having personally felt discriminated against or harassed in the previous 12 months on the basis of a ground of discrimination prohibited under international human rights law";
const ESCOLAS =
  "Proportion of schools with access to: (a) electricity; (b) the Internet for pedagogical purposes; (c) computers for pedagogical purposes; (d) adapted infrastructure and materials for students with disabilities; (e) basic drinking water; (f) single-sex basic sanitation facilities; and (g) basic handwashing facilities (as per the WASH indicator definitions)";

export const INDICADORES_ODS_EN: Record<string, string> = {
  // ODS 1
  "1.1.1":
    "Proportion of the population living below the international poverty line, by sex, age, employment status and geographic location (urban/rural)",
  "1.2.1":
    "Proportion of the population living below the national poverty line, by sex, age, employment status and geographic location (urban/rural)",
  "1.2.2":
    "Proportion of men, women and children of all ages living in poverty in all its dimensions according to national definitions",
  "1.3.1":
    "Proportion of the population covered by social protection floors/systems, by sex and for the following population groups: children, unemployed persons, older persons, persons with disabilities, pregnant women, newborns, work-injury victims, the population at risk of poverty and other vulnerable population groups",
  "1.4.2":
    "Proportion of the total adult population with secure tenure rights to land, with legally recognised documentation and who perceive their rights to land as secure, by sex and by type of tenure",
  "1.5.1": DESASTRES,
  "1.b.1": "Pro-poor public social spending",
  "P1.1.1":
    "Percentage of the population living below the regional extreme poverty line, disaggregated by sex, age, activity status, geographic location (urban or rural) and ethnicity",

  // ODS 2
  "2.1.2":
    "Prevalence of moderate or severe food insecurity in the population, based on the Food Insecurity Experience Scale",
  "2.2.1": "Prevalence of stunting among children under 5 years of age",
  "2.2.2":
    "Prevalence of malnutrition among children under 5 years of age, by type of malnutrition (wasting and overweight)",
  "2.2.3": "Prevalence of anaemia in women aged 15 to 49 years, by pregnancy status",
  "2.2.4":
    "Prevalence of the minimum dietary diversity threshold, by population group (children aged 6 to 23.9 months and non-pregnant women aged 15 to 49 years)",
  "2.3.2": "Average income of small-scale food producers, by sex and indigenous status",

  // ODS 3
  "3.1.1": "Maternal mortality ratio",
  "3.1.2": "Proportion of births attended by skilled health personnel",
  "3.2.1": "Under-five mortality rate",
  "3.3.1":
    "Number of new HIV infections per 1,000 uninfected population, by sex, age and key populations",
  "3.4.1":
    "Mortality rate attributed to cardiovascular disease, cancer, diabetes or chronic respiratory disease",
  "3.4.2": "Suicide mortality rate",
  "3.5.2":
    "Alcohol per capita consumption (aged 15 years and older) within a calendar year in litres of pure alcohol",
  "3.6.1": "Death rate due to road traffic injuries",
  "3.7.1":
    "Proportion of women of reproductive age (15 to 49 years) who use modern methods of family planning",
  "3.7.2":
    "Number of live births to adolescent mothers (age groups 10–14 and 15–19 years) per 1,000 women in those age groups",
  "3.8.1": "Coverage of essential health services",
  "3.8.2":
    "Proportion of people in households with large health expenditure as a share of total household expenditure",
  "3.9.1": "Mortality rate attributed to household and ambient air pollution",
  "3.9.2": "Mortality rate attributed to unsafe water, unsafe sanitation and lack of hygiene",
  "3.a.1":
    "Age-standardised prevalence of current tobacco use among persons aged 15 years and older",
  "3.b.1":
    "Vaccination coverage rate of the population for the vaccines included in the National Immunisation Programme",
  "3.b.1d":
    "Proportion of the target population that received the final dose of the human papillomavirus (HPV) vaccine",

  // ODS 4
  "4.1.1":
    "Proportion of children and young people: (a) in the second and third years of primary education; (b) at the end of the early years (primary) of compulsory basic education; and (c) at the end of the later years (lower secondary) of compulsory basic education, achieving at least a minimum proficiency level in (i) reading and (ii) mathematics, by sex",
  "4.2.1":
    "Proportion of children aged 24–59 months who are developmentally on track in health, learning and psychosocial well-being, by sex",
  "4.2.2":
    "Participation rate in organised learning (one year before the official primary entry age), by sex",
  "4.3.1":
    "Participation rate of youth and adults in formal and non-formal education and training in the previous 12 months, by sex",
  "4.4.1":
    "Proportion of youth and adults with information and communications technology (ICT) skills, by type of skill",
  "4.5.1":
    "Parity indices (female/male, rural/urban, bottom/top income quintile and others such as disability status, indigenous peoples and conflict-affected populations, as data become available) for all indicators on this list that can be disaggregated",
  "4.6.1": "Youth/adult literacy rate",
  "4.7.1":
    "Extent to which (i) global citizenship education and (ii) education for sustainable development are mainstreamed in (a) national education policies; (b) curricula; (c) teacher education; and (d) student assessment",
  "4.a.1": ESCOLAS,

  // ODS 5
  "5.1.1":
    "Whether or not legal frameworks are in place to promote, enforce and monitor equality and non-discrimination on the basis of sex",
  "5.2.1":
    "Proportion of women and girls aged 15 years and older subjected to physical, sexual or psychological violence by a current or former intimate partner in the previous 12 months, by form of violence and by age",
  "5.2.2":
    "Proportion of women and girls aged 15 years and older subjected to sexual violence by persons other than an intimate partner in the previous 12 months, by age and place of occurrence",
  "5.3.1":
    "Proportion of women aged 20–24 years who were married or in a union before age 15 and before age 18",
  "5.3.2":
    "Proportion of girls and women aged 15–49 years who have undergone female genital mutilation/cutting, by age group",
  "5.4.1":
    "Proportion of time spent on unpaid domestic and care work, by sex, age and location",
  "5.5.1":
    "Proportion of seats held by women in (a) national parliaments and (b) local governments",
  "5.5.2": "Proportion of women in managerial positions",
  "5.6.1":
    "Proportion of women aged 15–49 years who make their own informed decisions regarding sexual relations, contraceptive use and reproductive health care",
  "5.6.2":
    "Number of countries with laws and regulations that guarantee full and equal access to women and men aged 15 years and older to sexual and reproductive health care, information and education",
  "5.a.1":
    "(a) Proportion of total agricultural population with ownership or secure rights over agricultural land, by sex; and (b) share of women among owners or rights-bearers of agricultural land, by type of tenure",
  "5.a.2":
    "Proportion of countries where the legal framework (including customary law) guarantees women's equal rights to land ownership and/or control",
  "5.b.1": "Proportion of individuals who own a mobile telephone, by sex",
  "5.c.1":
    "Proportion of countries with systems to track and make public allocations for gender equality and women's empowerment",

  // ODS 6 e 7
  "6.2.1":
    "Proportion of the population using (a) safely managed sanitation services and (b) a hand-washing facility with soap and water",
  "7.1.2":
    "Proportion of the population with primary reliance on clean fuels and technology",

  // ODS 8
  "8.3.1":
    "Informality rate of persons aged 15 years or over employed in the reference week, by sex, sector of activity of the main job and disability status",
  "8.5.1":
    "Average real hourly earnings of persons aged 15 years or over employed in the reference week with work income, usually received from all jobs, by sex, age group, occupational group of the main job and disability status",
  "8.5.2": "Unemployment rate, by sex, age group and disability status",
  "8.6.1":
    "Percentage of persons aged 15 to 24 years not in employment, education or training",
  "8.7.1":
    "Proportion and number of children aged 5–17 years engaged in child labour, by sex and age",
  "8.8.1":
    "Frequency rates of fatal and non-fatal occupational injuries, by sex and migrant status",
  "8.8.2":
    "Level of national compliance with labour rights (freedom of association and collective bargaining) based on International Labour Organization (ILO) textual sources and national legislation, by sex and migrant status",
  "8.9.2": "Persons employed in the tourism sector",
  "8.10.2":
    "Proportion of adults (15 years and older) with an account at a bank or other financial institution or with a mobile-money-service provider",

  // ODS 9 a 11
  "9.5.2": "Researchers (in full-time equivalent) per million inhabitants",
  "10.2.1":
    "Proportion of people living below 50 per cent of median income, by sex, age and persons with disabilities",
  "10.3.1": DISCRIMINACAO,
  "11.2.1":
    "Proportion of the population that has convenient access to public transport, by sex, age and persons with disabilities",
  "11.5.1": DESASTRES,
  "11.7.1":
    "Average share of the built-up area of cities that is open space for public use for all, by sex, age and persons with disabilities",
  "11.7.2":
    "Proportion of persons victim of physical or sexual harassment, by sex, age group, disability status and place of occurrence, in the previous 12 months",

  // ODS 13
  "13.1.1": DESASTRES,
  "13.b.1":
    "Number of least developed countries and small island developing States with nationally determined contributions, long-term strategies, national adaptation plans, strategies as reported in adaptation communications and national communications",

  // ODS 16
  "16.1.1":
    "Number of victims of intentional homicide per 100,000 population, by sex and age",
  "16.1.2": "Conflict-related deaths per 100,000 population, by sex, age and cause",
  "16.1.3":
    "Proportion of the population subjected to physical, psychological or sexual violence in the previous 12 months",
  "16.2.2":
    "Number of victims of human trafficking per 100,000 population, by sex, age and form of exploitation",
  "16.2.3":
    "Proportion of young women and men aged 18–29 years who experienced sexual violence by age 18",
  "16.3.1":
    "Proportion of victims of violence in the previous 12 months who reported their victimisation to competent authorities or other officially recognised conflict resolution mechanisms",
  "16.5.1":
    "Proportion of persons who had at least one contact with a public official and who paid a bribe to a public official, or were asked for a bribe by those public officials, during the previous 12 months",
  "16.7.1":
    "Proportions of positions (by sex, age, persons with disabilities and population groups) in public institutions (national and local legislatures, public administration and courts) compared with national distributions",
  "16.7.2":
    "Proportion of the population who believe decision-making is inclusive and responsive, by sex, age, disability and population group",
  "16.9.1":
    "Proportion of children under 5 years of age whose births have been registered with a civil authority, by age",
  "16.b.1": DISCRIMINACAO,

  // ODS 17
  "17.8.1": "Proportion of individuals using the Internet",
  "17.18.1": "Statistical capacity indicator for Sustainable Development Goal monitoring",

  // ODS 18 — objetivo nacional; tradução fiel do texto em português
  "18.1.1":
    "Employment rate of persons aged 14 years or over, by colour or race, ethnicity, sex, age group and geographic location",
  "18.1.2":
    "Informality rate of persons aged 14 years or over employed in the reference week, by colour or race, sex, sector of activity of the main job and disability status",
  "18.1.3":
    "Average usual earnings from the main job, by colour or race, ethnicity, sex and territory, by occupational group and level of education",
  "18.1.4":
    "Ratio of average usual earnings from the main job by colour or race, ethnicity, sex and territory, by occupational group and level of education",
  "18.1.5":
    "Average number of weekly hours spent by persons aged 14 years or over on household chores and/or care of other persons, by colour or race, sex, age group and location",
  "18.2.1":
    "Rate of victims of intentional homicide per 100,000 population, by sex, age and colour/race",
  "18.2.2":
    "Proportion of the population subjected to physical, psychological or sexual violence in the previous 12 months, by sex and colour/race",
  "18.2.3":
    "Number of deaths resulting from police interventions, by sex, age group and colour/race",
  "18.2.4":
    "Homicide rate of women and girls inside and outside the home, by race/colour",
  "18.2.5":
    "Number of cases of violence against LGBTQIAPN+ persons, by colour/race and age",
  "18.2.6": "Number of homicides of LGBTQIAPN+ persons, by colour/race and age",
  "18.2.7":
    "Number of reports of hate crimes associated with racism, racial insult and misogyny, including crimes committed in virtual environments, against indigenous and Afro-descendant populations, segmented",
  "18.3.1":
    "Distribution of incarcerated persons by race/colour, age, ethnicity, sex and type of offence",
  "18.3.2":
    "Distribution of unsentenced incarcerated persons by race/colour, age, ethnicity and sex",
  "18.3.3":
    "Number of cases relating to racism/racial insult, religious intolerance, homophobia and transphobia",
  "18.3.5":
    "Proportion of the population who feel safe walking alone in the area where they live, by colour/race and sex",
  "18.4.1":
    "Proportion of seats held, by sex and colour/race, in the Executive (governor, mayor) and Legislative (senator, federal deputy, state/district deputy, city councillor) branches",
  "18.4.2":
    "Proportion of persons standing for election (executive/legislative candidates), by colour/race, ethnicity and sex, gender identity and sexual orientation, and type of funding",
  "18.4.3":
    "Proportion of public servants by colour/race, ethnicity, sex, gender identity, sexual orientation and level of the Brazilian Classification of Occupations (CBO) across the three branches of government",
  "18.4.4":
    "Proportion of middle and senior public-sector positions held, by colour/race, ethnicity, sex, gender identity and sexual orientation",
  "18.4.5":
    "Share of managerial positions in the private sector by colour/race, ethnicity, sex, gender identity, sexual orientation and remuneration",
  "18.4.6":
    "Proportion of seats held on collegiate bodies and participation forums (company boards of directors, public/private), by colour/race, ethnicity, sex, gender identity and sexual orientation",
  "18.6.1":
    "Proportion of residents of households with inadequate water supply, by sex, colour or race, and indigenous or quilombola status",
  "18.6.2":
    "Proportion of residents of households with inadequate sanitation, by sex, colour or race, and indigenous or quilombola status",
  "18.6.3":
    "Proportion of the urban population living in slums and urban communities, by sex, colour or race, and indigenous or quilombola status",
  "18.6.5": "Housing deficit by sex and colour/race of the household head",
  "18.7.10":
    "Lack of access to health care, by reason for seeking care, by race/colour and gender",
  "18.8.1":
    "Net school attendance rate for ages 15 to 17, by colour or race (including indigenous and quilombola students), by sex and federative unit",
  "18.8.2":
    "Age-grade distortion rate by race/colour (including indigenous and quilombola students) in basic education (disaggregated into EFI and EFII, the primary and lower secondary stages of compulsory basic education, and EM, upper secondary education), by sex and federative unit",
  "18.8.3":
    "Dropout rate by race/colour (including indigenous and quilombola students) in basic education (disaggregated into EFI and EFII, the primary and lower secondary stages of compulsory basic education, and EM, upper secondary education), by sex and federative unit",
  "18.8.5":
    "Student scores in the Basic Education Assessment System (SAEB) by race/colour (including indigenous and quilombola students), by sex and federative unit",
  "18.8.6":
    "School attendance rate in higher education by race/colour (including indigenous and quilombola students; disaggregated by course and type of higher education institution), by sex and federative unit",
  "18.8.7":
    "Percentage of Black (preto) and mixed-race (pardo) students enrolled in stricto sensu postgraduate programmes, by sex and federative unit",
  "18.8.8":
    "Number and percentage of Black (preto), mixed-race (pardo) and indigenous persons holding a master's or doctoral degree, by sex",
  "18.8.9": ESCOLAS,
  "18.8.10":
    "Percentage of Black (preto), mixed-race (pardo) and indigenous researchers with a research productivity fellowship, by sex and federative unit",
  "18.10.1":
    "Percentage of immigrants enrolled in basic and higher education, by nationality, sex and federative unit, by level of education, relative to total enrolment",
  "18.10.3":
    "Ratio of immigrants by nationality, race/colour and sex with an identified ICD-10 code, by chapter, to the number of sickness benefits granted",
  "18.10.4":
    "Ratio of the number of immigrants to the volume of medical occurrences, by ICD code, by nationality, race/colour and sex, by state and municipality",
  "18.10.5":
    "(a) Foreign immigrant population of working age (14 years or over) by colour or race, sex, level of education and age group; (b) foreign immigrants in employment by colour or race, sex, level of education and age group; (c) employment rate of foreign immigrants by colour or race, sex, level of education and age group",
  "18.10.6":
    "Average gross monthly usual earnings from all jobs of employed foreign immigrants with work income, aged 14 years or over, by colour or race, sex, level of education and major occupational groups",
};
