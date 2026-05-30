export interface ArticleData {
  articleNumber: string;
  part: string;
  title: string;
  content: string;
  explanation: string;
  category: string;
  tags: string;
  order: number;
  landmarkCases: { title: string; year: number; summary: string; impact: string }[];
}

export const constitutionArticles: ArticleData[] = [
  {
    articleNumber: "14",
    part: "Part III — Fundamental Rights",
    title: "Right to Equality",
    content: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
    explanation: "Article 14 guarantees that every person in India is equal before the law. This means no one is above the law, and all individuals are subject to the same legal treatment. The 'equal protection of laws' ensures that similar situations are treated similarly, preventing arbitrary discrimination by the state.",
    category: "fundamental_rights",
    tags: "equality,equal protection,non-discrimination",
    order: 1,
    landmarkCases: [
      {
        title: "Kesavananda Bharati v. State of Kerala",
        year: 1973,
        summary: "Established the basic structure doctrine, ruling that Article 14 is part of the basic structure of the Constitution and cannot be amended.",
        impact: "Laid down that equality is a fundamental feature of the Constitution that Parliament cannot destroy even through constitutional amendments."
      },
      {
        title: "E.P. Royappa v. State of Tamil Nadu",
        year: 1974,
        summary: "Introduced the concept of 'arbitrariness' as the antithesis of equality under Article 14.",
        impact: "Expanded the scope of Article 14 beyond mere classification to include protection against arbitrary state action."
      }
    ]
  },
  {
    articleNumber: "15",
    part: "Part III — Fundamental Rights",
    title: "Prohibition of Discrimination",
    content: "(1) The State shall not discriminate against any citizen on grounds only of religion, race, caste, sex, place of birth or any of them. (2) No citizen shall, on grounds only of religion, race, caste, sex, place of birth or any of them, be subject to any disability, liability, restriction or condition with regard to access to shops, public restaurants, hotels and places of public entertainment; or the use of wells, tanks, bathing ghats, roads and places of public resort maintained wholly or partly out of State funds or dedicated to the use of the general public. (3) Nothing in this article shall prevent the State from making any special provision for women and children. (4) Nothing in this article shall prevent the State from making any special provision for the advancement of any socially and educationally backward classes of citizens or for the Scheduled Castes and the Scheduled Tribes.",
    explanation: "Article 15 specifically prohibits discrimination based on religion, race, caste, sex, or place of birth. It ensures equal access to public spaces and facilities. Importantly, clauses (3) and (4) allow the state to make special provisions for women, children, and backward classes — recognizing that substantive equality sometimes requires different treatment for disadvantaged groups.",
    category: "fundamental_rights",
    tags: "non-discrimination,caste,gender,equality,reservation",
    order: 2,
    landmarkCases: [
      {
        title: "State of Madras v. Champakam Dorairajan",
        year: 1951,
        summary: "The Supreme Court struck down a government order that provided communal reservation in educational institutions, leading to the First Constitutional Amendment.",
        impact: "Resulted in the addition of Article 15(4) allowing the state to make special provisions for backward classes."
      }
    ]
  },
  {
    articleNumber: "16",
    part: "Part III — Fundamental Rights",
    title: "Equality of Opportunity in Public Employment",
    content: "(1) There shall be equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State. (2) No citizen shall, on grounds only of religion, race, caste, sex, descent, place of birth, residence or any of them, be ineligible for, or discriminated against in respect of, any employment or office under the State.",
    explanation: "Article 16 guarantees equal opportunity in government jobs and prohibits discrimination in public employment. It ensures that all citizens have a fair chance at government positions based on merit, not identity. The article also allows reservations for backward classes in public employment.",
    category: "fundamental_rights",
    tags: "employment,public service,equal opportunity,reservation",
    order: 3,
    landmarkCases: [
      {
        title: "Indra Sawhney v. Union of India",
        year: 1992,
        summary: "The Supreme Court upheld 27% reservation for OBCs in public employment but introduced the 'creamy layer' exclusion.",
        impact: "Established the creamy layer concept, ensuring that reservation benefits reach the most backward among backward classes."
      }
    ]
  },
  {
    articleNumber: "19",
    part: "Part III — Fundamental Rights",
    title: "Right to Freedom of Speech and Expression",
    content: "(1) All citizens shall have the right — (a) to freedom of speech and expression; (b) to assemble peaceably and without arms; (c) to form associations or unions; (d) to move freely throughout the territory of India; (e) to reside and settle in any part of the territory of India; (f) to practice any profession, or to carry on any occupation, trade or business. (2) Nothing in sub-clause (a) of clause (1) shall affect the operation of any existing law, or prevent the State from making any law, insofar as such law imposes reasonable restrictions on the exercise of the right conferred by the said sub-clause in the interests of the sovereignty and integrity of India, the security of the State, friendly relations with foreign States, public order, decency or morality, or in relation to contempt of court, defamation or incitement to an offence.",
    explanation: "Article 19 is the cornerstone of Indian democracy. Clause (1)(a) guarantees the freedom of speech and expression — the right to express opinions freely through any medium. However, this right is not absolute. Clause (2) allows the state to impose 'reasonable restrictions' for reasons including national security, public order, decency, and morality. The six freedoms under Article 19 are: speech, peaceful assembly, forming associations, free movement, residence, and profession.",
    category: "fundamental_rights",
    tags: "freedom of speech,expression,assembly,association,movement,profession",
    order: 4,
    landmarkCases: [
      {
        title: "Shreya Singhal v. Union of India",
        year: 2015,
        summary: "The Supreme Court struck down Section 66A of the IT Act as unconstitutional for violating Article 19(1)(a).",
        impact: "Landmark victory for free speech online. The court held that vague and overbroad restrictions on speech cannot be justified under Article 19(2)."
      },
      {
        title: "Romesh Thappar v. State of Madras",
        year: 1950,
        summary: "The Supreme Court held that freedom of speech is the foundation of democratic society and any restriction must be narrowly construed.",
        impact: "Established that the test for reasonable restrictions must be one of direct and proximate connection to the grounds listed in Article 19(2)."
      },
      {
        title: "K.A. Abbas v. Union of India",
        year: 1971,
        summary: "The court upheld pre-censorship of films but held that it must be exercised within narrow bounds.",
        impact: "Recognized that different media may require different regulatory approaches while preserving the core of free expression."
      }
    ]
  },
  {
    articleNumber: "20",
    part: "Part III — Fundamental Rights",
    title: "Protection in Respect of Conviction for Offences",
    content: "(1) No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the act charged as an offence, nor be subjected to a penalty greater than that which might have been inflicted under the law in force at the time of the commission of the offence. (2) No person shall be prosecuted and punished for the same offence more than once. (3) No person accused of any offence shall be compelled to be a witness against himself.",
    explanation: "Article 20 provides three crucial protections in criminal law: (1) Ex post facto law — no one can be punished for an act that was not an offence when committed; (2) Double jeopardy — no one can be tried twice for the same offence; (3) Self-incrimination — no accused person can be forced to testify against themselves. These are fundamental to the right to a fair trial.",
    category: "fundamental_rights",
    tags: "criminal law,double jeopardy,self-incrimination,fair trial,ex post facto",
    order: 5,
    landmarkCases: [
      {
        title: "M.P. Sharma v. Satish Chandra",
        year: 1954,
        summary: "The Supreme Court held that the guarantee against self-incrimination extends to the production of documents.",
        impact: "Broad interpretation of Article 20(3) protecting accused persons from being compelled to produce incriminating evidence."
      }
    ]
  },
  {
    articleNumber: "21",
    part: "Part III — Fundamental Rights",
    title: "Protection of Life and Personal Liberty",
    content: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
    explanation: "Article 21 is the most expansive fundamental right. It states that no person can be deprived of their life or personal liberty except through established legal procedure. Through judicial interpretation, the Supreme Court has expanded this article to include the 'right to live with human dignity,' encompassing rights to livelihood, health, education, clean environment, privacy, and more. The 'procedure established by law' must be fair, just, and reasonable.",
    category: "fundamental_rights",
    tags: "right to life,personal liberty,human dignity,privacy,livelihood",
    order: 6,
    landmarkCases: [
      {
        title: "Maneka Gandhi v. Union of India",
        year: 1978,
        summary: "The Supreme Court held that Article 21 is not just against executive action but also against legislative action, and the procedure must be 'fair, just and reasonable.'",
        impact: "Revolutionary expansion of Article 21. The court established that Articles 14, 19, and 21 form a 'golden triangle' and must be read together."
      },
      {
        title: "K.S. Puttaswamy v. Union of India",
        year: 2017,
        summary: "The Supreme Court declared the right to privacy a fundamental right under Article 21.",
        impact: "Landmark 9-judge bench decision establishing privacy as an intrinsic part of life and liberty under Article 21."
      },
      {
        title: "Olga Tellis v. Bombay Municipal Corporation",
        year: 1985,
        summary: "The court held that the right to livelihood is an integral part of the right to life under Article 21.",
        impact: "Recognized that the right to life includes the right to livelihood, and cannot be deprived without due process."
      }
    ]
  },
  {
    articleNumber: "21A",
    part: "Part III — Fundamental Rights",
    title: "Right to Education",
    content: "The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may, by law, determine.",
    explanation: "Article 21A makes the right to education a fundamental right for children aged 6-14 years. It requires the state to provide free and compulsory education. Added by the 86th Constitutional Amendment in 2002, this article reflects the understanding that education is essential for the meaningful exercise of other rights.",
    category: "fundamental_rights",
    tags: "education,right to education,children,compulsory education",
    order: 7,
    landmarkCases: [
      {
        title: "Mohini Jain v. State of Karnataka",
        year: 1992,
        summary: "The Supreme Court held that the right to education is a fundamental right under Article 21.",
        impact: "Paved the way for the constitutional amendment that added Article 21A, recognizing education as a fundamental right."
      }
    ]
  },
  {
    articleNumber: "22",
    part: "Part III — Fundamental Rights",
    title: "Protection Against Arrest and Detention",
    content: "(1) No person who is arrested shall be detained in custody without being informed, as soon as may be, of the grounds of such arrest nor shall he be denied the right to consult, and to be defended by, a legal practitioner. (2) Every person who is arrested and detained in custody shall be produced before the nearest magistrate within twenty-four hours of such arrest and shall not be detained beyond the said period without the authority of a magistrate. (3) Nothing in clauses (1) and (2) shall apply to any person who is an enemy alien or to any person who is arrested or detained under any law providing for preventive detention.",
    explanation: "Article 22 provides crucial protections to arrested persons: the right to know the grounds of arrest, the right to consult a lawyer, and the right to be produced before a magistrate within 24 hours. These safeguards ensure that arrest does not become a tool of oppression. However, these protections do not apply to enemy aliens and persons under preventive detention laws.",
    category: "fundamental_rights",
    tags: "arrest,detention,legal aid,magistrate,preventive detention,rights of accused",
    order: 8,
    landmarkCases: [
      {
        title: "A.K. Gopalan v. State of Madras",
        year: 1950,
        summary: "The Supreme Court upheld preventive detention laws but emphasized the importance of procedural safeguards under Article 22.",
        impact: "Established that preventive detention laws must strictly comply with the procedural requirements of Article 22."
      }
    ]
  },
  {
    articleNumber: "25",
    part: "Part III — Fundamental Rights",
    title: "Freedom of Conscience and Free Profession of Religion",
    content: "(1) Subject to public order, morality and health and to the other provisions of this Part, all persons are equally entitled to freedom of conscience and the right freely to profess, practise and propagate religion.",
    explanation: "Article 25 guarantees every person the right to freedom of conscience and the right to freely profess, practice, and propagate religion. This reflects India's secular character — the state has no official religion, and individuals are free to follow, change, or not follow any religion. The right is subject to public order, morality, and health.",
    category: "fundamental_rights",
    tags: "religion,freedom of conscience,secularism,religious freedom",
    order: 9,
    landmarkCases: [
      {
        title: "Bijoe Emmanuel v. State of Kerala",
        year: 1986,
        summary: "The Supreme Court held that expulsion of children who refused to sing the national anthem on religious grounds violated Article 25.",
        impact: "Reinforced that the freedom of conscience protects the right not to participate in religious or patriotic acts."
      }
    ]
  },
  {
    articleNumber: "32",
    part: "Part III — Fundamental Rights",
    title: "Right to Constitutional Remedies",
    content: "(1) The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed. (2) The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, whichever may be appropriate, for the enforcement of any of the rights conferred by this Part.",
    explanation: "Article 32 is described by Dr. B.R. Ambedkar as the 'heart and soul of the Constitution.' It guarantees the right to approach the Supreme Court directly for enforcement of fundamental rights. The Court can issue five types of writs: Habeas Corpus (produce the body), Mandamus (command performance of duty), Prohibition (prevent a lower court from exceeding jurisdiction), Quo Warranto (challenge legal authority to hold office), and Certiorari (quash an order). This article makes fundamental rights justiciable and enforceable.",
    category: "fundamental_rights",
    tags: "writs,Supreme Court,constitutional remedies,habeas corpus,mandamus",
    order: 10,
    landmarkCases: [
      {
        title: "S.P. Gupta v. Union of India",
        year: 1981,
        summary: "The Supreme Court held that Article 32 cannot be waived and is itself a fundamental right.",
        impact: "Reaffirmed that the right to constitutional remedies is inviolable and cannot be contracted away."
      }
    ]
  },
  {
    articleNumber: "14-18",
    part: "Part III — Fundamental Rights",
    title: "Right to Equality (Articles 14–18)",
    content: "The Right to Equality is a group of five articles ensuring equal treatment under the law. Article 14 guarantees equality before law. Article 15 prohibits discrimination. Article 16 ensures equal opportunity in public employment. Article 17 abolishes untouchability. Article 18 abolishes titles.",
    explanation: "Together, Articles 14-18 form the 'Right to Equality' cluster. They ensure that the state treats all persons equally, prohibits discrimination on various grounds, guarantees equal access to public employment, and abolishes social evils like untouchability and titles of nobility. These provisions are essential for creating an egalitarian society.",
    category: "fundamental_rights",
    tags: "equality,non-discrimination,untouchability,titles,employment",
    order: 0,
    landmarkCases: []
  },
  {
    articleNumber: "19-22",
    part: "Part III — Fundamental Rights",
    title: "Right to Freedom (Articles 19–22)",
    content: "The Right to Freedom includes six fundamental freedoms (Article 19), protection against ex post facto laws and double jeopardy (Article 20), protection of life and personal liberty (Article 21), right to education (Article 21A), and protection against arrest and detention (Article 22).",
    explanation: "Articles 19-22 constitute the 'Right to Freedom' cluster. These provisions guarantee the basic civil liberties essential for a democratic society — freedom of speech, movement, profession, and personal liberty. Article 21 has been interpreted expansively to include the right to privacy, livelihood, health, and a clean environment.",
    category: "fundamental_rights",
    tags: "freedom,liberty,speech,life,education,arrest",
    order: 0,
    landmarkCases: []
  },
  {
    articleNumber: "23-24",
    part: "Part III — Fundamental Rights",
    title: "Right against Exploitation (Articles 23–24)",
    content: "Article 23 prohibits traffic in human beings, beggar (forced labor), and other similar forms of forced labor. Article 24 prohibits the employment of children below the age of 14 years in factories, mines, or other hazardous occupations.",
    explanation: "The Right against Exploitation protects vulnerable individuals from being exploited. It prohibits human trafficking, forced labor (bonded labor), and child labor in hazardous industries. These provisions recognize that true freedom is impossible without protection from economic and social exploitation.",
    category: "fundamental_rights",
    tags: "forced labor,human trafficking,child labor,exploitation",
    order: 0,
    landmarkCases: [
      {
        title: "People's Union for Democratic Rights v. Union of India",
        year: 1982,
        summary: "The Supreme Court held that non-payment of minimum wages to construction workers constitutes forced labor under Article 23.",
        impact: "Broad interpretation of 'forced labor' to include situations where workers are paid less than minimum wage."
      }
    ]
  },
  {
    articleNumber: "25-28",
    part: "Part III — Fundamental Rights",
    title: "Right to Freedom of Religion (Articles 25–28)",
    content: "Articles 25-28 guarantee the right to freedom of religion. Article 25 ensures freedom of conscience and religion. Article 26 allows religious denominations to manage their own affairs. Article 27 prohibits compelling anyone to pay taxes for religious purposes. Article 28 allows educational institutions to provide religious instruction but prohibits it in state-funded institutions.",
    explanation: "These articles establish India as a secular state where the state neither promotes nor interferes with any religion. Every person has the right to follow, practice, and propagate their religion. Religious groups can manage their own affairs, and no one can be forced to pay taxes for religious promotion. State-funded educational institutions cannot provide religious instruction.",
    category: "fundamental_rights",
    tags: "religion,secularism,religious freedom,conscience",
    order: 0,
    landmarkCases: []
  },
  {
    articleNumber: "29-30",
    part: "Part III — Fundamental Rights",
    title: "Cultural and Educational Rights (Articles 29–30)",
    content: "Article 29 protects the right of any section of citizens to conserve their language, script, or culture. Article 30 gives minorities the right to establish and administer educational institutions of their choice.",
    explanation: "These articles protect the cultural and educational rights of minorities and diverse communities. Any group of citizens can preserve their distinct language, script, or culture. Religious and linguistic minorities have the right to establish and run their own educational institutions, ensuring their cultural identity is preserved through education.",
    category: "fundamental_rights",
    tags: "minority rights,culture,language,educational institutions",
    order: 0,
    landmarkCases: [
      {
        title: "T.M.A. Pai Foundation v. State of Karnataka",
        year: 2002,
        summary: "The Supreme Court elaborated on the scope of minority educational institutions' rights under Article 30.",
        impact: "Provided comprehensive guidelines on the autonomy and regulation of minority educational institutions."
      }
    ]
  },
  {
    articleNumber: "14-35",
    part: "Part III — Fundamental Rights",
    title: "Overview of Fundamental Rights (Articles 14–35)",
    content: "Fundamental Rights are the basic human rights guaranteed to all citizens by the Indian Constitution. They are enshrined in Part III (Articles 14-35) and are enforceable by courts. The six categories are: Right to Equality (14-18), Right to Freedom (19-22), Right against Exploitation (23-24), Right to Freedom of Religion (25-28), Cultural and Educational Rights (29-30), and Right to Constitutional Remedies (32). Originally, the Right to Property (Article 31) was also a fundamental right but was removed by the 44th Amendment in 1978.",
    explanation: "Fundamental Rights are the bedrock of Indian democracy. They ensure that the state cannot infringe upon the basic dignity and freedoms of individuals. These rights are not absolute — they can be reasonably restricted in the interest of public order, morality, national security, and the rights of others. However, any restriction must be reasonable and can be challenged in court. Dr. B.R. Ambedkar called Article 32 (Right to Constitutional Remedies) the 'heart and soul of the Constitution' because it makes all other fundamental rights enforceable.",
    category: "fundamental_rights",
    tags: "overview,fundamental rights,constitution,Part III",
    order: -1,
    landmarkCases: []
  },
  {
    articleNumber: "36-51",
    part: "Part IV — Directive Principles",
    title: "Directive Principles of State Policy (Articles 36–51)",
    content: "The Directive Principles of State Policy (DPSP) are guidelines for the state to establish a just and egalitarian society. They include the right to adequate livelihood (Article 39), equal pay for equal work (39(d)), right to work and education (41), uniform civil code (44), free legal aid (39A), separation of judiciary from executive (50), and promotion of international peace (51).",
    explanation: "Unlike Fundamental Rights, Directive Principles are not enforceable by courts. However, they are 'fundamental in the governance of the country' and it is the duty of the state to apply them. They aim to create social and economic conditions under which citizens can lead a good life. They serve as a guide for lawmaking and policy. The courts have held that Fundamental Rights and DPSPs are complementary, and laws implementing DPSPs may be given precedence over certain fundamental rights.",
    category: "directive_principles",
    tags: "directive principles,state policy,welfare state,social justice",
    order: 11,
    landmarkCases: [
      {
        title: "Minerva Mills v. Union of India",
        year: 1980,
        summary: "The Supreme Court held that the harmony between Fundamental Rights and Directive Principles is a basic feature of the Constitution.",
        impact: "Established that neither Fundamental Rights nor Directive Principles can be destroyed, and both must be balanced."
      }
    ]
  },
  {
    articleNumber: "51A",
    part: "Part IV-A — Fundamental Duties",
    title: "Fundamental Duties (Article 51A)",
    content: "It shall be the duty of every citizen of India to abide by the Constitution and respect its ideals; to cherish and follow the noble ideals of the freedom struggle; to uphold the sovereignty, unity and integrity of India; to defend the country; to promote harmony and brotherhood; to preserve rich heritage; to protect the environment; to develop scientific temper; to safeguard public property; and to strive towards excellence.",
    explanation: "Article 51A lists eleven fundamental duties of Indian citizens. Added by the 42nd Amendment in 1976, these duties serve as a reminder that rights come with responsibilities. While not directly enforceable by courts, they are fundamental to the spirit of citizenship. The duties include respecting the Constitution, promoting harmony, protecting the environment, and developing scientific temper.",
    category: "fundamental_duties",
    tags: "duties,citizenship,patriotism,responsibilities,harmony",
    order: 12,
    landmarkCases: [
      {
        title: "Rangarajan v. P. Jagjivan Ram",
        year: 1989,
        summary: "The court emphasized that fundamental duties must be considered when interpreting fundamental rights.",
        impact: "Established that fundamental duties can be used as an aid to interpret fundamental rights."
      }
    ]
  },
  {
    articleNumber: "368",
    part: "Part XX — Amendment",
    title: "Power to Amend the Constitution",
    content: "(1) Parliament may amend any provision of this Constitution by way of addition, variation or repeal in accordance with the procedure laid down in this article.",
    explanation: "Article 368 grants Parliament the power to amend the Constitution. However, the Supreme Court's 'basic structure doctrine' limits this power — Parliament cannot amend the Constitution in a way that destroys its basic features like democracy, secularism, federalism, and fundamental rights.",
    category: "other",
    tags: "amendment,basic structure,parliament,constitutional amendment",
    order: 13,
    landmarkCases: [
      {
        title: "Kesavananda Bharati v. State of Kerala",
        year: 1973,
        summary: "The Supreme Court held that Parliament cannot amend the basic structure of the Constitution.",
        impact: "One of the most important constitutional law cases in Indian history. Established the basic structure doctrine limiting Parliament's amending power."
      }
    ]
  },
];
