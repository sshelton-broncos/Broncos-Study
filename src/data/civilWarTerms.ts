import { CivilWarTerm, ModuleId } from '../types/study';

export const MODULES: { id: ModuleId; label: string; shortLabel: string; pages: string }[] = [
  { id: '5.2', label: 'Module 5.2 · Manifest Destiny', shortLabel: '5.2 Manifest Destiny', pages: '1830s–1848' },
  { id: '5.3', label: 'Module 5.3 · The Mexican-American War', shortLabel: '5.3 Mexican-American War', pages: '1846–1848' },
  { id: '5.4', label: 'Module 5.4 · The Compromise of 1850', shortLabel: '5.4 Compromise of 1850', pages: '1846–1850' },
  { id: '5.5', label: 'Module 5.5 · Sectional Conflict: Regional Differences', shortLabel: '5.5 Sectional Conflict', pages: '1850–1857' },
  { id: '5.6', label: 'Module 5.6 · Failure of Compromise', shortLabel: '5.6 Failure of Compromise', pages: '1854–1859' },
  { id: '5.7', label: 'Module 5.7 · Election of 1860 and Secession', shortLabel: '5.7 Election of 1860', pages: '1860–1861' },
  { id: '5.8', label: 'Module 5.8 · Early War & Home Front', shortLabel: '5.8 Early War', pages: '1861–1864' },
  { id: '5.9', label: 'Module 5.9 · Turning Points & Emancipation', shortLabel: '5.9 Turning Points', pages: 'p. 450–462' },
  { id: '5.10', label: 'Module 5.10 · Reconstruction Politics', shortLabel: '5.10 Reconstruction', pages: 'p. 463–480' },
  { id: '5.11', label: 'Module 5.11 · Retreat from Reconstruction', shortLabel: '5.11 End of Era', pages: 'p. 481–492' },
];

export const CIVIL_WAR_TERMS: CivilWarTerm[] = [
  // Module 5.2: Manifest Destiny
  {
    id: 'oregon-trail',
    term: 'Oregon Trail',
    definition:
      "A major wagon route starting at St. Louis through which around 350,000 pioneers traveled across the Great Plains and Rocky Mountains to claim land in Oregon's Willamette Valley.",
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'event',
  },
  {
    id: 'overland-trail',
    term: 'Overland Trail',
    definition:
      'The network of western routes traveled by thousands of U.S. migrants and European immigrants in the 1830s and 1840s to settle in Oregon, California, Utah, and the Great Plains.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'event',
  },
  {
    id: 'californio',
    term: 'Californio',
    definition:
      'Elite Mexican ranchers living in California who owned extensive cattle ranches and dominated local society before the gold rush.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'organization',
  },
  {
    id: 'california-gold-rush',
    term: 'California Gold Rush',
    definition:
      'A massive influx of roughly 80,000 prospectors ("forty-niners") to California following the 1848 discovery of gold at Sutter\'s Mill.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'event',
  },
  {
    id: 'liberty-party',
    term: 'Liberty Party',
    definition:
      'A small antislavery political party formed in 1840 that opposed Texas annexation; its candidate James G. Birney drew enough New York votes in 1844 to throw the presidential election to James K. Polk.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'organization',
  },
  {
    id: 'manifest-destiny',
    term: 'Manifest Destiny',
    definition:
      'The popular 19th-century belief that the United States had a God-given right to expand its borders across the North American continent to the Pacific Ocean.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'policy',
  },
  {
    id: 'henry-clay',
    term: 'Henry Clay',
    definition:
      'A Kentucky senator and Whig presidential nominee in 1844 who forged major national compromises, including the Missouri Compromise and the Compromise of 1850.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'person',
  },
  {
    id: 'abraham-lincoln',
    term: 'Abraham Lincoln',
    definition:
      "An Illinois Whig representative who challenged Polk's justification for war with Mexico, later debated Stephen Douglas, won the election of 1860 as the first Republican president, and led the Union during the Civil War.",
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'person',
  },
  {
    id: 'john-osullivan',
    term: "John O'Sullivan",
    definition:
      'Editor of the Democratic Review who coined the phrase "manifest destiny" in 1845.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'person',
  },
  {
    id: 'james-k-polk',
    term: 'James K. Polk',
    definition:
      'Expansionist Democratic President (1845–1849) who secured the annexation of Texas, settled the Oregon boundary at the 49th parallel with Great Britain, and led the U.S. through the Mexican-American War.',
    module: '5.2',
    moduleTitle: 'Module 5.2 · Manifest Destiny',
    category: 'person',
  },

  // Module 5.3: The Mexican-American War
  {
    id: 'mexican-american-war',
    term: 'Mexican-American War (1846–1848)',
    definition:
      "A conflict triggered by a border dispute between the Nueces River and the Rio Grande following Texas's annexation, resulting in a victory for the United States.",
    module: '5.3',
    moduleTitle: 'Module 5.3 · The Mexican-American War',
    category: 'battle',
  },
  {
    id: 'treaty-of-guadalupe-hidalgo',
    term: 'Treaty of Guadalupe Hidalgo (1848)',
    definition:
      'The peace treaty ending the Mexican-American War in which Mexico established the Texas border at the Rio Grande and ceded California and the New Mexico territory to the U.S. for $15 million.',
    module: '5.3',
    moduleTitle: 'Module 5.3 · The Mexican-American War',
    category: 'legislation',
  },
  {
    id: 'john-c-fremont',
    term: 'John C. Frémont',
    definition:
      "U.S. military officer who helped capture California during the Mexican-American War and later ran as the Republican Party's first presidential nominee in 1856.",
    module: '5.3',
    moduleTitle: 'Module 5.3 · The Mexican-American War',
    category: 'person',
  },
  {
    id: 'winfield-scott',
    term: 'Winfield Scott',
    definition:
      "U.S. Army general and 1852 Whig presidential nominee who led the amphibious invasion of Veracruz and captured Mexico City to force Mexico's surrender.",
    module: '5.3',
    moduleTitle: 'Module 5.3 · The Mexican-American War',
    category: 'person',
  },
  {
    id: 'zachary-taylor',
    term: 'Zachary Taylor',
    definition:
      'Mexican-American War hero who led U.S. troops across the Nueces River, won key victories at Buena Vista, and was elected Whig President of the United States in 1848.',
    module: '5.3',
    moduleTitle: 'Module 5.3 · The Mexican-American War',
    category: 'person',
  },

  // Module 5.4: The Compromise of 1850
  {
    id: 'wilmot-proviso',
    term: 'Wilmot Proviso',
    definition:
      'An 1846 proposal by Representative David Wilmot to outlaw slavery in all territories acquired from Mexico; it passed the House but was repeatedly defeated in the Senate.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'legislation',
  },
  {
    id: 'fugitive-slave-act-1793',
    term: 'Fugitive Slave Act of 1793',
    definition:
      'An early federal law requiring states to return escaped enslaved people to their enslavers, which southern politicians criticized as being routinely undermined by northern states.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'legislation',
  },
  {
    id: 'compromise-of-1850',
    term: 'Compromise of 1850',
    definition:
      'A set of five legislative acts that admitted California as a free state, organized Utah and New Mexico under popular sovereignty, settled Texas border claims, banned the District of Columbia slave trade, and enacted a stringent Fugitive Slave Act.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'legislation',
  },
  {
    id: 'john-c-calhoun',
    term: 'John C. Calhoun',
    definition:
      'South Carolina senator and proslavery leader who opposed the Compromise of 1850, insisting that Congress had no authority to limit slavery in western territories.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'person',
  },
  {
    id: 'millard-fillmore',
    term: 'Millard Fillmore',
    definition:
      "New York Whig who became president upon Zachary Taylor's death in 1850, signed the Compromise of 1850 into law, and later ran as the Know-Nothing presidential candidate in 1856.",
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'person',
  },
  {
    id: 'william-h-seward',
    term: 'William H. Seward',
    definition:
      'Antislavery Whig (later Republican) senator from New York who rejected the Compromise of 1850 because it required Northerners to help capture fugitives from slavery.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'person',
  },
  {
    id: 'daniel-webster',
    term: 'Daniel Webster',
    definition:
      'Massachusetts Whig senator and Secretary of State who gave a famous address advocating for the Compromise of 1850 in order to preserve the Union.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'person',
  },
  {
    id: 'david-wilmot',
    term: 'David Wilmot',
    definition:
      'Democratic congressman from Pennsylvania who introduced the Wilmot Proviso in 1846 to reserve western lands for free white labor.',
    module: '5.4',
    moduleTitle: 'Module 5.4 · The Compromise of 1850',
    category: 'person',
  },

  // Module 5.5: Sectional Conflict: Regional Differences
  {
    id: 'fugitive-slave-act-1850',
    term: 'Fugitive Slave Act of 1850',
    definition:
      'A strict federal law that denied accused runaways jury trials or the right to testify, paid commissioners higher fees to remand captives to slavery, and compelled northern citizens to assist in captures under penalty of fines and jail.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'legislation',
  },
  {
    id: 'underground-railroad',
    term: 'Underground Railroad',
    definition:
      'An informal, secret network of abolitionist "conductors," safe houses, and churches that helped thousands of enslaved Black Americans escape to freedom in northern states and Canada.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'organization',
  },
  {
    id: 'ostend-manifesto',
    term: 'Ostend Manifesto',
    definition:
      'A leaked 1854 diplomatic memorandum urging President Pierce to forcibly seize Cuba if Spain refused to sell it, which Northerners condemned as a proslavery conspiracy.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'policy',
  },
  {
    id: 'uncle-toms-cabin',
    term: "Uncle Tom's Cabin",
    definition:
      'A best-selling 1852 anti-slavery novel by Harriet Beecher Stowe that dramatized the moral horror and cruelty of slavery, dramatically raising northern anti-slavery sentiment.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'event',
  },
  {
    id: 'filibuster',
    term: 'Filibuster',
    definition:
      'Unauthorized military expeditions organized by private American adventurers into places like Cuba and Nicaragua to conquer territory and establish slaveholding plantations.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'policy',
  },
  {
    id: 'james-buchanan',
    term: 'James Buchanan',
    definition:
      'Democratic diplomat who co-authored the Ostend Manifesto and served as President (1857–1861), endorsing the Lecompton Constitution and offering little opposition to early southern secession.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },
  {
    id: 'anthony-burns',
    term: 'Anthony Burns',
    definition:
      'An escaped enslaved man arrested in Boston in 1854 whose forced return to the South under heavy military escort incited public outrage among Bostonians.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },
  {
    id: 'william-lloyd-garrison',
    term: 'William Lloyd Garrison',
    definition:
      'Leading white abolitionist who fiercely condemned the Fugitive Slave Act of 1850, declaring at a protest meeting, "we execrate it, we spit upon it, we trample it under our feet."',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },
  {
    id: 'franklin-pierce',
    term: 'Franklin Pierce',
    definition:
      "Democratic President (1853–1857) who aggressively backed expansionist policies, signed trade agreements with Japan, supported the Kansas-Nebraska Act, and recognized Kansas's proslavery government.",
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },
  {
    id: 'harriet-beecher-stowe',
    term: 'Harriet Beecher Stowe',
    definition:
      "Author of Uncle Tom's Cabin, inspired by the passage of the 1850 Fugitive Slave Act to write a novel depicting the horrors of human bondage.",
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },
  {
    id: 'roger-taney',
    term: 'Roger Taney',
    definition:
      'Proslavery Chief Justice of the Supreme Court who wrote the majority opinion in Dred Scott v. Sandford (1857), declaring that Black people were not citizens and that Congress could not prohibit territorial slavery.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },
  {
    id: 'harriet-tubman',
    term: 'Harriet Tubman',
    definition:
      'A formerly enslaved woman who made repeated secret journeys into the South as an Underground Railroad conductor to free dozens of enslaved people.',
    module: '5.5',
    moduleTitle: 'Module 5.5 · Sectional Conflict: Regional Differences',
    category: 'person',
  },

  // Module 5.6: Failure of Compromise
  {
    id: 'transcontinental-railroad',
    term: 'Transcontinental Railroad',
    definition:
      'A proposed rail line connecting the East Coast with the Pacific; Senator Stephen Douglas championed the organization of Nebraska to secure its terminus in Illinois.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'policy',
  },
  {
    id: 'kansas-nebraska-act',
    term: 'Kansas-Nebraska Act (1854)',
    definition:
      "Legislation introduced by Stephen Douglas that divided the unorganized northern territories into Kansas and Nebraska, repealed the Missouri Compromise's 36°30' line, and applied popular sovereignty to decide slavery.",
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'legislation',
  },
  {
    id: 'american-party-know-nothings',
    term: 'American Party (Know Nothings)',
    definition:
      'An anti-immigrant and anti-Catholic political party formed in the early 1850s to limit the political power and cultural influence of native-born Catholics and European immigrants.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'organization',
  },
  {
    id: 'republican-party',
    term: 'Republican Party',
    definition:
      'A strictly northern political party established in 1854 by antislavery Whigs, Free-Soilers, and northern Democrats to prevent the geographic expansion of slavery and promote economic development.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'organization',
  },
  {
    id: 'bleeding-kansas',
    term: 'Bleeding Kansas',
    definition:
      'Violent guerilla warfare (1855–1856) between proslavery "border ruffians" and free-soil settlers competing to control the territorial government of Kansas.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'battle',
  },
  {
    id: 'dred-scott-v-sandford',
    term: 'Dred Scott v. Sandford (1857)',
    definition:
      'Supreme Court ruling stating that Black people were not U.S. citizens, that enslaved people were private property, and that federal laws banning slavery in territories were unconstitutional.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'legislation',
  },
  {
    id: 'lincoln-douglas-debates',
    term: 'Lincoln-Douglas Debates',
    definition:
      'A high-profile series of seven 1858 Illinois Senate campaign debates between Abraham Lincoln and Stephen Douglas examining territorial slavery and the Dred Scott ruling.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'event',
  },
  {
    id: 'john-browns-raid',
    term: "John Brown's Raid (1859)",
    definition:
      'An assault on the federal arsenal at Harpers Ferry, Virginia, led by militant abolitionist John Brown in an attempt to arm enslaved people and trigger a widespread slave rebellion.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'event',
  },
  {
    id: 'stephen-a-douglas',
    term: 'Stephen A. Douglas',
    definition:
      'Illinois Democratic senator who crafted the Kansas-Nebraska Act, promoted popular sovereignty, defeated Lincoln in the 1858 Senate race, and ran as the Northern Democratic candidate for president in 1860.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'person',
  },
  {
    id: 'robert-e-lee',
    term: 'Robert E. Lee',
    definition:
      'U.S. Army colonel who commanded the federal troops that captured John Brown and his men at Harpers Ferry in 1859.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'person',
  },
  {
    id: 'charles-sumner',
    term: 'Charles Sumner',
    definition:
      'Massachusetts Republican senator who was brutally beaten with a cane on the Senate floor by Representative Preston Brooks after delivering a speech criticizing proslavery politicians.',
    module: '5.6',
    moduleTitle: 'Module 5.6 · Failure of Compromise',
    category: 'person',
  },

  // Module 5.7: Election of 1860 and Secession
  {
    id: 'confederate-states-of-america',
    term: 'Confederate States of America',
    definition:
      'The government established in February 1861 by seven (and eventually eleven) seceding southern slaveholding states, led by President Jefferson Davis.',
    module: '5.7',
    moduleTitle: 'Module 5.7 · Election of 1860 and Secession',
    category: 'organization',
  },
  {
    id: 'crittenden-plan',
    term: 'Crittenden Plan',
    definition:
      "A proposed compromise by Senator John Crittenden in late 1860 offering a constitutional amendment to protect existing slavery and extend the 36°30' Missouri Compromise line to California; it was rejected by Republicans.",
    module: '5.7',
    moduleTitle: 'Module 5.7 · Election of 1860 and Secession',
    category: 'legislation',
  },
  {
    id: 'fort-sumter',
    term: 'Fort Sumter',
    definition:
      'A Union-held fort in Charleston Harbor, South Carolina, where the Civil War began on April 12, 1861, after Confederate forces opened fire on the U.S. garrison.',
    module: '5.7',
    moduleTitle: 'Module 5.7 · Election of 1860 and Secession',
    category: 'battle',
  },
  {
    id: 'john-crittenden',
    term: 'John Crittenden',
    definition:
      'Kentucky senator who introduced the failed Crittenden Plan in a final effort to avert Civil War and prevent southern secession.',
    module: '5.7',
    moduleTitle: 'Module 5.7 · Election of 1860 and Secession',
    category: 'person',
  },
  {
    id: 'jefferson-davis',
    term: 'Jefferson Davis',
    definition:
      'Mississippi senator and slaveholder chosen to serve as President of the Confederate States of America.',
    module: '5.7',
    moduleTitle: 'Module 5.7 · Election of 1860 and Secession',
    category: 'person',
  },
  {
    id: 'horace-greeley',
    term: 'Horace Greeley',
    definition:
      'Northern editor of the New York Tribune who confidently asserted after Fort Sumter that Union forces would crush the Confederacy by July 4th.',
    module: '5.7',
    moduleTitle: 'Module 5.7 · Election of 1860 and Secession',
    category: 'person',
  },

  // Module 5.8
  {
    id: 'first-bull-run',
    term: 'First Battle of Bull Run (First Manassas)',
    definition:
      'A July 21, 1861 engagement in northern Virginia where 22,000 Confederate troops repelled a Union attack of 30,000 soldiers, forcing a retreat and demonstrating that the war would be long and difficult.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'contraband',
    term: 'Contraband',
    definition:
      'A wartime policy initiated by Union General Benjamin Butler that categorized fleeing enslaved individuals who reached Union military lines as property forfeited by rebellion, preventing their return to enslavers.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'policy',
  },
  {
    id: 'confiscation-acts',
    term: 'Confiscation Acts',
    definition:
      'Legislation passed by Congress in August 1861 and July 1862 that voided claims to enslaved people forced to work for the Confederate military and freed enslaved individuals owned by anyone supporting the Confederacy.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'legislation',
  },
  {
    id: 'battle-of-shiloh',
    term: 'Battle of Shiloh',
    definition:
      'An April 1862 battle in Tennessee that provided Union forces entry into the Mississippi valley and resulted in more than 23,000 casualties, shocking both sides with its unprecedented destruction.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'second-bull-run',
    term: 'Second Battle of Bull Run (Second Manassas)',
    definition:
      'An August 1862 battle in Virginia where Confederate generals Robert E. Lee, Stonewall Jackson, and James Longstreet combined forces to defeat Union troops.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'battle-of-antietam',
    term: 'Battle of Antietam',
    definition:
      'A September 17, 1862 battle near Sharpsburg, Maryland, that stands as the bloodiest single day of combat in U.S. history with over 22,000 combined casualties, giving Lincoln the military victory needed to announce the preliminary Emancipation Proclamation.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'emancipation-proclamation',
    term: 'Emancipation Proclamation',
    definition:
      'An executive order signed by President Abraham Lincoln on January 1, 1863, declaring enslaved people in states still in rebellion to be "forever free" and authorizing their enlistment in the Union military.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'policy',
  },
  {
    id: 'womens-national-loyal-league',
    term: "Women's National Loyal League",
    definition:
      'An organization founded by Elizabeth Cady Stanton, Susan B. Anthony, and Lucy Stone that gathered 260,000 signatures on a petition demanding a constitutional act to emancipate all persons of African descent nationwide.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'organization',
  },
  {
    id: 'enrollment-act',
    term: 'Enrollment Act',
    definition:
      'A March 1863 federal conscription law that instituted a military draft for the Union while permitting wealthy individuals to pay a $300 fee or hire a substitute to avoid service.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'legislation',
  },
  {
    id: 'martial-law',
    term: 'Martial Law',
    definition:
      'The temporary substitution of military rule over civilian authority, declared by the federal government in 1864 in Cold Spring, New York, to arrest striking workers at an arms factory.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'policy',
  },
  {
    id: 'copperheads',
    term: 'Copperheads',
    definition:
      'Northern Democrats who opposed the Civil War, presented themselves as the "peace party," and rallied under the leadership of Ohio politician Clement L. Vallandigham.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'organization',
  },
  {
    id: 'susan-b-anthony',
    term: 'Susan B. Anthony',
    definition:
      "A prominent women's rights leader and abolitionist who co-founded the Women's National Loyal League during the war and later established the National Woman Suffrage Association.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'clara-barton',
    term: 'Clara Barton',
    definition:
      'A Union nurse who cared for thousands of wounded soldiers on battlefields and subsequently established the American Red Cross.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'ulysses-s-grant',
    term: 'Ulysses S. Grant',
    definition:
      "The commanding Union general who secured key victories in the West, took command of all U.S. forces in 1864, executed a strategy of hard war, and accepted Lee's surrender at Appomattox.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'stonewall-jackson',
    term: 'Stonewall Jackson',
    definition:
      "A Confederate general and West Point graduate who earned early military victories in Virginia's Shenandoah Valley before joining Lee to defeat Union forces at the Second Battle of Bull Run.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'george-b-mcclellan',
    term: 'George B. McClellan',
    definition:
      'A Union general who commanded the Army of the Potomac early in the war and ran as the Democratic candidate against Abraham Lincoln in the presidential election of 1864.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'elizabeth-cady-stanton',
    term: 'Elizabeth Cady Stanton',
    definition:
      "An abolitionist and suffragist who helped organize the Women's National Loyal League and later founded the National Woman Suffrage Association to oppose the Fifteenth Amendment's exclusion of women.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'lucy-stone',
    term: 'Lucy Stone',
    definition:
      "A women's rights activist and abolitionist who co-founded the Women's National Loyal League to petition Congress for universal emancipation.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },

  // Module 5.9
  {
    id: 'battle-of-gettysburg',
    term: 'Battle of Gettysburg',
    definition:
      "A critical three-day battle in July 1863 in Pennsylvania where Union forces under General Meade defeated Lee's army, forcing a Confederate retreat and ending southern invasion plans.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'battle',
  },
  {
    id: 'siege-of-vicksburg',
    term: 'Siege of Vicksburg',
    definition:
      'A military campaign led by General Grant ending on July 4, 1863, which gave the Union complete control of the Mississippi River and split the Confederacy in two.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'battle',
  },
  {
    id: 'gettysburg-address',
    term: 'Gettysburg Address',
    definition:
      'A short speech delivered by Abraham Lincoln in November 1863 dedicating a national cemetery in Pennsylvania, framing the Civil War as a dedication to founding democratic ideals and a "new birth of freedom."',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'event',
  },
  {
    id: 'hard-war',
    term: 'Hard War',
    definition:
      'A Union military strategy implemented in 1864 targeting not only enemy troops but also destroying civilian property, crops, livestock, and infrastructure to break southern resistance.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'policy',
  },
  {
    id: 'shermans-march-to-the-sea',
    term: "Sherman's March to the Sea",
    definition:
      'A destructive 300-mile military campaign led by General William Tecumseh Sherman from Atlanta to Savannah in late 1864 that employed hard-war tactics across Georgia.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'battle',
  },
  {
    id: 'field-order-number-15',
    term: 'Field Order Number 15',
    definition:
      'A temporary order issued by General Sherman in January 1865 allocating over 402,000 acres of captured southern coastal land into small plots for former enslaved families.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'policy',
  },
  {
    id: 'sand-creek-massacre',
    term: 'Sand Creek Massacre',
    definition:
      'An 1864 attack in Colorado in which the Third Colorado Cavalry slaughtered at least 150 Cheyenne and Arapaho Indians, mostly women and children, despite a white flag of truce.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'event',
  },
  {
    id: 'thirteenth-amendment',
    term: 'Thirteenth Amendment',
    definition:
      'A constitutional amendment passed by Congress in January 1865 that officially abolished slavery and involuntary servitude across the United States, except as punishment for a crime.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'legislation',
  },
  {
    id: 'john-wilkes-booth',
    term: 'John Wilkes Booth',
    definition:
      "A Confederate sympathizer and actor who assassinated President Abraham Lincoln at Ford's Theatre on April 14, 1865.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'george-a-meade',
    term: 'George A. Meade',
    definition:
      'The Union general who assumed command of the Army of the Potomac shortly before leading U.S. forces to victory at the Battle of Gettysburg.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'philip-sheridan',
    term: 'Philip Sheridan',
    definition:
      "A Union general who executed hard-war tactics by devastating the agricultural resources of Virginia's Shenandoah Valley in 1864.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'william-tecumseh-sherman',
    term: 'William Tecumseh Sherman',
    definition:
      "The Union general whose capture of Atlanta helped secure Lincoln's 1864 reelection and who conducted the destructive March to the Sea across Georgia and the Carolinas.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'edwin-stanton',
    term: 'Edwin Stanton',
    definition:
      "Lincoln's Secretary of War who investigated military actions toward freedpeople in Georgia and whose attempted removal by Andrew Johnson led to Johnson's impeachment.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },

  // Module 5.10
  {
    id: 'reconstruction',
    term: 'Reconstruction',
    definition:
      'The postwar process of integrating former Confederate states back into the Union and establishing political, social, and economic rights of newly freed Black Americans.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'policy',
  },
  {
    id: 'freedmens-bureau',
    term: "Freedmen's Bureau",
    definition:
      'A federal agency created in March 1865 to provide social, legal, and educational assistance to formerly enslaved people and southern refugees.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'wade-davis-bill',
    term: 'Wade-Davis Bill',
    definition:
      "An 1864 congressional plan for Reconstruction requiring 50 percent of a southern state's voters to take an allegiance oath prior to readmission, which Lincoln defeated with a pocket veto.",
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'proclamation-of-amnesty-and-reconstruction',
    term: 'Proclamation of Amnesty and Reconstruction',
    definition:
      "Lincoln's 1863 plan offering full pardons and state readmission once 10 percent of a state's 1860 voters took an oath of loyalty and accepted emancipation.",
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'policy',
  },
  {
    id: 'radical-republican',
    term: 'Radical Republican',
    definition:
      'A Republican faction led by Thaddeus Stevens and Charles Sumner that pushed for full civil rights, voting rights for Black men, and harsh terms for former Confederate states.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'black-codes',
    term: 'Black Codes',
    definition:
      'Restrictive state laws passed in the South during immediate postwar Reconstruction designed to control Black labor and maintain white racial supremacy.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'fourteenth-amendment',
    term: 'Fourteenth Amendment',
    definition:
      'An 1868 amendment guaranteeing citizenship to all persons born or naturalized in the U.S. and granting equal protection and due process of law to all individuals.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'military-reconstruction-acts',
    term: 'Military Reconstruction Acts',
    definition:
      'Legislation passed in 1867 dividing ten former Confederate states into five military districts governed by Union generals until new state constitutions guaranteed Black voting rights and ratified the Fourteenth Amendment.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'tenure-of-office-act',
    term: 'Tenure of Office Act',
    definition:
      'An 1867 federal statute requiring Senate approval before a president could fire Senate-confirmed executive officials, enacted to protect Secretary of War Edwin Stanton.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'fifteenth-amendment',
    term: 'Fifteenth Amendment',
    definition:
      'A constitutional amendment ratified in 1870 that banned state and federal governments from denying voting rights based on race, color, or previous condition of servitude.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'american-equal-rights-association',
    term: 'American Equal Rights Association',
    definition:
      'An organization created after the Civil War to promote civil rights for Black Americans and women, which fractured over support for the Fifteenth Amendment.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'national-woman-suffrage-association',
    term: 'National Woman Suffrage Association',
    definition:
      'A women-only suffrage group founded by Stanton and Anthony in 1869 that opposed the Fifteenth Amendment because it failed to enfranchise women.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'andrew-johnson',
    term: 'Andrew Johnson',
    definition:
      'The 17th U.S. President who clashed with Radical Republicans over his lenient Reconstruction plans and vetoes of civil rights bills, resulting in his 1868 impeachment.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },
  {
    id: 'horatio-seymour',
    term: 'Horatio Seymour',
    definition:
      'The Democratic governor of New York who ran against Ulysses S. Grant in the presidential election of 1868.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },
  {
    id: 'thaddeus-stevens',
    term: 'Thaddeus Stevens',
    definition:
      'A Radical Republican congressman from Pennsylvania who advocated for Black male suffrage and the redistribution of southern land to freedpeople.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },
  {
    id: 'sojourner-truth',
    term: 'Sojourner Truth',
    definition:
      'An abolitionist and suffragist who spoke out at the 1867 American Equal Rights Association meeting regarding the distinct challenges facing Black women.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },

  // Module 5.11
  {
    id: 'scalawag',
    term: 'Scalawag',
    definition:
      'A derogatory term used by southern Democrats to label native white Southerners who joined the Republican Party and supported biracial Reconstruction governments.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'carpetbagger',
    term: 'Carpetbagger',
    definition:
      'A derogatory term used by southern Democrats for Northerners who relocated to the South during Reconstruction to pursue political or economic goals.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'sharecropping',
    term: 'Sharecropping',
    definition:
      'A labor system where agricultural tenants farmed plots of land provided by landowners in exchange for a portion of the crop, frequently resulting in long-term debt through crop liens.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'exodusters',
    term: 'Exodusters',
    definition:
      'A group of approximately 25,000 Black Southerners who migrated to Kansas in 1879 to purchase land and escape racial violence.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'event',
  },
  {
    id: 'redeemers',
    term: 'Redeemers',
    definition:
      'White conservative southern Democrats who used political coercion, intimidation, and violence to overthrow the Republican state governments and regain control of the South.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'organization',
  },
  {
    id: 'ku-klux-klan',
    term: 'Knights of the Ku Klux Klan (KKK)',
    definition:
      'A white supremacist paramilitary organization formed in Tennessee in 1865 that used violent terror and murder to undermine Republican voters and restore white supremacy.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'organization',
  },
  {
    id: 'force-acts',
    term: 'Force Acts',
    definition:
      'Federal statutes enacted in 1870 and 1871 authorizing federal military force and legal intervention to protect voting rights and suppress Klan violence.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'panic-of-1873',
    term: 'Panic of 1873',
    definition:
      'A major economic collapse caused by the failure of the Northern Pacific Railroad, which triggered a prolonged depression and diverted northern focus away from Reconstruction.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'event',
  },
  {
    id: 'slaughterhouse-cases',
    term: 'Slaughterhouse Cases',
    definition:
      'An 1873 Supreme Court decision that narrowly defined the privileges and immunities of U.S. citizenship under the Fourteenth Amendment, restricting federal protection of civil rights.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'us-vs-cruikshank',
    term: 'United States vs. Cruikshank',
    definition:
      'An 1876 Supreme Court ruling stating that the Fourteenth Amendment applied only to state actions, preventing federal prosecution of private individuals like Klansmen.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'civil-rights-act-of-1875',
    term: 'Civil Rights Act of 1875',
    definition:
      'Federal legislation mandating equal treatment for all races in public accommodations, which was struck down by the Supreme Court in 1883.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'great-railway-strike',
    term: 'Great Railway Strike',
    definition:
      'A major 1877 labor strike involving over 500,000 workers, causing northern industrialists to demand the redeployment of federal troops from the South to suppress labor unrest.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'event',
  },
  {
    id: 'compromise-of-1877',
    term: 'Compromise of 1877',
    definition:
      'An informal deal resolving the 1876 presidential election by awarding Rutherford B. Hayes the presidency in exchange for withdrawing federal military troops from the South, effectively ending Reconstruction.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'nathan-bedford-forrest',
    term: 'Nathan Bedford Forrest',
    definition:
      'A former Confederate general who became the initial "Grand Wizard" of the Ku Klux Klan in 1868.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'person',
  },
  {
    id: 'rutherford-b-hayes',
    term: 'Rutherford B. Hayes',
    definition:
      'The Republican presidential candidate in 1876 who assumed the presidency after agreeing to the Compromise of 1877 and pulling federal troops out of the South.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'person',
  },
];
