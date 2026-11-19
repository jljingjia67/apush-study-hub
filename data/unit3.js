// Unit 3 — Period 3: 1754–1800
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[3] = {
  number: 3,
  title: "1754–1800",
  name: "The Revolutionary Era, the Constitution & the New Republic",
  examWeight: "10–17%",
  overview:
    "British victory in the French and Indian War removed France from North America but left Britain deeply in debt. When Parliament ended salutary neglect and began taxing the colonies directly—the Sugar, Stamp, and Townshend Acts—colonists protested that they had no representation in Parliament. Boycotts, protests, and violence escalated into war at Lexington and Concord in 1775. Inspired by Enlightenment ideas and Thomas Paine's Common Sense, the colonies declared independence in 1776 and, with crucial help from France, won the war in 1783. The new nation's first government, the Articles of Confederation, was too weak to raise money or keep order, as Shays' Rebellion showed, so delegates wrote a new Constitution in 1787 that balanced federal and state power and made compromises over representation and slavery. Under Washington and Adams, the new government built its institutions, but bitter disagreements over Hamilton's financial plan, the French Revolution, and civil liberties created the first political parties. Throughout the era, Revolutionary ideals of liberty and equality raised hard questions about the place of women, enslaved people, and Native Americans in the new republic.",
  bigIdeas: [
    "The French and Indian War ended salutary neglect: Britain's debt led to new taxes and controls that colonists saw as violations of their rights as Englishmen.",
    "Enlightenment ideas (natural rights, consent of the governed, republicanism) shaped colonial resistance, the Declaration of Independence, and the new governments.",
    "The Patriots won independence with help from France and by outlasting Britain, while Loyalists, Native Americans, and enslaved people made their own choices about the war.",
    "The weaknesses of the Articles of Confederation led to the Constitution, which created a stronger federal government with separation of powers, checks and balances, and federalism.",
    "Debates over the Constitution and Hamilton's financial plan created the first party system (Federalists vs. Democratic-Republicans), centered on strict vs. loose construction.",
    "Revolutionary ideals inspired movements abroad and raised questions at home about slavery, women's roles, and Native land that remained unresolved.",
  ],
  eras: [
    { id: "war", label: "The French and Indian War", range: "1754–1763" },
    { id: "crisis", label: "The Imperial Crisis", range: "1763–1775" },
    { id: "revolution", label: "The American Revolution", range: "1775–1783" },
    { id: "constitution", label: "Confederation & Constitution", range: "1781–1791" },
    { id: "republic", label: "The New Republic", range: "1789–1800" },
  ],
  events: [
    {
      year: "1754",
      title: "Albany Plan of Union",
      wiki: "Albany Plan",
      era: "war",
      themes: ["PCE", "NAT"],
      summary:
        "As war with France loomed, delegates from several colonies met in Albany, New York, to coordinate defense and keep the Iroquois as allies. Benjamin Franklin proposed a plan for a colonial council with power over defense, taxes, and Native affairs, and published the famous 'Join, or Die' snake cartoon.",
      significance:
        "Both the colonial assemblies and the British government rejected the plan because colonies didn't want to give up power. Still, it was an early idea of colonial unity that foreshadowed later cooperation.",
    },
    {
      year: "1754–1763",
      title: "French and Indian War (Seven Years' War)",
      wiki: "French and Indian War",
      imageWiki: "Join, or Die.",
      era: "war",
      themes: ["WOR", "PCE", "GEO"],
      key: true,
      summary:
        "Britain and France fought over the Ohio River Valley. The war began when a young George Washington and Virginia militia clashed with French forces and surrendered at Fort Necessity. It became part of a global war, the Seven Years' War. Most Native nations sided with the French, who traded with them rather than taking their land. After early defeats, Britain, under William Pitt, poured money and troops into the war and captured Quebec in 1759.",
      significance:
        "Britain won, but the war doubled its national debt, which led Parliament to tax the colonies. Colonists gained military experience and confidence, and British officers' scorn for colonial soldiers created resentment.",
    },
    {
      year: "1763",
      title: "Treaty of Paris (1763)",
      wiki: "Treaty of Paris (1763)",
      era: "war",
      themes: ["WOR", "GEO"],
      summary:
        "France gave up Canada and its lands east of the Mississippi to Britain, and had already given Louisiana west of the Mississippi to its ally Spain. Spain gave Florida to Britain.",
      significance:
        "Removed France as a power in North America. Colonists no longer needed British protection from the French, and Native peoples lost the ability to play European empires against each other.",
    },
    {
      year: "1763",
      title: "Pontiac's Rebellion & the Proclamation of 1763",
      wiki: "Royal Proclamation of 1763",
      era: "crisis",
      themes: ["PCE", "MIG", "GEO"],
      key: true,
      summary:
        "After the war, the British cut back on gift-giving to Native peoples, and settlers pushed west. Pontiac, an Ottawa leader, led a coalition of Native nations that attacked British forts in the Great Lakes region. In response, Britain issued the Proclamation of 1763, forbidding colonial settlement west of the Appalachian Mountains.",
      significance:
        "Britain hoped to avoid costly frontier wars, but colonists, who felt they had fought the war to win that land, were furious and often ignored the line. The first of many British policies that colonists resented after 1763.",
    },
    {
      year: "1764",
      title: "Sugar Act",
      wiki: "Sugar Act",
      imageWiki: "George Grenville",
      era: "crisis",
      themes: ["WXT", "PCE"],
      summary:
        "Prime Minister George Grenville's Sugar Act actually lowered the tax on molasses but cracked down on smuggling. Accused smugglers were tried in vice-admiralty courts with no jury.",
      significance:
        "Signaled the end of salutary neglect. Colonists such as James Otis began to argue against 'taxation without representation.'",
    },
    {
      year: "1765",
      title: "Stamp Act & Stamp Act Congress",
      wiki: "Stamp Act 1765",
      imageWiki: "Stamp Act Congress",
      era: "crisis",
      themes: ["PCE", "NAT", "WXT"],
      key: true,
      summary:
        "Parliament required colonists to buy stamps for newspapers, legal documents, playing cards, and other paper goods—the first direct tax on the colonies. The Sons of Liberty protested, sometimes violently, and tax collectors resigned. Delegates from nine colonies met at the Stamp Act Congress and declared that only their own assemblies could tax them. Boycotts of British goods pressured merchants, and Parliament repealed the act in 1766, but passed the Declaratory Act, asserting its right to make laws for the colonies 'in all cases whatsoever.'",
      significance:
        "United colonists across regions and classes in protest. The British argued colonists had 'virtual representation' in Parliament; colonists insisted on actual representation. The Declaratory Act showed that the basic dispute over Parliament's authority remained.",
    },
    {
      year: "1767",
      title: "Townshend Acts",
      wiki: "Townshend Acts",
      era: "crisis",
      themes: ["PCE", "WXT", "SOC"],
      summary:
        "Parliament taxed imported glass, lead, paint, paper, and tea, using the money to pay royal governors and judges so they would not depend on colonial assemblies. John Dickinson's 'Letters from a Farmer in Pennsylvania' argued that Parliament had no right to tax the colonies for revenue. Colonists renewed boycotts, and women in groups like the Daughters of Liberty made homespun cloth instead of buying British goods.",
      significance:
        "Boycotts brought women into politics and hurt British trade. Parliament repealed most of the taxes in 1770 but kept the tax on tea to assert its authority. British troops were sent to Boston to keep order, raising tensions.",
    },
    {
      year: "1769",
      title: "Spanish Missions in California",
      wiki: "Spanish missions in California",
      era: "crisis",
      themes: ["MIG", "ARC", "SOC", "WOR"],
      summary:
        "Worried about Russian and British interest in the Pacific coast, Spain began building missions and forts in California, starting in San Diego in 1769. Franciscan missionaries led by Junípero Serra tried to convert Native Californians and put them to work.",
      significance:
        "Extended Spain's empire northward, but disease, forced labor, and cultural disruption devastated California's Native populations. Shows that European empires besides Britain were still expanding in North America during this period.",
    },
    {
      year: "1770",
      title: "Boston Massacre",
      wiki: "Boston Massacre",
      era: "crisis",
      themes: ["PCE", "NAT"],
      summary:
        "A crowd taunting British soldiers in Boston turned violent, and the soldiers fired, killing five colonists, including Crispus Attucks, a man of African and Native descent. John Adams defended the soldiers in court, and most were acquitted.",
      significance:
        "Patriots like Samuel Adams and Paul Revere (whose engraving showed the event as a slaughter) used it as propaganda to stir anti-British feeling.",
    },
    {
      year: "1773",
      title: "Tea Act & Boston Tea Party",
      wiki: "Boston Tea Party",
      era: "crisis",
      themes: ["PCE", "WXT"],
      summary:
        "Committees of Correspondence, started in Boston in 1772, kept colonies informed and coordinated resistance. When Parliament passed the Tea Act (1773), giving the struggling British East India Company the right to sell tea directly to the colonies—cheaper, but still taxed—colonists saw a trick to make them accept Parliament's right to tax. In December 1773, Sons of Liberty disguised as Mohawk Indians dumped 342 chests of tea into Boston Harbor.",
      significance:
        "A dramatic act of defiance that pushed Parliament to punish Massachusetts, moving the conflict toward war.",
    },
    {
      year: "1774",
      title: "Coercive (Intolerable) Acts & Quebec Act",
      wiki: "Intolerable Acts",
      era: "crisis",
      themes: ["PCE", "GEO"],
      summary:
        "To punish Boston, Parliament closed Boston Harbor until the tea was paid for, restricted town meetings and self-government in Massachusetts, allowed royal officials accused of crimes to be tried elsewhere, and expanded the quartering of troops. Around the same time, the Quebec Act extended Quebec's borders into the Ohio Valley and protected Catholicism there.",
      significance:
        "Instead of isolating Massachusetts, the acts made other colonies fear for their own rights, and they sent aid to Boston. Colonists lumped the Quebec Act in with the punishments, angered by the loss of western land.",
    },
    {
      year: "1774",
      title: "First Continental Congress",
      wiki: "First Continental Congress",
      era: "crisis",
      themes: ["PCE", "NAT"],
      summary:
        "Delegates from twelve colonies (all but Georgia) met in Philadelphia. They denounced the Coercive Acts, affirmed colonial rights, and created the Continental Association to enforce a boycott of British goods. Most delegates still hoped to stay within the British Empire.",
      significance:
        "The first major step toward a united colonial government, and it laid the groundwork for the Second Continental Congress.",
    },
    {
      year: "1775",
      title: "Lexington & Concord and the Second Continental Congress",
      wiki: "Battles of Lexington and Concord",
      era: "revolution",
      themes: ["PCE", "WOR"],
      summary:
        "In April 1775, British troops marched to seize colonial weapons at Concord, Massachusetts. Militiamen (minutemen) met them at Lexington and Concord, and fighting began. The Second Continental Congress then created the Continental Army under George Washington, but it also sent King George III the Olive Branch Petition, a last appeal for peace, which the king rejected.",
      significance:
        "Began the Revolutionary War. The Second Continental Congress acted as a national government throughout the war. The king's rejection of the petition pushed many moderates toward independence.",
    },
    {
      year: "1776",
      title: "Thomas Paine's Common Sense",
      wiki: "Common Sense",
      era: "revolution",
      themes: ["ARC", "PCE", "NAT"],
      key: true,
      summary:
        "Thomas Paine's pamphlet, written in plain language, argued that it was absurd for an island to rule a continent, attacked monarchy itself, and called for an independent republic. It sold an enormous number of copies.",
      significance:
        "Shifted public opinion from seeking colonial rights within the empire toward independence and republicanism.",
    },
    {
      year: "1776",
      title: "Declaration of Independence",
      wiki: "United States Declaration of Independence",
      era: "revolution",
      themes: ["NAT", "PCE", "ARC"],
      key: true,
      summary:
        "Written mainly by Thomas Jefferson and adopted on July 4, 1776, the Declaration explained why the colonies were breaking from Britain. Drawing on John Locke, it declared that 'all men are created equal' with natural rights to 'life, liberty, and the pursuit of happiness,' that governments get their power from the consent of the governed, and that people may overthrow a government that abuses those rights. It then listed grievances against King George III.",
      significance:
        "Announced independence and set out ideals that later groups—abolitionists, women's rights activists, civil rights leaders—used to demand equality. It also inspired independence movements around the world.",
    },
    {
      year: "1775–1783",
      title: "Loyalists, Native Americans & Enslaved People in the War",
      wiki: "Loyalist (American Revolution)",
      era: "revolution",
      themes: ["SOC", "PCE", "MIG"],
      summary:
        "A significant minority of colonists remained Loyalists, and many left for Canada or Britain after the war. Most Native nations sided with Britain, hoping to stop American expansion, though the Iroquois Confederacy split. Virginia's royal governor Lord Dunmore promised freedom to enslaved people who escaped to fight for Britain (1775), and thousands of enslaved people fled to British lines, while some Black men fought for the Patriots.",
      significance:
        "Shows that the Revolution was also a civil war and that different groups chose sides based on which side seemed more likely to protect their freedom and land. Native nations that backed Britain lost the most when the war ended.",
    },
    {
      year: "1777–1778",
      title: "Battle of Saratoga & the French Alliance",
      wiki: "Battles of Saratoga",
      era: "revolution",
      themes: ["WOR", "PCE"],
      key: true,
      summary:
        "American forces defeated and captured a British army under General John Burgoyne at Saratoga, New York, in 1777. Benjamin Franklin, serving as a diplomat in Paris, then secured a formal alliance with France in 1778. Spain and the Netherlands also later joined the war against Britain. Meanwhile, Washington's army survived a brutal winter at Valley Forge, where Baron von Steuben drilled the troops.",
      significance:
        "The turning point of the war. French money, troops, and especially its navy turned a colonial rebellion into a global war that Britain could not easily win.",
    },
    {
      year: "1781–1783",
      title: "Yorktown & the Treaty of Paris (1783)",
      wiki: "Treaty of Paris (1783)",
      era: "revolution",
      themes: ["WOR", "GEO", "PCE"],
      key: true,
      summary:
        "Washington's army and French forces, with a French fleet blocking escape by sea, trapped General Cornwallis at Yorktown, Virginia, and forced his surrender in 1781. In the Treaty of Paris (1783), Britain recognized American independence and set the new nation's western border at the Mississippi River.",
      significance:
        "Doubled the territory open to American expansion, which brought new conflicts with Native nations, none of whom were included in the treaty. Disputes over unfulfilled treaty terms (debts, Loyalist property, British forts in the West) troubled relations for years.",
    },
    {
      year: "1776–1790s",
      title: "Revolutionary Ideals at Home: Slavery, Religion & Republican Motherhood",
      wiki: "Republican motherhood",
      era: "revolution",
      themes: ["SOC", "ARC", "NAT"],
      key: true,
      summary:
        "Revolutionary ideals pushed some changes. Northern states began abolishing slavery, often gradually, starting with Pennsylvania in 1780, and some Southern enslavers freed enslaved people. Virginia's Statute for Religious Freedom (1786), written by Jefferson, separated church and state. Abigail Adams urged her husband to 'remember the ladies,' and the idea of 'republican motherhood' held that women should raise virtuous citizens, which encouraged women's education.",
      significance:
        "The Revolution opened debates about equality but left major limits: slavery grew in the South, and women gained no political rights. Republican motherhood gave women a new, though still domestic, civic role.",
    },
    {
      year: "1781",
      title: "Articles of Confederation",
      wiki: "Articles of Confederation",
      era: "constitution",
      themes: ["PCE"],
      key: true,
      summary:
        "The first national government, drafted in 1777 and ratified in 1781, created a weak central government on purpose, out of fear of tyranny. Congress had one vote per state, could not tax, could not regulate trade, and had no executive or national courts. Amendments required approval of all thirteen states.",
      significance:
        "Won the war and organized the western lands, but couldn't pay debts, handle foreign threats, or settle disputes between states. These weaknesses led directly to the Constitutional Convention.",
    },
    {
      year: "1785–1787",
      title: "Land Ordinance & Northwest Ordinance",
      wiki: "Northwest Ordinance",
      era: "constitution",
      themes: ["GEO", "MIG", "PCE"],
      key: true,
      summary:
        "The Land Ordinance of 1785 divided western lands into townships of 36 square-mile sections and set aside a section to support public schools. The Northwest Ordinance of 1787 created a process for territories north of the Ohio River to become states equal to the original thirteen, protected civil liberties, and banned slavery in the territory.",
      significance:
        "The greatest achievement of the Articles government. It set the pattern for how the U.S. would expand by adding new states, and its ban on slavery made the Ohio River an early dividing line between free and slave territory.",
    },
    {
      year: "1786–1787",
      title: "Shays' Rebellion",
      wiki: "Shays' Rebellion",
      era: "constitution",
      themes: ["PCE", "WXT", "SOC"],
      key: true,
      summary:
        "Farmers in western Massachusetts, many of them war veterans, led by Daniel Shays, rose up against high taxes and courts that were seizing their farms for unpaid debts. The national government could not respond, so the state raised a privately funded militia to put down the uprising.",
      significance:
        "Alarmed leaders like Washington and Madison and convinced many that the Articles were too weak to maintain order. Gave momentum to the call for a convention to revise the government.",
    },
    {
      year: "1787",
      title: "Constitutional Convention & Its Compromises",
      wiki: "Constitutional Convention (United States)",
      era: "constitution",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Delegates met in Philadelphia to revise the Articles but instead wrote a new Constitution. The Virginia Plan wanted representation by population; the New Jersey Plan wanted equal representation. The Great (Connecticut) Compromise created a House based on population and a Senate with two members per state. The Three-Fifths Compromise counted three-fifths of enslaved people for representation and taxation, Congress was barred from banning the international slave trade until 1808, and a fugitive slave clause was included.",
      significance:
        "Created a stronger federal government with separation of powers, checks and balances, and federalism (power divided between national and state governments). The compromises over slavery protected it and gave Southern states extra power in Congress and the Electoral College.",
    },
    {
      year: "1787–1788",
      title: "Ratification Debate: Federalists vs. Anti-Federalists",
      wiki: "The Federalist Papers",
      era: "constitution",
      themes: ["PCE", "ARC"],
      key: true,
      summary:
        "Federalists supported the Constitution's stronger central government. Alexander Hamilton, James Madison, and John Jay wrote The Federalist Papers to persuade New Yorkers; in Federalist No. 10, Madison argued that a large republic would keep any one faction from taking over. Anti-Federalists feared the new government would crush states' rights and individual liberty, and demanded a bill of rights. The Constitution took effect after nine states ratified it in 1788.",
      significance:
        "The debate over federal power vs. states' rights continued long afterward and helped shape the first political parties. Anti-Federalist pressure led to the Bill of Rights.",
    },
    {
      year: "1789–1791",
      title: "Bill of Rights",
      wiki: "United States Bill of Rights",
      era: "constitution",
      themes: ["PCE", "NAT"],
      summary:
        "James Madison drafted amendments in the first Congress, and the states ratified ten of them in 1791. They protect freedoms of speech, religion, press, and assembly; the right to bear arms; rights of the accused; and reserve powers not given to the federal government to the states or the people (Tenth Amendment).",
      significance:
        "Won over Anti-Federalists and secured individual liberties. These amendments are the basis of many later Supreme Court cases about civil rights and liberties.",
    },
    {
      year: "1789",
      title: "Washington's Presidency Begins",
      wiki: "Presidency of George Washington",
      era: "republic",
      themes: ["PCE"],
      summary:
        "George Washington was unanimously elected the first president. He created a cabinet of advisers, including Alexander Hamilton (Treasury) and Thomas Jefferson (State). The Judiciary Act of 1789 set up the federal court system below the Supreme Court.",
      significance:
        "Washington set precedents that later presidents followed, such as the cabinet and serving only two terms. The rivalry between Hamilton and Jefferson within his cabinet led to the first parties.",
    },
    {
      year: "1790–1791",
      title: "Hamilton's Financial Plan & the First Bank of the U.S.",
      wiki: "First Bank of the United States",
      era: "republic",
      themes: ["WXT", "PCE"],
      key: true,
      summary:
        "Treasury Secretary Alexander Hamilton proposed paying off the national debt at full value, having the federal government take on (assume) the states' war debts, creating a national bank, and using tariffs and an excise tax on whiskey to raise money. Southern states, many of which had already paid their debts, objected to assumption until a deal placed the national capital on the Potomac River.",
      significance:
        "Established the nation's credit and tied wealthy creditors to the federal government. The bank sparked the first big constitutional debate: Jefferson argued for strict construction (the Constitution didn't allow a bank), while Hamilton argued for loose construction under the 'necessary and proper' clause.",
    },
    {
      year: "1790s",
      title: "The First Party System: Federalists vs. Democratic-Republicans",
      wiki: "First Party System",
      imageWiki: "Alexander Hamilton",
      era: "republic",
      themes: ["PCE", "WXT", "WOR"],
      key: true,
      summary:
        "Federalists, led by Hamilton and John Adams, favored a strong central government, a commercial economy, loose construction, and friendship with Britain; they were strongest among Northern merchants. Democratic-Republicans, led by Jefferson and Madison, favored states' rights, an agrarian republic of independent farmers, strict construction, and sympathy for France; they were strongest in the South and West.",
      significance:
        "Political parties formed even though Washington and others warned against them. The debates between these parties over federal power and foreign policy shaped politics into the 1800s.",
    },
    {
      year: "1789–1793",
      title: "French Revolution, Haitian Revolution & the Neutrality Proclamation",
      wiki: "Proclamation of Neutrality",
      imageWiki: "Edmond-Charles Genêt",
      era: "republic",
      themes: ["WOR", "PCE"],
      summary:
        "The French Revolution (1789) began with ideals similar to America's but turned violent, and France went to war with Britain. In 1791, enslaved people in the French colony of Saint-Domingue began the Haitian Revolution, which eventually created an independent Black republic. Washington issued the Neutrality Proclamation (1793) to keep the U.S. out of the European war, and the French diplomat Citizen Genêt angered the administration by trying to recruit Americans to fight for France.",
      significance:
        "Shows how American revolutionary ideals spread across the Atlantic. Debates over supporting France deepened the party divide. The Haitian Revolution terrified American enslavers and later helped lead France to sell Louisiana.",
    },
    {
      year: "1794",
      title: "Whiskey Rebellion",
      wiki: "Whiskey Rebellion",
      era: "republic",
      themes: ["PCE", "WXT"],
      key: true,
      summary:
        "Farmers in western Pennsylvania, who often turned their grain into whiskey to sell it, refused to pay Hamilton's excise tax and attacked tax collectors. Washington led a large militia force into the region, and the rebellion collapsed without a major battle.",
      significance:
        "Showed that the new federal government, unlike the government under the Articles (compare Shays' Rebellion), could enforce its laws. Frontier farmers' resentment strengthened the Democratic-Republicans.",
    },
    {
      year: "1794–1795",
      title: "Battle of Fallen Timbers & Treaty of Greenville",
      wiki: "Treaty of Greenville",
      era: "republic",
      themes: ["MIG", "PCE", "GEO"],
      summary:
        "A Native confederacy in the Ohio Country, led by leaders like Little Turtle and Blue Jacket, had defeated U.S. armies earlier in the 1790s. General Anthony Wayne defeated them at the Battle of Fallen Timbers (1794), and in the Treaty of Greenville (1795) they gave up most of present-day Ohio.",
      significance:
        "Opened the Northwest Territory to rapid American settlement and showed the federal government's commitment to expanding at Native peoples' expense, continuing a pattern of land loss.",
    },
    {
      year: "1794–1795",
      title: "Jay's Treaty & Pinckney's Treaty",
      wiki: "Jay Treaty",
      era: "republic",
      themes: ["WOR", "PCE", "GEO"],
      summary:
        "In Jay's Treaty, Britain agreed to leave its forts in the Northwest Territory but did not stop seizing American ships or impressing sailors; Democratic-Republicans were outraged at what they saw as a pro-British deal. Pinckney's Treaty with Spain granted Americans free navigation of the Mississippi River and the right to deposit goods at New Orleans, and settled Florida's northern border.",
      significance:
        "Jay's Treaty avoided war with Britain but deepened the party divide. Pinckney's Treaty was popular, especially with Western farmers who needed the Mississippi to ship crops.",
    },
    {
      year: "1796",
      title: "Washington's Farewell Address",
      wiki: "George Washington's Farewell Address",
      era: "republic",
      themes: ["PCE", "WOR"],
      summary:
        "Declining a third term, Washington published a farewell message warning Americans against political parties, sectional divisions, and permanent alliances with foreign nations.",
      significance:
        "His advice to avoid entangling alliances guided U.S. foreign policy (isolationism) for well over a century. His two-term precedent lasted until Franklin Roosevelt.",
    },
    {
      year: "1797–1800",
      title: "XYZ Affair & the Quasi-War with France",
      wiki: "XYZ Affair",
      era: "republic",
      themes: ["WOR", "PCE"],
      summary:
        "President John Adams sent diplomats to France to stop French attacks on American shipping, but French agents (called X, Y, and Z in reports) demanded bribes before talks could begin. Americans were outraged, and an undeclared naval war, the Quasi-War, followed. Adams eventually negotiated peace (the Convention of 1800), which also ended the 1778 alliance with France.",
      significance:
        "Briefly made the Federalists popular, but Adams's choice of peace over full war split his own party and helped cost him reelection in 1800.",
    },
    {
      year: "1798",
      title: "Alien and Sedition Acts & the Virginia and Kentucky Resolutions",
      wiki: "Alien and Sedition Acts",
      imageWiki: "John Adams",
      era: "republic",
      themes: ["PCE", "MIG"],
      key: true,
      summary:
        "During the war scare with France, the Federalist Congress lengthened the residency requirement for citizenship, allowed the president to deport dangerous foreigners, and made it a crime to publish 'false, scandalous, and malicious' criticism of the government. Jefferson and Madison secretly wrote the Virginia and Kentucky Resolutions, arguing that states could judge federal laws unconstitutional.",
      significance:
        "The acts targeted immigrants (who tended to vote Democratic-Republican) and Republican newspaper editors, raising early questions about free speech. The resolutions introduced the states' rights and nullification ideas later used by South Carolina in 1832 and by secessionists. Backlash helped Jefferson win in 1800.",
    },
  ],
};
