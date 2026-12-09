/* Original bilingual teaching copy for B2 reading and literature practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "books-literature");
  const groups = [
    ["shelf", "On the Bookshelf", "书架与书籍类型", "Compare kinds of books and different editions.", `
fiction|noun|writing about invented people or events|虚构文学|read fiction/读虚构作品;historical fiction/历史小说;a work of fiction/一部虚构作品|I read fiction to unwind after work./下班后我读虚构作品放松。;Her first book was historical fiction set in a port./她的第一部作品是以港口为背景的历史小说。;The author made clear that it was a work of fiction./作者说明这是一部虚构作品。
non-fiction|noun|writing about real people, facts or events|非虚构作品|read non-fiction/读非虚构作品;a non-fiction book/一本非虚构书;non-fiction section/非虚构书区|I read non-fiction when I want to learn about a place./想了解一个地方时，我会读非虚构作品。;She borrowed a non-fiction book about birds./她借了一本关于鸟类的非虚构书。;The atlas is in the non-fiction section./地图册在非虚构书区。
novel|noun|a long written story about invented people or events|长篇小说|write a novel/写长篇小说;a debut novel/长篇小说处女作;finish a novel/读完一部长篇小说|He wrote a novel set on an island./他写了一部以海岛为背景的长篇小说。;Her debut novel follows two sisters./她的长篇小说处女作讲述了两姐妹的故事。;I finished the novel on the train home./我在回家的火车上读完了这部小说。
short story|noun|a brief work of fiction|短篇小说|a collection of short stories/短篇小说集;write a short story/写短篇小说;publish a short story/发表短篇小说|The library lent me a collection of short stories./图书馆借给我一本短篇小说集。;I wrote a short story about a lost key./我写了一篇关于一把丢失钥匙的短篇小说。;The magazine published her short story in May./杂志五月发表了她的短篇小说。
biography|noun|an account of someone's life written by another person|传记|write a biography/写传记;an authorised biography/经授权的传记;read a biography/读传记|She wrote a biography of a local artist./她为一位当地艺术家写了传记。;The family helped with the authorised biography./家属协助撰写了这部经授权的传记。;I read a biography to learn how the poet grew up./我读了一部传记，想了解这位诗人的成长经历。
memoir|noun|a written account of selected experiences in the author's own life|回忆录|write a memoir/写回忆录;a childhood memoir/童年回忆录;publish a memoir/出版回忆录|She wrote a memoir about her years at sea./她把在海上的那些年写成了回忆录。;His childhood memoir describes life above a shop./他的童年回忆录描写了住在商店楼上的生活。;The teacher published a memoir after retiring./这位老师退休后出版了一部回忆录。
anthology|noun|a collection of selected pieces of writing, often by different authors|文选；选集|a poetry anthology/诗歌选集;compile an anthology/编选集;appear in an anthology/被收入选集|The poetry anthology includes several local writers./这本诗歌选集收录了几位本地作者的作品。;They compiled an anthology of stories about migration./他们编了一本关于迁徙的小说选集。;Her poem appeared in an anthology last year./她的一首诗去年被收入一本选集。
paperback|noun|a book with a flexible paper cover|平装书|buy a paperback/买一本平装书;come out in paperback/推出平装版;a cheap paperback/便宜的平装书|I bought a paperback to take on holiday./我买了一本平装书带去度假。;The novel comes out in paperback next month./这部小说下个月推出平装版。;A cheap paperback was all I needed for the trip./这趟旅行有一本便宜的平装书就够了。
hardback|noun|a book with a stiff cover|精装书|a cloth-bound hardback/布面精装书;buy the hardback/买精装版;publish in hardback/以精装版出版|The cloth-bound hardback felt sturdy./这本布面精装书拿着很结实。;I bought the hardback as a gift./我买了精装版当礼物。;They published the book in hardback first./他们先出版了这本书的精装版。
edition|noun|a particular published version of a book|版本；版次|a first edition/初版;a revised edition/修订版;a limited edition/限量版|The library has a first edition in its archive./图书馆档案室藏有一本初版。;The revised edition adds a chapter on printing./修订版增加了关于印刷的一章。;The limited edition comes with three illustrations./限量版附有三幅插图。
    `],
    ["story", "Inside a Story", "走进故事", "Follow the characters, their conflicts and the ending.", `
plot|noun|the connected events that make up a story|情节|follow the plot/跟上情节;a complex plot/复杂的情节;reveal the plot/透露情节|I could follow the plot even when the names confused me./虽然人名把我弄糊涂了，我还是能跟上情节。;The novel has a complex plot told from three viewpoints./这部小说情节复杂，由三个视角讲述。;The blurb sets the scene without revealing the plot./封底简介交代了背景，没有透露具体情节。
setting|noun|the time and place in which a story happens|故事背景|a coastal setting/海滨背景;choose a setting/选择背景;a historical setting/历史背景|The coastal setting gives the book a quiet mood./海滨背景让这本书有一种宁静的氛围。;The writer chose a setting she knew well./作者选了一个自己熟悉的背景。;A historical setting shapes what the characters can do./历史背景影响了角色能做些什么。
narrator|noun|the person or voice that tells a story|叙述者|a first-person narrator/第一人称叙述者;an unreliable narrator/不可靠的叙述者;change the narrator/更换叙述者|A first-person narrator lets us see only what she knows./第一人称叙述者只让我们看到她所知道的事。;The unreliable narrator leaves out an important detail./不可靠的叙述者漏掉了一个重要细节。;The author changes the narrator halfway through./作者写到一半时换了叙述者。
protagonist|noun|the main character whose actions drive a story|主人公；主角|a young protagonist/年轻的主人公;follow the protagonist/跟随主人公;introduce the protagonist/引出主角|The young protagonist wants to leave the island./年轻的主人公想离开海岛。;We follow the protagonist through three cities./读者跟随主人公走过三座城市。;The first chapter introduces the protagonist at work./第一章引出了正在工作的主人公。
antagonist|noun|a character who opposes the main character|对手；反派角色|the main antagonist/主要对手;a convincing antagonist/可信的反派;confront the antagonist/与对手对峙|The main antagonist is the hero's former friend./主要对手曾是主人公的朋友。;A convincing antagonist needs clear motives./一个可信的反派需要清晰的动机。;She confronts the antagonist near the end./她在接近结尾时和对手正面对峙。
conflict|noun|a struggle or disagreement that drives a story|冲突；矛盾|the central conflict/核心冲突;resolve the conflict/解决冲突;introduce a conflict/引出冲突|The central conflict starts with a land dispute./核心冲突源于一场土地纠纷。;The sisters resolve the conflict by talking openly./姐妹俩通过坦诚交谈化解了冲突。;The opening scene introduces a conflict between friends./开场引出了朋友之间的矛盾。
narrative|noun|the way a story presents connected events|叙事；叙述|a linear narrative/线性叙事;shape the narrative/塑造叙事;follow the narrative/跟上叙事|A linear narrative follows events in time order./线性叙事按时间顺序讲述事件。;The letters shape the narrative in the second half./书信塑造了后半部分的叙事方式。;Short chapters make the narrative easy to follow./短章节让叙事容易跟上。
flashback|noun|a part of a story that returns to an earlier event|闪回；倒叙片段|a childhood flashback/童年闪回;use a flashback/使用闪回;open with a flashback/以闪回开篇|A childhood flashback explains her fear of storms./一段童年闪回解释了她为什么害怕暴风雨。;The writer uses a flashback to reveal the promise./作者用倒叙揭示了那个承诺。;The novel opens with a flashback to their first meeting./小说以两人初次见面的闪回开篇。
suspense|noun|excitement or anxiety about what will happen next|悬念；紧张感|build suspense/营造悬念;create suspense/制造紧张感;keep readers in suspense/让读者悬着心|Short chapters build suspense as the search continues./随着搜寻继续，短章节逐步营造出悬念。;The unopened letter creates suspense./那封没拆开的信制造了悬念。;The final paragraph keeps readers in suspense until the next book./最后一段让读者一直悬着心，等到下一本。
resolution|noun|the part of a story in which its main problems are settled|结局；矛盾的解决|a satisfying resolution/令人满意的结局;reach a resolution/达成解决;an unexpected resolution/意外的结局|The final chapter gives the story a satisfying resolution./最后一章给故事安排了令人满意的结局。;The families finally reach a resolution./两个家庭最终解决了矛盾。;An unexpected resolution made me rethink the opening./意外的结局让我重新审视开头。
    `],
    ["craft", "Literary Craft", "文学表达", "Explore how writers use form, imagery and tone.", `
theme|noun|an important idea explored throughout a work|主题；贯穿作品的思想|a central theme/核心主题;explore a theme/探讨主题;a recurring theme/反复出现的主题|Belonging is a central theme of the novel./归属感是小说的核心主题。;Both stories explore the theme of forgiveness./两篇故事都探讨了宽恕这一主题。;Memory is a recurring theme in her work./记忆是她作品中反复出现的主题。
symbol|noun|an object, image or action that represents a wider idea|象征|a symbol of freedom/自由的象征;use a symbol/使用象征;an obvious symbol/明显的象征|The open cage becomes a symbol of freedom./打开的鸟笼成了自由的象征。;The author uses a broken watch as a symbol./作者用一块坏表作象征。;The locked door is an obvious symbol of exclusion./锁着的门明显象征着排斥。
metaphor|noun|an expression that describes one thing as something else to show a connection|隐喻；暗喻|use a metaphor/使用隐喻;a powerful metaphor/有力的隐喻;an extended metaphor/延伸隐喻|She uses a river as a metaphor for time./她用河流来隐喻时间。;The empty house is a powerful metaphor for grief./空荡荡的房子是表达悲伤的有力隐喻。;The poem develops an extended metaphor about journeys./这首诗围绕旅程展开了一个延伸隐喻。
simile|noun|a comparison between two things using a word such as like or as|明喻|write a simile/写一个明喻;a vivid simile/生动的明喻;recognise a simile/识别明喻|I wrote a simile comparing the clouds to cotton./我写了一处明喻，把云比作棉花。;A vivid simile makes the noisy hall easy to imagine./一个生动的明喻让人很容易想象礼堂有多吵。;We recognised the simile when the writer said the sea was like glass./看到作者说海面像玻璃时，我们认出了这个明喻。
prose|noun|written language arranged in ordinary sentences and paragraphs rather than verse|散文体；非韵文|write in prose/用散文体写;plain prose/朴素的散文体;clear prose/清晰的散文体|She writes in prose as well as in verse./她既写散文也写诗。;His plain prose suits the quiet story./他朴素的文风很适合这个平静的故事。;Clear prose makes a complex argument easier to follow./清晰的散文体让复杂的论证更容易理解。
verse|noun|writing arranged in poetic lines, often following a rhythm|诗体；韵文|write in verse/以诗体写作;free verse/自由诗;a novel in verse/诗体小说|She wrote the tale in verse./她把这个故事写成了诗体。;The anthology includes several poems in free verse./选集中收录了几首自由诗。;I borrowed a novel in verse from the library./我从图书馆借了一本诗体小说。
stanza|noun|a group of lines in a poem, usually separated by a space|诗节|the opening stanza/第一节诗;a four-line stanza/四行诗节;read the final stanza/朗读最后一节|The opening stanza describes a winter garden./第一节描写了一座冬天的花园。;Each four-line stanza ends with a question./每个四行诗节都以一个问题结束。;We read the final stanza aloud twice./我们把最后一节大声读了两遍。
dialogue|noun|the words spoken between characters in a work|对白；对话|natural dialogue/自然的对白;write dialogue/写对白;a line of dialogue/一句对白|Natural dialogue made the scene feel real./自然的对白让场景显得真实。;He writes dialogue by reading it aloud./他写对白时会把它们念出来。;One line of dialogue reveals their disagreement./一句对白揭示了他们之间的分歧。
imagery|noun|language that helps readers imagine sights, sounds or other sensations|意象；感官描写|vivid imagery/生动的意象;use imagery/使用意象;nature imagery/自然意象|Vivid imagery brings the market to life./生动的感官描写让集市活了起来。;The poet uses imagery to suggest cold and silence./诗人用意象让人联想到寒冷和寂静。;Nature imagery runs through the whole collection./自然意象贯穿了整部诗集。
tone|noun|the attitude or feeling suggested by the way something is written|语气；基调|a warm tone/温暖的语气;set the tone/奠定基调;a shift in tone/语气的转变|The narrator adopts a warm tone in the final pages./叙述者在最后几页用了温暖的语气。;The first sentence sets the tone for the story./第一句话奠定了故事的基调。;A sudden shift in tone caught me off guard./语气的突然转变让我措手不及。
    `],
    ["reading", "Reading Together", "阅读与交流", "Find books, read closely and discuss what you discover.", `
borrow|verb|to take something for a limited time with the intention of returning it|借入；借阅|borrow a book/借一本书;borrow from the library/从图书馆借阅;borrow for two weeks/借用两周|I borrowed a book for the train ride./我借了一本书准备在火车上读。;You can borrow from the library with a free card./凭免费借书证就能从图书馆借阅。;We borrowed the novel for two weeks./我们把这本小说借了两周。
browse|verb|to look through books or other items without searching for one specific thing|随意翻看；浏览|browse the shelves/浏览书架;browse a bookshop/逛书店;browse online/在网上浏览|I browsed the shelves before asking for help./我先浏览了书架，再开口求助。;We browsed a bookshop near the station./我们逛了车站附近的一家书店。;I browsed online for reading ideas./我在网上随便看看，找点阅读灵感。
excerpt|noun|a short part taken from a longer work|节选；摘录|read an excerpt/读一段节选;publish an excerpt/发表节选;an excerpt from a novel/小说节选|She read an excerpt at the launch./新书发布会上，她读了一段节选。;The magazine published an excerpt from the memoir./杂志刊登了回忆录的选段。;We discussed an excerpt from a novel in class./我们在课上讨论了一段小说节选。
blurb|noun|a short promotional description of a book, often on its cover|封面或封底简介|read the blurb/看简介;write a blurb/写简介;back-cover blurb/封底简介|I read the blurb before borrowing the book./我借书前先看了简介。;The publisher asked her to write a blurb./出版社请她写一段简介。;The back-cover blurb gave away too much./封底简介透露的情节太多了。
bookmark|noun|an object placed between pages to show where to resume reading|书签|use a bookmark/用书签;slip in a bookmark/夹入书签;make a bookmark/做书签|I used a postcard as a bookmark./我拿一张明信片当书签。;She slipped in a bookmark before closing the book./她合上书前夹了一张书签。;The children made bookmarks from old card./孩子们用旧卡纸做了书签。
annotate|verb|to add written notes to a text|给文本作批注|annotate a passage/给段落加批注;annotate in the margin/在页边批注;annotate while reading/边读边批注|We annotated a passage from the novel./我们给小说中的一个段落作了批注。;He annotated the poem in the margin./他在页边给这首诗加了批注。;I annotate while reading for class./读课堂指定材料时，我会边读边批注。
close reading|noun|detailed examination of the language and structure of a text|细读；精读|do a close reading/做细读;a close reading of a poem/对诗歌的细读;practise close reading/练习细读|We did a close reading of the opening page./我们细读了开篇第一页。;A close reading of the poem revealed a pattern./细读那首诗后，我们发现了一种规律。;We practised close reading by comparing two sentences./我们通过比较两个句子来练习细读。
audiobook|noun|a recording of a book read aloud|有声书|listen to an audiobook/听有声书;download an audiobook/下载有声书;narrate an audiobook/为有声书朗读|I listened to an audiobook on the bus./我在公交车上听了有声书。;We downloaded an audiobook before the trip./出发前我们下载了一本有声书。;She narrated the audiobook herself./这本有声书是她亲自朗读的。
book club|noun|a group that meets to discuss books its members have read|读书会|join a book club/加入读书会;a book club meeting/读书会聚会;start a book club/组建读书会|He joined a book club to meet other readers./他加入读书会是为了认识其他读者。;Our next book club meeting is on Tuesday./读书会下一次聚会在周二。;We started a book club at work./我们在单位组建了一个读书会。
page-turner|noun|a book so engaging that you want to keep reading|令人欲罢不能的书|a real page-turner/一本让人停不下来的书;write a page-turner/写一本引人入胜的书;an unexpected page-turner/意外好读的书|The mystery was a real page-turner./这本悬疑小说让人读得停不下来。;She wrote a page-turner set on a night train./她写了一部以夜班火车为背景、引人入胜的小说。;The short biography turned out to be an unexpected page-turner./这本短传记意外地让人读不释手。
    `],
    ["publishing", "From Draft to Print", "从草稿到出版", "Follow a book from manuscript to reviews.", `
manuscript|noun|the text of a book before publication|书稿；手稿|submit a manuscript/提交书稿;review a manuscript/审阅书稿;an unpublished manuscript/未出版的手稿|I submitted the manuscript in June./我在六月提交了书稿。;The editor reviewed the manuscript over the summer./编辑在夏天审阅了书稿。;The archive holds an unpublished manuscript./档案馆收藏了一份未出版的手稿。
first draft|noun|the earliest complete version of a piece of writing|初稿|write a first draft/写初稿;finish the first draft/完成初稿;a rough first draft/粗略的初稿|I wrote a first draft on the train./我在火车上写了初稿。;She finished the first draft during the holidays./她在假期里完成了初稿。;He showed us a rough first draft of the chapter./他给我们看了这一章的初稿。
revise|verb|to make changes that improve a piece of writing|修订；修改|revise a chapter/修改一章;revise a draft/修订草稿;revise extensively/大幅修订|She revised the chapter to clarify the ending./她修改了这一章，让结尾更清晰。;I revised the draft after hearing everyone's comments./听了大家的意见后，我修改了草稿。;The author revised the opening extensively./作者对开头进行了大幅修订。
proofread|verb|to check a text for spelling, punctuation and similar errors|校对|proofread a text/校对文本;proofread carefully/仔细校对;proofread the final version/校对最终稿|I proofread the text after lunch./我午饭后校对了文本。;She proofread carefully and caught a date error./她仔细校对，发现了一处日期错误。;We proofread the final version before sending it to print./送印前，我们校对了最终稿。
publisher|noun|a person or company that produces and distributes books|出版商；出版社|an independent publisher/独立出版社;find a publisher/寻找出版社;contact a publisher/联系出版社|An independent publisher bought the rights./一家独立出版社买下了版权。;It took him a year to find a publisher./他花了一年才找到出版社。;She contacted a publisher about her poetry collection./她联系出版社商谈自己的诗集。
publish|verb|to make a work available to the public in print or online|出版；发表|publish a novel/出版小说;publish online/在线发表;publish under a pen name/用笔名发表|They published her novel last spring./他们去年春天出版了她的小说。;The magazine publishes new stories online every month./杂志每月在网上发表新的短篇小说。;He published under a pen name for years./他多年来一直用笔名发表作品。
translation|noun|a version of a text in a different language|译本；翻译|an English translation/英译本;read in translation/读译本;a new translation/新译本|The library has an English translation of the novel./图书馆有这部小说的英译本。;We read the story in translation./我们读的是这篇故事的译本。;A new translation came out last year./去年推出了一个新译本。
bestseller|noun|a book that sells in very large numbers|畅销书|become a bestseller/成为畅销书;an international bestseller/国际畅销书;a bestseller list/畅销书榜单|The memoir became a bestseller within weeks./这部回忆录几周内就成了畅销书。;Her first novel was an international bestseller./她的第一部小说是一本国际畅销书。;The book stayed on the bestseller list for months./这本书连续几个月登上畅销书榜单。
book review|noun|an article or talk that describes and evaluates a book|书评|write a book review/写书评;a favourable book review/正面的书评;read a book review/读书评|I wrote a book review for the local paper./我给当地报纸写了一篇书评。;A favourable book review brought more readers to the novel./一篇好评为这部小说带来了更多读者。;She read a book review before ordering a copy./她下单前读了一篇书评。
recommend|verb|to say that something is worth trying or choosing|推荐|recommend a book/推荐一本书;highly recommend/强烈推荐;recommend something to a friend/向朋友推荐某物|Could you recommend a book about islands?/你能推荐一本关于岛屿的书吗？;I highly recommend the author's latest collection./我很推荐这位作者最新的作品集。;She recommended the novel to a friend./她把这部小说推荐给了一位朋友。
    `],
  ];

  const assetRoot = "assets/images/books-literature";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid books-literature translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "books-literature-" + slug(display));
    rows.forEach(([display, partOfSpeech, definition, definitionZh, c, e], index) => {
      const collocations = bilingualPairs(c);
      const examples = bilingualPairs(e);
      vocabulary.push({
        id: ids[index], display, partOfSpeech, ipa: "",
        sense: { definition, definitionZh, cefr: "B2", cefrEvidence: { status: "inferred", reference: topic.taxonomyReferences[0] } },
        collocations: collocations.map(([en]) => en),
        collocationsZh: collocations.map(([, zh]) => zh),
        examples: examples.map(([en]) => en),
        examplesZh: examples.map(([, zh]) => zh),
        relatedWords: [ids[(index + 1) % ids.length], ids[(index + 2) % ids.length]],
        topic: { category: topic.category, subtopic: title },
        scenes: [id], tags: ["books and literature", title, titleZh],
      });
    });
    return {
      id, title, titleZh, subtopic: title, description, image: `${assetRoot}/${id}.webp`,
      accent: topic.accent, accent2: topic.accent2,
      labels: ids.map((wordId, i) => ({ id: wordId, x: 10 + (i % 5) * 19, y: 20 + Math.floor(i / 5) * 45 })),
      visualCards: rows.map(([display, , , definitionZh], i) => ({
        id: ids[i], image: `${assetRoot}/${id}-cards/${slug(display)}.webp`, alt: `${display} · ${definitionZh}`,
      })),
    };
  });

  const idioms = [
    ["read between the lines","to notice a meaning that is suggested without being stated","读出言外之意","Read between the lines and the letter sounds like a warning./读出言外之意，这封信听起来像在警告。;I had to read between the lines to understand her reply./我得读出言外之意才明白她的回复。;The story invites us to read between the lines./故事引导读者体会言外之意。"],
    ["judge a book by its cover","to form an opinion based only on appearance","以貌取人；只看表面","I judged the book by its cover and nearly missed a great story./我只看封面就下判断，差点错过一个好故事。;Don't judge a book by its cover when you meet someone new./初次见面时别以貌取人。;The plain little café taught us not to judge a book by its cover./那家不起眼的小咖啡馆让我们明白了不能光看表面。"],
    ["an open book","a person whose feelings or intentions are easy to understand","心思一目了然的人","My brother is an open book when he is excited./我弟弟一兴奋，心思就一目了然。;I thought she was an open book until she surprised us all./我以为她的心思很好懂，直到她让大家大吃一惊。;Their coach is an open book about what he expects./教练对自己的要求从不藏着掖着。"],
    ["turn over a new leaf","to start behaving in a better or different way","翻开新的一页；重新做人","The protagonist tries to turn over a new leaf after moving away./主人公搬走后，试着翻开生活的新一页。;He turned over a new leaf and began arriving on time./他下决心改变，从此开始准时到达。;She decided to turn over a new leaf and write a little every day./她决定重新开始，每天写一点。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["books-literature"] = { topic, vocabulary, scenes, idioms };
})();
