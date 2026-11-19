// Unit 5 — Period 5: 1844–1877
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[5] = {
  number: 5,
  title: "1844–1877",
  name: "Manifest Destiny, the Sectional Crisis, Civil War & Reconstruction",
  examWeight: "10–17%",
  overview:
    "In just over three decades the United States grew to the Pacific, tore itself apart, and tried to rebuild on new terms. The belief in Manifest Destiny drove the annexation of Texas, the Oregon settlement, and a war with Mexico that added vast new lands. But every new acre reopened the same question: would slavery be allowed to spread? Compromises in 1850 and 1854 failed, violence broke out in Kansas and in the Senate itself, the Dred Scott decision closed off legal solutions, and the old party system collapsed. Lincoln's election in 1860 triggered secession and a Civil War that ended slavery, preserved the Union, and greatly strengthened the federal government. Reconstruction then attempted something radical: citizenship and voting rights for formerly enslaved people, written into the 13th, 14th, and 15th Amendments. Northern commitment faded in the face of Southern violence, economic depression, and scandal, and the Compromise of 1877 ended Reconstruction, leaving those constitutional promises largely unenforced until the civil rights movement.",
  bigIdeas: [
    "Manifest Destiny and the Mexican-American War expand the nation to the Pacific but make the question of slavery in the territories impossible to avoid.",
    "Repeated compromises (1850, popular sovereignty, Kansas-Nebraska) fail; the Second Party System collapses and a sectional Republican Party rises.",
    "Lincoln's election leads to secession; the Union wins the Civil War thanks to its industrial, population, and transportation advantages and to emancipation turning the war into a fight against slavery.",
    "The war greatly expands federal power: emancipation, a national banking system, the draft, income tax, and laws promoting western settlement and railroads.",
    "Reconstruction amendments redefine citizenship and equal protection, but Southern resistance, violence, and fading Northern will leave them largely unenforced after 1877.",
  ],
  eras: [
    { id: "expansion", label: "Manifest Destiny & War with Mexico", range: "1844–1848" },
    { id: "crisis", label: "The Sectional Crisis", range: "1848–1861" },
    { id: "war", label: "The Civil War", range: "1861–1865" },
    { id: "recon", label: "Reconstruction", range: "1863–1877" },
  ],
  events: [
    {
      year: "1845",
      title: "Manifest Destiny",
      wiki: "Manifest destiny",
      era: "expansion",
      themes: ["NAT", "GEO", "MIG"],
      key: true,
      summary:
        "Journalist John L. O'Sullivan coined the phrase 'manifest destiny' to describe the belief that God intended Americans to spread democracy and their way of life across the whole continent. Settlers poured west on the Oregon and California Trails seeking land and opportunity.",
      significance:
        "Provided the ideological justification for the annexation of Texas, the Oregon settlement, and the Mexican-American War. It carried assumptions of white Protestant superiority over Native Americans and Mexicans, and every new territory raised the slavery question.",
    },
    {
      year: "1844–1845",
      title: "Election of Polk & Annexation of Texas",
      wiki: "Texas annexation",
      imageWiki: "James K. Polk",
      era: "expansion",
      themes: ["PCE", "GEO", "WOR"],
      summary:
        "Texas had won independence from Mexico in 1836 but was kept out of the Union for years because adding a huge slave state was so controversial. Expansionist Democrat James K. Polk won the 1844 election, and before he took office Congress annexed Texas by joint resolution in 1845.",
      significance:
        "Mexico had never recognized Texas independence and disputed its southern border, so annexation set up the Mexican-American War. Showed how expansion and slavery were tied together.",
    },
    {
      year: "1846",
      title: "Oregon Treaty",
      wiki: "Oregon Treaty",
      era: "expansion",
      themes: ["WOR", "GEO"],
      summary:
        "The U.S. and Britain had jointly occupied the Oregon Country. Despite the campaign slogan 'Fifty-four forty or fight!', Polk compromised and the two nations split the territory at the 49th parallel.",
      significance:
        "Gave the U.S. a Pacific Northwest foothold peacefully. Polk compromised with Britain while going to war with Mexico, which some Northerners saw as favoring Southern (slave-territory) expansion.",
    },
    {
      year: "1846–1848",
      title: "Mexican-American War",
      wiki: "Mexican–American War",
      era: "expansion",
      themes: ["WOR", "GEO", "PCE"],
      key: true,
      summary:
        "Polk sent troops under Zachary Taylor into the land between the Nueces River and the Rio Grande that both nations claimed. After a clash there, Polk said Mexico had 'shed American blood upon American soil,' and Congress declared war. U.S. forces won in northern Mexico and California, and Winfield Scott captured Mexico City in 1847.",
      significance:
        "Critics, including Whigs like Abraham Lincoln (his 'spot resolutions') and Henry David Thoreau, called it an unjust war to spread slavery. The war produced huge territorial gains but immediately reignited the fight over slavery's expansion. Many future Civil War generals gained experience here.",
    },
    {
      year: "1846",
      title: "Wilmot Proviso",
      wiki: "Wilmot Proviso",
      era: "expansion",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Pennsylvania Congressman David Wilmot proposed banning slavery in any territory gained from Mexico. It passed the House several times, where the North had more seats, but failed in the Senate.",
      significance:
        "Even though it never became law, it split Congress along sectional lines rather than party lines. It marked the start of the sectional crisis and inspired the free-soil idea that the West should be reserved for free white labor.",
    },
    {
      year: "1848",
      title: "Treaty of Guadalupe Hidalgo",
      wiki: "Treaty of Guadalupe Hidalgo",
      era: "expansion",
      themes: ["WOR", "GEO", "MIG"],
      summary:
        "Ended the war. Mexico gave up roughly half its territory (the Mexican Cession, including California and much of the present-day Southwest) and accepted the Rio Grande as the Texas border, while the U.S. paid $15 million.",
      significance:
        "Mexicans living in the ceded lands were promised citizenship and property rights, but many lost their land in the years that followed. The new territory forced Congress to decide whether slavery would spread west, leading directly to the Compromise of 1850.",
    },
    {
      year: "1848–1850s",
      title: "California Gold Rush",
      wiki: "California gold rush",
      era: "expansion",
      themes: ["MIG", "WXT", "GEO"],
      summary:
        "Gold was discovered at Sutter's Mill in 1848, and in 1849 tens of thousands of 'forty-niners' rushed to California from the eastern U.S., Latin America, Europe, and China. California's population grew so fast that it applied to join the Union as a free state.",
      significance:
        "Triggered the crisis that led to the Compromise of 1850. Chinese immigrants faced discriminatory taxes and violence, an early sign of later anti-Asian policy. California's Native population was devastated by disease, displacement, and violent attacks.",
    },
    {
      year: "1846–1847",
      title: "Mormon Migration to Utah",
      wiki: "Mormon pioneers",
      era: "expansion",
      themes: ["MIG", "ARC"],
      summary:
        "After facing violent persecution in the Midwest, including the murder of founder Joseph Smith in 1844, members of the Church of Jesus Christ of Latter-day Saints followed Brigham Young west to the Great Salt Lake valley.",
      significance:
        "An example of westward migration driven by the search for religious freedom. Utah became a territory under the Compromise of 1850 and faced long conflict with the federal government, especially over polygamy.",
    },
    {
      year: "1848",
      title: "Free-Soil Party & Popular Sovereignty",
      wiki: "Free Soil Party",
      era: "crisis",
      themes: ["PCE"],
      summary:
        "The Free-Soil Party, with former president Martin Van Buren as its candidate, opposed the spread of slavery into the territories. Democrat Lewis Cass promoted popular sovereignty, letting settlers in each territory vote on slavery. Whig war hero Zachary Taylor won the election.",
      significance:
        "Free-Soilers mostly wanted to protect opportunities for white farmers and workers rather than end slavery where it existed, a position later adopted by the Republicans. Popular sovereignty seemed like a democratic compromise but proved disastrous in Kansas.",
    },
    {
      year: "1850",
      title: "Compromise of 1850",
      wiki: "Compromise of 1850",
      era: "crisis",
      themes: ["PCE", "GEO", "SOC"],
      key: true,
      summary:
        "Henry Clay proposed a package to resolve the crisis over California: California joined as a free state; the Utah and New Mexico territories would decide slavery by popular sovereignty; the slave trade (but not slavery) was banned in Washington, D.C.; and a much tougher Fugitive Slave Act was passed. Stephen Douglas got it through Congress as separate bills after President Taylor died and Millard Fillmore signed them.",
      significance:
        "Delayed civil war by about a decade, but it satisfied no one. It was the last major compromise of the old guard (Clay, Webster, and Calhoun all died soon after), and the Fugitive Slave Act angered many Northerners.",
    },
    {
      year: "1850",
      title: "Fugitive Slave Act",
      wiki: "Fugitive Slave Act of 1850",
      imageWiki: "Anthony Burns",
      era: "crisis",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Required Northern citizens and officials to help capture people who had escaped slavery and denied accused fugitives a jury trial or the right to testify. Federal commissioners were paid more for ruling that a person was a fugitive than for setting them free.",
      significance:
        "Brought slavery directly into Northern communities and turned many moderate Northerners against the South. Some Northern states passed personal liberty laws to resist it, and the Underground Railroad (including Harriet Tubman's trips south) grew more active. Ironically, Southerners who demanded states' rights were here demanding federal power over Northern states.",
    },
    {
      year: "1852",
      title: "Uncle Tom's Cabin",
      wiki: "Uncle Tom's Cabin",
      era: "crisis",
      themes: ["ARC", "SOC"],
      key: true,
      summary:
        "Harriet Beecher Stowe's novel portrayed the cruelty of slavery, especially the breaking up of families, through characters like Uncle Tom and Eliza. It became one of the best-selling books of the century.",
      significance:
        "Turned the abstract debate over slavery into a moral and emotional issue for millions of Northern readers, while Southerners denounced it as lies. A powerful example of culture shaping politics.",
    },
    {
      year: "1853–1854",
      title: "Gadsden Purchase & Ostend Manifesto",
      wiki: "Gadsden Purchase",
      imageWiki: "James Gadsden",
      era: "crisis",
      themes: ["WOR", "GEO"],
      summary:
        "The U.S. bought a strip of land from Mexico (now southern Arizona and New Mexico) to build a southern transcontinental railroad route. In the Ostend Manifesto (1854), American diplomats suggested buying Cuba from Spain or taking it by force if Spain refused.",
      significance:
        "Northerners saw both as part of a 'Slave Power' plot to expand slavery; the Ostend Manifesto was exposed and dropped. The railroad route question also helped motivate the Kansas-Nebraska Act.",
    },
    {
      year: "1854",
      title: "Kansas-Nebraska Act",
      wiki: "Kansas–Nebraska Act",
      imageWiki: "Stephen A. Douglas",
      era: "crisis",
      themes: ["PCE", "GEO"],
      key: true,
      summary:
        "Senator Stephen Douglas, hoping to organize the land for a northern transcontinental railroad, proposed creating the Kansas and Nebraska territories and letting settlers decide on slavery by popular sovereignty. Because both territories lay north of 36°30′, the law effectively repealed the Missouri Compromise.",
      significance:
        "One of the most important turning points before the war. It outraged Northerners, destroyed the Whig Party, split the Democrats, gave rise to the Republican Party, and led directly to Bleeding Kansas.",
    },
    {
      year: "1854",
      title: "Rise of the Republican Party",
      wiki: "History of the Republican Party (United States)",
      imageWiki: "John C. Frémont",
      era: "crisis",
      themes: ["PCE"],
      key: true,
      summary:
        "Anti-Kansas-Nebraska Whigs, Free-Soilers, and Northern Democrats formed the Republican Party, united by opposition to slavery's expansion into the territories. Their slogan was 'free soil, free labor, free men.' Their first presidential candidate, John C. Frémont, lost in 1856 but carried most of the North.",
      significance:
        "A purely sectional party with almost no Southern support. The collapse of the Second Party System (Whigs vs. Democrats) removed one of the last national institutions holding the Union together.",
    },
    {
      year: "1850s",
      title: "Know-Nothing (American) Party & Nativism",
      wiki: "Know Nothing",
      imageWiki: "Millard Fillmore",
      era: "crisis",
      themes: ["PCE", "MIG", "SOC"],
      summary:
        "Rising Irish and German immigration, much of it Catholic, sparked a nativist movement. The secretive Know-Nothings (officially the American Party) wanted to limit immigrant voting and officeholding, and won many local and state races in the mid-1850s. Ex-president Millard Fillmore ran as their candidate in 1856.",
      significance:
        "Shows that slavery wasn't the only issue reshaping politics in the 1850s. The party faded as the slavery question took over, and many of its voters moved into the Republican Party. Immigration also grew the North's population and workforce, widening its advantage over the South.",
    },
    {
      year: "1854–1859",
      title: "Bleeding Kansas",
      wiki: "Bleeding Kansas",
      era: "crisis",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Proslavery and antislavery settlers rushed into Kansas to win the popular sovereignty vote. Proslavery 'Border Ruffians' from Missouri voted illegally, creating rival governments. Violence followed: proslavery forces sacked the free-soil town of Lawrence, and abolitionist John Brown's men murdered five proslavery settlers at Pottawatomie Creek (1856). President Buchanan backed the proslavery Lecompton Constitution, but Congress refused to admit Kansas under it.",
      significance:
        "Proved that popular sovereignty could not peacefully settle the slavery question. Kansas became a preview of the Civil War and further split the Democrats when Douglas opposed Lecompton.",
    },
    {
      year: "1856",
      title: "Caning of Charles Sumner",
      wiki: "Caning of Charles Sumner",
      era: "crisis",
      themes: ["PCE"],
      summary:
        "After Massachusetts Senator Charles Sumner gave a fierce antislavery speech ('The Crime Against Kansas') that insulted a South Carolina senator, Congressman Preston Brooks beat him unconscious with a cane on the Senate floor.",
      significance:
        "Northerners saw it as proof of Southern brutality; many Southerners celebrated Brooks as a hero. Showed that violence had reached the halls of Congress and that the sections could no longer debate calmly.",
    },
    {
      year: "1857",
      title: "Dred Scott v. Sandford",
      wiki: "Dred Scott v. Sandford",
      imageWiki: "Dred Scott",
      era: "crisis",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Dred Scott, an enslaved man, sued for freedom because he had lived for years in a free state and a free territory. Chief Justice Roger Taney ruled that Black Americans were not citizens and could not sue in federal court, that enslaved people were property protected by the Fifth Amendment, and that Congress could not ban slavery in the territories, making the Missouri Compromise unconstitutional.",
      significance:
        "Instead of settling the issue, it inflamed it. The ruling undermined both the Republican platform (no slavery in territories) and Douglas's popular sovereignty. It was later overturned by the 13th and 14th Amendments.",
    },
    {
      year: "1858",
      title: "Lincoln-Douglas Debates",
      wiki: "Lincoln–Douglas debates",
      era: "crisis",
      themes: ["PCE"],
      summary:
        "Abraham Lincoln challenged Stephen Douglas for an Illinois Senate seat in a series of debates. Lincoln, who had declared that 'a house divided against itself cannot stand,' argued that slavery was morally wrong and must not spread. Douglas answered with the Freeport Doctrine: territories could keep slavery out simply by refusing to pass laws protecting it, despite Dred Scott.",
      significance:
        "Douglas won the Senate seat, but the Freeport Doctrine cost him Southern support. Lincoln became a national Republican figure, setting up his 1860 run.",
    },
    {
      year: "1859",
      title: "John Brown's Raid on Harpers Ferry",
      wiki: "John Brown's raid on Harpers Ferry",
      era: "crisis",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "John Brown led a small band, including Black and white men, in seizing the federal arsenal at Harpers Ferry, Virginia, hoping to arm enslaved people for a revolt. Troops under Robert E. Lee captured him, and he was convicted of treason and hanged.",
      significance:
        "Many Northerners treated Brown as a martyr, which convinced white Southerners that the North wanted to provoke slave uprisings. Deepened Southern fears right before the 1860 election.",
    },
    {
      year: "1860",
      title: "Election of 1860",
      wiki: "1860 United States presidential election",
      era: "crisis",
      themes: ["PCE"],
      key: true,
      summary:
        "The Democrats split: Northern Democrats nominated Stephen Douglas and Southern Democrats nominated John C. Breckinridge. John Bell ran for the Constitutional Union Party. Republican Abraham Lincoln, who promised to stop slavery's spread but not touch it where it existed, won with about 40% of the popular vote and almost entirely Northern electoral votes.",
      significance:
        "Lincoln's victory without a single Southern state showed the South it had lost its power in the national government, and it became the trigger for secession.",
    },
    {
      year: "1860–1861",
      title: "Secession & the Failed Crittenden Compromise",
      wiki: "Confederate States of America",
      imageWiki: "Jefferson Davis",
      era: "crisis",
      themes: ["PCE", "NAT"],
      summary:
        "South Carolina seceded in December 1860, and six more Deep South states followed by early 1861, forming the Confederate States of America with Jefferson Davis as president. The Crittenden Compromise, which would have extended the 36°30′ line to the Pacific, failed because Lincoln refused to allow slavery's expansion.",
      significance:
        "Secession documents openly named the protection of slavery as their main cause. Southerners claimed a right to secede based on states' rights and compact theory; Lincoln held that the Union was permanent and secession was illegal.",
    },
    {
      year: "1861",
      title: "Fort Sumter & the Start of the Civil War",
      wiki: "Battle of Fort Sumter",
      era: "war",
      themes: ["PCE", "NAT"],
      summary:
        "When Lincoln sent supplies to Fort Sumter in Charleston Harbor, Confederate forces fired on it in April 1861 and forced its surrender. Lincoln called for volunteers, and four more states (Virginia, North Carolina, Tennessee, and Arkansas) seceded. The slaveholding border states of Delaware, Maryland, Kentucky, and Missouri stayed in the Union.",
      significance:
        "Because the South fired first, Northerners rallied to save the Union. Keeping the border states was crucial; this is why Lincoln at first framed the war as preserving the Union rather than ending slavery.",
    },
    {
      year: "1861–1865",
      title: "Union vs. Confederate Strategies & Advantages",
      wiki: "Anaconda Plan",
      era: "war",
      themes: ["WXT", "GEO", "NAT"],
      summary:
        "The North had far more people, factories, railroads, and money, plus a navy. Its Anaconda Plan aimed to blockade Southern ports and seize the Mississippi River to split the Confederacy. The South had skilled generals like Robert E. Lee and only needed to defend its own land, but it lacked industry and was weakened by states' rights disputes. The Union's early defeat at the First Battle of Bull Run (1861) showed the war would be long.",
      significance:
        "Explains why the Union eventually won a war of attrition. A common essay topic: comparing the two sides' resources and leadership.",
    },
    {
      year: "1861–1865",
      title: "King Cotton Diplomacy Fails",
      wiki: "King Cotton",
      imageWiki: "Plantations in the American South",
      era: "war",
      themes: ["WOR", "WXT"],
      summary:
        "The Confederacy expected Britain and France to recognize it and break the blockade because their textile mills depended on Southern cotton. Instead, Britain found other cotton sources such as Egypt and India and stayed neutral.",
      significance:
        "Without foreign recognition or aid, the Confederacy could not offset the North's advantages. The Emancipation Proclamation made it even harder for antislavery Britain to support the South.",
    },
    {
      year: "1861–1865",
      title: "Wartime Civil Liberties & the Draft",
      wiki: "New York City draft riots",
      era: "war",
      themes: ["PCE", "SOC"],
      summary:
        "Lincoln suspended the writ of habeas corpus to jail suspected Confederate sympathizers, especially in Maryland, and some antiwar Democrats ('Copperheads') were arrested. Both sides used a draft. The Union draft let wealthier men hire a substitute or pay $300, leading to the deadly New York City Draft Riots (1863), where mostly Irish working-class rioters attacked Black residents.",
      significance:
        "Shows the tension between national security and civil liberties during war; Ex parte Milligan (1866) later ruled that civilians could not be tried by military courts where civilian courts were open. Many called it 'a rich man's war and a poor man's fight.'",
    },
    {
      year: "1862",
      title: "Union Economic Legislation",
      wiki: "Homestead Acts",
      era: "war",
      themes: ["WXT", "GEO", "PCE"],
      key: true,
      summary:
        "With Southern Democrats gone from Congress, Republicans passed their economic program: the Homestead Act (160 acres of western land free to settlers who farmed it for five years), the Pacific Railway Act (land and loans for a transcontinental railroad), and the Morrill Land-Grant Act (land to fund state colleges). Congress also raised tariffs, created an income tax, issued paper money ('greenbacks'), and set up a national banking system (1863).",
      significance:
        "Greatly expanded the federal government's role in the economy and set the stage for western settlement and industrial growth in the Gilded Age (Unit 6).",
    },
    {
      year: "1862",
      title: "Battle of Antietam",
      wiki: "Battle of Antietam",
      era: "war",
      themes: ["PCE", "WOR"],
      summary:
        "Union forces under George McClellan stopped Lee's invasion of Maryland in the bloodiest single day of the war. Lee retreated to Virginia, though McClellan failed to pursue him.",
      significance:
        "Not a decisive victory, but enough for Lincoln to issue the preliminary Emancipation Proclamation from a position of strength. It also discouraged Britain and France from recognizing the Confederacy.",
    },
    {
      year: "1863",
      title: "Emancipation Proclamation",
      wiki: "Emancipation Proclamation",
      era: "war",
      themes: ["PCE", "SOC", "NAT"],
      key: true,
      summary:
        "Taking effect January 1, 1863, Lincoln's order declared free all enslaved people in areas still in rebellion against the U.S. It did not apply to the loyal border states or to Confederate areas already under Union control, and it also allowed Black men to enlist in the Union army.",
      significance:
        "Changed the purpose of the war from preserving the Union to also ending slavery. It freed few people immediately, but every Union advance now meant freedom, and many enslaved people freed themselves by fleeing to Union lines. Permanent abolition required the 13th Amendment.",
    },
    {
      year: "1863–1865",
      title: "African American Soldiers",
      wiki: "54th Massachusetts Infantry Regiment",
      era: "war",
      themes: ["SOC", "NAT"],
      summary:
        "Around 180,000 Black men served in the Union army, many of them formerly enslaved, organized in segregated regiments under white officers. The 54th Massachusetts became famous for its assault on Fort Wagner in South Carolina (1863). Black soldiers were at first paid less than white soldiers.",
      significance:
        "Black military service strengthened the Union army and became a powerful argument for Black citizenship and voting rights during Reconstruction.",
    },
    {
      year: "1863",
      title: "Gettysburg, Vicksburg & the Gettysburg Address",
      wiki: "Battle of Gettysburg",
      era: "war",
      themes: ["PCE", "NAT"],
      key: true,
      summary:
        "In July 1863, the Union defeated Lee's second invasion of the North at Gettysburg, Pennsylvania, and one day later Ulysses S. Grant captured Vicksburg, giving the Union control of the Mississippi River. In November, Lincoln's Gettysburg Address described the war as a test of whether a nation dedicated to equality could survive and called for 'a new birth of freedom.'",
      significance:
        "The military turning point of the war: Lee never invaded the North again, and the Confederacy was split in two. The Address redefined the war's purpose around equality and democracy.",
    },
    {
      year: "1861–1865",
      title: "Women and the Home Front",
      wiki: "Clara Barton",
      era: "war",
      themes: ["SOC", "WXT"],
      summary:
        "Women took over farms, businesses, and factory jobs while men fought. Thousands served as nurses, including Clara Barton (who later founded the American Red Cross) and Dorothea Dix, who organized Union army nurses. The U.S. Sanitary Commission organized volunteers to improve camp hygiene and care for soldiers.",
      significance:
        "Expanded women's public roles and organizing experience, which fed into postwar reform and suffrage movements.",
    },
    {
      year: "1864–1865",
      title: "Sherman's March & the Election of 1864",
      wiki: "Sherman's March to the Sea",
      era: "war",
      themes: ["PCE"],
      summary:
        "Grant, now commanding all Union armies, practiced total war, targeting the South's economy and resources as well as its armies. William Tecumseh Sherman captured Atlanta in 1864 and marched to the sea at Savannah, destroying railroads, crops, and property. The fall of Atlanta helped Lincoln defeat Democrat George McClellan, who had run on a platform calling for peace talks.",
      significance:
        "Total war broke the South's ability and will to keep fighting. Lincoln's reelection ensured the war would continue until the Confederacy surrendered and slavery was abolished.",
    },
    {
      year: "1865",
      title: "Appomattox & Lincoln's Assassination",
      wiki: "Assassination of Abraham Lincoln",
      era: "war",
      themes: ["PCE", "NAT"],
      summary:
        "Lee surrendered to Grant at Appomattox Court House, Virginia, on April 9, 1865, effectively ending the war. Five days later, Confederate sympathizer John Wilkes Booth shot Lincoln at Ford's Theatre, and Vice President Andrew Johnson, a Southern Democrat from Tennessee, became president.",
      significance:
        "Around 620,000 soldiers died, more than in any other American war. The Union was preserved and slavery destroyed, but Lincoln's death put Reconstruction in the hands of a president hostile to Black rights, setting up a clash with Congress.",
    },
    {
      year: "1863–1864",
      title: "Lincoln's Ten Percent Plan & the Wade-Davis Bill",
      wiki: "Ten percent plan",
      imageWiki: "Abraham Lincoln",
      era: "recon",
      themes: ["PCE"],
      summary:
        "Lincoln's lenient plan let a Confederate state form a new government once 10% of its 1860 voters swore loyalty to the Union and accepted emancipation. Radical Republicans in Congress thought this too easy and passed the Wade-Davis Bill, requiring a majority to swear loyalty, but Lincoln blocked it with a pocket veto.",
      significance:
        "Started the fight between the president and Congress over who controlled Reconstruction and how harshly to treat the South.",
    },
    {
      year: "1865",
      title: "13th Amendment",
      wiki: "Thirteenth Amendment to the United States Constitution",
      imageWiki: "Emancipation Proclamation",
      era: "recon",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Passed by Congress in early 1865 and ratified in December 1865, the 13th Amendment abolished slavery throughout the United States, except as punishment for a crime.",
      significance:
        "Made emancipation permanent and nationwide. The 'punishment for a crime' exception was later exploited through Black Codes and convict leasing.",
    },
    {
      year: "1865",
      title: "Freedmen's Bureau",
      wiki: "Freedmen's Bureau",
      era: "recon",
      themes: ["SOC", "PCE"],
      key: true,
      summary:
        "Congress created the Bureau of Refugees, Freedmen, and Abandoned Lands to help formerly enslaved people and poor white Southerners with food, medical care, labor contracts, and legal disputes. Its greatest success was education: it helped found thousands of schools and supported Black colleges such as Howard and Fisk.",
      significance:
        "The first major federal social welfare agency. It never redistributed land on a large scale (the hope of '40 acres and a mule' was mostly not fulfilled), so most freedpeople lacked economic independence. Freedpeople also built their own independent churches, schools, and reunited families.",
    },
    {
      year: "1865–1866",
      title: "Presidential Reconstruction & the Black Codes",
      wiki: "Black Codes (United States)",
      imageWiki: "Reconstruction era",
      era: "recon",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "Andrew Johnson pardoned most former Confederates and allowed Southern states to rejoin quickly once they ratified the 13th Amendment. Southern voters elected many ex-Confederate leaders, and the new state governments passed Black Codes that restricted freedpeople's movement, required labor contracts, and punished 'vagrancy' with forced labor.",
      significance:
        "Northerners saw the Black Codes as an attempt to restore slavery in all but name. Congress refused to seat the new Southern representatives, and the Radical Republicans took control of Reconstruction.",
    },
    {
      year: "1866–1868",
      title: "Civil Rights Act of 1866 & the 14th Amendment",
      wiki: "Fourteenth Amendment to the United States Constitution",
      imageWiki: "Thaddeus Stevens",
      era: "recon",
      themes: ["PCE", "SOC", "NAT"],
      key: true,
      summary:
        "Congress passed the Civil Rights Act of 1866 over Johnson's veto, declaring Black Americans citizens. To protect those rights permanently, Congress proposed the 14th Amendment (ratified 1868), which made everyone born in the U.S. a citizen, required states to give all people 'due process of law' and 'equal protection of the laws,' and barred many former Confederate leaders from office.",
      significance:
        "Overturned Dred Scott and became one of the most important parts of the Constitution, later used in Brown v. Board of Education (1954) and many civil rights cases. It was weakened by the courts in the 1870s–1890s.",
    },
    {
      year: "1867",
      title: "Reconstruction Acts (Radical Reconstruction)",
      wiki: "Reconstruction Acts",
      imageWiki: "Thaddeus Stevens",
      era: "recon",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "After winning big in the 1866 elections, Radical Republicans such as Thaddeus Stevens and Charles Sumner divided the former Confederacy (except Tennessee) into five military districts. To rejoin the Union, states had to write new constitutions guaranteeing Black men the vote and ratify the 14th Amendment.",
      significance:
        "Launched a brief but real experiment in interracial democracy in the South. Black men voted in large numbers and hundreds held office, including Hiram Revels, the first Black U.S. senator (1870). New state governments created the South's first public school systems.",
    },
    {
      year: "1868",
      title: "Impeachment of Andrew Johnson",
      wiki: "Impeachment of Andrew Johnson",
      era: "recon",
      themes: ["PCE"],
      summary:
        "Congress passed the Tenure of Office Act (1867) to stop Johnson from firing officials without Senate approval. When Johnson fired Secretary of War Edwin Stanton, a Radical ally, the House impeached him. The Senate acquitted him by a single vote.",
      significance:
        "Johnson stayed in office but lost most of his power, and Congress dominated Reconstruction. The first presidential impeachment; it set a precedent that impeachment should not be used just for political disagreements.",
    },
    {
      year: "1870",
      title: "15th Amendment & the Split in the Women's Movement",
      wiki: "Fifteenth Amendment to the United States Constitution",
      imageWiki: "Hiram R. Revels",
      era: "recon",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "The 15th Amendment banned denying the vote based on 'race, color, or previous condition of servitude.' It did not mention sex. Elizabeth Cady Stanton and Susan B. Anthony opposed it for leaving out women and formed the National Woman Suffrage Association (1869), while Lucy Stone's American Woman Suffrage Association supported it.",
      significance:
        "Completed the Reconstruction amendments, but it left loopholes (literacy tests, poll taxes) that Southern states later used to disenfranchise Black voters. The split weakened the women's suffrage movement until the two groups reunited in 1890.",
    },
    {
      year: "1865–1870s",
      title: "Sharecropping & the Crop-Lien System",
      wiki: "Sharecropping",
      era: "recon",
      themes: ["WXT", "SOC"],
      key: true,
      summary:
        "Without land of their own, many freedpeople and poor white farmers became sharecroppers, farming a landowner's land in exchange for a share of the crop. Merchants advanced seeds and supplies on credit against the future harvest (the crop-lien system), often at high interest.",
      significance:
        "Freedpeople gained some independence from the gang labor of slavery, but most were trapped in a cycle of debt and poverty. The system kept the South poor, rural, and dependent on cotton for decades.",
    },
    {
      year: "1866–1871",
      title: "Ku Klux Klan & the Enforcement Acts",
      wiki: "Enforcement Acts",
      imageWiki: "Ulysses S. Grant",
      era: "recon",
      themes: ["SOC", "PCE"],
      summary:
        "Former Confederates founded the Ku Klux Klan in Tennessee, and it and similar groups used terror, including beatings, murders, and arson, to stop Black people from voting and to overthrow Republican governments. Congress responded with the Enforcement Acts (1870–1871), including the Ku Klux Klan Act, and President Grant used federal troops and prosecutions against the Klan.",
      significance:
        "Federal action temporarily crushed the first Klan, but white supremacist violence continued through other groups and helped 'redeem' Southern states for the Democrats.",
    },
    {
      year: "1867",
      title: "Purchase of Alaska",
      wiki: "Alaska Purchase",
      era: "recon",
      themes: ["WOR", "GEO"],
      summary:
        "Secretary of State William Seward bought Alaska from Russia for $7.2 million. Critics mocked it as 'Seward's Folly' or 'Seward's Icebox.'",
      significance:
        "Removed Russia from North America and later proved valuable for its gold, oil, and strategic location. An early sign of postwar U.S. interest in expansion beyond the continent.",
    },
    {
      year: "1869–1877",
      title: "Grant Administration Scandals & the Panic of 1873",
      wiki: "Crédit Mobilier scandal",
      era: "recon",
      themes: ["PCE", "WXT"],
      summary:
        "Grant was personally honest, but his administration was plagued by corruption, including the Crédit Mobilier scandal (railroad bribes to members of Congress) and the Whiskey Ring (officials stealing liquor tax revenue). The Panic of 1873 started a long economic depression.",
      significance:
        "Scandals and the depression turned Northern attention away from the South and toward economic problems. Democrats won control of the House in 1874, weakening support for Reconstruction.",
    },
    {
      year: "1873–1876",
      title: "Supreme Court Weakens Reconstruction",
      wiki: "Slaughter-House Cases",
      era: "recon",
      themes: ["PCE", "SOC"],
      summary:
        "In the Slaughterhouse Cases (1873), the Court ruled that the 14th Amendment protected only a narrow set of national citizenship rights, leaving most civil rights to the states. In United States v. Cruikshank (1876), which arose from the Colfax Massacre of Black men in Louisiana, the Court ruled that the federal government could punish only state actions, not attacks by private individuals.",
      significance:
        "Made it much harder for the federal government to protect Black citizens from white violence, paving the way for Jim Crow and decisions like Plessy v. Ferguson (1896).",
    },
    {
      year: "1877",
      title: "Compromise of 1877 & the End of Reconstruction",
      wiki: "Compromise of 1877",
      era: "recon",
      themes: ["PCE", "SOC"],
      key: true,
      summary:
        "The 1876 election between Republican Rutherford B. Hayes and Democrat Samuel Tilden was disputed because of contested returns from three Southern states. In an informal deal, Democrats accepted Hayes as president, and Hayes withdrew the last federal troops from the South.",
      significance:
        "Officially ended Reconstruction. 'Redeemer' Democrats took control of every Southern state, creating the 'Solid South,' and began stripping away Black voting rights and building Jim Crow segregation. The 14th and 15th Amendments went largely unenforced until the civil rights movement of the 1950s–60s.",
    },
  ],
};
