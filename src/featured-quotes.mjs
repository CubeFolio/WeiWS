import { quoteDay, quoteIndex, quotes } from './quotes.mjs';

export const quoteCategories = {
  cubing: '魔方名人',
  sport: '体育名言',
  wisdom: '智者语录',
  extra: '赛事精神 · 附录',
};

// Keep display line breaks separate from attribution and source notes.
const entry = (id, category, lines, english, author, originalName, role, bio, origin, meaning, sourceLabel, sourceUrl) => ({
  id, category, lines, english, author, originalName, role, bio, origin, meaning, sourceLabel, sourceUrl,
});

export const featuredQuotes = [
  entry('du-yusheng', 'cubing', ['真正的努力，', '是每天尝试那些', '自己还做不到的事。'],
    'Real effort means trying every day to do what you cannot yet do.',
    '杜宇生', 'Du Yusheng', '中国魔方速拧选手',
    '2018年，他以3.47秒打破三阶魔方单次世界纪录，成为首位在该项目正式比赛中拧进4秒的选手。后来他也从事魔方教学与裁判工作。',
    '在国家体育总局棋牌运动管理中心刊发的人物采访中，杜宇生区分了“真努力”和“假努力”。他的例子是：每秒已经能转九步，想进步就要尝试第十步。',
    '别只重复已经很顺的公式。先找出最容易停顿的那一步，比如转完一对块时找不到下一对；把这个环节拆出来练，再放回完整复原。',
    '国家体育总局棋牌运动管理中心 · 杜宇生专访', 'https://www.sport.gov.cn/qpzx/n27319120/c30098971/content.html'),
  entry('max-park', 'cubing', ['别多想，', '只管还原。'],
    'Don’t think, just solve.',
    'Max Park', '', '美国魔方速拧选手',
    '他是三阶魔方世界冠军，也是纪录片《The Speed Cubers》的主角之一。影片记录了他与对手兼好友 Feliks Zemdegs 的交往。',
    '2020年赢得红牛魔方世界杯后，Max Park 在赛事新闻稿里把这句话称作自己的座右铭。他说自己把注意力放在了眼前这次复原上。',
    '该观察的时候认真观察。计时开始后，信任熟练的手法，把注意力留给眼前的局面和下一步，不要一边拧一边担心成绩。',
    '红牛魔方世界杯 · 赛事新闻稿', 'https://www.prnewswire.co.uk/news-releases/max-park-from-usa-wins-first-digital-red-bull-rubik-s-cube-world-cup-838821834.html'),
  entry('jessica-fridrich', 'cubing', ['转得更快，', '不一定用时更短。'],
    'Faster twisting does not have to mean shorter times.',
    'Jessica Fridrich', '', '三阶速拧先驱、CFOP 方法推广者',
    '她参加了1982年在布达佩斯举行的首届世界魔方锦标赛，并在个人网站系统整理、推广了后来广泛使用的三阶速拧方法。',
    '这是 Fridrich 在自己的速拧心得《Hints for speed cubing》里给一节内容起的标题。她用转动速度与步骤之间的停顿说明两者的区别。',
    '如果一段拧得很快，结束后却要停下找块，可以试着略降转速，在双手还在转的时候就寻找下一对块。比较整把用时，不只比较某一段转得有多快。',
    'Jessica Fridrich · Hints for speed cubing', 'https://ws2.binghamton.edu/fridrich/hints.html'),
  entry('feliks-zemdegs', 'cubing', ['只需要一点', '耐心和练习，', '再花几个小时跟着教程学。'],
    'All it takes is a bit of patience and practice, and a few hours following a tutorial on YouTube.',
    'Feliks Zemdegs', '', '澳大利亚魔方速拧选手',
    '他曾两次赢得世界魔方锦标赛三阶冠军，也是许多魔方玩家学习和模仿的对象。',
    '红牛采访问他：普通人也能学会复原魔方吗？这句话是他的回答。“几个小时”指跟教程入门，并不是承诺人人都能在同样时间里学会。',
    '先学到能自己完成第一次复原，不必一开始就计时。遇到不会的步骤，回放教程、在同一个局面上试几次，再接着往下学。',
    'Red Bull · Feliks Zemdegs 专访', 'https://www.redbull.com/int-en/feliks-zemdegs-interview'),
  entry('tymon-kolasinski', 'cubing', ['我把训练安排得很灵活，', '交替做不计时和计时复原，', '好把新解法用进完整复原里。'],
    'I leave my practice very flexible, doing alternating untimed and timed solves in order to implement new solutions into solves.',
    'Tymon Kolasiński', '', '波兰魔方速拧选手',
    '他曾赢得2019年世界魔方锦标赛金字塔项目冠军，也在三阶及大阶项目参加国际赛事。',
    '在 TheCubicle 的2020年专访中，Kolasiński 解释了如何安排训练，把新解法练进实战。',
    '不计时，给自己时间试新路线；计时，看随机遇到这个局面时能否及时认出并用出来。会单独做一条公式，和在整把里能用好它，是两件事。',
    'TheCubicle · Tymon Kolasiński 专访', 'https://www.thecubicle.com/en-ca/blogs/thecubicle-blogs/interview-with-tymon-kolasinski'),
  entry('stanley-chapel', 'cubing', ['反复练习，', '把事情拆到', '最基本的组成部分。'],
    'Repetition, breaking things down into their smallest fundamental elements…',
    'Stanley Chapel', '', '魔方盲拧选手、小提琴演奏者',
    '他在2019年世界魔方锦标赛赢得四阶和五阶盲拧冠军，也曾在密歇根大学学习小提琴演奏。',
    '美联社采访中，Chapel 说自己把练小提琴的方法用在了魔方上。封面摘录的是他谈“反复”和“拆解”的部分。',
    '盲拧失败时，先分辨是记错了、记忆顺序乱了，还是执行时做错了公式。分开练记忆和手法，往往比每次都从头来一遍更有针对性。',
    '美联社 · Stanley Chapel 专访', 'https://apnews.com/article/oddities-education-colleges-and-universities-michigan-93be0f16c4459d2a3ccc959c6cb66347'),
  entry('sebastiano-tronto', 'cubing', ['跟别人较量也很有趣，', '但对我来说，', '跟自己较量一直更重要。'],
    'Challenging other people is also fun, but the competition against myself has always been more important for me.',
    'Sebastiano Tronto', '', '意大利魔方最少步选手、数学研究者',
    '他曾刷新三阶最少步世界纪录。最少步不同于速拧：选手要在规定时间内找出步数尽可能少的复原方案。',
    '卢森堡大学收录的访谈里，Tronto 解释了为什么愿意反复打乱、再复原同一个魔方：他喜欢看到自己与几个月或几年前相比有所进步。',
    '对手换了，排名也会变；把今天一组复原与以前的记录相比，更能回答自己是不是变稳了。对于最少步，也可以跟踪自己能否更常找到短解。',
    '卢森堡大学 · Sebastiano Tronto 访谈', 'https://orbilu.uni.lu/bitstream/10993/50060/1/interview-Tronto.pdf'),
  entry('zhao-wenying', 'cubing', ['他们能够做到，', '我也能做到。'],
    'They can do it. So can I.',
    '赵文英', 'Zhao Wenying', '浙江魔方爱好者，人称“魔方奶奶”',
    '退休后从外孙女那里学会魔方，后来学习三阶盲拧并参加挑战与考级。她也把自己的爱好分享给身边的朋友。',
    '在人民网刊发的采访中，她回忆刚学盲拧时，看见别人可以做到，便生出自己也想学会的念头。',
    '看见高手的成绩时，先别拿速度和自己比。更值得借来的是方法：把目标缩小到“我也先学会这一项本领”。',
    '人民网浙江频道 · 赵文英采访', 'https://zj.people.com.cn/n2/2021/0316/c187103-34623965.html'),
  entry('erno-rubik', 'cubing', ['速拧是一种神奇的黏合剂，', '把世界各地的', '魔方玩家联结在一起。'],
    'Speedcubing is a magical glue that holds a global cubing community together.',
    '厄尔诺·鲁比克', 'Ernő Rubik', '匈牙利设计师、鲁比克魔方发明者',
    '他在布达佩斯教授设计，1974年创制了后来被称为鲁比克魔方的转动谜题。魔方也发展成了有国际赛事的竞技项目。',
    '吉尼斯世界纪录2021年的专访问到速拧活动为何受欢迎。鲁比克在回答中说，对魔方的共同兴趣促成了跨洲的友谊。',
    '台上是竞争对手，台下仍可以互看解法、交流手法。对第一次来比赛的人来说，有人愿意教他怎么报到、怎么上台，也是这项运动的吸引力。',
    '吉尼斯世界纪录 · 鲁比克专访', 'https://www.guinnessworldrecords.com/news/2021/7/an-interview-with-rubiks-cube-creator-erno-rubik-667516'),
  entry('john-wooden', 'sport', ['要快，', '但别慌。'],
    'Be quick, but don’t hurry.',
    '约翰·伍登', 'John Wooden', '美国篮球教练',
    '伍登曾执教加州大学洛杉矶分校（UCLA）男篮。他的训练理念后来被多位学生整理成书。',
    '这是伍登的篮球格言，也是他与昔日队员安德鲁·希尔合著的书名。它区分了动作敏捷和判断仓促。',
    '动作可以快，判断不必慌。与其没看清就开转，不如在观察阶段先确认起手，再让手按练好的节奏走。',
    'Simon & Schuster · 合著书籍页', 'https://www.simonandschuster.com/books/Be-Quick-But-Dont-Hurry/Andrew-Hill/9780743213882'),
  entry('roger-federer', 'sport', ['那只是', '一分。'],
    'It’s only a point.',
    '罗杰·费德勒', 'Roger Federer', '瑞士网球运动员',
    '费德勒曾赢得20座大满贯男单冠军。退役后，他在达特茅斯学院的毕业演讲中，以自己在场上处理失分的经历为例。',
    '在2024年达特茅斯学院的演讲中，他说：正在打的这一分值得全力以赴；一旦结束，不论失误还是漂亮得分，都要把注意力交给下一分。',
    '上一把拧砸了，不必着急在下一把追回来；上一把超常，也不用逼自己复制。落座后重新观察，把眼前这一把当作一个独立的任务。',
    '达特茅斯学院 · 费德勒毕业演讲实录', 'https://home.dartmouth.edu/news/2024/06/2024-commencement-address-roger-federer'),
  entry('billie-jean-king', 'sport', ['压力是一种特权，', '冠军懂得调整。'],
    'Pressure is a privilege, and champions adjust.',
    '比莉·简·金', 'Billie Jean King', '美国网球运动员、教练',
    '她是网球大满贯冠军，也曾担任美国队队长。国际女子网球团体赛事“比莉·简·金杯”以她命名。',
    '据她本人回忆，这是2000年联合会杯决赛时对队员林赛·达文波特说的话。美网官网载有她对当时情形的回顾。',
    '这不是要求每个人都享受压力。紧张时可以做一个具体调整：少追一档手速，先找回熟悉的起手和节奏。',
    '美国网球公开赛官网 · 金回顾名言由来', 'https://www.usopen.org/amp/en_US/news/articles/2024-07-19/billie_jean_king_reveals_origin_of_iconic_quote_pressure_is_a_privilege.html'),
  entry('ma-long', 'sport', ['只要心怀热爱，', '永远都是当打之年。'],
    'As long as you love it, you’re always in your prime.',
    '马龙', 'Ma Long', '中国乒乓球运动员',
    '马龙在里约和东京两届奥运会获得乒乓球男单金牌，并多次夺得奥运团体冠军。',
    '《新京报》在2024年巴黎奥运会期间的报道中收录了这句话。马龙谈到，乒乓球教给他的还有如何面对输赢，以及失败后重新再来的勇气。',
    '遇到成绩停滞，不妨尝试另一个项目、研究一个新解法，或教会一个新手。一直喜欢这项运动，不需要靠不断刷新个人纪录来证明。',
    '新京报 · 马龙与巴黎奥运会', 'https://m.bjnews.com.cn/detail/1723217850168888.html'),
  entry('michael-jordan', 'sport', ['我一生中', '失败过一次又一次。', '正因如此，我才成功。'],
    'I’ve failed over and over and over again in my life. And that is why I succeed.',
    '迈克尔·乔丹', 'Michael Jordan', '美国篮球运动员',
    '乔丹曾随芝加哥公牛队六次夺得 NBA 总冠军。他在这段广告旁白里谈的不是那些冠军，而是生涯中的投失与败场。',
    '出自乔丹在1997年耐克广告《Failure》中念出的旁白。这是广告台词，不是赛后采访或自传里的原话。',
    '失败本身不是训练成果。练完后把一次失误说具体：看错了色、选错了公式，还是手法没到位？弄清缘由，才知道下一次该练什么。',
    '耐克广告《Failure》 · 1997年原片存档', 'https://www.youtube.com/watch?v=nvrbQBI4ElI'),
  entry('pierre-de-coubertin', 'sport', ['人生重要的不是凯旋，', '而是奋斗；关键不在于', '赢过，而在于尽力拼过。'],
    'The important thing in life is not the triumph, but the fight; the essential thing is not to have won, but to have fought well.',
    '皮埃尔·德·顾拜旦', 'Pierre de Coubertin', '现代奥林匹克运动的推动者',
    '他参与创立国际奥林匹克委员会，并曾任委员会主席，强调体育对于教育和个人成长的意义。',
    '据国际奥委会所载奥林匹克信条译出。顾拜旦受塔尔博特主教启发，于1908年7月24日在一次招待会上说过略有不同的版本。',
    '对首次参赛者来说，敢坐到赛台前、按规则完成自己的比赛，就是一个能独立于名次衡量的目标。',
    '国际奥委会 · 奥林匹克信条', 'https://www.olympics.com/ioc/faq/olympic-symbol-and-identity/what-is-the-olympic-creed'),
  entry('confucius', 'wisdom', ['学而不思则罔，', '思而不学则殆。'],
    'Learning without thought is labor lost; thought without learning is perilous.',
    '孔子', 'Confucius', '中国春秋时期思想家、教育者',
    '孔子名丘，字仲尼。《论语》保存了孔子及其弟子的许多言行，这一句讨论学习和思考如何相互补足。',
    '出自《论语·为政》。原话谈学习与独立思考的关系，并非评论具体运动。',
    '学完一套公式，问清哪些块换了位置、哪些没有动、为什么这个局面适用。只背动作很难举一反三，只想不动手也很难查出自己理解错在哪里。',
    '中国哲学书电子化计划 · 《论语·为政》', 'https://ctext.org/analects/wei-zheng/zh'),
  entry('zhuangzi-cook-ding', 'wisdom', ['臣之所好者，', '道也，进乎技矣。'],
    'What I care about is the Way, which goes beyond mere skill.',
    '庖丁', 'Cook Ding', '《庄子·养生主》中的寓言人物',
    '庖丁是《庄子》故事中的厨师。他说明自己如何理解所面对的结构，也说到遇上难处理的地方，依然要审慎放慢。',
    '出自《庄子·养生主》“庖丁解牛”一段，是书中人物庖丁的话，不当作庄周本人的直接引语。',
    '新手看见一团杂色，熟手看见角块、棱块和它们的位置关系。但懂规律不等于每一步都要快：陌生局面依旧值得仔细观察。',
    '维基文库 · 《庄子·养生主》原文', 'https://zh.wikisource.org/zh/莊子/養生主'),
  entry('xunzi', 'wisdom', ['不积跬步，', '无以至千里。'],
    'Without taking small steps, you cannot travel a thousand li.',
    '荀子', 'Xunzi', '中国战国时期思想家',
    '荀子名况，是先秦儒家思想家。《劝学》把学习中持续累积的重要性，写成了人们熟悉的跬步和千里之喻。',
    '出自《荀子·劝学》。“跬步”指很小的步子。传本在“至”处也有写作“致”的异文，封面用“至”。',
    '少一次没必要的整颗转体，或练稳一个常错的公式，都比只盯着个人最快那一把更容易落实。重复测一组，看看小改进是否真的留下来了。',
    '维基文库 · 《荀子·劝学篇》原文', 'https://zh.wikisource.org/zh-hans/劝学'),
  entry('george-polya', 'wisdom', ['如果解不了原来的问题，', '就先试着解', '一个相关的问题。'],
    'If you cannot solve the proposed problem, try to solve first some related problem.',
    '乔治·波利亚', 'George Pólya', '数学家、《怎样解题》作者',
    '波利亚出生于匈牙利，研究数学，也长期思考如何教人解决陌生问题。《怎样解题》是他讨论解题方法的著作。',
    '据《怎样解题》中关于“如果你解不出所提出的问题”的段落译出。波利亚建议借较易入手的相关问题重新找到解题线索。',
    '整颗魔方不知道从哪下手，就先只研究一对角块和棱块怎样配好；解决了这一小题，再把方法放回完整复原里。',
    'Princeton University Press · 《怎样解题》章节', 'https://www.degruyterbrill.com/document/doi/10.1515/9781400828678-040/html'),
  entry('herbert-simon', 'wisdom', ['解题，就是换一种方式', '表述问题，', '让解法显现出来。'],
    'Solving a problem simply means representing it so as to make the solution transparent.',
    '赫伯特·西蒙', 'Herbert A. Simon', '研究决策与问题解决的学者',
    '西蒙的工作横跨决策研究、认知科学和计算机科学。他在《人工科学》中讨论了问题的表述方式如何影响求解。',
    '出自《人工科学》第三版讨论“表征”的段落。西蒙自己也提醒，把所有解题都归结为表征可能过于绝对；这是一种有用的思路。',
    '盲拧时，面对的还是那颗魔方，但可以把颜色改写成块的位置关系，再编码成字母序列。问题没变，换一种表述，就知道该记什么。',
    '《人工科学》第三版 · 著作原文', 'https://andymatuschak.org/files/papers/Simon%20-%201996%20-%20The%20Sciences%20of%20the%20Artificial.pdf'),
  entry('richard-feynman', 'wisdom', ['我不能创造的东西，', '我就不理解。'],
    'What I cannot create, I do not understand.',
    '理查德·费曼', 'Richard Feynman', '美国物理学家',
    '费曼曾在加州理工学院任教，因量子电动力学研究获得诺贝尔物理学奖。这里引用的是他留下的黑板字迹。',
    '这句话来自费曼最后留下的黑板。加州理工学院档案中的照片可见两行手写英文。',
    '会跟着视频做还不算检验。试试不看教程主动造出某个局面，再解释公式影响了哪些块、为什么能解开它。',
    '加州理工学院 · 费曼黑板照片', 'https://www.preskill.caltech.edu/talks/APS-April-2018-Feynman-4-3.pdf'),
  entry('wca-spirit', 'extra', ['让全球速拧社群发展壮大，', '为所有人维护', '有趣、公平的竞赛环境。'],
    'Empower the global speedcubing community and uphold a fun and fair competitive environment for all.',
    '世界魔方协会', 'World Cube Association · WCA', '国际魔方竞赛组织',
    'WCA 为魔方比赛制定规则，维护正式成绩数据库，并认证世界各地的比赛。它是组织，不是个人。',
    '据 WCA 官网“关于协会”页面的宗旨译出。这是一条机构声明，作为语录库附录收录，不进入个人名言的每日轮播。',
    '公正不只是裁判的事：尊重同一套规则、不干扰正在比赛的人、主动协助新手，都是选手可以做到的事。',
    '世界魔方协会 · 关于 WCA', 'https://www.worldcubeassociation.org/about/'),
];

const byId = new Map(featuredQuotes.map(quote => [quote.id, quote]));
const rotatingQuotes = featuredQuotes.filter(quote => quote.category !== 'extra');
// Keep the established Shanghai-date schedule for the daily saying.
const anchor = Date.UTC(2026, 10, 29) / 86_400_000;

export function featuredQuoteForDay(date = new Date()) {
  const offset = quoteDay(date) - anchor;
  return rotatingQuotes[((offset % rotatingQuotes.length) + rotatingQuotes.length) % rotatingQuotes.length];
}

export function coverSequenceForDay(date = new Date()) {
  const quoteStart = rotatingQuotes.indexOf(featuredQuoteForDay(date));
  const shortStart = quoteIndex(date);
  const covers = [];
  for (let index = 0; index < rotatingQuotes.length; index++) {
    const quote = rotatingQuotes[(quoteStart + index) % rotatingQuotes.length];
    covers.push({ kind: 'featured', quote });
    const from = Math.floor(index * quotes.length / rotatingQuotes.length);
    const to = Math.floor((index + 1) * quotes.length / rotatingQuotes.length);
    for (let offset = from; offset < to; offset++) {
      covers.push({ kind: 'short', quote: quotes[(shortStart + offset) % quotes.length] });
    }
  }
  return covers;
}

export function featuredQuoteById(id) { return byId.get(id); }

export function quoteHref(quote, page = '') { return `#/quotes/${quote.id}${page ? `/${page}` : ''}`; }

export function resolveFeaturedRoute(route) {
  if (route[0] !== 'quotes') return null;
  if (route.length === 1) return { page: 'library' };
  if (route.length === 2 && route[1] === 'daily') return { page: 'daily' };
  const quote = featuredQuoteById(route[1]);
  const page = route[2] ?? 'cover';
  if (!quote || route.length > 3 || !['cover', 'person', 'meaning'].includes(page) || route[2] === 'cover') return { page: 'missing' };
  return { page, quote };
}
