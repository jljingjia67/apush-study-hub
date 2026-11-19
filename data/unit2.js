// Unit 2 — Period 2: 1607–1754
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[2] = {
  number: 2,
  title: "1607–1754",
  name: "Colonial North America: Rival Empires, Regional Colonies & the Atlantic World",
  examWeight: "6–8%",
  overview:
    "Spain, France, the Netherlands, and England all built colonies in North America, but they did so in different ways. The Spanish relied on missions and forced labor, while the French and Dutch built smaller trading colonies that depended on alliances and intermarriage with Native peoples. England sent far more settlers, who took land for farming and pushed Native peoples aside, leading to wars such as King Philip's War. English colonies developed into distinct regions: the Chesapeake and Southern colonies grew tobacco and rice with indentured servants and, increasingly, enslaved Africans; New England was settled by Puritan families seeking to build godly communities; and the Middle Colonies were diverse, tolerant, and commercial. Over time, slavery hardened into a racial, inherited system protected by law. Britain tied its colonies into an Atlantic economy through mercantilism and the Navigation Acts, but loose enforcement (salutary neglect) let colonists grow used to governing themselves through their own assemblies. The Great Awakening and the Enlightenment spread new ideas that questioned authority—ideas that would matter greatly in the coming revolutionary era.",
  bigIdeas: [
    "European powers colonized differently: Spain used missions and forced labor, France and the Netherlands relied on trade and Native alliances, and England sent large numbers of settlers who took land.",
    "Environment and economics shaped distinct colonial regions: the plantation South and Chesapeake, Puritan New England, and the diverse Middle Colonies.",
    "Slavery shifted from a labor system among many to a hereditary, race-based system written into colonial law, especially after Bacon's Rebellion.",
    "Native peoples resisted, negotiated, and formed alliances to protect their land and power (Powhatan, Pequot, King Philip's War, Pueblo Revolt).",
    "Britain's mercantilist Atlantic economy (Navigation Acts, triangular trade) bound the colonies to the empire, but salutary neglect fostered colonial self-government.",
    "The Great Awakening and the Enlightenment encouraged colonists to question traditional authority in religion and politics.",
  ],
  eras: [
    { id: "rivals", label: "Rival Empires in North America", range: "1607–1754" },
    { id: "chesapeake", label: "The Chesapeake & Southern Colonies", range: "1607–1754" },
    { id: "newengland", label: "Puritan New England", range: "1620–1700" },
    { id: "middle", label: "The Middle Colonies", range: "1624–1700" },
    { id: "atlantic", label: "Atlantic Empire & Colonial Society", range: "1650–1754" },
  ],
  events: [
    {
      year: "1607",
      title: "Jamestown Founded",
      wiki: "Jamestown, Virginia",
      era: "chesapeake",
      themes: ["MIG", "GEO", "WXT"],
      key: true,
      summary:
        "The Virginia Company, a joint-stock company, founded Jamestown, the first permanent English settlement in North America. Many early settlers were gentlemen seeking gold, not farmers, and disease, hunger, and conflict killed most of them. John Smith's strict 'he who does not work shall not eat' rule helped for a time, but the colony nearly collapsed during the 'starving time' (1609–1610).",
      significance:
        "Began permanent English colonization. Jamestown survived only with help (and food) from the Powhatan Confederacy and, later, the discovery of a profitable cash crop.",
    },
    {
      year: "1608",
      title: "New France & the Fur Trade",
      wiki: "New France",
      imageWiki: "Samuel de Champlain",
      era: "rivals",
      themes: ["WXT", "WOR", "MIG"],
      key: true,
      summary:
        "Samuel de Champlain founded Quebec in 1608. New France grew slowly and had few settlers; it centered on the fur trade, in which French traders (coureurs de bois) lived among Native peoples, learned their languages, and often married Native women. Jesuit missionaries also worked to convert Native peoples.",
      significance:
        "French colonization depended on trade and alliances with Native peoples (like the Huron and Algonquin) rather than taking large amounts of land. These alliances shaped the later French and Indian War. A classic comparison with English and Spanish colonization.",
    },
    {
      year: "1610",
      title: "Spanish New Mexico & the Mission System",
      wiki: "Santa Fe de Nuevo México",
      imageWiki: "Palace of the Governors",
      era: "rivals",
      themes: ["MIG", "ARC", "SOC"],
      summary:
        "Spain made Santa Fe the capital of its New Mexico colony. Franciscan missionaries tried to convert the Pueblo peoples, banning their traditional religious ceremonies, while Spanish colonists demanded Pueblo labor and tribute.",
      significance:
        "Spanish colonization in North America focused on religious conversion and forced labor, and the Spanish mixed with Native peoples more than the English did. These harsh policies led directly to the Pueblo Revolt.",
    },
    {
      year: "1612",
      title: "Tobacco Becomes Virginia's Cash Crop",
      wiki: "John Rolfe",
      era: "chesapeake",
      themes: ["WXT", "GEO"],
      key: true,
      summary:
        "John Rolfe introduced a sweeter strain of tobacco that sold well in England. Tobacco quickly became the Chesapeake's main export. Rolfe also married Pocahontas, daughter of the Powhatan leader, bringing a brief peace.",
      significance:
        "Tobacco saved Virginia economically but required huge amounts of land and labor, which drove expansion onto Native land and the demand for indentured servants and, later, enslaved Africans.",
    },
    {
      year: "1618",
      title: "Headright System & Indentured Servitude",
      wiki: "Headright",
      imageWiki: "Jamestown, Virginia",
      era: "chesapeake",
      themes: ["WXT", "MIG", "SOC"],
      summary:
        "Virginia offered land (typically 50 acres) to anyone who paid for a person's passage to the colony. Most early laborers were indentured servants: poor young English men who worked for several years in exchange for passage, food, and eventually their freedom.",
      significance:
        "Encouraged migration and concentrated land in the hands of wealthy planters who paid for many servants. Indentured servitude was the main labor system in the Chesapeake for much of the 1600s, before slavery replaced it.",
    },
    {
      year: "1619",
      title: "House of Burgesses & First Africans in Virginia",
      wiki: "House of Burgesses",
      era: "chesapeake",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Virginia's House of Burgesses met for the first time, becoming the first elected representative assembly in English America. The same year, the first recorded Africans arrived in Virginia, brought by an English privateer.",
      significance:
        "A symbolic year: the beginning of both representative self-government and African bondage in English America—two themes that run through all of U.S. history.",
    },
    {
      year: "1620",
      title: "Pilgrims, Plymouth & the Mayflower Compact",
      wiki: "Mayflower Compact",
      era: "newengland",
      themes: ["PCE", "ARC", "MIG"],
      key: true,
      summary:
        "Pilgrims—Separatists who wanted to break completely from the Church of England—sailed on the Mayflower and founded Plymouth. Before landing, the men signed the Mayflower Compact, agreeing to form a government and obey its laws. With help from Squanto (Tisquantum) and the Wampanoag, the colony survived.",
      significance:
        "An early example of self-government based on the consent of the governed. Plymouth's survival depended on Native help, foreshadowing both cooperation and later conflict.",
    },
    {
      year: "1622",
      title: "Powhatan Uprising (1622)",
      wiki: "Indian massacre of 1622",
      era: "chesapeake",
      themes: ["PCE", "MIG"],
      summary:
        "Angered by the colonists' growing demand for land, the Powhatan Confederacy under Opechancanough launched a surprise attack that killed hundreds of colonists, roughly a quarter of the English population. The English retaliated with years of war.",
      significance:
        "Contributed to the Virginia Company's collapse; Virginia became a royal colony in 1624. Shows that tobacco-driven land hunger made conflict with Native peoples almost unavoidable.",
    },
    {
      year: "1624",
      title: "New Netherland",
      wiki: "New Netherland",
      era: "middle",
      themes: ["WXT", "WOR", "MIG"],
      summary:
        "The Dutch West India Company founded New Netherland along the Hudson River, with New Amsterdam on Manhattan Island as its main town. Like the French, the Dutch focused on the fur trade and commerce, and the colony was ethnically and religiously diverse.",
      significance:
        "Planted the diversity and commercial culture that would define the Middle Colonies. England seized the colony in 1664 and renamed it New York.",
    },
    {
      year: "1630",
      title: "Massachusetts Bay Colony — 'A City upon a Hill'",
      wiki: "Massachusetts Bay Colony",
      imageWiki: "John Winthrop",
      era: "newengland",
      themes: ["ARC", "MIG", "PCE"],
      key: true,
      summary:
        "Puritans, who wanted to purify the Church of England rather than leave it, founded Massachusetts Bay under Governor John Winthrop. In his sermon 'A Model of Christian Charity,' Winthrop said the colony should be a 'city upon a hill,' a model community for the world. Thousands of Puritans arrived in the Great Migration of the 1630s.",
      significance:
        "Puritans came as families, which created a stable, fast-growing population, and they valued education and town meetings. The colony was self-governing but intolerant of religious dissent. The 'city upon a hill' idea became part of American identity (American exceptionalism).",
    },
    {
      year: "1634",
      title: "Maryland & the Toleration Act",
      wiki: "Maryland Toleration Act",
      era: "chesapeake",
      themes: ["ARC", "PCE"],
      summary:
        "Lord Baltimore (the Calvert family) founded Maryland as a proprietary colony and a refuge for English Catholics. Because Protestants soon outnumbered Catholics, the colony passed the Toleration Act (1649), which granted religious freedom to all Christians who believed in the Trinity.",
      significance:
        "An early, limited step toward religious toleration. Maryland developed a tobacco economy much like Virginia's.",
    },
    {
      year: "1636",
      title: "Religious Dissent: Roger Williams & Anne Hutchinson",
      wiki: "Roger Williams",
      era: "newengland",
      themes: ["ARC", "PCE", "SOC"],
      summary:
        "Roger Williams was banished from Massachusetts for arguing that church and state should be separate and that colonists should pay Native peoples for land; he founded Providence, which became Rhode Island, a haven for religious freedom. Anne Hutchinson was banished in 1638 for claiming people could know God's will directly without ministers, challenging both religious authority and expectations for women.",
      significance:
        "Showed the limits of Puritan tolerance and planted early ideas of religious freedom and separation of church and state.",
    },
    {
      year: "1636–1638",
      title: "Pequot War",
      wiki: "Pequot War",
      era: "newengland",
      themes: ["PCE", "MIG"],
      summary:
        "Tensions over trade and land led to war between New England colonists (with Native allies like the Narragansett and Mohegan) and the Pequot. In 1637, colonists attacked a fortified Pequot village at Mystic, killing hundreds of men, women, and children.",
      significance:
        "Nearly destroyed the Pequot and opened southern New England to English expansion. Showed how colonists used rivalries among Native nations to their advantage.",
    },
    {
      year: "1639",
      title: "Fundamental Orders of Connecticut",
      wiki: "Fundamental Orders of Connecticut",
      imageWiki: "Thomas Hooker",
      era: "newengland",
      themes: ["PCE"],
      summary:
        "Settlers in the Connecticut River valley, led in part by Thomas Hooker, adopted a written plan of government that set up an elected assembly and governor.",
      significance:
        "Often called one of the first written constitutions in the Americas; another example of colonial self-government growing in New England.",
    },
    {
      year: "1640s",
      title: "Beaver Wars & Native Diplomacy",
      wiki: "Beaver Wars",
      era: "rivals",
      themes: ["PCE", "WXT", "WOR"],
      summary:
        "Competition for furs to trade with Europeans led the Iroquois Confederacy, armed by Dutch and later English traders, to wage wars against the Huron and other French-allied nations. Over time, the Iroquois learned to play the French and English against each other to protect their own interests.",
      significance:
        "Shows how European trade reshaped relations among Native nations and how Native peoples used European rivalries for their own advantage—a key idea for the colonial wars of the 1700s.",
    },
    {
      year: "1651",
      title: "Navigation Acts & Mercantilism",
      wiki: "Navigation Acts",
      imageWiki: "Mercantilism",
      era: "atlantic",
      themes: ["WXT", "PCE", "WOR"],
      key: true,
      summary:
        "Under mercantilism, colonies existed to enrich the mother country by supplying raw materials and buying its manufactured goods. Beginning in 1651, Parliament passed a series of Navigation Acts requiring that colonial trade travel on English ships and that key 'enumerated' goods, like tobacco and sugar, be shipped only to England.",
      significance:
        "Bound the colonies to Britain's Atlantic economy. Colonists often evaded the laws through smuggling, and Britain's later attempts to enforce them more strictly caused resentment.",
    },
    {
      year: "1660s–1700s",
      title: "Slave Codes & the Rise of Racial Slavery",
      wiki: "Slave codes",
      imageWiki: "Slavery in the colonial history of the United States",
      era: "chesapeake",
      themes: ["SOC", "PCE", "WXT"],
      key: true,
      summary:
        "Colonial legislatures passed laws that turned slavery into a permanent, inherited, race-based status. A 1662 Virginia law declared that a child's status followed the mother's, so children of enslaved women were born enslaved. Later codes, like Virginia's of 1705, gave enslavers broad power over enslaved people and restricted their movement and rights.",
      significance:
        "Marks the shift from a society with slaves to a slave society in the South. Unlike the Spanish casta system, English colonies drew a sharp line between free white people and enslaved Black people.",
    },
    {
      year: "1662",
      title: "Half-Way Covenant",
      wiki: "Half-Way Covenant",
      imageWiki: "Increase Mather",
      era: "newengland",
      themes: ["ARC"],
      summary:
        "As fewer second- and third-generation Puritans had conversion experiences required for full church membership, ministers allowed the children of baptized members to be baptized too, giving them partial membership.",
      significance:
        "Reflected the declining religious intensity in New England as the colony grew more commercial—part of the background to the Great Awakening.",
    },
    {
      year: "1664",
      title: "English Takeover of New York & the Restoration Colonies",
      wiki: "Province of New York",
      era: "middle",
      themes: ["PCE", "WOR", "MIG"],
      summary:
        "After the monarchy was restored in England (1660), King Charles II granted land to supporters. His brother, the Duke of York, took New Netherland from the Dutch without much fighting and renamed it New York. New Jersey was also carved out as a separate colony.",
      significance:
        "Gave England control of the Atlantic coast from New England to the Chesapeake. New York kept its Dutch-era diversity, shaping the multiethnic Middle Colonies.",
    },
    {
      year: "1670",
      title: "Carolina & the Rice Economy",
      wiki: "Province of Carolina",
      era: "chesapeake",
      themes: ["WXT", "SOC", "MIG"],
      summary:
        "Planters from Barbados, a sugar colony with harsh slave laws, helped settle Carolina and founded Charles Town (Charleston) in 1670. Carolina's planters grew rice and indigo, relying on enslaved Africans, many of whom brought rice-growing knowledge from West Africa. Carolina also traded in enslaved Native Americans.",
      significance:
        "Carolina modeled itself on the Caribbean plantation system, and enslaved Africans soon made up a majority of the population. Shows the close ties between the British West Indies and the Southern mainland colonies.",
    },
    {
      year: "1733",
      title: "Georgia Founded",
      wiki: "Province of Georgia",
      imageWiki: "James Oglethorpe",
      era: "chesapeake",
      themes: ["PCE", "MIG", "WOR"],
      summary:
        "James Oglethorpe founded Georgia as a buffer between South Carolina and Spanish Florida and as a fresh start for poor English settlers. At first Georgia banned slavery, but settlers pushed to allow it, and the ban was lifted in the early 1750s.",
      significance:
        "The last of the thirteen colonies. Its quick shift to slavery shows how powerful the plantation model had become in the Southern colonies.",
    },
    {
      year: "1675–1676",
      title: "King Philip's War (Metacom's War)",
      wiki: "King Philip's War",
      era: "newengland",
      themes: ["PCE", "MIG", "SOC"],
      key: true,
      summary:
        "Metacom (called King Philip by the English), leader of the Wampanoag, united several Native nations to resist English expansion onto their land and pressure to adopt English ways. Native forces destroyed many New England towns before the colonists, with Native allies, defeated them. Metacom was killed, and many captured Native people were sold into slavery in the West Indies.",
      significance:
        "One of the deadliest wars in American history relative to population. It broke Native power in southern New England and hardened English attitudes toward Native peoples.",
    },
    {
      year: "1676",
      title: "Bacon's Rebellion",
      wiki: "Bacon's Rebellion",
      era: "chesapeake",
      themes: ["PCE", "SOC", "WXT"],
      key: true,
      summary:
        "Nathaniel Bacon led poor white farmers, many of them former indentured servants, along with some servants and enslaved Africans, against Virginia's governor William Berkeley. They were angry that Berkeley refused to support attacks on Native peoples to open more land and that wealthy planters held the best land. The rebels burned Jamestown before the rebellion collapsed after Bacon's death.",
      significance:
        "Frightened elite planters with the danger of poor whites and Black laborers uniting. Planters increasingly turned from indentured servants to enslaved Africans and used race to divide poor whites from enslaved Black people.",
    },
    {
      year: "1680",
      title: "Pueblo Revolt",
      wiki: "Pueblo Revolt",
      imageWiki: "Taos Pueblo",
      era: "rivals",
      themes: ["PCE", "ARC", "SOC"],
      key: true,
      summary:
        "Led by Popé, the Pueblo peoples rose up against Spanish forced labor and the suppression of their religion. They killed hundreds of Spaniards, including priests, destroyed churches, and drove the Spanish out of New Mexico for about twelve years.",
      significance:
        "One of the most successful Native revolts against European colonization. When Spain returned, it allowed more Pueblo religious practice and relied less on forced labor, showing that Native resistance could change colonial policy.",
    },
    {
      year: "1681",
      title: "Pennsylvania & William Penn's 'Holy Experiment'",
      wiki: "Province of Pennsylvania",
      imageWiki: "William Penn",
      era: "middle",
      themes: ["ARC", "MIG", "PCE"],
      key: true,
      summary:
        "King Charles II granted William Penn, a Quaker, a large colony to repay a debt owed to Penn's father. Quakers believed in equality, pacifism, and an 'inner light' in every person. Penn guaranteed religious freedom, set up a representative assembly, and bought land from the Lenape rather than simply taking it.",
      significance:
        "Pennsylvania attracted diverse immigrants (including Germans and Scots-Irish), and Philadelphia became a major port. Along with New York, it made the Middle Colonies the most diverse and tolerant region, with an economy based on wheat and trade ('bread colonies').",
    },
    {
      year: "1686–1689",
      title: "Dominion of New England & the Glorious Revolution",
      wiki: "Dominion of New England",
      imageWiki: "Edmund Andros",
      era: "atlantic",
      themes: ["PCE", "WOR"],
      summary:
        "King James II combined the northern colonies into the Dominion of New England under Governor Edmund Andros, who canceled colonial assemblies and enforced the Navigation Acts. When the Glorious Revolution (1688) in England overthrew James II in favor of William and Mary, colonists in Boston rose up and jailed Andros.",
      significance:
        "Colonists defended their right to self-government and saw the Glorious Revolution as proof that subjects could resist a tyrannical king—an idea that would return in the 1770s. England's English Bill of Rights (1689) also strengthened Parliament's power.",
    },
    {
      year: "1692",
      title: "Salem Witch Trials",
      wiki: "Salem witch trials",
      era: "newengland",
      themes: ["ARC", "SOC"],
      summary:
        "In Salem, Massachusetts, accusations of witchcraft spread through the community. Twenty people, most of them women, were executed before the colony's leaders stopped the trials.",
      significance:
        "Reflected tensions in Puritan society over religion, gender, economic change, and fear of frontier war with Native peoples. Often seen as a sign of declining Puritan authority.",
    },
    {
      year: "1700s",
      title: "Triangular Trade & the Middle Passage",
      wiki: "Middle Passage",
      era: "atlantic",
      themes: ["WXT", "MIG", "WOR", "SOC"],
      key: true,
      summary:
        "An Atlantic trading network linked Europe, Africa, and the Americas: manufactured goods went to Africa, enslaved Africans were shipped to the Americas, and colonial products like sugar, tobacco, rice, and rum went to Europe and other colonies. The brutal voyage of enslaved Africans across the Atlantic was called the Middle Passage, and many died on the way.",
      significance:
        "Made colonial merchants and Southern planters wealthy and connected all the colonies to slavery, including New England, whose merchants and distillers took part. Most enslaved Africans went to the Caribbean and Brazil, but the enslaved population in British North America grew large.",
    },
    {
      year: "1700s",
      title: "African American Culture & Resistance",
      wiki: "Slavery in the colonial history of the United States",
      era: "atlantic",
      themes: ["SOC", "ARC"],
      summary:
        "Enslaved Africans preserved and blended traditions from their homelands—music, language, religion, family customs—with European and American influences, creating new African American cultures. They resisted slavery through slowing work, breaking tools, running away, and sometimes open revolt.",
      significance:
        "Shows that enslaved people were not passive; they shaped colonial culture and constantly resisted. Regional differences mattered: enslaved people in the Lowcountry, with a large Black majority, kept more African traditions.",
    },
    {
      year: "1700s",
      title: "Colonial Self-Government & Anglicization",
      wiki: "Thirteen Colonies",
      era: "atlantic",
      themes: ["PCE", "ARC", "WXT"],
      summary:
        "Each colony developed an elected assembly that controlled taxes and often clashed with royal governors. At the same time, colonists became more 'English' in their tastes, buying British manufactured goods, reading British books, and seeing themselves as proud British subjects.",
      significance:
        "Colonists grew used to governing themselves while also identifying closely with Britain. Both trends help explain the strong reaction when Britain tried to tighten control after 1763.",
    },
    {
      year: "1720s–1750s",
      title: "Salutary Neglect",
      wiki: "Salutary neglect",
      imageWiki: "Robert Walpole",
      era: "atlantic",
      themes: ["PCE", "WOR"],
      key: true,
      summary:
        "Under Prime Minister Robert Walpole and others, Britain loosely enforced its trade laws and largely left the colonies to manage their own affairs, as long as they stayed loyal and profitable.",
      significance:
        "Allowed colonial assemblies to gain real power and colonial economies to grow. When Britain ended this policy after the French and Indian War, colonists saw new taxes and controls as threats to their rights.",
    },
    {
      year: "1730s–1740s",
      title: "The First Great Awakening",
      wiki: "First Great Awakening",
      era: "atlantic",
      themes: ["ARC", "SOC"],
      key: true,
      summary:
        "A wave of emotional Protestant revivals swept the colonies. Jonathan Edwards preached about sin and God's power ('Sinners in the Hands of an Angry God'), and George Whitefield, a traveling English preacher, drew huge crowds throughout the colonies. Churches split between 'New Lights,' who supported the revivals, and 'Old Lights,' who opposed them.",
      significance:
        "Weakened the authority of established churches and ministers, encouraged individuals to make their own religious choices, and created a shared experience across the colonies. Many historians connect this questioning of authority to revolutionary attitudes.",
    },
    {
      year: "1735",
      title: "Zenger Trial",
      wiki: "John Peter Zenger",
      era: "atlantic",
      themes: ["PCE"],
      summary:
        "John Peter Zenger, a New York printer, was tried for libel after publishing criticism of the colony's royal governor. His lawyer argued that printing the truth could not be libel, and the jury found Zenger not guilty.",
      significance:
        "An early victory for freedom of the press in the colonies, encouraging open criticism of government officials.",
    },
    {
      year: "1739",
      title: "Stono Rebellion",
      wiki: "Stono Rebellion",
      imageWiki: "Slavery in the colonial history of the United States",
      era: "chesapeake",
      themes: ["SOC", "PCE"],
      key: true,
      summary:
        "Near Charleston, South Carolina, a group of enslaved people seized weapons, killed white colonists, and marched south toward Spanish Florida, which promised freedom to those who escaped British colonies. The colonial militia crushed the revolt and executed many of the rebels.",
      significance:
        "The largest slave uprising in the British mainland colonies. South Carolina responded with a harsher slave code (the Negro Act of 1740), showing how resistance led to tighter control.",
    },
    {
      year: "1730s–1750s",
      title: "The Enlightenment in the Colonies",
      wiki: "American Enlightenment",
      era: "atlantic",
      themes: ["ARC", "PCE"],
      key: true,
      summary:
        "The Enlightenment emphasized reason, science, and natural rights. John Locke argued that people have natural rights to life, liberty, and property and that government rests on the consent of the governed. Benjamin Franklin, a printer, writer, and scientist, became the best-known American example of Enlightenment thinking.",
      significance:
        "Spread through newspapers, pamphlets, and colleges, Enlightenment ideas gave colonists the language of natural rights and consent that they would use to justify the American Revolution.",
    },
  ],
};
