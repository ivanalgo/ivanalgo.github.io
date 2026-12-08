/* Original bilingual teaching copy for B2 study and exam practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "study-skills");
  const groups = [
    ["planning", "Planning Your Study", "学习计划", "Set priorities and divide your work into manageable sessions.", `
study schedule|noun|a plan showing when you will study different subjects|学习时间表|make a study schedule/制定学习时间表;stick to a study schedule/按学习时间表执行;adjust your study schedule/调整学习时间表|I made a study schedule before the term started./开学前我制定了学习时间表。;It was easier to stick to my study schedule once I added breaks./加上休息时间后，我更容易按计划学习了。;I adjusted my study schedule when my work shifts changed./工作班次变了，我就调整了学习时间表。
deadline|noun|the latest time by which work must be completed|截止时间|meet a deadline/赶上截止时间;miss a deadline/错过截止时间;extend a deadline/延长截止时间|We worked in pairs to meet the Friday deadline./我们两人一组赶在周五的截止时间前完成。;I missed the deadline because I uploaded the wrong file./我上传错了文件，错过了截止时间。;The tutor extended the deadline by two days./导师把截止时间延长了两天。
prioritise|verb|to decide which tasks matter most and do them first|确定优先顺序；优先处理|prioritise urgent tasks/优先处理紧急任务;prioritise revision/优先复习;learn to prioritise/学会分轻重缓急|I prioritised the topics I found hardest./我优先处理了自己觉得最难的主题。;She prioritised revision over extra reading this week./这周她优先复习，把拓展阅读放在后面。;Once I learnt to prioritise, I stopped starting with the easiest task./学会分轻重缓急后，我不再总从最简单的任务开始。
allocate|verb|to set aside time or resources for a particular purpose|分配；划拨|allocate time for revision/分配复习时间;allocate twenty minutes/留出二十分钟;allocate resources/分配资源|I allocated time for revision on three evenings./我留出三个晚上的时间复习。;Allocate twenty minutes to check your work./留出二十分钟检查答案。;Our group allocated its resources to the chapters we were weakest on./我们小组把学习资源分配给了最薄弱的章节。
workload|noun|the amount of work you have to do|工作量；学习任务量|manage your workload/管理任务量;a heavy workload/繁重的任务;reduce the workload/减轻任务量|Writing a short list helped me manage my workload./列一张简短的清单帮助我管理学习任务。;I had a heavy workload in the last week of term./学期最后一周我的学习任务很重。;Sharing the reading reduced the workload for everyone./分头阅读减轻了每个人的任务量。
milestone|noun|an important point that marks progress towards a goal|阶段性目标；里程碑|reach a milestone/达到阶段性目标;set a milestone/设定阶段性目标;an important milestone/重要里程碑|Finishing my first practice paper was a milestone./做完第一套练习卷是个阶段性成果。;We set a milestone for the first draft./我们给初稿设定了一个阶段目标。;Reading a whole chapter unaided was an important milestone for her./独立读完一整章对她来说是个重要里程碑。
study session|noun|a period of time spent studying|一段学习时间；一次学习活动|a focused study session/一段专注学习时间;plan a study session/安排一次学习;group study session/小组学习活动|I fit in a focused study session before dinner./晚饭前我抽空专注学了一会儿。;We planned a study session for Saturday morning./我们安排周六上午一起学习。;The group study session ended with a short quiz./小组学习以一个简短测验收尾。
break down|phrasal verb|to divide something difficult into smaller parts|把……拆分成小部分|break down a task/拆分任务;break a topic down into steps/把主题拆解成步骤;break down a problem/拆解问题|I broke down the essay task into three short jobs./我把写论文的任务拆成了三件小事。;She broke the topic down into steps we could follow./她把主题拆解为我们能跟上的几个步骤。;A diagram helped us break down the problem./一张图帮助我们拆解了这个问题。
procrastinate|verb|to delay doing something you know you should do|拖延|tend to procrastinate/容易拖延;stop procrastinating/停止拖延;procrastinate over a task/拖着不做一项任务|I tend to procrastinate when a task feels vague./任务不够明确时，我容易拖延。;Leaving my phone outside helped me stop procrastinating./把手机放在外面帮我停止拖延。;He procrastinated over the essay until the night before it was due./他把论文拖到了截止前一晚。
stay on track|phrase|to keep making progress according to a plan|按计划推进|help someone stay on track/帮助某人按计划推进;stay on track with revision/按计划复习;find it hard to stay on track/难以按计划推进|A weekly check-in helped me stay on track./每周回顾一次帮助我按计划推进。;We stayed on track with revision by meeting after class./我们通过课后见面，让复习按计划进行。;Without clear goals I found it hard to stay on track./没有明确目标，我很难按计划推进。
    `],
    ["notes", "Reading & Note-taking", "阅读与笔记", "Find the main ideas and put them into your own words.", `
take notes|phrase|to write down important information while listening or reading|记笔记|take notes during a lecture/听课时记笔记;take brief notes/简要记笔记;take notes by hand/手写笔记|I took notes during the lecture on climate./我在气候专题讲座上记了笔记。;She took brief notes on the arguments in each chapter./她简要记下了每章的主要论点。;I take notes by hand when the class is small./小班上课时，我会手写笔记。
annotate|verb|to add short notes to a text or image|批注；注释|annotate a text/批注文本;annotate a diagram/给图加注释;annotate in the margin/在页边批注|We annotated the text before discussing it./讨论前我们先给文章做了批注。;I annotated the diagram with three short labels./我给图加了三个简短标签。;He annotated in the margin so the main text stayed readable./他在页边批注，这样正文仍然清楚。
highlight|verb|to mark a part of text so it is easy to notice|标亮；划重点|highlight key terms/标亮关键词;highlight a passage/标亮一段文字;highlight in yellow/用黄色标亮|I highlighted key terms in the glossary./我把词汇表里的关键词标亮了。;She highlighted a passage that answered our question./她标亮了一段能回答我们问题的文字。;I highlighted dates in yellow and names in blue./我用黄色标日期，用蓝色标姓名。
summarise|verb|to give the main points in a shorter form|概述；总结|summarise the main points/概括要点;summarise in one sentence/用一句话概括;summarise in your own words/用自己的话概括|Can you summarise the main points without looking at the slides?/你能不看幻灯片就概括要点吗？;We each summarised the article in one sentence./我们每人用一句话概括了这篇文章。;I summarised the chapter in my own words./我用自己的话概括了这一章。
paraphrase|verb|to express the same meaning using different words|改述；换一种说法|paraphrase a sentence/改述一个句子;paraphrase an idea/换种说法表达一个观点;paraphrase accurately/准确改述|The task asked us to paraphrase the opening sentence./任务要求我们换一种说法表达开头那句话。;I paraphrased the idea before explaining why I disagreed./我先改述那个观点，再解释为什么不同意。;It takes practice to paraphrase accurately without changing the meaning./要不改变原意地准确改述，需要练习。
outline|noun|a plan showing the main points and order of a piece of work|提纲；大纲|write an outline/写提纲;a brief outline/简要提纲;an essay outline/作文提纲|I wrote an outline before starting the report./写报告前我先列了提纲。;She drew up a brief outline on the back of an envelope./她在信封背面写了个简要提纲。;My tutor commented on the essay outline before I wrote the first draft./写初稿前，导师点评了我的作文提纲。
key point|noun|one of the most important ideas in something|要点|identify key points/找出要点;explain a key point/解释一个要点;miss a key point/遗漏要点|We identified the key points before reading the examples./我们先找出要点，再看例子。;She explained a key point with a drawing on the board./她用黑板上的一幅图解释了一个要点。;I missed a key point because I was still copying the previous slide./我还在抄上一页幻灯片，漏听了一个要点。
mind map|noun|a diagram that links ideas around a central topic|思维导图|draw a mind map/画思维导图;expand a mind map/扩展思维导图;use a mind map/使用思维导图|We drew a mind map with the main topic in the centre./我们画了一张思维导图，把主题放在中央。;I expanded the mind map as I found more examples./找到更多例子后，我扩展了思维导图。;He used a mind map to show how the chapters were connected./他用思维导图展示了章节之间的联系。
reference|noun|details that identify a source used in a piece of work|参考资料条目；引用出处|cite a reference/注明出处;check your references/检查参考资料;provide a full reference/提供完整出处|She cited a reference for the figures in her report./她注明了报告里这些数据的出处。;I checked my references before sending the draft./提交草稿前，我检查了参考资料条目。;The author provided a full reference for each quotation./作者给每处引文都提供了完整出处。
skim|verb|to read quickly to get the general meaning|略读；浏览大意|skim an article/略读文章;skim the headings/浏览标题;skim for the main idea/略读以找出主旨|I skimmed the article before deciding whether to read it closely./我先略读了文章，再决定是否细读。;Skim the headings to see how the chapter is organised./先浏览标题，看看这一章是怎么组织的。;We skimmed the first page for the main idea./我们略读第一页，了解大意。
    `],
    ["revision", "Revision & Memory", "复习与记忆", "Retrieve what you know and plan when to review again.", `
revise|verb|to study again material you have already learnt before a test|复习|revise for an exam/为考试复习;revise a chapter/复习一章;revise with a friend/和朋友一起复习|I revised for the exam in the library./我在图书馆备考。;She revised the first chapter on the bus./她在公交车上复习了第一章。;I prefer to revise with a friend who can quiz me./我喜欢和能考我的朋友一起复习。
active recall|noun|the practice of retrieving information from memory instead of rereading it|主动回忆|use active recall/使用主动回忆;practise active recall/练习主动回忆;an active recall exercise/主动回忆练习|I use active recall by closing the book before answering./我先合上书，再凭记忆回答。;We practised active recall with short questions after class./下课后我们用简短的问题练习主动回忆。;Naming all the stages from memory was an active recall exercise./凭记忆说出所有阶段是一项主动回忆练习。
spaced repetition|noun|reviewing the same material at intervals over time|间隔重复|use spaced repetition/采用间隔重复;a spaced repetition schedule/间隔复习计划;combine flashcards with spaced repetition/把闪卡和间隔重复结合起来|She used spaced repetition to review irregular verbs./她用间隔重复来复习不规则动词。;My spaced repetition schedule brings the cards back a few days later./我的间隔复习计划会在几天后安排我重看这些卡片。;We combined flashcards with spaced repetition in our vocabulary class./词汇课上，我们把闪卡和间隔重复结合起来。
flashcard|noun|a card with a prompt on one side and information on the other|学习闪卡|make flashcards/制作闪卡;review a flashcard/复习一张闪卡;a deck of flashcards/一套闪卡|I made flashcards for the words I kept mixing up./我为总是混淆的单词做了闪卡。;Review each flashcard before turning it over./先想一遍闪卡上的问题，再翻面。;He carried a small deck of flashcards on the train./他坐火车时随身带了一小套闪卡。
mnemonic|noun|a word, phrase or pattern that helps someone remember information|记忆口诀；助记法|use a mnemonic/使用助记法;invent a mnemonic/编一个记忆口诀;a simple mnemonic/简单的助记法|I used a mnemonic to remember the order of the steps./我用口诀记住了步骤顺序。;The children invented a mnemonic for the colours./孩子们编了个口诀来记颜色。;A simple mnemonic helped me recall all four terms./一个简单的助记法帮我回忆起这四个术语。
drill|noun|a repeated exercise used to practise a skill|反复练习；专项训练|a pronunciation drill/发音练习;do a drill/做一项专项练习;a short grammar drill/简短的语法操练|We finished the lesson with a pronunciation drill./课程以一项发音练习结束。;He did a short drill on the scales every morning./他每天早上都做一会儿音阶练习。;The teacher put a short grammar drill on the board./老师在黑板上写了一项简短的语法练习。
self-test|noun|a test you give yourself to check what you know|自测|take a self-test/做一次自测;a quick self-test/快速自测;check your answers after a self-test/自测后核对答案|I took a self-test at the end of each unit./每学完一单元，我就做一次自测。;A quick self-test showed that I still confused the two terms./一次快速自测发现我还是会混淆这两个术语。;Check your answers after the self-test and note any errors./自测后核对答案，记下错题。
weak spot|noun|an area in which your knowledge or skill is less strong|薄弱点|identify a weak spot/找出薄弱点;work on your weak spots/弥补薄弱点;a particular weak spot/某个明显的短板|The quiz helped me identify a weak spot in my revision./这次测验帮我找出了复习中的一个薄弱点。;I worked on my weak spots before trying another paper./做下一套试卷前，我先补了补短板。;Spelling was a particular weak spot for me./拼写是我明显的短板。
go over|phrasal verb|to look at or discuss something again, often carefully|复查；复习一遍|go over your notes/复习笔记;go over the answers/过一遍答案;go over a difficult point/再讲一遍难点|I went over my notes before the morning lesson./早上的课开始前，我把笔记过了一遍。;We went over the answers in pairs./我们两人一组核对了答案。;Could we go over that difficult point once more?/我们可以再讲一遍那个难点吗？
cram|verb|to try to learn a lot of material in a short time before a test|临时突击学习；临时抱佛脚|cram for an exam/临时突击备考;cram the night before/前一晚临时突击;try to cram everything in/想在短时间内把所有内容学完|He crammed for the exam on the train./他在火车上临时突击备考。;I used to cram the night before every test./我以前每次考试都在前一晚临时抱佛脚。;Trying to cram everything in left me too tired to concentrate./临时想把所有内容都学完，把我累得无法集中注意力。
    `],
    ["exam-day", "In the Exam Room", "考场应对", "Read instructions, pace your answers and manage your nerves.", `
mock exam|noun|a practice exam designed to feel like the real one|模拟考试|sit a mock exam/参加模拟考试;a timed mock exam/限时模拟考试;review a mock exam/讲评模拟考试|We sat a mock exam in the same hall as the final./我们在期末考试的同一间大厅里参加了模拟考试。;A timed mock exam helped me practise pacing myself./一次限时模拟考试帮我练习了如何分配时间。;The tutor reviewed the mock exam with us on Friday./导师周五和我们一起讲评了这次模拟考。
past paper|noun|the questions from an exam that took place in a previous year|历年真题试卷|work through a past paper/做一套历年真题;download a past paper/下载一套历年真题;compare past papers/比较历年试卷|I worked through a past paper without checking my notes./我没有查笔记，独立做完了一套历年真题。;We downloaded a past paper from the school website./我们从学校网站下载了一套历年试卷。;Comparing past papers helped me understand the format./比较历年试卷让我了解了考试形式。
instructions|noun|information telling you what to do and how to do it|说明；作答要求|read the instructions/阅读说明;follow the instructions/按要求作答;ignore the instructions/不理会说明|Read the instructions before you turn the page./翻页前先读作答说明。;I lost time because I didn't follow the instructions correctly./我没按要求操作，浪费了时间。;She ignored the instructions and wrote in the wrong box./她没有看说明，把答案写错了位置。
time limit|noun|the maximum amount of time allowed for an activity|时间限制|set a time limit/设定时间限制;within the time limit/在规定时间内;exceed the time limit/超过时间限制|I set a time limit for each practice question./我给每道练习题都设了限时。;We had to finish the essay within the time limit./我们必须在规定时间内写完作文。;The recording was rejected because it exceeded the time limit./录音超过时限，未被接受。
multiple-choice question|noun|a question asking you to select an answer from a set of options|选择题|answer a multiple-choice question/回答一道选择题;design multiple-choice questions/设计选择题;a set of multiple-choice questions/一组选择题|Read every option before answering a multiple-choice question./回答选择题前先看完所有选项。;It took me longer to design multiple-choice questions than I expected./设计选择题比我预想的更费时间。;The first section contains a set of multiple-choice questions./第一部分包含一组选择题。
short answer|noun|a brief written response to a question|简答；简短答案|write a short answer/写简答;a short-answer question/一道简答题;give a short answer/作简短回答|Write a short answer in the space below./请在下方空白处写简答。;The test ended with a short-answer question about the graph./考试最后是一道关于图表的简答题。;I gave a short answer with one example./我简短作答，并举了一个例子。
invigilator|noun|a person who supervises people taking an exam|监考人员|ask the invigilator/询问监考人员;an exam invigilator/一名监考员;the invigilator announces the time/监考员报时|I asked the invigilator for another sheet of paper./我向监考人员要了另一张纸。;An exam invigilator checked our identification at the door./一名监考员在门口核验了我们的身份。;The invigilator announced that five minutes remained./监考员宣布还剩五分钟。
hand in|phrasal verb|to give work or a document to the person who is collecting it|上交；交卷|hand in your work/上交作业;hand in an exam paper/交卷;hand something in on time/准时提交某物|Remember to hand in your work before you leave./离开前记得上交作业。;I handed in my exam paper two minutes early./我提前两分钟交了卷。;She handed her report in on time despite the delay./尽管有延误，她还是准时交了报告。
exam nerves|noun|a feeling of anxiety before or during an exam|考试紧张|calm your exam nerves/缓解考试紧张;deal with exam nerves/应对考试紧张;experience exam nerves/感到考试紧张|Arriving early helped calm my exam nerves./提前到场帮我缓解了考试紧张。;She dealt with exam nerves by starting with a familiar question./她从熟悉的题目开始，借此缓解紧张。;Even well-prepared students can experience exam nerves./即使准备充分的学生也可能在考试时紧张。
compose yourself|phrase|to become calm and in control of your feelings again|让自己镇定下来|take a moment to compose yourself/花一点时间让自己镇定;try to compose yourself/尽量平静下来;pause to compose yourself/停一停让自己镇定|I took a moment to compose myself before opening the paper./打开试卷前，我花了一点时间让自己镇定下来。;She tried to compose herself after hearing the announcement./听完通知，她努力让自己平静下来。;He paused to compose himself before answering aloud./他停了一下，让自己镇定下来，再开口回答。
    `],
    ["results", "Results & Feedback", "成绩与反馈", "Understand marks, learn from feedback and plan your next attempt.", `
mark|verb|to check a student's work and judge its quality or give it a score|批改；给……打分|mark an exam paper/批改试卷;mark homework/批改作业;mark work consistently/按统一标准评分|Two teachers marked each exam paper./每份试卷由两位老师批改。;She spent the afternoon marking homework./她下午一直在批改作业。;The marking guide helps tutors mark work consistently./评分指南帮助导师按统一标准评分。
score|noun|the number of points you get in a test or assessment|分数；得分|get a high score/拿到高分;a test score/测试分数;compare scores/比较分数|I got a high score on the listening test./我在听力测试中拿了高分。;His test score improved after several weeks of practice./练习几周后，他的测试分数提高了。;We compared our scores from two practice papers./我们比较了两套练习卷的得分。
pass mark|noun|the minimum score needed to pass a test|及格分数；及格线|reach the pass mark/达到及格线;fall below the pass mark/低于及格线;set the pass mark/设定及格线|We had to reach the pass mark in each section./我们每个部分都必须达到及格线。;I fell just below the pass mark on my first attempt./第一次考时，我差一点及格。;The department set the pass mark at fifty per cent./系里把及格线定在百分之五十。
feedback|noun|comments about your work that help you judge or improve it|反馈意见|get detailed feedback/获得详细反馈;give constructive feedback/给出建设性的反馈;act on feedback/根据反馈改进|I got detailed feedback on my first draft./我收到了对初稿的详细反馈。;Our tutor gave constructive feedback on the presentation./导师对这次展示给出了建设性的反馈。;She acted on the feedback and added clearer examples./她根据反馈补上了更清楚的例子。
marking criteria|noun|the standards used to judge and score a piece of work|评分标准|check the marking criteria/查看评分标准;meet the marking criteria/符合评分标准;explain the marking criteria/解释评分标准|I checked the marking criteria before planning my essay./我在构思作文前先看了评分标准。;The examples show how to meet the marking criteria./这些示例展示了怎样达到评分要求。;The examiner explained the marking criteria at the start of the course./考官在课程开头解释了评分标准。
common error|noun|a mistake that many people make or that occurs frequently|常见错误|spot a common error/发现一个常见错误;avoid common errors/避免常见错误;correct a common error/纠正一个常见错误|She spotted a common error in several answers./她在好几个答案中发现了同一个常见错误。;A checklist helped me avoid common errors in punctuation./检查清单帮我避免了常见的标点错误。;The tutor corrected a common error in the use of articles./导师纠正了一个常见的冠词使用错误。
correction|noun|a change made to fix a mistake|更正；订正|make a correction/作出订正;write out your corrections/写出订正内容;check a correction/核对一处订正|I made a correction after noticing I had copied the figure wrongly./发现自己抄错数字后，我做了更正。;Write out your corrections under the original answers./把订正内容写在原答案下方。;She asked a classmate to check her correction./她请同学核对自己改的那一处。
retake|verb|to take a test or exam again|重考；补考|retake an exam/重考一门考试;retake a test/再考一次测验;decide to retake a paper/决定重考一份试卷|He retook the exam in June and passed./他六月重考并通过了。;You can retake the practice test after reviewing the answers./复核答案后，可以再做一次练习测验。;She decided to retake the listening paper the following term./她决定下学期重考听力。
improvement|noun|a change that makes something better or a sign of better performance|进步；改进|show improvement/表现出进步;a noticeable improvement/明显进步;room for improvement/有改进空间|My last two essays showed improvement in organisation./我最近两篇作文的结构都有进步。;A month of practice led to a noticeable improvement in my speaking./练习一个月后，我的口语有了明显进步。;The result was good, but my teacher saw room for improvement./成绩不错，但老师觉得还有改进空间。
result|noun|the outcome or score a person is given after an exam|考试结果；成绩|check your results/查询成绩;receive your results/收到成绩;be pleased with the result/对成绩满意|I checked my results on the school website./我在学校网站上查了成绩。;We received our results a week after the exam./我们考完一周后收到了成绩。;She was pleased with the result even though she had expected a higher score./虽然原本期待更高分，她对这个成绩还是满意的。
    `],
  ];

  const assetRoot = "assets/images/study-skills";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid study skills translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "study-skills-" + slug(display));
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
        scenes: [id], tags: ["study skills", title, titleZh],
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
    ["hit the books","to start studying seriously","开始认真读书","I've got a test on Friday, so I'd better hit the books tonight./周五有考试，我今晚得开始认真复习了。;We hit the books after dinner and worked for an hour./晚饭后我们开始认真学习，学了一个小时。;When everyone else went out, Leo stayed in to hit the books./其他人出去时，利奥留在家里用功。"],
    ["learn something by heart","to memorise something so you can repeat it without looking","把某内容背熟","We learnt the first verse by heart./我们把第一节背熟了。;She knows the opening lines by heart after weeks of rehearsal./排练了几周，她已经把开场的几句背熟了。;You don't need to learn the whole speech by heart./你不必把整篇演讲稿都背熟。"],
    ["get the hang of something","to learn how to do something that was unfamiliar","掌握……的窍门","I got the hang of the new note-taking method after a week./一周后，我掌握了新记笔记方法的窍门。;It took me three tries to get the hang of the quiz software./我试了三次才摸清测验软件的用法。;You'll get the hang of reading the charts once you've seen a few examples./看几个例子后，你就会掌握读这些图表的窍门。"],
    ["back to square one","back to the starting point because a plan did not work","回到起点；从头再来","The file was corrupt, so we were back to square one with our outline./文件损坏了，我们只好从头列提纲。;When the study group lost its room, we were back to square one./学习小组失去了活动室，我们又得从头找地方。;I misunderstood the question and had to go back to square one./我误解了题意，只得从头再做。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["study-skills"] = { topic, vocabulary, scenes, idioms };
})();
