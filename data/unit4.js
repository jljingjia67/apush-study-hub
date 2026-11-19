// Unit 4 — Period 4: 1800–1848
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[4] = {
  number: 4,
  title: "1800–1848",
  name: "The Early Republic, the Market Revolution & Jacksonian Democracy",
  examWeight: "10–17%",
  overview:
    "The new republic tested what democracy would mean. Jefferson's 'Revolution of 1800' showed power could change hands peacefully. A burst of nationalism after the War of 1812 gave way to fierce sectional fights over tariffs, banks, and slavery's expansion. The Market Revolution tied regions together economically while pushing them apart socially: the North industrialized, the South doubled down on cotton and slavery, and the West filled with settlers at the expense of Native nations. Voting expanded to nearly all white men, a Second Party System (Democrats vs. Whigs) emerged, and the Second Great Awakening launched reform movements—abolition, women's rights, temperance, education—that challenged Americans to live up to their founding ideals.",
  bigIdeas: [
    "Democracy expands for white men (property requirements dropped) while being restricted for free Black people, women, and Native Americans.",
    "The Market Revolution (transportation, factories, commercial farming) transforms how Americans work and live.",
    "Sectional tension grows over tariffs, internal improvements, the national bank, and especially slavery in the West.",
    "The Second Great Awakening fuels reform movements aimed at perfecting society.",
    "The U.S. asserts itself in the Western Hemisphere (Monroe Doctrine) and pushes Native nations west.",
  ],
  eras: [
    { id: "jefferson", label: "Jeffersonian Republic", range: "1800–1815" },
    { id: "nationalism", label: "Nationalism & Its Limits", range: "1815–1824" },
    { id: "market", label: "The Market Revolution", range: "1807–1848" },
    { id: "jackson", label: "Age of Jackson", range: "1824–1840" },
    { id: "reform", label: "Reform & Culture", range: "1800–1848" },
  ],
  events: [
    {
      year: "1800",
      title: "Election of 1800 — the \"Revolution of 1800\"",
      wiki: "1800 United States presidential election",
      era: "jefferson",
      themes: ["PCE"],
      key: true,
      summary:
        "Thomas Jefferson (Democratic-Republican) defeated John Adams (Federalist). A tie in the Electoral College between Jefferson and his running mate Aaron Burr threw the election to the House, which chose Jefferson after 36 ballots.",
      significance:
        "First peaceful transfer of power between opposing parties in U.S. history. Led to the 12th Amendment (1804), which made electors cast separate votes for president and vice president.",
    },
    {
      year: "1803",
      title: "Marbury v. Madison",
      wiki: "Marbury v. Madison",
      imageWiki: "John Marshall",
      era: "jefferson",
      themes: ["PCE"],
      key: true,
      summary:
        "Chief Justice John Marshall ruled that part of the Judiciary Act of 1789 was unconstitutional. Marbury didn't get his commission, but the Court gained something much bigger.",
      significance:
        "Established judicial review: the Supreme Court's power to strike down laws that conflict with the Constitution. Made the judiciary a co-equal branch.",
    },
    {
      year: "1803",
      title: "Louisiana Purchase",
      wiki: "Louisiana Purchase",
      era: "jefferson",
      themes: ["GEO", "PCE", "WOR"],
      key: true,
      summary:
        "Jefferson bought about 828,000 square miles from Napoleon's France for $15 million, roughly doubling the size of the U.S. and securing control of the Mississippi River and New Orleans.",
      significance:
        "Jefferson, a strict constructionist, had to stretch his own view of the Constitution (no clause explicitly allowed buying land), showing pragmatism over ideology. Opened the West to settlement and later raised the question of whether new territories would allow slavery.",
    },
    {
      year: "1804–1806",
      title: "Lewis and Clark Expedition",
      wiki: "Lewis and Clark Expedition",
      era: "jefferson",
      themes: ["GEO", "MIG"],
      summary:
        "Meriwether Lewis and William Clark, guided in part by the Shoshone woman Sacagawea, explored the Louisiana Territory and the Pacific Northwest.",
      significance:
        "Mapped the West, documented its resources and peoples, and strengthened U.S. claims to the Oregon Country.",
    },
    {
      year: "1807",
      title: "Embargo Act",
      wiki: "Embargo Act of 1807",
      imageWiki: "Thomas Jefferson",
      era: "jefferson",
      themes: ["WOR", "WXT"],
      summary:
        "Responding to British and French seizures of American ships and British impressment of sailors (e.g., the Chesapeake affair), Jefferson banned all U.S. exports to foreign countries.",
      significance:
        "Devastated American trade, especially in Federalist New England, while barely hurting Britain or France. Repealed in 1809 and replaced by the Non-Intercourse Act. Ironically encouraged domestic manufacturing.",
    },
    {
      year: "1812–1815",
      title: "War of 1812",
      wiki: "War of 1812",
      era: "jefferson",
      themes: ["WOR", "NAT"],
      key: true,
      summary:
        "Pushed by 'War Hawks' like Henry Clay and John C. Calhoun, Madison asked Congress to declare war on Britain over impressment, trade restrictions, and British support for Native resistance (Tecumseh's confederacy). The British burned Washington, D.C. in 1814. The Treaty of Ghent (1814) restored pre-war borders, and Andrew Jackson won the Battle of New Orleans (1815) after the treaty was signed.",
      significance:
        "Ended in a stalemate but sparked a wave of nationalism, destroyed Native resistance in the Old Northwest, made Jackson a hero, and helped kill the Federalist Party. Cut off British imports, boosting American manufacturing.",
    },
    {
      year: "1814–1815",
      title: "Hartford Convention",
      wiki: "Hartford Convention",
      era: "jefferson",
      themes: ["PCE"],
      summary:
        "New England Federalists, angry about the war's damage to trade, met to propose constitutional amendments limiting Southern power; some even discussed secession.",
      significance:
        "News of the Treaty of Ghent and New Orleans arrived right after, making Federalists look disloyal. The party collapsed nationally soon after. An early example of states' rights/secession talk—coming from the North.",
    },
    {
      year: "1816–1824",
      title: "Era of Good Feelings",
      wiki: "Era of Good Feelings",
      era: "nationalism",
      themes: ["PCE", "NAT"],
      summary:
        "With the Federalists gone, James Monroe governed with essentially one-party rule. The label describes the political calm and national pride after the war.",
      significance:
        "The calm was misleading: sectional disputes (tariffs, the bank, slavery) were building beneath the surface and would erupt with the Panic of 1819 and Missouri Crisis.",
    },
    {
      year: "1816",
      title: "Henry Clay's American System",
      wiki: "American System (economic plan)",
      imageWiki: "Henry Clay",
      era: "nationalism",
      themes: ["WXT", "PCE"],
      key: true,
      summary:
        "Clay's economic plan had three parts: (1) a protective tariff (Tariff of 1816) to shield American industry, (2) a Second Bank of the United States (chartered 1816) for stable currency and credit, and (3) federally funded internal improvements (roads and canals).",
      significance:
        "Aimed to knit the regions into one national market. The North liked tariffs, the West wanted roads, but the South increasingly resented tariffs that raised the cost of manufactured goods. Became the foundation of the later Whig Party.",
    },
    {
      year: "1819",
      title: "McCulloch v. Maryland",
      wiki: "McCulloch v. Maryland",
      imageWiki: "Second Bank of the United States",
      era: "nationalism",
      themes: ["PCE"],
      key: true,
      summary:
        "Maryland tried to tax the Second Bank of the U.S. Marshall's Court ruled the bank constitutional under the 'necessary and proper' (elastic) clause and declared that 'the power to tax involves the power to destroy,' so states couldn't tax federal institutions.",
      significance:
        "Strengthened federal power over the states and endorsed a loose interpretation of the Constitution (implied powers).",
    },
    {
      year: "1819",
      title: "Panic of 1819",
      wiki: "Panic of 1819",
      imageWiki: "James Monroe",
      era: "nationalism",
      themes: ["WXT"],
      summary:
        "The first major U.S. financial crisis. Land speculation and overextended credit collapsed when the Second Bank tightened lending; banks failed and farmers lost land.",
      significance:
        "Made many ordinary Americans, especially in the West, distrust the national bank—resentment Jackson later tapped into.",
    },
    {
      year: "1819",
      title: "Adams-Onís Treaty",
      wiki: "Adams–Onís Treaty",
      era: "nationalism",
      themes: ["WOR", "GEO"],
      summary:
        "Secretary of State John Quincy Adams negotiated with Spain: Spain ceded Florida to the U.S. and set the western border of the Louisiana Purchase, with Spain giving up claims to Oregon.",
      significance:
        "Expanded U.S. territory diplomatically and pushed the nation's claim to the Pacific.",
    },
    {
      year: "1820",
      title: "Missouri Compromise",
      wiki: "Missouri Compromise",
      imageWiki: "Henry Clay",
      era: "nationalism",
      themes: ["PCE", "GEO", "SOC"],
      key: true,
      summary:
        "Missouri's application to join as a slave state threatened the balance of 11 free and 11 slave states. Henry Clay's compromise admitted Missouri as a slave state and Maine as a free state, and banned slavery in the rest of the Louisiana Territory north of 36°30′.",
      significance:
        "Kept the peace for 30 years but revealed how explosive slavery's expansion was. Jefferson called it 'a fire bell in the night.' Repealed by the Kansas-Nebraska Act (1854).",
    },
    {
      year: "1823",
      title: "Monroe Doctrine",
      wiki: "Monroe Doctrine",
      era: "nationalism",
      themes: ["WOR"],
      key: true,
      summary:
        "Written mostly by John Quincy Adams, Monroe announced that the Western Hemisphere was closed to new European colonization and that the U.S. would stay out of European affairs.",
      significance:
        "Asserted U.S. independence in foreign policy and a sphere of influence over Latin America. Weak at first (relied on the British navy to enforce it), it became a cornerstone of U.S. foreign policy (later expanded by the Roosevelt Corollary).",
    },
    {
      year: "1824",
      title: "Gibbons v. Ogden",
      wiki: "Gibbons v. Ogden",
      imageWiki: "John Marshall",
      era: "nationalism",
      themes: ["PCE", "WXT"],
      summary:
        "The Marshall Court ruled that only Congress can regulate interstate commerce, striking down a New York steamboat monopoly.",
      significance:
        "Expanded federal power and opened up competition, encouraging the growth of a national market during the Market Revolution.",
    },
    {
      year: "1807",
      title: "Fulton's Steamboat (Clermont)",
      wiki: "North River Steamboat",
      era: "market",
      themes: ["WXT"],
      summary:
        "Robert Fulton's steamboat proved that boats could travel upriver efficiently against the current.",
      significance:
        "Revolutionized river transport on the Mississippi and Ohio, linking Western farms to markets like New Orleans.",
    },
    {
      year: "1811–1830s",
      title: "National Road",
      wiki: "National Road",
      era: "market",
      themes: ["WXT", "MIG"],
      summary:
        "The first major federally funded highway, running from Cumberland, Maryland, west toward Ohio, Indiana, and Illinois.",
      significance:
        "An example of internal improvements; it carried settlers west and goods east.",
    },
    {
      year: "1793 → 1810s",
      title: "Cotton Gin & Interchangeable Parts",
      wiki: "Cotton gin",
      era: "market",
      themes: ["WXT", "SOC"],
      key: true,
      summary:
        "Eli Whitney's cotton gin (1793) made separating seeds from short-staple cotton fast and cheap. His idea of interchangeable parts helped make mass production possible.",
      significance:
        "Cotton became 'King' and the South's main export, spreading slavery into the Deep South (the domestic slave trade forced about 1 million enslaved people westward). Interchangeable parts fueled Northern industrialization. The two regions grew economically linked but socially opposite.",
    },
    {
      year: "1820s–1840s",
      title: "Lowell Mills & the Factory System",
      wiki: "Lowell mill girls",
      era: "market",
      themes: ["WXT", "SOC"],
      summary:
        "Textile factories in Lowell, Massachusetts, hired young unmarried New England farm women ('Lowell girls') who lived in supervised boardinghouses. Later, Irish immigrants replaced them as wages fell.",
      significance:
        "Shifted production from homes to factories and created wage labor. Workers organized early strikes; Commonwealth v. Hunt (1842) ruled labor unions legal. Helped create the 'cult of domesticity' as middle-class work and home separated.",
    },
    {
      year: "1825",
      title: "Erie Canal Completed",
      wiki: "Erie Canal",
      era: "market",
      themes: ["WXT", "GEO"],
      key: true,
      summary:
        "A 363-mile canal connecting the Hudson River to Lake Erie, funded by New York State. It cut shipping costs by roughly 90%.",
      significance:
        "Made New York City the nation's leading port and tied the Northwest (Midwest) economically to the Northeast rather than the South—a link that mattered in the Civil War. Sparked a canal-building boom.",
    },
    {
      year: "1830s–1840s",
      title: "Railroads, Telegraph & Farm Machines",
      wiki: "Electrical telegraph",
      era: "market",
      themes: ["WXT"],
      summary:
        "Railroads spread rapidly, Samuel Morse's telegraph (1844) sent messages instantly, John Deere's steel plow (1837) broke tough prairie soil, and Cyrus McCormick's mechanical reaper (1831) harvested grain faster.",
      significance:
        "Turned Western farms into commercial operations selling to distant markets, deepening the North–West economic partnership.",
    },
    {
      year: "1840s",
      title: "Irish & German Immigration and Nativism",
      wiki: "Great Famine (Ireland)",
      era: "market",
      themes: ["MIG", "SOC"],
      summary:
        "Millions of immigrants arrived, especially Irish fleeing the Potato Famine (1845–1849) and Germans fleeing political turmoil. Many Irish worked in factories and on canals; many Germans farmed in the Midwest.",
      significance:
        "Sparked nativism (anti-immigrant, anti-Catholic hostility), leading to the Know-Nothing Party in the 1850s. Immigrants mostly settled in the North, growing its population and industrial workforce.",
    },
    {
      year: "1824",
      title: "Election of 1824 — the \"Corrupt Bargain\"",
      wiki: "1824 United States presidential election",
      imageWiki: "John Quincy Adams",
      era: "jackson",
      themes: ["PCE"],
      key: true,
      summary:
        "Andrew Jackson won the most popular and electoral votes but not a majority, so the House decided. Henry Clay, Speaker of the House, backed John Quincy Adams, who then made Clay Secretary of State. Jackson's supporters called it a 'corrupt bargain.'",
      significance:
        "Ended the one-party Era of Good Feelings and split Democratic-Republicans; Jackson's followers organized the Democratic Party for 1828.",
    },
    {
      year: "1828",
      title: "Tariff of Abominations",
      wiki: "Tariff of 1828",
      imageWiki: "John C. Calhoun",
      era: "jackson",
      themes: ["PCE", "WXT"],
      summary:
        "A very high protective tariff that helped Northern manufacturers but hurt the South, which exported cotton and imported manufactured goods. Vice President John C. Calhoun anonymously wrote the South Carolina Exposition and Protest, arguing states could nullify unconstitutional federal laws.",
      significance:
        "Set the stage for the Nullification Crisis and the theory of states' rights that Southern leaders later used to justify secession.",
    },
    {
      year: "1828",
      title: "Election of Andrew Jackson",
      wiki: "Andrew Jackson",
      era: "jackson",
      themes: ["PCE", "NAT"],
      key: true,
      summary:
        "Jackson, the 'common man's' candidate from Tennessee, defeated John Quincy Adams. Most states had dropped property requirements, so turnout among white men soared. Jackson used the spoils system to reward supporters with government jobs.",
      significance:
        "Symbolized the rise of mass democracy for white men and the beginning of the Second Party System. Critics later called him 'King Andrew I' for his expansive use of presidential power (record number of vetoes).",
    },
    {
      year: "1830",
      title: "Indian Removal Act",
      wiki: "Indian Removal Act",
      imageWiki: "Trail of Tears",
      era: "jackson",
      themes: ["MIG", "PCE", "GEO"],
      key: true,
      summary:
        "Jackson signed a law funding the forced relocation of Native nations in the Southeast—the Cherokee, Creek, Choctaw, Chickasaw, and Seminole—to 'Indian Territory' west of the Mississippi (present-day Oklahoma).",
      significance:
        "Opened millions of acres to white settlement and cotton agriculture. Showed that Jacksonian democracy excluded Native Americans.",
    },
    {
      year: "1831–1832",
      title: "Cherokee Nation v. Georgia & Worcester v. Georgia",
      wiki: "Worcester v. Georgia",
      imageWiki: "Cherokee Nation (1794–1907)",
      era: "jackson",
      themes: ["PCE", "MIG"],
      summary:
        "The Cherokee, who had adopted a written constitution and alphabet, sued Georgia. In Worcester v. Georgia (1832), Marshall ruled that the Cherokee were a sovereign nation and Georgia's laws had no force on their land.",
      significance:
        "Jackson refused to enforce the ruling (supposedly saying 'John Marshall has made his decision; now let him enforce it'), showing the limits of judicial power when the executive won't act.",
    },
    {
      year: "1832",
      title: "Nullification Crisis",
      wiki: "Nullification crisis",
      era: "jackson",
      themes: ["PCE"],
      key: true,
      summary:
        "South Carolina declared the tariffs of 1828 and 1832 null and void within the state and threatened secession. Jackson got the Force Bill passed, authorizing military force, while Clay brokered the Compromise Tariff of 1833 to lower rates gradually.",
      significance:
        "Jackson defended the Union over states' rights, but the crisis proved a state could threaten secession and win concessions. Previewed the arguments of 1860–61.",
    },
    {
      year: "1832–1836",
      title: "The Bank War",
      wiki: "Bank War",
      era: "jackson",
      themes: ["PCE", "WXT"],
      key: true,
      summary:
        "Clay and Daniel Webster pushed an early recharter of the Second Bank of the U.S. to make it a campaign issue. Jackson vetoed it as a tool of the rich elite, won reelection in 1832, and then moved federal money into state 'pet banks.'",
      significance:
        "Killed the national bank. State banks printed paper money freely, fueling speculation. Opposition to 'King Andrew' unified his opponents into the Whig Party.",
    },
    {
      year: "1834",
      title: "Rise of the Whig Party (Second Party System)",
      wiki: "Whig Party (United States)",
      era: "jackson",
      themes: ["PCE"],
      summary:
        "Clay, Webster, and others formed the Whigs to oppose Jackson. Whigs supported the American System, moral reform, and a strong Congress; Democrats favored limited federal government, states' rights, and the 'common man.'",
      significance:
        "Created the Second Party System: national, competitive parties with conventions, campaigns, and high turnout. The Whigs won with William Henry Harrison's 'log cabin and hard cider' campaign in 1840.",
    },
    {
      year: "1836–1837",
      title: "Specie Circular & Panic of 1837",
      wiki: "Panic of 1837",
      era: "jackson",
      themes: ["WXT"],
      summary:
        "To stop speculation, Jackson's Specie Circular required that public land be bought with gold or silver. Banks ran short of specie, and the economy crashed in 1837 under Martin Van Buren.",
      significance:
        "A severe depression that lasted into the 1840s, hurting Van Buren ('Martin Van Ruin') and helping the Whigs win in 1840.",
    },
    {
      year: "1838–1839",
      title: "Trail of Tears",
      wiki: "Trail of Tears",
      era: "jackson",
      themes: ["MIG", "SOC"],
      key: true,
      summary:
        "Under Van Buren, the U.S. Army forced about 16,000 Cherokee from Georgia to Indian Territory. Roughly 4,000 died from disease, exposure, and starvation.",
      significance:
        "The best-known example of Indian Removal and a lasting symbol of the human cost of U.S. expansion.",
    },
    {
      year: "1800–1840s",
      title: "Second Great Awakening",
      wiki: "Second Great Awakening",
      era: "reform",
      themes: ["ARC", "SOC"],
      key: true,
      summary:
        "A wave of Protestant revivals led by preachers like Charles Grandison Finney. Camp meetings stressed that individuals could choose salvation and should work to perfect themselves and society. Upstate New York was so active it was called the 'Burned-Over District.' New faiths emerged, including the Mormons (Joseph Smith, 1830).",
      significance:
        "The religious engine behind nearly every reform movement of the era: abolition, temperance, women's rights, prison and asylum reform, and education.",
    },
    {
      year: "1820s–1840s",
      title: "Temperance, Education & Asylum Reform",
      wiki: "Dorothea Dix",
      era: "reform",
      themes: ["SOC"],
      summary:
        "The American Temperance Society (1826) campaigned against alcohol. Horace Mann pushed for free, tax-supported public schools in Massachusetts. Dorothea Dix lobbied for humane treatment of the mentally ill and prison reform.",
      significance:
        "Reformers believed institutions could fix social problems; many reforms were led by middle-class women, giving them a public role.",
    },
    {
      year: "1831",
      title: "The Liberator & Nat Turner's Rebellion",
      wiki: "The Liberator (newspaper)",
      era: "reform",
      themes: ["SOC", "PCE"],
      key: true,
      summary:
        "William Lloyd Garrison began publishing The Liberator, demanding immediate, uncompensated emancipation. The same year, Nat Turner led a slave revolt in Virginia that killed about 60 white people before it was crushed.",
      significance:
        "Abolitionism became more radical, and the South responded with harsher slave codes, censorship of abolitionist mail, and a 'positive good' defense of slavery (Calhoun). The House adopted a 'gag rule' (1836–1844) to block anti-slavery petitions.",
    },
    {
      year: "1830s–1840s",
      title: "Abolitionist Voices: Douglass & the Grimkés",
      wiki: "Frederick Douglass",
      era: "reform",
      themes: ["SOC", "NAT"],
      summary:
        "Frederick Douglass escaped slavery and published his Narrative (1845); David Walker's Appeal (1829) called for resistance; the Grimké sisters spoke against slavery from experience in a slaveholding family. The Underground Railroad helped people escape north.",
      significance:
        "Abolition was a minority movement even in the North, but it kept slavery at the center of national debate. Women abolitionists' experience with exclusion led directly to the women's rights movement.",
    },
    {
      year: "1830s–1840s",
      title: "Transcendentalism, Utopias & Hudson River School",
      wiki: "Hudson River School",
      era: "reform",
      themes: ["ARC"],
      summary:
        "Ralph Waldo Emerson and Henry David Thoreau (Civil Disobedience, 1849) emphasized individualism, nature, and inner truth. Utopian communities (Brook Farm, Oneida, New Harmony, the Shakers) tried to build ideal societies. Hudson River School painters celebrated the American landscape.",
      significance:
        "Shows a distinctly American culture forming, separate from Europe, and the reform-minded belief that society could be perfected.",
    },
    {
      year: "1848",
      title: "Seneca Falls Convention",
      wiki: "Seneca Falls Convention",
      era: "reform",
      themes: ["SOC", "NAT"],
      key: true,
      summary:
        "Elizabeth Cady Stanton and Lucretia Mott organized the first women's rights convention in Seneca Falls, New York. The Declaration of Sentiments, modeled on the Declaration of Independence, declared that 'all men and women are created equal' and demanded voting rights.",
      significance:
        "Launched the organized women's rights movement. It challenged the 'cult of domesticity' (separate spheres) that confined middle-class women to the home.",
    },
  ],
};
