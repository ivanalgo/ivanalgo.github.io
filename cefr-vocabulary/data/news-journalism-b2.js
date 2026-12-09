/* Original bilingual teaching material for B2 news and journalism practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "news-journalism");
  const groups = [
    ["newsroom", "Inside the Newsroom", "走进新闻编辑部", "Follow the daily work of turning an assignment into a news story.", `
newsroom|noun|a room or department where journalists prepare the news|新闻编辑部|a busy newsroom/忙碌的新闻编辑部;work in a newsroom/在编辑部工作;a local newsroom/本地新闻编辑部|The newsroom grew quiet as the announcement began./公告开始时，编辑部安静下来。;She worked in a newsroom before becoming a teacher./成为老师之前，她在新闻编辑部工作。;A local newsroom sent two reporters to the meeting./一家本地媒体的编辑部派了两名记者参加会议。
assignment|noun|a particular story or task given to a reporter|采访任务；分配的工作|a reporting assignment/报道任务;go on assignment/外出采访;take on an assignment/接下一个任务|My first reporting assignment was a school fair./我的第一个报道任务是采访学校集市。;Maya went on assignment to a coastal town./玛雅去一个海滨小镇出采访任务。;He took on the assignment at short notice./他临时接下了这项任务。
deadline|noun|the latest time at which work must be finished|截止时间；截稿时间|meet a deadline/按时完成;miss the deadline/错过截止时间;a tight deadline/紧迫的截止时间|We met the deadline by cutting the final section./我们删掉了最后一节，赶在截稿前完成了。;The extra interview made us miss the deadline./加做的一次采访让我们错过了截稿时间。;They were working to a tight deadline./他们的截稿时间很紧。
breaking news|noun|important news about something happening now or just reported|突发新闻|a breaking news alert/突发新闻提醒;report breaking news/报道突发新闻;follow breaking news/关注突发新闻|I got a breaking news alert about the bridge closure./我收到一条关于大桥关闭的突发新闻提醒。;The station interrupted its show to report breaking news./电台中断节目，插播突发新闻。;She followed the breaking news while waiting for the train./她等火车时一直在关注这条突发新闻。
headline|noun|the title of a news story|新闻标题|write a headline/拟写新闻标题;a misleading headline/误导性的标题;read the headlines/浏览新闻标题|The editor wrote a short headline for the story./编辑为这篇报道写了一个简短的标题。;A misleading headline made a small delay sound like a crisis./一个误导性的标题把小小的延误说得像一场危机。;I usually read the headlines over breakfast./我通常边吃早饭边浏览新闻标题。
byline|noun|the line on an article that names the writer|作者署名|a shared byline/联合署名;appear in the byline/出现在署名栏;check the byline/查看作者署名|They used a shared byline because both reporters had done interviews./两名记者都做了采访，所以他们联合署名。;Her name appears in the byline under the headline./标题下方的署名栏里有她的名字。;I checked the byline to see who wrote the piece./我查看署名，想知道这篇文章是谁写的。
front page|noun|the first page of a newspaper|报纸头版|make the front page/登上头版;on the front page/在头版;a front-page story/头版报道|The bridge reopening made the front page./大桥重新开放的消息登上了头版。;A picture of the runners appeared on the front page./头版刊登了一张跑步选手的照片。;The editor chose a front-page story about the new library./编辑选了一篇关于新图书馆的报道做头版。
edition|noun|a particular version of a newspaper prepared for a time or place|报纸版本；某版|the morning edition/早报版;a regional edition/地区版;the print edition/纸质版|The vote results came too late for the morning edition./投票结果出来得太晚，没赶上早报版。;The regional edition has an extra page of local sport./地区版多了一页本地体育新闻。;The map appears only in the print edition./这张地图只刊登在纸质版上。
press release|noun|an official written announcement sent to journalists|新闻稿；新闻通稿|issue a press release/发布新闻稿;a company press release/公司新闻稿;quote from a press release/引用新闻稿|The museum issued a press release about its new opening hours./博物馆发布新闻稿，说明新的开放时间。;A company press release confirmed the change of ownership./一份公司新闻稿证实了所有权变更。;The report quotes from the council's press release./报道引用了市议会的新闻稿。
news outlet|noun|an organisation that publishes or broadcasts news|新闻机构；新闻媒体|a local news outlet/本地新闻媒体;an independent news outlet/独立新闻机构;report for a news outlet/为一家媒体做报道|A local news outlet broke the story about the station./一家本地新闻媒体率先报道了车站的消息。;An independent news outlet interviewed both teams./一家独立媒体采访了双方团队。;She reports for a small online news outlet./她为一家小型网络新闻媒体做报道。
    `],
    ["reporting", "Reporting in the Field", "现场采访与信源", "Talk to sources, gather quotes and follow up on unanswered questions.", `
reporter|noun|a person who gathers and presents news stories|记者|a local reporter/本地记者;a sports reporter/体育记者;speak to a reporter/接受记者采访|A local reporter arrived just as the road reopened./道路刚恢复通行，一位本地记者就赶到了。;He is a sports reporter for the evening paper./他是晚报的体育记者。;Several neighbours agreed to speak to a reporter./几位邻居同意接受记者采访。
correspondent|noun|a reporter who covers a particular place or subject|特派记者；专门负责某领域的记者|a foreign correspondent/驻外记者;a political correspondent/政治新闻记者;report as a correspondent/以特派记者身份报道|Our foreign correspondent reported from the capital./我们的驻外记者从首都发回报道。;The political correspondent explained what the vote meant./政治新闻记者解释了这次投票的意义。;She spent two years reporting as a correspondent in Oslo./她在奥斯陆当了两年特派记者。
press conference|noun|an organised event at which journalists can ask questions|记者会；新闻发布会|hold a press conference/举行记者会;at a press conference/在记者会上;call a press conference/召集新闻发布会|The organisers held a press conference before the festival./主办方在节日前举行了新闻发布会。;He answered questions at a press conference on Tuesday./他周二在记者会上回答了问题。;The club called a press conference to announce its new coach./俱乐部召开记者会宣布新教练人选。
interview|noun|a conversation in which someone asks questions for a report|采访；访谈|conduct an interview/进行采访;give an interview/接受采访;a radio interview/广播访谈|We conducted the interview in a quiet café./我们在一家安静的咖啡馆进行了采访。;The artist agreed to give an interview after the show./艺术家同意在展览结束后接受采访。;I heard her talk about the project in a radio interview./我在广播访谈里听到她谈起这个项目。
eyewitness|noun|a person who personally saw an event happen|目击者|an eyewitness account/目击者的叙述;interview an eyewitness/采访目击者;an eyewitness to the incident/事件的目击者|An eyewitness account helped establish when the branch fell./目击者的叙述帮助确定了树枝掉落的时间。;The reporter interviewed an eyewitness outside the shop./记者在商店外采访了一位目击者。;Police asked any eyewitness to the incident to come forward./警方请事件的目击者主动提供情况。
on the record|adverbial phrase|with permission for the information and the speaker's name to be published|可公开引用并注明姓名地|speak on the record/同意具名发言;go on the record/公开表明身份并发言;an on-the-record interview/可具名引用的采访|Two workers agreed to speak on the record./两名工人同意具名发言。;She went on the record about the delays./她同意公开姓名，谈了延误的问题。;The mayor gave an on-the-record interview after the meeting./市长在会后接受了一次可具名引用的采访。
off the record|adverbial phrase|under an agreement that the information will not be published|在约定不公开的情况下|speak off the record/以不公开为条件发言;go off the record/转为不公开谈话;an off-the-record conversation/不公开的谈话|The official would speak only off the record./这位官员只肯在约定不公开的情况下发言。;They agreed to go off the record before discussing details./他们同意转为不公开谈话后再谈细节。;The journalist kept notes from the off-the-record conversation private./记者没有公开这次私下谈话的笔记。
quote|verb|to repeat the exact words someone said or wrote|引用原话|quote a source/引用信源的原话;quote directly/直接引用;quote someone accurately/准确引用某人的话|The article quotes a source who attended the meeting./文章引用了一位参加会议的信源的原话。;She quoted directly from the interview transcript./她直接引用了采访逐字稿。;We replayed the recording to quote him accurately./为了准确引用他的话，我们重听了录音。
anonymous source|noun|a person who provides information without being named in a report|匿名信源|cite an anonymous source/引用匿名信源;protect an anonymous source/保护匿名信源;rely on anonymous sources/依赖匿名信源|The article cites an anonymous source close to the project./文章引用了一位熟悉项目情况的匿名信源。;The editor took care to protect the anonymous source./编辑谨慎地保护了匿名信源。;We couldn't rely on anonymous sources alone./我们不能只依赖匿名信源。
follow up|phrasal verb|to ask for more information or take further action on an earlier matter|跟进；追问|follow up on a lead/跟进线索;follow up with a source/向信源进一步求证;follow up on a question/接着追问|The team followed up on a lead about the station repairs./团队跟进了一条有关车站维修的线索。;I followed up with a source after reading the report./读完报告后，我联系信源进一步求证。;She followed up on her question by asking for dates./她接着追问了具体日期。
    `],
    ["verification", "Checking the Facts", "核查事实", "Check what is known, what remains uncertain and what needs a correction.", `
claim|noun|a statement that something is true, sometimes without proof|说法；声称|make a claim/提出一种说法;support a claim/为说法提供依据;an unverified claim/未经核实的说法|A resident made a claim about the cost of the repairs./一位居民就维修费用提出了一种说法。;The documents support her claim about the dates./这些文件为她关于日期的说法提供了依据。;The editor left the unverified claim out of the article./编辑删去了文章中未经核实的说法。
evidence|noun|facts or information that help show whether something is true|证据；依据|gather evidence/收集证据;strong evidence/有力的证据;evidence to support a claim/支持一种说法的证据|We gathered evidence by comparing photos taken on different days./我们对比了不同日期拍摄的照片来收集证据。;The original recording provides strong evidence./原始录音提供了有力的证据。;Is there any evidence to support that claim?/有什么证据支持这种说法吗？
verify|verb|to check that a specific detail is correct or genuine|核实；验证|verify a date/核实日期;independently verify/独立核实;verify the identity of someone/核实某人的身份|We verified the date with the organiser./我们向主办方核实了日期。;The team could not independently verify the video./团队未能独立核实这段视频。;The reporter verified the identity of the caller./记者核实了来电者的身份。
fact-check|verb|to investigate whether statements made in a story or speech are accurate|核查事实|fact-check an article/核查文章里的事实;fact-check a speech/核查演讲中的说法;fact-check before publication/发布前核查事实|A second reporter fact-checked the article./第二位记者核查了文章中的事实。;They fact-checked the speech using public records./他们查阅公开记录，核实了演讲中的说法。;The team fact-checks long features before publication./团队会在长篇报道发表前核查事实。
cross-check|verb|to test information by comparing it with another source|交叉核对|cross-check figures/交叉核对数字;cross-check with another source/和另一个信源核对;cross-check against records/对照记录核实|We cross-checked the figures with the original budget./我们把数字和原始预算做了交叉核对。;The reporter cross-checked with another source before calling the editor./记者用另一个信源核对后才联系编辑。;The address was cross-checked against public records./地址已和公开记录核对过。
context|noun|the background information that helps explain a fact or event|背景；上下文|provide context/补充背景;in context/放在语境中;take something out of context/断章取义|The dates provide context for the rise in prices./这些日期为价格上涨提供了背景。;The comment sounds different when you read it in context./把这句话放回上下文里读，意思就不一样了。;The short clip took her remarks out of context./这段短视频断章取义地截取了她的话。
misleading|adjective|likely to make someone believe something inaccurate|误导性的|a misleading impression/误导性的印象;potentially misleading/可能产生误导;misleading information/误导性信息|The cropped graph gives a misleading impression of the change./这张裁剪过的图表让人误判了变化幅度。;The editor said the comparison was potentially misleading./编辑认为这一对比可能产生误导。;They updated the page to remove misleading information./他们更新了页面，删掉了误导性信息。
rumour|noun|unconfirmed information that people pass from person to person|传言；传闻|spread a rumour/传播传言;deny a rumour/否认传闻;an unconfirmed rumour/未经证实的传言|A message in the group chat spread the rumour quickly./群聊里的一条消息让传言迅速传开。;The school denied a rumour about the building closing./学校否认了校舍要关闭的传闻。;The editor refused to print an unconfirmed rumour./编辑拒绝刊登未经证实的传言。
debunk|verb|to show that a widely repeated claim is false|揭穿；驳斥|debunk a myth/破除误解;debunk a false claim/驳斥不实说法;debunk a rumour/辟谣|The article debunks a myth about the bridge's age./这篇文章澄清了关于大桥建成年份的误解。;The engineer debunked the false claim with original plans./工程师用原始图纸驳斥了不实说法。;The team debunked the rumour by finding the full interview./团队找到完整采访，澄清了传言。
correction|noun|a notice stating and fixing an error in a published report|更正；勘误|issue a correction/发布更正;print a correction/印发更正;a correction notice/更正说明|The website issued a correction after a reader flagged the error./一位读者指出错误后，网站发出了更正。;The paper printed a correction in its next issue./报纸在下一期刊登了更正。;A correction notice explains why the total has changed./更正说明解释了总数为什么变了。
    `],
    ["publishing", "From Draft to Broadcast", "编辑与发布", "Prepare stories for print, online publication, radio and live broadcasts.", `
edit|verb|to prepare writing for publication by improving or shortening it|编辑；修改|edit a report/编辑报道;edit for length/为控制篇幅而删改;edit a piece of writing/修改一篇文章|I edited the report after the figures came in./拿到数字后，我修改了报道。;The desk edited the piece for length before printing it./印刷前，编辑部删改了这篇文章以控制篇幅。;She edits each piece of writing for clarity./她会修改每篇文章，使意思更清楚。
draft|noun|an early version of a piece of writing|草稿|a first draft/初稿;a rough draft/粗稿;revise a draft/修改草稿|The first draft focused on the cost of the repairs./初稿主要讲维修费用。;She sent a rough draft to the editor before lunch./午饭前，她给编辑发了一份粗稿。;I revised the draft after reading the interview notes./看过采访笔记后，我修改了草稿。
angle|noun|the particular aspect or perspective a news story focuses on|报道角度；切入点|find an angle/找报道角度;a local angle/本地切入点;a fresh angle/新颖的角度|We found an angle by talking to people who use the route./和走这条路线的人聊过后，我们找到了报道角度。;The newspaper wanted a local angle on the national story./报社想从本地角度报道这则全国新闻。;The student's interview offered a fresh angle on the opening./对这位学生的采访提供了一个报道开幕的新角度。
caption|noun|a short piece of text that explains a picture|图片说明|write a caption/撰写图片说明;a photo caption/照片说明;add a caption/加上图片说明|The photographer wrote a caption identifying the bridge./摄影记者写了一段说明，标出照片里的桥名。;The photo caption gives the date of the festival./照片说明标注了节日的日期。;Please add a caption before uploading the image./上传图片前请加上说明。
publish|verb|to make written or visual material available to the public|发布；刊登|publish a story/发布报道;publish online/在网上发布;publish an update/发布更新|They published the story after confirming the names./查实姓名后，他们发布了报道。;The photos were published online that evening./当天晚上，照片发布到了网上。;The paper published an update when the route reopened./道路恢复通行时，报纸发布了更新。
broadcast|verb|to send a programme to an audience by radio, television or similar means|广播；播出|broadcast live/现场直播;broadcast on radio/在电台播出;broadcast a programme/播出节目|The station broadcast the concert live./电台直播了音乐会。;The interview was first broadcast on local radio./这段访谈最早在本地电台播出。;They broadcast a programme about community gardens./他们播出了一档关于社区花园的节目。
live coverage|noun|reporting on an event as it happens|现场报道；实时报道|provide live coverage/提供现场报道;live coverage of an event/活动的实时报道;follow live coverage/关注实时报道|Several stations provided live coverage from the square./多家电视台在广场进行现场报道。;I watched live coverage of the opening ceremony./我看了开幕式的现场报道。;Commuters followed live coverage of the road closure./通勤者关注着封路的实时报道。
news bulletin|noun|a short radio or television programme reporting the latest news|新闻简报；简短新闻节目|an hourly news bulletin/每小时新闻简报;read the news bulletin/播读新闻简报;a short news bulletin/简短的新闻播报|The station airs an hourly news bulletin in the morning./这家电台上午每小时播一次新闻简报。;She reads the news bulletin before the weather./她在天气预报前播读新闻简报。;A short news bulletin interrupted the music./一段新闻简报打断了音乐节目。
subscribe|verb|to sign up to receive or access a publication regularly|订阅|subscribe to a newspaper/订阅报纸;subscribe online/在线订阅;subscribe to a newsletter/订阅电子通讯|My parents subscribe to the local newspaper./我父母订阅了本地报纸。;Readers can subscribe online for a year at a time./读者可以在线按年订阅。;I subscribed to a newsletter about local transport./我订阅了一份关于本地交通的电子通讯。
archive|noun|a collection of past records kept for later use|档案；档案库|a newspaper archive/报纸档案库;search the archive/检索档案;keep an archive/保存档案|We looked up the opening date in the newspaper archive./我们在报纸档案库里查到了开放日期。;You can search the archive by year and name./你可以按年份和姓名检索档案。;The station keeps an archive of its interviews./这家电台保存着历次访谈的档案。
    `],
    ["ethics", "Ethics and Public Trust", "新闻伦理与公众信任", "Discuss fairness, editorial judgement and responsibility to the public.", `
impartial|adjective|treating different sides fairly without favouring one|公正的；不偏不倚的|remain impartial/保持公正;an impartial report/公正的报道;an impartial observer/公正的观察者|The presenter remained impartial during the debate./主持人在辩论中保持公正。;Readers expected an impartial report on the dispute./读者希望看到一篇公正的争议报道。;An impartial observer attended the count./一位公正的观察员见证了计票过程。
bias|noun|a tendency to favour one viewpoint, often unfairly|偏见；偏向|show bias/表现出偏向;political bias/政治偏向;avoid bias/避免偏见|The report showed bias in its choice of experts./这篇报道在专家的选择上带有偏向。;Readers complained about political bias in the coverage./读者抱怨报道带有政治偏向。;We compared reports from several outlets to avoid bias./我们对照了多家媒体的报道，以尽量避免偏见。
objectivity|noun|the practice of basing judgement on facts rather than personal feelings|客观性|maintain objectivity/保持客观;journalistic objectivity/新闻客观性;question the objectivity of a report/质疑报道的客观性|It took care to maintain objectivity when reporting on a familiar school./报道自己熟悉的学校时，需要格外注意保持客观。;The students discussed how journalistic objectivity works in practice./学生们讨论了新闻客观性在实践中如何体现。;The committee questioned the objectivity of the report./委员会质疑了这篇报道的客观性。
public interest|noun|the benefit or welfare of the general public|公共利益|serve the public interest/服务公共利益;in the public interest/符合公共利益;a matter of public interest/关系公共利益的事项|The editor asked whether the story served the public interest./编辑问这篇报道是否服务于公共利益。;She argued that publishing the costs was in the public interest./她认为公开这笔费用符合公共利益。;How the funds are spent is a matter of public interest./这些经费怎么花关系到公共利益。
privacy|noun|the ability to keep personal information or activities from public attention|隐私|respect someone's privacy/尊重某人的隐私;protect privacy/保护隐私;an invasion of privacy/侵犯隐私|We removed the address to respect the family's privacy./为了尊重这家人的隐私，我们删去了地址。;The editor changed some details to protect the witness's privacy./编辑改动了一些细节，以保护目击者的隐私。;She felt that publishing her private messages was an invasion of privacy./她觉得公开她的私人信息侵犯了隐私。
consent|noun|permission given freely and with an understanding of what is involved|同意；许可|give consent/给予同意;obtain consent/征得同意;withdraw consent/撤回同意|The resident gave consent to use her photograph./这位居民同意使用她的照片。;We obtained consent before recording the interview./在录音前，我们征得了采访对象的同意。;He withdrew consent for the team to use his photograph before publication./在刊发之前，他撤回了允许团队使用他照片的授权。
undercover|adjective|working without revealing your real identity or purpose|隐瞒身份进行的；卧底的|an undercover journalist/卧底记者;an undercover investigation/卧底调查;go undercover/隐瞒身份进行调查|An undercover journalist reported on working conditions at the market./一名卧底记者报道了市场里的工作条件。;The editor discussed the risks of an undercover investigation./编辑讨论了卧底调查的风险。;The documentary explains why the reporter went undercover./纪录片解释了记者为什么隐瞒身份进行调查。
expose|verb|to reveal something wrong that has been kept hidden|揭露；曝光|expose wrongdoing/揭露不当行为;expose a problem/曝光问题;expose the truth/揭露真相|The documents helped expose wrongdoing in the tender process./这些文件帮助揭露了招标过程中的不当行为。;The series exposed a problem with the repairs./这组报道曝光了维修中的一个问题。;The journalist spent months gathering records to expose the truth./记者花了好几个月收集记录，为的是揭露真相。
accountability|noun|the duty to explain your decisions and accept responsibility for them|问责；承担责任|demand accountability/要求问责;ensure accountability/确保有人负责;public accountability/对公众负责|Residents demanded accountability after the budget rose./预算上涨后，居民要求问责。;Regular reporting helps ensure accountability./定期汇报有助于确保有人对决策负责。;Open hearings are one way to improve public accountability./公开听证是促进对公众负责的一种方式。
editorial|noun|an article that gives a publication's official opinion|社论|write an editorial/撰写社论;publish an editorial/发表社论;an editorial on a topic/关于某话题的社论|The editor wrote an editorial about the library closure./编辑就图书馆关闭一事写了一篇社论。;The paper published an editorial calling for better bus services./报纸发表社论，呼吁改善公交服务。;An editorial on housing appeared beside an unrelated news report./一篇关于住房的社论刊在一则无关的新闻报道旁边。
    `],
  ];

  const assetRoot = "assets/images/news-journalism";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid news-journalism translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const sources = { newsroom: 0, reporting: 0, verification: 1, publishing: 2, ethics: 2 };
  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "news-journalism-" + slug(display));
    rows.forEach(([display, partOfSpeech, definition, definitionZh, c, e], index) => {
      const collocations = bilingualPairs(c);
      const examples = bilingualPairs(e);
      vocabulary.push({
        id: ids[index], display, partOfSpeech, ipa: "",
        sense: { definition, definitionZh, cefr: "B2", cefrEvidence: { status: "inferred", reference: topic.taxonomyReferences[sources[id]] } },
        collocations: collocations.map(([en]) => en),
        collocationsZh: collocations.map(([, zh]) => zh),
        examples: examples.map(([en]) => en),
        examplesZh: examples.map(([, zh]) => zh),
        relatedWords: [ids[(index + 1) % ids.length], ids[(index + 2) % ids.length]],
        topic: { category: topic.category, subtopic: title },
        scenes: [id], tags: ["news and journalism", title, titleZh],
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
    ["hit the headlines","to become the subject of widespread news attention","成为头条新闻","The missing painting hit the headlines when it turned up in a loft./那幅失踪的画在阁楼里被发现后，登上了新闻头条。;The small club hit the headlines after its surprise win./这家小俱乐部爆冷获胜后成了头条新闻。;The proposal hit the headlines long before the vote./这项提案早在投票前就成了头条新闻。"],
    ["hot off the press","very recently printed, published or announced","刚刚出版；新鲜出炉","The festival guide is hot off the press./节日指南刚刚印出来。;Here's our latest issue, hot off the press./这是我们的最新一期，刚印好。;The figures were hot off the press when the presenter read them out./主持人播报时，那些数字才刚刚公布。"],
    ["bury the lede","to put the most important information too far down in a story","把最重要的信息藏在后面","Don't bury the lede: the station is reopening tomorrow./别把重点放到后面：车站明天就重新开放。;She buried the lede by putting the result in the last paragraph./她把结果放在最后一段，埋没了最重要的信息。;The editor moved the announcement to the top so we wouldn't bury the lede./编辑把公告挪到开头，以免最重要的信息被淹没。"],
    ["go to press","to reach the point when a publication is ready to be printed","付印；送印","The issue went to press before the votes were counted./选票统计完成前，这一期已经付印。;We have one hour before the paper goes to press./距离报纸送印还有一个小时。;The editor checked the names once more just before they went to press./即将付印前，编辑又核对了一遍人名。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["news-journalism"] = { topic, vocabulary, scenes, idioms };
})();
