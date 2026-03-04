import { ArticleStatus } from "../backend.d";
import type { Article } from "../backend.d";

function daysAgo(n: number): bigint {
  return BigInt(Date.now() - n * 86_400_000) * BigInt(1_000_000);
}

export const SAMPLE_ARTICLES: Article[] = [
  {
    id: BigInt(1),
    status: ArticleStatus.published,
    title: "NATO's Eastern Flank: The New Strategic Calculus",
    summary:
      "As Baltic states bolster defenses and Finland's integration deepens, the alliance faces a fundamental restructuring of its eastern deterrence posture that will define European security for decades.",
    body: `## The Alliance at a Crossroads

The North Atlantic Treaty Organization is undergoing its most significant strategic reorientation since the Cold War. With Finland and Sweden's accession now complete, NATO's border with Russia has more than doubled, forcing planners to reconsider everything from force deployment to nuclear doctrine.

### Baltic Integration

The three Baltic states — Estonia, Latvia, and Lithuania — have long pushed for a robust forward presence. The 2022 Madrid Summit delivered enhanced Forward Presence battlegroups, but many defense analysts argue the alliance still operates under Cold War-era tripwire logic rather than genuine deterrence by denial.

"We need enough forces in place to hold an adversary, not just to signal resolve," argued a senior NATO official at the recent Warsaw Security Forum. The distinction matters enormously: a tripwire force accepts that territory will be temporarily occupied before liberation, while denial forces prevent occupation from the outset.

### Finland's Strategic Depth

Finland's accession brought with it something invaluable: 1,340 kilometers of border and a military culture forged by the Winter War's bitter lessons. The Finnish Defence Forces maintain some of the most capable reserve structures in Europe, with over 280,000 trained reservists capable of rapid mobilization.

The strategic depth this provides is transformative. The Gulf of Finland narrows to 80 kilometers at its widest point near St. Petersburg, meaning Finland's membership effectively closes what was once a critical Russian strategic corridor.

### The Nuclear Dimension

Perhaps the most sensitive element of NATO's eastern strategy involves nuclear posture. Russia's frequent invocations of its nuclear arsenal as a deterrent against conventional NATO action have forced alliance members into uncomfortable discussions about extended deterrence arrangements that were largely theoretical for three decades.

The credibility of Article 5 now rests not merely on political commitment but on whether member states believe NATO forces could actually defend their territory before political will is tested.`,
    author: "Alexandra Petrov",
    coverImageUrl: "/assets/generated/article-europe-capital.dim_800x500.jpg",
    tags: ["Europe", "Global"],
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: BigInt(2),
    status: ArticleStatus.published,
    title:
      "The Gulf States' Diplomatic Realignment: Between Washington and Beijing",
    summary:
      "Saudi Arabia, the UAE, and Qatar are pursuing an unprecedented multi-vector foreign policy, leveraging strategic ambiguity to extract concessions from both superpowers while resisting entanglement in any single alliance structure.",
    body: `## A New Gulf Doctrine

The Gulf Cooperation Council states have spent the past three years executing what may be the most sophisticated diplomatic balancing act of the 21st century. In an era of intensifying US-China rivalry, they have refused to choose sides — and extracted remarkable benefits from that refusal.

### Saudi Arabia's Strategic Pivot

The normalization of Saudi-Iranian relations brokered in Beijing in March 2023 served notice that Riyadh was no longer content to serve as Washington's primary regional anchor. The deal reflected a Saudi calculation that regional stability — even if facilitated by a rival — served the Kingdom's economic transformation agenda under Vision 2030.

Crown Prince Mohammed bin Salman's subsequent engagement with both US and Chinese officials demonstrated the confidence of a leadership that believes Saudi oil revenues and geographic centrality provide sufficient leverage to navigate between the superpowers.

### Infrastructure as Geopolitics

The UAE's decision to permit Chinese technology firms access to Emirati infrastructure — including cloud computing and telecommunications — while simultaneously hosting the US Fifth Fleet creates genuine intelligence and security tensions. Washington has repeatedly pressed Abu Dhabi on this, offering alternative technology arrangements with varying success.

The fundamental tension reflects a deeper reality: Gulf states want American security guarantees but also want Chinese investment and technology at scale. The United States has struggled to provide a compelling alternative that matches China's willingness to offer technology without political conditions.`,
    author: "Mohammed Al-Rasheed",
    coverImageUrl: "/assets/generated/article-middle-east.dim_800x500.jpg",
    tags: ["Middle East", "Global"],
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
  },
  {
    id: BigInt(3),
    status: ArticleStatus.published,
    title: "Indo-Pacific Security Architecture: After the Quad's First Decade",
    summary:
      "The Quad's evolution from an informal dialogue into a substantive security grouping reflects the broader reorientation of Indo-Pacific strategy, yet fundamental questions about collective defense commitments remain deliberately unresolved.",
    body: `## The Quad at Ten

When Japan, the United States, Australia, and India revived the Quadrilateral Security Dialogue in 2017, few anticipated how rapidly it would develop institutional substance. The annual summits, working groups on critical technologies, and joint maritime exercises represent a genuine shift in regional security architecture — even as the four members maintain careful ambiguity about the grouping's ultimate purpose.

### India's Indispensable but Uncomfortable Role

India remains the Quad's most consequential and most complicated member. New Delhi's insistence on strategic autonomy — formalized through its longstanding non-alignment tradition — means India refuses to characterize the Quad as an alliance, opposes any framing that might trigger Chinese retaliation, and maintains extensive engagement with Moscow despite Western pressure.

Yet India's concerns about Chinese behavior along the Line of Actual Control, its commercial relationships with advanced democracies, and its aspiration to serve as a global manufacturing alternative to China all point toward deeper Quad integration.

### AUKUS and Regional Dynamics

The September 2021 announcement of AUKUS — the Australia-UK-US agreement to provide Australia with nuclear-powered submarine technology — reconfigured regional geometry in ways still unfolding. France's fury at losing the diesel submarine contract obscured the more significant strategic development: the United States was willing to share its most sensitive naval technology with an ally to accelerate Indo-Pacific deterrence.`,
    author: "Priya Nair",
    coverImageUrl: "/assets/generated/article-asia-city.dim_800x500.jpg",
    tags: ["Asia", "Global"],
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
  {
    id: BigInt(4),
    status: ArticleStatus.published,
    title: "UN Security Council Reform: The Case That Cannot Be Ignored",
    summary:
      "With the council paralyzed by great-power competition, proposals to expand permanent membership and revisit veto arrangements have gained new urgency — but structural obstacles to reform remain formidable.",
    body: `## The Council's Legitimacy Crisis

The United Nations Security Council has failed to respond effectively to the most significant geopolitical crises of the past decade: the Syrian civil war, the war in Ukraine, and the Gaza conflict have all been met with paralysis rather than collective action. The veto power of permanent members has transformed what was designed as a mechanism for great-power cooperation into an instrument of great-power obstruction.

### Reform Proposals and Their Limits

The G4 group — Brazil, Germany, India, and Japan — has long advocated for expanded permanent membership, arguing that the council's composition reflects 1945 power distributions rather than contemporary realities. Africa, with 54 UN member states, has no permanent representation whatsoever.

Yet reform faces a structural paradox: amending the UN Charter requires a two-thirds General Assembly vote and ratification by all five permanent members. The P5 have little incentive to dilute their own veto power, while regional rivalries complicate the selection of new permanent members.

### Working Around the Council

The practical response to council dysfunction has been to route collective action through other mechanisms — the General Assembly's Uniting for Peace procedure, regional organizations with expanded mandates, and ad hoc coalitions of willing states. These workarounds work, but they erode the norm of Security Council primacy that underpins the entire UN system.`,
    author: "Jean-Luc Moreau",
    coverImageUrl: "/assets/generated/article-global-summit.dim_800x500.jpg",
    tags: ["Global"],
    createdAt: daysAgo(7),
    updatedAt: daysAgo(7),
  },
  {
    id: BigInt(5),
    status: ArticleStatus.published,
    title:
      "Africa's Coup Belt: Democratic Backsliding or Sovereignty Assertion?",
    summary:
      "A wave of military takeovers across the Sahel and West Africa has forced a reassessment of Western democracy-promotion strategies and revealed deep fractures in the post-colonial security architecture.",
    body: `## The New African Military Wave

Since 2020, eight African countries have experienced military coups or coup attempts. The pattern is concentrated in the Sahel — Mali, Burkina Faso, Niger, Chad, Sudan — but extends to Guinea and Gabon, and the underlying conditions that produced these coups exist across a much wider arc of the continent.

### The French Factor

France's diminishing influence in its former colonies is both a cause and consequence of the instability. Operation Barkhane, which deployed thousands of French troops across the Sahel to combat jihadist insurgencies, is widely perceived to have failed in its security objectives while generating significant anti-French sentiment.

The new military governments in Mali and Burkina Faso have expelled French troops and ambassadors, pivoting toward Russian security assistance — including Wagner Group contractors — and toward partnerships with Turkey and Gulf states. The speed of this pivot suggests long-accumulated grievances rather than opportunistic posturing.

### The Wagner Presence and Russia's Strategy

Russia's security engagement in Africa — largely through the Africa Corps, Wagner's successor entity — serves multiple strategic objectives: it provides revenue, demonstrates geopolitical reach beyond Eastern Europe, and creates dependencies that Moscow can leverage in global forums.`,
    author: "Amara Diallo",
    coverImageUrl:
      "/assets/generated/article-un-security-council.dim_800x500.jpg",
    tags: ["Africa", "Global"],
    createdAt: daysAgo(10),
    updatedAt: daysAgo(10),
  },
  {
    id: BigInt(6),
    status: ArticleStatus.published,
    title:
      "The Americas' Shifting Tides: Latin America's Geopolitical Autonomy",
    summary:
      "From Mexico's energy nationalism to Brazil's global ambitions and Argentina's economic crisis, Latin America is asserting independent foreign policy positions that complicate Washington's traditional sphere-of-influence assumptions.",
    body: `## Beyond the Monroe Doctrine

The Monroe Doctrine — the 19th-century declaration of US primacy in the Western Hemisphere — has never been formally renounced, but its practical relevance has diminished dramatically as Latin American states forge independent relationships with China, Russia, and regional institutions that exclude Washington.

### Brazil's Global Positioning

Under President Lula, Brazil has returned to an active multilateral foreign policy that prioritizes South-South cooperation and advocates for a more multipolar global order. Lula's warm relationship with Chinese President Xi Jinping reflects a decades-long Brazilian strategy of hedging between US and Chinese influence while positioning Brazil as an indispensable emerging market partner.

Brazil's leadership of the Global South coalition at the G20 — it held the presidency in 2024 — allowed it to shape the agenda on development finance reform, climate adaptation funding, and reform of the Bretton Woods institutions.

### Mexico's Energy Nationalism

Mexico under President López Obrador renationalized significant portions of its energy sector, reversed investments by US and European energy companies, and adopted a studied neutrality on Ukraine that frustrated Washington. His successor has continued elements of this approach while seeking greater engagement on trade and migration.`,
    author: "Isabella Vega",
    coverImageUrl: "/assets/generated/article-global-summit.dim_800x500.jpg",
    tags: ["Americas", "Global"],
    createdAt: daysAgo(14),
    updatedAt: daysAgo(14),
  },
];

export const ALL_TAGS = [
  "Middle East",
  "Europe",
  "Asia",
  "Americas",
  "Africa",
  "Global",
] as const;
export type RegionTag = (typeof ALL_TAGS)[number];
