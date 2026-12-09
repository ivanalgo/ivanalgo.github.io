/* Original bilingual teaching copy for B2 film and television practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "film-tv");
  const groups = [
    ["story", "Story & Cast", "剧本与选角", "Follow the story from the script to the first rehearsal.", `
script|noun|the written words and directions for a film or show|剧本|read the script/读剧本;revise a script/修改剧本;stick to the script/按剧本演|I read the script twice before filming./开拍前我读了两遍剧本。;They revised the script after a rehearsal./排练后他们修改了剧本。;The director asked us to stick to the script./导演要求我们按剧本演。
storyboard|noun|a sequence of drawings that plans how a film will look|分镜图|draw a storyboard/画分镜;follow a storyboard/按照分镜;review the storyboard/审阅分镜|She drew a storyboard for the chase./她给追逐戏画了分镜。;The animator followed the storyboard closely./动画师严格依照分镜制作。;We reviewed the storyboard before booking the studio./我们订摄影棚前先审阅了分镜。
production crew|noun|the team that works behind the scenes to make a film|制作团队|hire a production crew/雇制作团队;a small production crew/小型制作团队;meet the production crew/与制作团队见面|They hired a local production crew./他们请了当地的制作团队。;A small production crew made the series./一个小型制作团队拍出了这部剧。;I met the production crew on the first day./第一天我见到了制作团队。
audition|noun|a short performance to show you are suitable for a role|试镜|go to an audition/去试镜;prepare for an audition/准备试镜;hold auditions/举行试镜|She went to an audition for a comedy./她去参加了一部喜剧的试镜。;He prepared for the audition by learning one scene./他背熟一场戏来准备试镜。;They held auditions in a school hall./他们在学校礼堂举行了试镜。
casting|noun|the process of choosing actors for roles|选角|a casting decision/选角决定;handle the casting/负责选角;open casting/公开选角|That casting decision gave the story a different tone./那个选角决定让故事有了不同的基调。;A local director handled the casting./一位本地导演负责选角。;Open casting brought in several first-time actors./公开选角吸引了几位从未演过戏的人。
lead actor|noun|the performer with one of the main roles in a production|主演|cast a lead actor/选定主演;the lead actor's performance/主演的表演;replace the lead actor/更换主演|They cast a theatre performer as the lead actor./他们选了一位舞台剧演员来主演。;The lead actor's performance carried the film./主演的表现撑起了整部电影。;They replaced the lead actor before filming started./开拍前他们更换了主演。
supporting actor|noun|a performer whose role is important but not a leading one|配角演员|a strong supporting actor/出色的配角演员;cast a supporting actor/选定配角演员;best supporting actor/最佳男配角|A strong supporting actor makes the family scenes convincing./一位出色的配角演员让家庭场景更可信。;They cast a supporting actor who could also sing./他们选了一位也会唱歌的配角演员。;He thanked his colleagues after winning best supporting actor./获得最佳男配角后，他感谢了同事。
character|noun|a person in a story, film or play|角色|the main character/主角;play a character/扮演角色;develop a character/塑造角色|The main character lives above a bakery./主角住在一家面包店楼上。;She plays a character who never leaves the village./她扮演的是一个从未离开村子的人。;The writer developed the character across three episodes./编剧用了三集来塑造这个角色。
rehearse|verb|to practise a performance before presenting or recording it|排练|rehearse a scene/排练一场戏;rehearse together/一起排练;rehearse your lines/练习台词|We rehearsed the scene until the dialogue felt natural./我们反复排练这场戏，直到对白听起来自然。;The actors rehearsed together before filming./演员们在开拍前一起排练。;She rehearsed her lines on the train./她在火车上练了台词。
screenwriter|noun|someone who writes stories and dialogue for films or television|影视编剧|an experienced screenwriter/有经验的影视编剧;hire a screenwriter/聘请影视编剧;work as a screenwriter/做影视编剧|An experienced screenwriter helped simplify the ending./一位有经验的编剧帮忙简化了结局。;The studio hired a screenwriter to adapt the novel./制片公司请了一位编剧改编小说。;She works as a screenwriter for children's television./她为儿童电视节目写剧本。
    `],
    ["set", "On Set", "片场拍摄", "Describe what the crew does while filming.", `
film|verb|to record moving images with a camera|拍摄|film a scene/拍一场戏;film on location/实地拍摄;film indoors/在室内拍摄|We filmed the scene just before sunset./我们在日落前拍了这场戏。;They filmed on location near the harbour./他们在港口附近实地拍摄。;Rain forced us to film indoors./下雨迫使我们转到室内拍摄。
take|noun|one recorded attempt at a shot or scene|一次拍摄；一条镜头|do another take/再拍一条;the first take/第一条;several takes/拍好几条|Let's do another take with less movement./我们再拍一条，动作少一点。;The first take sounded the most natural./第一条听起来最自然。;The scene needed several takes because of street noise./因为街上太吵，这场戏拍了好几条。
location|noun|a real place away from a studio where a film is shot|外景地；实景拍摄地点|choose a location/选择外景地;a filming location/拍摄地点;shoot on location/实景拍摄|They chose a location near the station./他们把外景地选在车站附近。;The old factory became a filming location./那座老工厂成了拍摄地点。;They shot on location so the streets would look authentic./他们选择实景拍摄，让街道看起来更真实。
set|noun|a place or constructed space where filming takes place|片场；布景|build a set/搭建布景;on set/在片场;a studio set/摄影棚布景|The team built a set that looked like a hospital room./团队搭了一个看起来像病房的布景。;Mobile phones were switched off on set./大家在片场关掉了手机。;The rain scene was filmed on a studio set./雨中那场戏是在摄影棚布景里拍的。
cinematographer|noun|the person responsible for the camera work and visual look of a film|电影摄影指导|hire a cinematographer/聘请摄影指导;a talented cinematographer/才华出众的摄影指导;work with a cinematographer/与摄影指导合作|The director hired a cinematographer with experience of night shoots./导演请了一位擅长夜景拍摄的摄影指导。;A talented cinematographer made the small room feel enormous./一位出色的摄影指导把小房间拍得非常开阔。;She worked with the cinematographer to plan the final shot./她和摄影指导一起设计最后一个镜头。
lighting rig|noun|equipment that holds and controls lights for a production|灯光装置|set up a lighting rig/搭建灯光装置;adjust the lighting rig/调整灯光装置;move a lighting rig/移动灯光装置|The technicians set up a lighting rig above the stage./技术人员在舞台上方搭好了灯光装置。;They adjusted the lighting rig to soften the shadows./他们调整了灯光装置，让阴影更柔和。;Moving the lighting rig delayed the next shot./移动灯光装置耽误了下一个镜头。
boom microphone|noun|a microphone mounted on a long pole to record sound from nearby|吊杆麦克风|hold a boom microphone/举着吊杆麦克风;position the boom microphone/调整吊杆麦克风的位置;keep the boom microphone out of shot/避免吊杆麦克风入镜|She held a boom microphone above the actors./她在演员头顶上方举着吊杆麦克风。;We positioned the boom microphone near the speaker./我们把吊杆麦克风移到说话的人附近。;He kept the boom microphone out of shot during the argument./拍争吵场面时，他没让吊杆麦克风入镜。
costume|noun|clothing worn by a performer to suit a character or period|戏服；服装|design a costume/设计戏服;try on a costume/试穿戏服;a period costume/历史题材戏服|She designed a costume for the fictional mayor./她为那位虚构的市长设计了戏服。;The actor tried on his costume before lunch./演员午饭前试穿了戏服。;The museum displayed period costumes from the series./博物馆展出了剧中复古戏服。
prop|noun|an object used by actors or placed in a scene during filming|道具|a stage prop/舞台道具;prepare the props/准备道具;use a prop/使用道具|The old suitcase was a prop, and it was empty./那个旧手提箱是道具，里面是空的。;Rosa prepared the props for the kitchen scene./罗莎为厨房那场戏准备好了道具。;They used a soft prop in the fall scene./他们在摔倒场面里用了一个软道具。
stunt|noun|an action performed for a film that appears difficult or dangerous|特技动作|perform a stunt/表演特技;a stunt double/特技替身;plan a stunt/设计特技|A trained performer did the stunt on a padded mat./一位受过训练的演员在软垫上完成了特技。;The stunt double took over for the roof scene./屋顶那场戏由特技替身接手。;The crew planned the stunt well before filming./剧组很早就设计好了这个特技动作。
    `],
    ["edit", "Editing & Sound", "剪辑与声音", "Explore how picture and sound come together.", `
edit|verb|to select and arrange recorded material|剪辑|edit footage/剪辑素材;edit a scene/剪辑一场戏;edit together/剪接在一起|They edited footage overnight./他们通宵剪辑素材。;I edited the scene to shorten the pause./我剪短了这场戏中的停顿。;She edited together clips from both cameras./她把两台摄像机拍的片段剪在一起。
close-up|noun|a shot showing a subject from very near|特写|a close-up of a face/面部特写;shoot a close-up/拍特写;cut to a close-up/切到特写|A close-up of her face shows the surprise./她脸上的特写表现出惊讶。;We shot a close-up of the letter./我们拍了信件的特写。;The film cuts to a close-up of the key./影片切到钥匙的特写。
montage|noun|a series of short shots edited together to convey an idea or passage of time|蒙太奇；组接镜头|an opening montage/开场蒙太奇;a brief montage/简短的蒙太奇;create a montage/制作蒙太奇|An opening montage introduces the city./开场蒙太奇介绍了这座城市。;A brief montage shows the seasons changing./一段简短的蒙太奇表现了四季变化。;We created a montage from old recordings./我们用旧录像做了一段蒙太奇。
sound design|noun|the creation and arrangement of sounds for a production|声音设计|effective sound design/有效的声音设计;work on sound design/负责声音设计;a sound design award/声音设计奖|Effective sound design made the room feel enormous./出色的声音设计让房间显得很大。;He worked on sound design for the series./他负责这部剧的声音设计。;The film won a sound design award./影片获得了声音设计奖。
film score|noun|music composed to accompany a film|电影配乐|compose a film score/创作电影配乐;record a film score/录制电影配乐;a memorable film score/令人难忘的电影配乐|She composed the film score before the final cut./她在最终剪辑完成前写好了配乐。;They recorded the film score in a small studio./他们在一个小录音棚录制了配乐。;A memorable film score can change how a scene feels./令人难忘的配乐能改变一场戏带给人的感受。
visual effects|noun|images created or changed to show things difficult to film directly|视觉特效|add visual effects/添加视觉特效;digital visual effects/数字视觉特效;work in visual effects/从事视觉特效工作|The team added visual effects after filming./拍摄后团队添加了视觉特效。;Digital visual effects turned daylight into dusk./数字特效把白天变成了黄昏。;My cousin works in visual effects./我的表亲从事视觉特效工作。
dub|verb|to replace recorded speech with a different recording, often in another language|给……配音|dub a film/给电影配音;dub into another language/配成另一种语言;a dubbed version/配音版|The studio dubbed the film for younger viewers./制片公司为低龄观众给这部片配了音。;They dubbed the series into Spanish./他们为这部剧配了西班牙语。;I watched the dubbed version with my niece./我和侄女一起看了配音版。
subtitles|noun|written words on a screen showing or translating what is said|字幕|turn on subtitles/打开字幕;English subtitles/英文字幕;read subtitles/读字幕|I turned on subtitles for the quiet scene./那场戏声音很小，我打开了字幕。;The screening had English subtitles./这场放映有英文字幕。;I sometimes read subtitles to check what I heard./我有时看字幕来核对听到的内容。
ambient sound|noun|natural background sound in a place|环境声|record ambient sound/录环境声;add ambient sound/添加环境声;capture ambient sound/收录环境声|We recorded ambient sound in the market./我们在市场录了环境声。;The editor added ambient sound to the street scene./剪辑师给街景加了环境声。;The microphone captured the ambient sound of the harbour./麦克风收录了港口的环境声。
continuity|noun|consistency in details across shots that are meant to go together|镜头连贯性|check continuity/检查镜头连贯性;a continuity error/穿帮;maintain continuity/保持镜头连贯|We checked continuity between the two takes./我们检查了两条镜头之间是否连贯。;The disappearing cup was a continuity error./杯子凭空消失是个穿帮。;Photos of the set helped maintain continuity./片场照片有助于保持镜头连贯。
    `],
    ["watch", "Watching & Streaming", "观影与串流", "Talk about watching films and television.", `
premiere|noun|the first public showing of a film or television programme|首映；首播|attend a premiere/参加首映;world premiere/全球首映;hold a premiere/举行首映|We attended the premiere at the local cinema./我们去了本地电影院参加首映。;The film had its world premiere in spring./影片在春季进行了全球首映。;They held a small premiere for the crew's families./他们为剧组家属举行了一场小型首映。
trailer|noun|a short promotional video showing parts of a film or show|预告片|watch a trailer/看预告片;release a trailer/发布预告片;the official trailer/官方预告片|I watched the trailer before buying tickets./买票前我看了预告片。;The studio released a trailer on Friday./制片公司周五发布了预告片。;The official trailer gives a good sense of the mood./官方预告片很好地传达了影片的氛围。
series|noun|a set of related television episodes|系列节目；连续剧|a television series/电视连续剧;start a series/开始看一部剧;the final series/最后一季|She wrote for a television series./她为一部电视连续剧写剧本。;We started a new series last weekend./上周末我们开始看一部新剧。;The final series brought back an old character./最后一季让一位老角色回归了。
episode|noun|one separate part of a television series|一集|the first episode/第一集;watch an episode/看一集;a special episode/特别篇|The first episode introduces the detective./第一集介绍了这位侦探。;I watched an episode on the train./我在火车上看了一集。;There was a special episode at Christmas./圣诞节播出了特别篇。
stream|verb|to play media over the internet as the data arrives|在线看；流式播放|stream a film/在线看电影;stream online/在线流式播放;stream in high definition/以高清画质流式播放|We streamed the film on a tablet./我们用平板电脑在线看了电影。;The series is available to stream online./这部剧可以在线观看。;Their connection was fast enough to stream in high definition./他们的网速足以播放高清视频。
binge-watch|verb|to watch several episodes in one sitting or over a short period|一口气追剧|binge-watch a series/一口气看一部剧;binge-watch all weekend/周末一直追剧;stay up binge-watching/熬夜追剧|We binge-watched the series in two evenings./我们用了两个晚上把整部剧一口气看完。;They binge-watched old comedies all weekend./他们整个周末都在连看老喜剧。;I stayed up binge-watching until midnight./我熬夜追剧追到了半夜。
cliffhanger|noun|a suspenseful ending that leaves the outcome unresolved|悬念式结尾|end on a cliffhanger/以悬念收尾;a dramatic cliffhanger/扣人心弦的悬念结尾;resolve a cliffhanger/揭开结尾悬念|The episode ends on a cliffhanger./这一集以悬念收尾。;A dramatic cliffhanger kept us talking all week./那个扣人心弦的结尾让我们讨论了一整周。;The next episode resolves the cliffhanger./下一集揭开了结尾的悬念。
screening|noun|an occasion when a film is shown to an audience|放映|a public screening/公开放映;book a screening/预订一场放映;an evening screening/晚间放映|There was a public screening in the square./广场上有一场公开放映。;The club booked a screening for its members./俱乐部为会员预订了一场放映。;We chose the evening screening./我们选了晚间那场。
spoiler|noun|information that reveals an important part of a story before someone sees it|剧透|avoid spoilers/避免剧透;give away a spoiler/透露关键情节;a spoiler warning/剧透提醒|I avoided spoilers until I saw the film./看完电影前，我一直躲着剧透。;That headline gave away a major spoiler./那个标题剧透了重要情节。;The review begins with a spoiler warning./影评开头有剧透提醒。
genre|noun|a category of films or shows with similar features|类型|a film genre/电影类型;mix genres/混合类型;explore a new genre/尝试新类型|Horror is a film genre I rarely watch./恐怖片是我很少看的电影类型。;The director mixes genres in unexpected ways./导演以意想不到的方式混合了不同类型。;This series made me want to explore a new genre./这部剧让我想看看新的类型。
    `],
    ["review", "Reviews & Reception", "影评与反响", "Discuss how audiences and critics respond.", `
reviewer|noun|someone who gives an opinion of a film or show for an audience|影评人；评论者|a film reviewer/影评人;a television reviewer/电视节目评论员;an independent reviewer/独立评论员|A film reviewer praised the cast./一位影评人称赞了演员阵容。;The television reviewer watched the entire series./电视评论员看完了整部剧。;An independent reviewer pointed out flaws in the ending./一位独立评论员指出了结局的不足。
box office|noun|the ticket sales of a film or other show|票房|box-office success/票房成功;box-office figures/票房数据;top the box office/登顶票房榜|The comedy was a box-office success./这部喜剧在票房上很成功。;The newspaper published the weekly box-office figures./报纸公布了每周票房数据。;The film topped the box office for a month./影片连续一个月位居票房榜首。
blockbuster|noun|a film that is extremely popular and commercially successful|卖座大片|a summer blockbuster/暑期卖座大片;a surprise blockbuster/意外走红的大片;produce a blockbuster/制作卖座大片|The director returned with a summer blockbuster./导演带着一部暑期大片回归。;The little-known film became a surprise blockbuster./这部原本名不见经传的电影意外大卖。;The studio spent years trying to produce a blockbuster./制片公司花了多年时间想拍出一部卖座大片。
award|noun|a prize given for an achievement|奖项|win an award/获奖;present an award/颁奖;be nominated for an award/获得奖项提名|The actor won an award for her performance./这位演员凭借表演获奖。;A former winner presented the award./一位往届获奖者颁发了这个奖项。;The documentary was nominated for an award./这部纪录片获得了奖项提名。
adaptation|noun|a film or show based on a work in another form|改编作品|a screen adaptation/影视改编作品;a faithful adaptation/忠于原作的改编;an adaptation of a novel/小说改编作品|The screen adaptation shifts the story to the coast./影视改编版把故事搬到了海边。;It is a faithful adaptation of the original play./这部作品忠于原剧。;The channel commissioned an adaptation of a novel./电视台委托制作一部小说改编剧。
sequel|noun|a film or story that continues an earlier one|续集|make a sequel/拍续集;a sequel to the original/原作续集;announce a sequel/宣布将拍续集|They decided to make a sequel after the film sold out./电影场场售罄后，他们决定拍续集。;I liked the sequel to the original even more./我更喜欢原作的续集。;The studio announced a sequel in May./制片公司五月宣布将拍续集。
documentary|noun|a film or programme presenting facts about real people or events|纪录片|make a documentary/拍纪录片;a documentary about wildlife/野生动物纪录片;a short documentary/纪录短片|We made a documentary about the old railway./我们拍了一部关于老铁路的纪录片。;A documentary about wildlife inspired her to visit the park./一部野生动物纪录片让她想去那个公园看看。;The festival showed a short documentary about local fishermen./电影节放映了一部关于当地渔民的纪录短片。
plot twist|noun|an unexpected change in what happens in a story|情节反转|a surprising plot twist/出人意料的情节反转;predict a plot twist/猜到情节反转;reveal a plot twist/揭晓情节反转|A surprising plot twist explains why the letter vanished./一个意外的情节反转解释了信件为何消失。;Nobody in our group predicted the plot twist./我们组没有人猜到反转。;The review reveals a plot twist, so read it after watching./那篇影评揭晓了一处反转，看完再读吧。
rating|noun|a score showing how good people think something is|评分|give a high rating/给出高分;an average rating/平均评分;compare ratings/比较评分|Viewers gave the final episode a high rating./观众给最后一集打了高分。;The average rating rose after the festival./电影节后平均评分上涨了。;We compared ratings before choosing a film./选片前我们比较了评分。
thought-provoking|adjective|making people consider an idea or issue seriously|发人深省的|a thought-provoking film/发人深省的影片;a thought-provoking ending/引人深思的结局;a thought-provoking documentary/发人深省的纪录片|It was a thought-provoking film about loneliness./这是一部探讨孤独的发人深省的电影。;The thought-provoking ending stayed with me all week./那个引人深思的结局让我想了一整周。;We discussed a thought-provoking documentary in class./我们在课堂上讨论了一部发人深省的纪录片。
    `],
  ];

  const assetRoot = "assets/images/film-tv";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid film-tv translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "film-tv-" + slug(display));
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
        scenes: [id], tags: ["film and television", title, titleZh],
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
    ["steal the show","to attract more attention or praise than anyone else","抢尽风头","The youngest actor stole the show with a single line./年纪最小的演员只用一句台词就抢尽了风头。;The dog nearly stole the show in the final scene./最后一场戏里，那只狗几乎抢尽了风头。;The supporting cast stole the show at the premiere./首映时，配角们的表演最引人注目。"],
    ["keep someone on the edge of their seat","to make someone feel very excited or anxious about what comes next","让人紧张得坐不住","The chase kept me on the edge of my seat./追逐戏让我紧张得坐不住。;The director keeps viewers on the edge of their seats until the last shot./导演让观众一直紧张到最后一个镜头。;Even on my second viewing, the ending kept me on the edge of my seat./即使是第二次看，结尾还是让我紧张得坐不住。"],
    ["in the can","finished and recorded, particularly for film or television","拍摄完成；已经录好","By midnight, the last scene was in the can./午夜前，最后一场戏已经拍完了。;Once the interview was in the can, we recorded the street sounds./采访录完后，我们又录了街上的环境声。;Three episodes are already in the can./有三集已经拍完了。"],
    ["behind the scenes","out of public view, especially during the making of a show","在幕后","A small crew worked behind the scenes to make the festival happen./一个小团队在幕后让电影节顺利举行。;The programme goes behind the scenes of a television studio./这个节目带观众走进电视演播室的幕后。;She prefers working behind the scenes to appearing on camera./比起出镜，她更喜欢幕后工作。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["film-tv"] = { topic, vocabulary, scenes, idioms };
})();
