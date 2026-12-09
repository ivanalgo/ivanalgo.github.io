/* Original bilingual teaching material for B2 exercise and fitness practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "exercise-fitness");
  const groups = [
    ["plan", "Planning a Routine", "制订锻炼计划", "Set a goal and make a routine that fits your daily life.", `
fitness|noun|the physical condition that allows you to do everyday or sporting activities|体能；身体素质|improve fitness/提升体能;assess fitness/评估体能;general fitness/整体体能|She cycles to improve her fitness./她骑车来提升体能。;The coach used a short walk to assess fitness./教练通过一小段步行评估体能。;My main aim is general fitness./我的主要目标是提高整体体能。
workout|noun|a session of physical exercise|一次锻炼；训练课|do a workout/做一次锻炼;a short workout/简短的锻炼;a home workout/居家锻炼|I did a workout before breakfast./我在早餐前锻炼了一次。;We finished a short workout at lunchtime./我们午休时做了一次简短的锻炼。;The video demonstrates a home workout./视频演示了一次居家锻炼。
fitness goal|noun|a result you want to achieve through physical activity|锻炼目标；体能目标|set a fitness goal/设定锻炼目标;reach a fitness goal/达成体能目标;a realistic fitness goal/切合实际的锻炼目标|I set a fitness goal for the next three months./我给接下来三个月设定了锻炼目标。;She reached her fitness goal earlier than expected./她比预期更早达成了锻炼目标。;Being able to walk to work was a realistic fitness goal for him./对他来说，能步行上班是个切合实际的体能目标。
training plan|noun|an organised schedule of physical activities for a particular goal|训练计划|follow a training plan/按训练计划练习;write a training plan/制订训练计划;adjust a training plan/调整训练计划|We followed a training plan over the summer./夏天我们按训练计划练习。;The coach wrote a training plan for the group./教练为小组制订了训练计划。;I adjusted the training plan when my work hours changed./工作时间变动后，我调整了训练计划。
baseline|noun|a starting measurement used for later comparison|基线；初始水平|establish a baseline/确定初始水平;take a baseline measurement/做初始测量;compare with a baseline/与初始水平比较|We established a baseline in our first session./我们在第一次训练时确定了初始水平。;The coach took a baseline measurement before the programme./课程开始前，教练做了基线测量。;I compared the new result with my baseline./我把新结果和初始水平做了对比。
set a target|verb phrase|to decide on a specific result to aim for|设定目标|set a weekly target/设定每周目标;set an achievable target/设定可实现的目标;set a distance target/设定距离目标|I set a weekly target of three walks./我把每周目标定为散步三次。;We set an achievable target for the first month./我们为第一个月设了一个可实现的目标。;She set a distance target for her next ride./她给下一次骑行设定了距离目标。
consistency|noun|the practice of doing something regularly or in a steady way|持之以恒；规律性|build consistency/建立规律;maintain consistency/保持规律;value consistency/重视规律性|He built consistency by walking on the same days each week./他每周固定几天散步，逐渐形成了规律。;Travel made it harder to maintain consistency./旅行时更难保持锻炼规律。;The instructor values consistency over occasional long sessions./与偶尔练很久相比，教练更看重规律锻炼。
gradual progress|noun|improvement that happens slowly in small steps|逐步进步；循序渐进|make gradual progress/逐步进步;notice gradual progress/留意到逐步进展;aim for gradual progress/以循序渐进为目标|She made gradual progress over the winter./整个冬天她都在逐步进步。;I noticed gradual progress in my walking speed./我留意到自己走路的速度逐渐提高了。;The group aimed for gradual progress over several weeks./小组希望在几周内循序渐进。
adapt a workout|verb phrase|to change an exercise session so it fits your needs or circumstances|调整锻炼内容|adapt a workout to your level/按自身水平调整锻炼;adapt a workout for a small space/按狭小空间调整锻炼;adapt a workout when plans change/计划有变时调整锻炼|The instructor adapted the workout to my level./教练按我的水平调整了锻炼内容。;We adapted the workout for a small room./我们根据房间小的情况调整了锻炼内容。;She adapted her workout when she had less time./时间少了，她就调整了锻炼内容。
rest day|noun|a day without an exercise session, planned to allow rest|休息日；不训练的一天|take a rest day/休息一天;plan a rest day/安排休息日;a regular rest day/固定休息日|I took a rest day after the long ride./长途骑行后，我休息了一天。;We planned a rest day for Friday./我们把周五安排为休息日。;Sunday is her regular rest day./周日是她固定的休息日。
    `],
    ["cardio", "Aerobic Exercise", "有氧运动", "Talk about walking, running, breathing and effort.", `
cardio|noun|exercise that increases heart rate and breathing for a sustained period|有氧运动|do cardio/做有氧运动;a cardio session/一次有氧训练;include cardio/安排有氧运动|I do cardio on the exercise bike./我骑健身车做有氧运动。;We started with a short cardio session./我们从一段简短的有氧运动开始。;The weekly plan includes cardio and strength work./每周计划包含有氧和力量训练。
endurance|noun|the ability to continue an activity for a long time|耐力|build endurance/增强耐力;test your endurance/考验耐力;improve endurance/提高耐力|Longer rides helped her build endurance./骑行距离逐渐加长后，她的耐力提高了。;The hill walk tested our endurance./这段山路考验了我们的耐力。;He wants to improve his endurance for longer swims./他想提高耐力，好游得更远。
brisk walk|noun|a walk at a fairly quick, purposeful speed|快走|go for a brisk walk/出去快走;start with a brisk walk/从快走开始;a brisk walk around the park/绕公园快走|I went for a brisk walk at lunchtime./我午饭时间出去快走了一会儿。;We started with a brisk walk along the river./我们先沿河快走了一段。;She took a brisk walk around the park before work./她上班前绕公园快走了一圈。
jog|verb|to run at a slow, steady speed|慢跑|jog around the park/绕公园慢跑;jog at an easy pace/以轻松的速度慢跑;go out to jog/出门慢跑|We jog around the park on Saturdays./我们周六绕公园慢跑。;He jogged at an easy pace for the first part./前一段他以轻松的速度慢跑。;She went out to jog after work./她下班后出去慢跑了。
interval|noun|a set period of exercise or rest within a training session|训练间歇；一段分组练习|a short interval/一个短间歇;a rest interval/休息间歇;repeat an interval/重复一组间歇练习|She checked the timer after each short interval./每个短间歇结束后，她都看一下计时器。;We walked during the rest interval./休息间歇里我们慢慢走。;The group repeated the interval on the track./小组在跑道上重复了一组间歇练习。
intensity|noun|how demanding an exercise feels or how much effort it requires|运动强度|increase intensity/提高强度;reduce intensity/降低强度;low-intensity exercise/低强度运动|The group increased the intensity in the second half./小组在后半程提高了强度。;She reduced the intensity when she became tired./累了时，她降低了强度。;We began with low-intensity exercise./我们从低强度运动开始。
heart rate|noun|the number of times the heart beats in a period of time|心率|check your heart rate/查看心率;resting heart rate/静息心率;track heart rate/跟踪心率|He checked his heart rate after the ride./骑完后，他查看了心率。;I recorded my resting heart rate in the morning./我早上记录了静息心率。;The watch tracks heart rate during exercise./这块手表在锻炼时会跟踪心率。
breathing rhythm|noun|the regular pattern in which you breathe|呼吸节奏|find a breathing rhythm/找到呼吸节奏;keep a steady breathing rhythm/保持平稳呼吸;change your breathing rhythm/改变呼吸节奏|She found a breathing rhythm during the first lap./第一圈里，她找到了呼吸节奏。;He kept a steady breathing rhythm on the climb./爬坡时他保持了平稳的呼吸节奏。;My breathing rhythm changed when I sped up./我加速后，呼吸节奏变了。
warm-up|noun|easy activity done to prepare for harder exercise|热身|do a warm-up/进行热身;a gentle warm-up/轻柔的热身;start with a warm-up/以热身开始|The group did a warm-up before the class./小组在上课前做了热身。;We began with a gentle warm-up./我们先做了轻柔的热身。;The instructor starts each session with a warm-up./教练每节课都先带大家热身。
cool-down|noun|easy activity at the end of exercise as the body returns to a resting state|放松整理活动；冷身|do a cool-down/做整理活动;a short cool-down/简短的冷身;finish with a cool-down/以整理活动结束|We did a cool-down after cycling./骑完车后我们做了整理活动。;The session included a short cool-down./这次训练包含简短的整理活动。;The class finished with a cool-down walk./课程最后慢走了一会儿作为整理活动。
    `],
    ["strength", "Resistance and Technique", "力量训练与动作技术", "Describe equipment, repetitions and controlled movement.", `
strength training|noun|exercise that makes muscles work against resistance|力量训练|do strength training/做力量训练;a strength training session/一次力量训练;include strength training/加入力量训练|She does strength training twice a week./她每周做两次力量训练。;We booked a strength training session with an instructor./我们约了教练上一节力量训练课。;The plan includes strength training with light weights./计划包含使用轻重量器械的力量训练。
resistance band|noun|a stretchable band that makes a movement harder by pulling against it|弹力带；阻力带|use a resistance band/使用弹力带;a light resistance band/低阻力弹力带;exercise with resistance bands/用弹力带锻炼|I used a resistance band for this exercise./我用弹力带做了这项练习。;She chose a light resistance band for the class./她上课时选了一条低阻力弹力带。;We exercised with resistance bands in the park./我们在公园用弹力带锻炼。
bodyweight|noun used as modifier|using the weight of your own body as resistance in exercise|自重的；利用体重作阻力的|bodyweight exercises/自重练习;a bodyweight workout/一次自重训练;bodyweight training/自重训练|The session included three bodyweight exercises./这节课有三项自重练习。;I followed a bodyweight workout at home./我在家跟练了一次自重训练。;She started bodyweight training before buying equipment./她先做自重训练，后来才买器材。
repetition|noun|one complete performance of an exercise movement|一次重复；一下动作|count repetitions/数重复次数;complete a repetition/做完一次动作;slow repetitions/慢速重复动作|I counted repetitions for my training partner./我替搭档数了重复次数。;The instructor watched him complete one repetition./教练看着他做完一次动作。;She preferred slow repetitions so she could focus on form./她喜欢慢速做动作，便于关注动作姿势。
set|noun|a group of repetitions of an exercise performed together|一组动作|complete a set/完成一组;rest between sets/组间休息;do another set/再做一组|We completed one set before stopping for a drink./我们做完一组后停下来喝水。;The group rested between sets./小组在组间休息。;She decided to do another set before leaving./离开前，她决定再做一组。
form|noun|the way your body is positioned and moves during an exercise|动作姿势；技术规范|maintain good form/保持良好姿势;check your form/检查动作姿势;lose form/动作走样|The trainer asked me to maintain good form./教练让我保持良好姿势。;I filmed one repetition to check my form./我拍下一次动作来检查姿势。;By the final repetition, he was starting to lose form./做到最后一次时，他的动作开始走样。
squat|noun|an exercise in which you bend your knees and lower your body before standing again|深蹲|do a squat/做深蹲;a bodyweight squat/自重深蹲;practise squats/练习深蹲|She demonstrated how to do a squat./她示范了怎样做深蹲。;We began with a bodyweight squat./我们先做自重深蹲。;He practised squats under the trainer's supervision./他在教练指导下练习深蹲。
lunge|noun|an exercise in which you take a step and bend your knees to lower your body|弓步动作|do a lunge/做弓步;a forward lunge/前弓步;a reverse lunge/后撤弓步|I did a lunge during the demonstration./演示时我做了一次弓步。;She showed us a forward lunge./她给我们示范了前弓步。;The class included a reverse lunge./课上练习了后撤弓步。
balance|noun|the ability to stay steady without falling|平衡；平衡能力|keep your balance/保持平衡;lose your balance/失去平衡;improve balance/改善平衡能力|She used the rail to keep her balance./她扶着栏杆保持平衡。;I lost my balance as I turned./我转身时失去了平衡。;The exercise class included activities to improve balance./锻炼课包含改善平衡能力的活动。
core|noun|the muscles around the abdomen, back and pelvis that help steady the body|核心肌群|engage your core/调动核心肌群;train the core/训练核心肌群;core strength/核心力量|The trainer reminded us to engage our core./教练提醒我们调动核心肌群。;The next exercise trains the core./下一个动作训练核心肌群。;She worked on core strength in the class./她在课上练了核心力量。
    `],
    ["mobility", "Moving with Control", "灵活性与动作调整", "Describe how comfortably and steadily your body moves.", `
flexibility|noun|the ability to bend or move parts of your body through a range of positions|柔韧性|improve flexibility/提高柔韧性;work on flexibility/练习柔韧性;measure flexibility/测量柔韧性|She took a class to improve her flexibility./她上了一门课来提高柔韧性。;We worked on flexibility after the main session./主要训练结束后，我们做了柔韧性练习。;The teacher explained one way to measure flexibility./老师解释了一种测量柔韧性的方法。
mobility|noun|the ability to move your body or its joints freely and easily|活动能力；关节活动性|improve mobility/改善活动能力;work on joint mobility/练习关节活动性;maintain mobility/保持活动能力|The class helped him improve his mobility./这门课帮助他改善了活动能力。;We worked on joint mobility with slow movements./我们用慢动作练习关节活动性。;She exercises regularly to maintain mobility./她规律锻炼以保持活动能力。
stretch|verb|to move part of your body so that a muscle becomes longer or less tight|拉伸；伸展|stretch your calves/拉伸小腿;stretch gently/轻柔拉伸;stretch after exercise/锻炼后做拉伸|He stretched his calves against the wall./他靠墙拉伸小腿。;She stretched gently before leaving class./下课离开前，她轻轻做了拉伸。;I stretched after exercise with the group./锻炼后，我和小组一起做了拉伸。
range of motion|noun|how far a joint can move in a particular direction or through a movement|关节活动范围|check range of motion/检查关节活动范围;increase range of motion/扩大活动范围;a limited range of motion/有限的活动范围|The instructor checked my shoulder's range of motion./教练检查了我肩膀的活动范围。;She gradually increased her range of motion over several weeks./她用了几周时间逐渐扩大活动范围。;He noticed a limited range of motion on his left side./他注意到左侧的活动范围有限。
posture|noun|the position in which you hold your body while standing, sitting or moving|体态；姿势|check your posture/检查姿势;maintain an upright posture/保持直立姿势;change your posture/调整姿势|I checked my posture in the mirror./我对着镜子检查自己的姿势。;She maintained an upright posture while standing./她站着时身体保持直立。;He changed his posture when the instructor pointed it out./教练指出问题后，他调整了姿势。
stiffness|noun|difficulty moving a part of the body freely or comfortably|僵硬；发紧|feel stiffness/感觉僵硬;notice stiffness/发现僵硬;morning stiffness/晨起僵硬|I felt stiffness in my shoulders after sitting for a long time./坐久后，我觉得肩膀很僵。;She noticed stiffness after the long drive./长时间开车后，她发现身体有些发紧。;He wrote down when the morning stiffness began./他记录了晨起僵硬开始出现的时间。
coordination|noun|the ability to make different parts of the body work together smoothly|协调性|improve coordination/改善协调性;require coordination/需要协调性;practise hand-eye coordination/练习手眼协调|The stepping drill helped improve coordination./踩步练习有助于改善协调性。;This movement requires coordination between arms and legs./这个动作需要手脚配合。;We practised hand-eye coordination by catching a soft ball./我们通过接软球练习手眼协调。
low impact|adjective|placing relatively little impact or jolting force on the body|低冲击的|low-impact exercise/低冲击运动;a low-impact class/低冲击运动课程;a low-impact option/低冲击的选择|The centre offers low-impact exercise in the pool./中心在泳池里提供低冲击运动。;I booked a low-impact class for Thursday./我预约了周四的低冲击运动课。;The instructor showed us a low-impact option./教练给我们示范了一种低冲击的做法。
modify a movement|verb phrase|to change the way an exercise movement is performed|调整动作；改用动作变式|modify a movement for comfort/为舒适度调整动作;modify a movement for beginners/为初学者调整动作;learn to modify a movement/学习调整动作|She modified the movement so it felt more comfortable./她调整了动作，让它做起来更舒适。;The coach modified the movement for beginners./教练为初学者调整了动作。;We learnt to modify the movement when space was limited./我们学会了在空间有限时调整动作。
recovery time|noun|the time available for the body to recover after activity|恢复时间|allow recovery time/留出恢复时间;need more recovery time/需要更多恢复时间;plan for recovery time/安排恢复时间|I allowed recovery time after the long walk./长距离步行后，我留出了恢复时间。;She needed more recovery time than usual that week./那一周她需要比平时更多的恢复时间。;The coach planned for recovery time between sessions./教练在训练课之间安排了恢复时间。
    `],
    ["habits", "Building Sustainable Habits", "养成可持续的锻炼习惯", "Talk about recording progress, taking breaks and keeping a routine going.", `
track progress|verb phrase|to record and check changes over time|跟踪进展|track progress weekly/每周跟踪进展;track progress in a diary/用日记跟踪进展;track progress towards a goal/跟踪离目标还有多远|We tracked progress weekly during the programme./我们在课程期间每周跟踪进展。;She tracked progress in a diary for two months./她用日记记录了两个月的进展。;I tracked progress towards my walking goal./我跟踪了自己距离步行目标还有多远。
exercise log|noun|a written or digital record of physical activity|锻炼日志；训练记录|keep an exercise log/记锻炼日志;update an exercise log/更新锻炼日志;review an exercise log/回顾锻炼记录|I kept an exercise log throughout the summer./整个夏天我都记着锻炼日志。;She updated her exercise log after the ride./骑完后她更新了锻炼日志。;We reviewed the exercise log together./我们一起回顾了训练记录。
stay active|verb phrase|to continue moving regularly or taking part in physical activity|保持活动；坚持运动|stay active at home/在家保持活动;stay active during winter/冬天坚持运动;find ways to stay active/找方法保持活动|I found a few simple ways to stay active at home./我找到了几种在家保持活动的简单方法。;She swims to stay active during winter./她冬天靠游泳保持运动。;They found ways to stay active during a busy month./忙碌的那个月里，他们还是找到了保持活动的方法。
sedentary|adjective|involving a lot of sitting and very little physical activity|久坐的；缺少活动的|a sedentary job/久坐的工作;a sedentary lifestyle/久坐少动的生活方式;become more sedentary/变得更少活动|I have a sedentary job and spend hours at a computer./我的工作需要久坐，每天在电脑前待好几个小时。;The session discussed a sedentary lifestyle./课程讨论了久坐少动的生活方式。;He became more sedentary after switching to remote work./改为远程办公后，他变得更少活动。
motivation|noun|the reason or desire that makes someone want to act|动力；动机|find motivation/找到动力;lose motivation/失去动力;stay motivated/保持动力|I found motivation by walking with a neighbour./和邻居一起走路让我找到了动力。;She lost motivation when every session felt the same./每次训练都差不多，她就没了动力。;Setting small goals helped him stay motivated./设定小目标帮他保持了动力。
accountability|noun|the expectation that you will report on what you agreed to do|对承诺负责；有人督促进度|an accountability partner/互相督促的伙伴;build in accountability/安排互相督促;provide accountability/提供督促与反馈|I asked a friend to be my accountability partner./我请一位朋友做跟我互相督促的伙伴。;The group built in accountability through weekly check-ins./小组安排每周互相问进度，以便彼此督促。;A regular message provided accountability for both of us./定期发条消息让我们俩都能互相督促。
plateau|noun|a period in which progress stops after an earlier improvement|停滞期；平台期|reach a plateau/进入平台期;notice a plateau/察觉进展停滞;break through a plateau/突破平台期|My swimming times reached a plateau in June./六月我的游泳成绩进入了平台期。;She noticed a plateau after several weeks of improvement./进步了几周后，她察觉成绩开始停滞。;He broke through a plateau later in the season./赛季后期，他突破了平台期。
overtraining|noun|training more than your body can recover from over time|过度训练|avoid overtraining/避免过度训练;signs of overtraining/过度训练的迹象;talk about overtraining/谈论过度训练|We discussed how to avoid overtraining while preparing for the race./我们讨论了备赛时怎样避免过度训练。;The coach talked through possible signs of overtraining./教练讲解了过度训练可能出现的迹象。;She and her trainer talked about overtraining at their next meeting./她下次见教练时谈了过度训练的问题。
hydration|noun|the state of having enough water in your body or keeping it that way|水分补充；体内水分状态|think about hydration/留意水分补充;maintain hydration/保持水分充足;a hydration break/补水休息|We talked about hydration before the long walk./长距离步行前，我们谈了补水。;The group carried water to help maintain hydration./小组带了水，以便保持水分充足。;We took a hydration break halfway through the session./训练进行到一半时，我们停下来补了水。
listen to your body|verb phrase|to notice physical signals and respond to how you feel|留意身体信号；听从身体感受|learn to listen to your body/学会留意身体信号;stop and listen to your body/停下来感受身体状态;remember to listen to your body/记得留意身体信号|She learnt to listen to her body during longer walks./走得比较远时，她学会了留意身体感受。;He stopped and listened to his body instead of rushing to finish./他停下来感受身体状态，没有急着练完。;The instructor reminded us to listen to our bodies./教练提醒我们留意身体发出的信号。
    `],
  ];

  const assetRoot = "assets/images/exercise-fitness";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid exercise-fitness translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "exercise-fitness-" + slug(display));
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
        scenes: [id], tags: ["exercise and fitness", title, titleZh],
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
    ["get into the swing of things","to become comfortable with a routine or activity","逐渐进入状态","It took a few weeks to get into the swing of things at the gym./我花了几周才在健身房逐渐进入状态。;Once she got into the swing of things, the routine felt easier./进入状态后，她觉得这套日程容易坚持多了。;The first class helped us get into the swing of things./第一节课帮助我们进入了状态。"],
    ["go at your own pace","to do something at a speed that suits you","按自己的节奏进行","The instructor told us to go at our own pace./教练让我们按自己的节奏来。;I went at my own pace on the steep section./坡陡的那一段，我按自己的节奏走。;She enjoys swimming because she can go at her own pace./她喜欢游泳，因为可以按自己的节奏来。"],
    ["take it easy","to relax or avoid too much effort for a while","放轻松；别太用力","I decided to take it easy on my first ride back./恢复骑行后的第一趟，我决定轻松一点。;She took it easy after a busy week./忙了一周后，她好好放松了一下。;We took it easy during the warm-up./热身时我们没有用太大的力。"],
    ["little by little","gradually and in small amounts or steps","一点一点地；逐步","Little by little, she began walking farther./她一点一点地走得更远了。;We increased the length of each session little by little./我们逐步延长每次训练的时间。;He added new exercises little by little until the routine felt familiar./他慢慢加入新动作，直到熟悉了整套训练。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["exercise-fitness"] = { topic, vocabulary, scenes, idioms };
})();
