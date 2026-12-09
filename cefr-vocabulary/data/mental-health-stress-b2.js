/* Original bilingual teaching material for B2 mental health and stress practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "mental-health-stress");
  const groups = [
    ["signals", "Recognising Stress", "识别压力表现", "Talk about changes in thoughts, feelings and behaviour.", `
stress|noun|mental strain felt when demands are hard to handle|压力|under stress/处于压力之下;manage stress/管理压力;work stress/工作压力|I was under stress before the move./搬家前我压力很大。;We discussed ways to manage stress./我们讨论了管理压力的方法。;She wrote about work stress in her diary./她在日记里写下了工作压力。
overwhelmed|adjective|feeling unable to deal with everything at once|不堪重负的；应接不暇的|feel overwhelmed/感到应接不暇;overwhelmed by demands/被各种要求压得喘不过气;become overwhelmed/变得不知所措|I felt overwhelmed by all the messages./消息太多，我有些应付不过来。;He was overwhelmed by demands on his time./太多事情占用他的时间，让他不堪重负。;When the plans changed again, she became overwhelmed./计划又变时，她有些不知所措。
tension|noun|a feeling of strain in the body or in a situation|紧张；身体紧绷|feel tension/感到紧绷;muscle tension/肌肉紧张;ease tension/缓解紧张|I felt tension in my shoulders after the call./通话结束后，我觉得肩膀紧绷。;She noticed muscle tension while working./工作时她察觉肌肉紧张。;A friendly joke eased the tension in the room./一句善意的玩笑缓和了室内的紧张气氛。
worry|noun|a thought or feeling about something that might go wrong|担心；烦恼|a major worry/一大烦恼;share a worry/说出担忧;ease someone's worries/减轻某人的担忧|Money was a major worry that month./那个月钱是一大烦恼。;I shared a worry with my sister./我和姐姐说了一件担心的事。;The clear timetable eased our worries./清楚的日程减轻了我们的担忧。
anxiety|noun|a feeling of unease, often about something that may happen|焦虑；不安|feel anxiety/感到焦虑;anxiety about the future/对未来的焦虑;talk about anxiety/谈论焦虑|He felt anxiety before speaking in public./他在公开发言前感到焦虑。;Anxiety about the future made it hard to concentrate./对未来的不安让人难以集中注意力。;We talked about anxiety in the workshop./我们在工作坊谈到了焦虑。
restless|adjective|unable to relax or keep still|坐立不安的|feel restless/感到坐立不安;a restless night/辗转难眠的一夜;grow restless/逐渐坐不住|I felt restless while waiting for the news./等消息时我坐立不安。;She had a restless night before the interview./面试前一晚她辗转难眠。;He grew restless during the long meeting./会议太长，他后来有些坐不住。
irritable|adjective|easily annoyed by small things|易怒的；烦躁的|feel irritable/感到烦躁;become irritable/变得易怒;sound irritable/听起来有些烦躁|I felt irritable after missing lunch./没吃午饭后，我有些烦躁。;She becomes irritable when interrupted repeatedly./反复被打断时，她容易烦躁。;I knew I sounded irritable on the phone./我知道自己电话里的语气有些烦躁。
distracted|adjective|unable to give full attention to what you are doing|分心的|get distracted/走神;feel distracted/感到注意力不集中;distracted by noise/被噪声打扰而分心|I got distracted halfway through the report./报告看到一半我走神了。;He felt distracted during the lesson./上课时他注意力不集中。;She was distracted by noise from the hall./大厅里的声音让她分了心。
low mood|noun|a period of feeling down or unhappy|情绪低落|experience low mood/经历情绪低落;a period of low mood/一段情绪低落的时期;talk about low mood/谈论情绪低落|He experienced low mood after the move./搬家后他有些情绪低落。;She described a period of low mood last winter./她说去年冬天有一段时间情绪低落。;It was easier to talk about low mood with a trusted friend./和信得过的朋友谈自己的低落情绪会容易一些。
withdrawn|adjective|quiet and less willing to spend time with other people|变得不爱交往的；疏离的|seem withdrawn/显得不爱交往;become withdrawn/变得疏离;unusually withdrawn/比平时更沉默|He seemed withdrawn at the gathering./聚会上他显得不太愿意和人交流。;She became withdrawn after changing schools./转学后，她不太和人交往了。;My friend was unusually withdrawn that afternoon./那天下午，我的朋友比平时沉默了许多。
    `],
    ["pressures", "Where Pressure Comes From", "压力来源", "Describe demands, expectations and setbacks at work or home.", `
workload|noun|the amount of work a person has to do|工作量|a heavy workload/繁重的工作量;reduce your workload/减少工作量;share the workload/分担工作|I had a heavy workload in June./六月我的工作量很大。;We looked for ways to reduce the workload./我们想办法减少工作量。;The team agreed to share the workload./团队同意一起分担工作。
time pressure|noun|stress caused by having too little time to do something|时间压力|work under time pressure/在时间压力下工作;feel time pressure/感到时间紧迫;reduce time pressure/减轻时间压力|We worked under time pressure before the launch./发布前我们一直在赶时间。;I felt time pressure throughout the exam./整场考试我都觉得时间很紧。;An earlier start reduced the time pressure./早点开始减轻了时间压力。
uncertainty|noun|the state of not knowing what will happen|不确定性|face uncertainty/面对不确定性;cope with uncertainty/应对不确定性;a period of uncertainty/一段不确定时期|The team faced uncertainty after the change./变动之后，团队面对许多不确定性。;He found it hard to cope with uncertainty./他觉得不确定性很难应对。;It was a period of uncertainty for the family./这家人经历了一段充满不确定性的时期。
perfectionism|noun|the tendency to demand faultless results|完美主义|struggle with perfectionism/受完美主义困扰;recognise perfectionism/察觉完美主义倾向;let go of perfectionism/放下完美主义|She struggled with perfectionism when writing./她写作时受完美主义困扰。;He began to recognise his perfectionism in small tasks./他开始察觉自己做小事时也追求完美。;I found it difficult to let go of perfectionism./我发现自己很难放下完美主义。
expectations|plural noun|beliefs about what someone should do or what will happen|期望；预期|meet expectations/达到预期;manage expectations/管理预期;set realistic expectations/设定切合实际的预期|I worried I wouldn't meet their expectations./我担心达不到他们的预期。;The manager tried to manage the client's expectations./经理设法让客户的预期更符合实际。;We set realistic expectations before starting./开始前，我们设定了切合实际的预期。
setback|noun|a problem that delays or reverses progress|挫折；阻碍|face a setback/遭遇挫折;recover from a setback/从挫折中恢复;a temporary setback/暂时的挫折|The group faced a setback when its venue closed./场地关闭后，小组遇到了挫折。;She recovered from the setback over time./她后来慢慢从挫折中走了出来。;Missing the deadline was a temporary setback./错过截止日期是一次暂时的挫折。
burnout|noun|exhaustion associated with ongoing, poorly managed work stress|职业倦怠；长期工作压力造成的耗竭|experience burnout/经历职业倦怠;signs of burnout/倦怠迹象;talk about burnout/谈论职业倦怠|He described experiencing burnout in his previous job./他说上一份工作让他经历了职业倦怠。;The workshop discussed signs of burnout./工作坊讨论了职业倦怠的迹象。;Employees asked for a chance to talk about burnout./员工希望有机会谈谈职业倦怠。
work-life balance|noun|the balance between time for work and for the rest of life|工作与生活的平衡|improve work-life balance/改善工作与生活的平衡;maintain work-life balance/保持工作与生活的平衡;discuss work-life balance/讨论工作与生活的平衡|A shorter commute improved my work-life balance./通勤缩短后，我的工作和生活更平衡了。;She finds it hard to maintain work-life balance during busy months./忙碌的月份，她很难兼顾工作和生活。;We discussed work-life balance at the team meeting./我们在团队会上谈到了工作与生活的平衡。
commitment|noun|an obligation to which you have agreed to give time or effort|承诺；需要投入时间的事务|an existing commitment/已有安排;keep a commitment/履行承诺;a weekly commitment/每周固定的安排|I declined because I had an existing commitment./我已有安排，所以谢绝了。;She kept her commitment to the team./她履行了对团队的承诺。;Volunteering became a weekly commitment./志愿服务成了每周的固定安排。
prioritise|verb|to decide which things are most important and deal with them first|确定优先级；优先处理|prioritise tasks/给任务排优先级;prioritise urgent work/优先处理紧急工作;learn to prioritise/学会分清轻重缓急|We prioritised tasks at the start of the day./一天开始时，我们给任务排了优先级。;She had to prioritise urgent work when the plan changed./计划改变后，她得先处理紧急工作。;It took me time to learn to prioritise./我花了一段时间才学会分清轻重缓急。
    `],
    ["coping", "Everyday Ways to Cope", "日常应对方式", "Describe ways of resting, reflecting and making room for yourself.", `
cope|verb|to manage a difficult situation or feeling|应对；设法处理|cope with pressure/应对压力;help someone cope/帮助某人应对;find ways to cope/找到应对方式|He learnt to cope with changes at work./他学会了应对工作中的变化。;Sharing the chores helped me cope./有人分担家务，让我更能应付过来。;They found different ways to cope with the move./他们找到了各自适应搬家的方法。
take a break|verb phrase|to stop an activity briefly to rest|休息一下|take a short break/短暂休息;take a break from work/暂停工作休息;take a screen break/离开屏幕休息|We took a short break after the meeting./会议结束后我们短暂休息了一下。;I took a break from work to go outside./我放下工作出去透了透气。;She took a screen break between calls./两次通话之间，她离开屏幕休息了一下。
unwind|verb|to relax after a busy or tense period|放松；缓解紧绷|unwind after work/下班后放松;find time to unwind/腾出时间放松;help someone unwind/帮某人放松|I read to unwind after work./下班后，我靠读书放松。;We found time to unwind on Sunday./周日我们腾出了时间休息。;Quiet music helped her unwind./安静的音乐让她放松下来。
mindfulness|noun|paying attention to the present moment with openness|正念；关注当下|practise mindfulness/练习正念;a mindfulness exercise/正念练习;learn about mindfulness/了解正念|She practised mindfulness while listening to the rain./她听着雨声练习正念。;The group tried a short mindfulness exercise./小组做了一个简短的正念练习。;I learnt about mindfulness at a community class./我在社区课程上了解了正念。
grounding|noun|focusing on present sensations or surroundings to feel more settled|感官锚定；把注意力拉回当下|a grounding exercise/感官锚定练习;practise grounding/练习把注意力拉回当下;a grounding technique/感官锚定方法|In the grounding exercise, we noticed the feel of the floor under our feet./练习中，我们留意脚踩地面的感觉。;She practised grounding by naming what she could see in the room./她通过说出房间里看得见的东西，把注意力拉回当下。;The book describes a simple grounding technique./书里介绍了一种简单的感官锚定方法。
journal|verb|to write regularly about your thoughts or experiences|写日记；做个人记录|journal regularly/定期写日记;journal about your feelings/写下自己的感受;journal before bed/睡前写日记|I started to journal regularly last spring./我去年春天开始定期写日记。;She journalled about her feelings after the move./搬家后，她在日记里写下了自己的感受。;He likes to journal before bed./他喜欢睡前写日记。
routine|noun|a set of activities that you do in a regular order|日常惯例；作息|establish a routine/建立日常作息;stick to a routine/坚持日常安排;change your routine/调整作息|I established a routine when I started working from home./开始居家办公时，我建立了日常作息。;It was harder to stick to a routine during the holidays./假期里更难坚持平时的作息。;She changed her routine after moving./搬家后，她调整了作息。
set boundaries|verb phrase|to make clear what you will accept or do|设立界限；明确边界|set clear boundaries/设定清楚的界限;set boundaries at work/在工作中划清界限;learn to set boundaries/学会设立界限|We set clear boundaries about evening messages./我们明确约定了晚上发消息的界限。;He wanted to set boundaries at work./他想在工作中划清界限。;I learnt to set boundaries without feeling guilty./我学会了设立界限，也不再为此内疚。
recharge|verb|to recover your energy by resting or doing something enjoyable|恢复精力；充电|take time to recharge/花时间恢复精力;recharge your batteries/休息充电;recharge after a busy week/忙了一周后恢复精力|I took time to recharge after the move./搬家后我花了些时间恢复精力。;A quiet weekend helped me recharge my batteries./一个安静的周末让我恢复了精力。;She went walking to recharge after a busy week./忙了一周后，她去散步，好恢复精力。
self-compassion|noun|treating yourself with understanding and kindness when things are difficult|自我关怀；善待自己|practise self-compassion/练习自我关怀;show yourself self-compassion/善待自己;develop self-compassion/培养自我关怀|She practised self-compassion after making a mistake./犯错后，她试着善待自己。;He wanted to show himself more self-compassion./他想对自己多一些体谅。;The group talked about developing self-compassion./小组谈到了如何培养自我关怀。
    `],
    ["support", "Talking and Finding Support", "沟通与寻求支持", "Talk about asking, listening and getting help in different settings.", `
reach out|phrasal verb|to contact someone for help, advice or connection|主动联系；寻求支持|reach out to a friend/主动联系朋友;reach out for support/主动寻求支持;encourage someone to reach out/鼓励某人主动联系他人|I reached out to a friend after a difficult week./经历了难熬的一周后，我主动联系了一位朋友。;She reached out for support when the situation changed./情况变化后，她主动寻求了支持。;The tutor encouraged him to reach out if he needed a chat./导师鼓励他想聊聊时可以主动联系。
confide|verb|to tell someone you trust about a private worry or feeling|向信任的人倾诉|confide in a friend/向朋友倾诉;confide in someone you trust/向信任的人倾诉;feel able to confide/觉得可以倾诉|She confided in a close friend./她向一位亲密的朋友倾诉。;He found someone he could confide in./他找到了可以倾诉的人。;I didn't feel able to confide in anyone yet./我当时还没觉得能开口向谁倾诉。
listen|verb|to give someone your attention as they speak|倾听；听|listen carefully/认真倾听;listen without judging/不作评判地倾听;listen to someone's concerns/倾听某人的顾虑|He listened carefully while I talked./我说话时他认真听着。;She listened without judging./她听我说，没有作评判。;The manager listened to our concerns about the schedule./经理听取了我们对日程的顾虑。
reassurance|noun|words or actions that make someone feel less worried|安慰；让人安心的话或行为|offer reassurance/给予安慰;seek reassurance/寻求安慰;provide reassurance/给予安心感|Her friend offered reassurance before the interview./面试前，她的朋友说了些让她安心的话。;I sought reassurance when the plans changed./计划变动后，我想听到一些让人安心的话。;The clear explanation provided some reassurance./清楚的解释让人安心了一些。
peer support|noun|help from people with similar experiences or circumstances|同伴支持；互助支持|offer peer support/提供同伴支持;a peer support group/同伴互助小组;access peer support/获得同伴支持|The centre offers peer support for new students./中心为新生提供同伴支持。;She joined a peer support group last year./她去年参加了一个同伴互助小组。;The online sessions made peer support easier to access./线上活动让大家更容易获得同伴支持。
counselling|noun|professional conversations that help people explore difficulties and feelings|心理咨询；辅导|offer counselling/提供咨询;seek counselling/寻求心理咨询;a counselling session/一次咨询|The university offers counselling to students./大学为学生提供心理咨询。;He decided to seek counselling./他决定寻求心理咨询。;She booked a counselling session for Friday./她约了周五做心理咨询。
therapist|noun|a professional trained to provide a type of therapy|治疗师；此处指心理治疗师|see a therapist/见治疗师;work with a therapist/和治疗师一起处理问题;talk to a therapist/与治疗师交谈|She saw a therapist after a difficult year./经历艰难的一年后，她去见了心理治疗师。;He worked with a therapist for several months./他与一位治疗师合作了几个月。;I wrote down what I wanted to discuss with my therapist./我记下了想和治疗师讨论的事。
confidential|adjective|intended to be kept private and shared only as appropriate|保密的|remain confidential/继续保密;confidential records/保密记录;a confidential conversation/保密谈话|The organiser explained which details would remain confidential./组织者解释了哪些信息会保密。;Confidential records were kept securely./保密记录得到了妥善保管。;They arranged a confidential conversation in a quiet room./他们安排在安静的房间里进行保密谈话。
stigma|noun|negative views that make people feel judged or excluded|污名；社会偏见|reduce stigma/减少污名;challenge stigma/挑战偏见;stigma around mental health/对心理健康问题的污名|The campaign aims to reduce stigma./宣传活动旨在减少污名。;The group uses personal stories to challenge stigma./小组用个人故事挑战偏见。;They talked about stigma around mental health in the workplace./他们讨论了职场中对心理健康问题的污名。
support network|noun|people or organisations you can turn to when you need help|支持网络|build a support network/建立支持网络;rely on a support network/依靠支持网络;a strong support network/强有力的支持网络|She slowly built a support network in the new city./她在新城市逐渐建立了支持网络。;We relied on our support network after moving./搬家后，我们依靠身边的人给予支持。;A strong support network helped him feel less alone./有力的支持网络让他不那么孤单。
    `],
    ["progress", "Reflecting and Moving Forward", "反思与逐步调整", "Describe support, progress and adjustments without assuming everyone improves the same way.", `
wellbeing|noun|the state of feeling well and able to manage daily life|身心健康；良好状态|support wellbeing/支持身心健康;improve wellbeing/改善身心状态;emotional wellbeing/情绪健康|The space was designed to support students' wellbeing./这个空间旨在支持学生的身心健康。;Spending time with friends improved her wellbeing./和朋友相处改善了她的身心状态。;The survey asked about emotional wellbeing./调查询问了情绪健康方面的情况。
resilience|noun|the ability to adapt and recover after difficulties|韧性；从挫折中恢复的能力|build resilience/培养韧性;show resilience/表现出韧性;emotional resilience/情绪韧性|The group discussed how people build resilience over time./小组讨论了人们如何逐渐培养韧性。;She showed resilience after the setback./遭遇挫折后，她表现出了韧性。;Good relationships can support emotional resilience./良好的人际关系有助于培养情绪韧性。
emotional regulation|noun|the ability to notice and manage how you respond to emotions|情绪调节|practise emotional regulation/练习情绪调节;emotional regulation skills/情绪调节技巧;learn about emotional regulation/了解情绪调节|He practised emotional regulation by pausing before replying./他先停一下再回复，以此练习情绪调节。;The lesson introduced emotional regulation skills./这堂课介绍了情绪调节技巧。;Parents learnt about emotional regulation at the workshop./家长们在工作坊了解了情绪调节。
recognise a trigger|verb phrase|to notice what tends to set off a particular feeling or reaction|识别触发因素|recognise a stress trigger/识别压力诱因;learn to recognise triggers/学习识别触发因素;recognise a common trigger/识别常见诱因|She recognised a stress trigger after looking back at the week./回顾这一周后，她识别出一个压力诱因。;He learnt to recognise triggers for his frustration./他学会识别让自己感到挫败的诱因。;The log helped me recognise a common trigger./记录帮助我识别了一个常见诱因。
check in|phrasal verb|to contact a person to see how they are doing|问候近况；主动关心|check in with someone/问问某人近况;check in regularly/定期问候;check in after a difficult day/在难熬的一天之后问候|I checked in with a friend who had just moved./我问候了一位刚搬家的朋友。;The mentor checked in regularly during the first month./第一个月，导师定期询问近况。;She checked in after hearing I'd had a difficult day./得知那天对我很难熬，她主动来问候。
make time for|verb phrase|to set aside time for someone or something|为……腾出时间|make time for exercise/腾出锻炼时间;make time for friends/留时间和朋友相处;make time for a hobby/为爱好留时间|I made time for exercise before work./我在上班前腾出时间锻炼。;She makes time for friends even when work is busy./即使工作忙，她也留出时间和朋友相处。;He made time for a hobby on Sundays./他每周日留些时间做自己喜欢的事。
manageable|adjective|possible to deal with without too much difficulty|可应付的；可控的|a manageable task/能应付的任务;make work manageable/让工作变得容易应付;manageable steps/容易做到的小步骤|We began with a manageable task./我们从一项容易完成的任务开始。;Splitting the work made it manageable./把工作分开做就没那么难应付了。;She wrote a list of manageable steps./她列出了容易做到的小步骤。
progress|noun|movement towards a better situation or goal|进展；进步|make steady progress/取得稳步进展;notice progress/留意到进展;track progress over time/跟踪长期进展|He made steady progress with the new routine./随着新的作息逐渐稳定，他有了持续的进展。;I noticed progress when I looked back at my notes./回看笔记时，我发现自己有所进步。;They tracked progress over time rather than day by day./他们观察一段时间内的进展，不只盯着每天的变化。
adjustment|noun|a small change made to suit a situation better|调整|make an adjustment/作出调整;a small adjustment/小调整;an adjustment to the schedule/对日程的调整|I made an adjustment to my morning routine./我调整了自己的早晨作息。;A small adjustment gave us more time to prepare./一点小调整给了我们更多准备时间。;The team agreed on an adjustment to the schedule./团队就调整日程达成了一致。
seek help|verb phrase|to look for advice or support from another person or a service|寻求帮助；求助|seek help early/及早寻求帮助;seek professional help/寻求专业帮助;decide to seek help/决定求助|She felt comfortable seeking help early./她愿意及早寻求帮助。;He decided to seek professional help after talking to a friend./和朋友聊过后，他决定寻求专业帮助。;It took time for me to decide to seek help./我花了一些时间才决定求助。
    `],
  ];

  const assetRoot = "assets/images/mental-health-stress";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid mental-health-stress translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const sources = { signals: 0, pressures: 1, coping: 1, support: 2, progress: 0 };
  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "mental-health-stress-" + slug(display));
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
        scenes: [id], tags: ["mental health and stress", title, titleZh],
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
    ["have a lot on your plate","to have many responsibilities to deal with","手头事情多；忙不过来","I had a lot on my plate when the course started./课程开始时，我手头事情很多。;She already has a lot on her plate this week./她这周已经够忙了。;We both had a lot on our plates after the move./搬家后，我们俩都忙得不可开交。"],
    ["take it one day at a time","to focus on dealing with the present day instead of all future problems","一天一天来；先顾好今天","I decided to take it one day at a time during the first week./第一周，我决定一天一天来。;She took it one day at a time as she adjusted to the change./为了适应变化，她把注意力放在眼前的一天。;He said he was taking it one day at a time./他说自己现在是一天一天过。"],
    ["get something off your chest","to talk about something that has been worrying or bothering you","说出心事；一吐为快","I got it off my chest by talking to a friend./我和朋友聊过，把心里的事说了出来。;She wanted to get the worry off her chest./她想把担心的事说出来。;It felt good to get that off my chest./把那件心事说出来，感觉轻松了些。"],
    ["a weight off your shoulders","a feeling of relief after a worry or responsibility is removed","卸下心头重担；如释重负","Telling my manager was a weight off my shoulders./把这件事告诉经理后，我如释重负。;Sharing the work took a weight off her shoulders./有人分担工作，让她卸下了心头的重担。;The conversation lifted a weight off his shoulders./那次谈话让他轻松了许多。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["mental-health-stress"] = { topic, vocabulary, scenes, idioms };
})();
