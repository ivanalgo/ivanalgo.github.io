/* Original bilingual teaching material for B2 sport and competition practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "sport-competition");
  const groups = [
    ["event", "The Competition", "赛事与赛制", "Explain fixtures, qualification and competition formats.", `
tournament|noun|a competition made up of several matches or rounds|锦标赛；多轮比赛|enter a tournament/参加锦标赛;host a tournament/主办锦标赛;win a tournament/夺得锦标赛冠军|We entered a weekend tennis tournament./我们参加了周末网球锦标赛。;The club hosted a junior tournament./俱乐部主办了青少年锦标赛。;She won the tournament without losing a set./她一盘未失，拿下了锦标赛冠军。
league|noun|a group of teams that compete regularly, usually across a season|联赛|join a league/加入联赛;top the league/位居联赛榜首;a local league/本地联赛|We joined a league that plays on Sundays./我们加入了一个周日比赛的联赛。;The team topped the league for the first time./这支队第一次登上联赛榜首。;He plays in a local league near home./他在家附近参加本地联赛。
fixture|noun|a sporting match arranged for a particular date|已排定的比赛；赛程|a home fixture/主场比赛;rearrange a fixture/调整赛程;an upcoming fixture/即将进行的比赛|Saturday's home fixture starts at noon./周六的主场比赛中午开赛。;The club rearranged the fixture because of snow./俱乐部因下雪调整了赛程。;The coach discussed the upcoming fixture./教练谈到了即将进行的比赛。
opponent|noun|the person or team you compete against|对手|face an opponent/迎战对手;a tough opponent/强劲对手;respect your opponent/尊重对手|She faced an experienced opponent in the first round./她首轮遇到了一位经验丰富的对手。;Our toughest opponent had not lost all season./我们最强劲的对手整个赛季都没输过。;The captain told the team to respect their opponents./队长提醒全队要尊重对手。
qualify|verb|to earn a place in the next stage of a competition|取得资格；晋级|qualify for the final/晋级决赛;qualify automatically/自动获得资格;fail to qualify/未能晋级|He qualified for the final by one point./他以一分优势晋级决赛。;The top two teams qualify automatically./排名前两位的球队自动晋级。;We failed to qualify despite winning our last match./虽然赢了最后一场，我们还是没能晋级。
knockout|noun or adjective|a competition format in which a loss eliminates a participant|淘汰赛；淘汰制的|a knockout round/淘汰赛轮次;a knockout competition/淘汰制比赛;reach the knockout stage/进入淘汰赛阶段|The knockout round starts on Friday./淘汰赛周五开始。;All eight teams entered a knockout competition./八支球队都参加了淘汰制比赛。;They drew their last group match and reached the knockout stage./他们小组赛最后一场打平，进入了淘汰赛。
final|noun|the last contest that decides the winner|决赛|reach the final/进入决赛;play in the final/参加决赛;win the final/赢得决赛|The two strongest teams reached the final./实力最强的两支队伍进入了决赛。;She played in the final despite having little experience./虽然经验不多，她还是参加了决赛。;They won the final in extra time./他们在加时赛中赢得了决赛。
draw|noun|a result in which neither side wins because their scores are equal|平局|play out a draw/打成平局;a scoreless draw/零比零的平局;settle for a draw/接受平局|The two clubs played out a draw./两家俱乐部打成了平局。;It was a scoreless draw on a wet pitch./双方在湿滑的球场上踢成了零比零。;They settled for a draw after missing an early chance./错失开场机会后，他们接受了平局。
defending champion|noun|the previous winner who is competing again to keep their title|卫冕冠军|challenge the defending champion/挑战卫冕冠军;beat the defending champion/击败卫冕冠军;return as defending champion/以卫冕冠军身份回归|A newcomer challenged the defending champion./一名新选手挑战了卫冕冠军。;She beat the defending champion in straight sets./她连赢数盘击败了卫冕冠军。;They returned as defending champions one year later./一年后，他们以卫冕冠军身份回归。
underdog|noun|a person or team expected to lose|不被看好的一方；弱势一方|back the underdog/支持不被看好的一方;start as the underdog/起初不被看好;an underdog victory/弱队爆冷获胜|Many neutrals backed the underdog./很多中立观众支持不被看好的一方。;The visitors started as underdogs./客队赛前并不被看好。;The crowd celebrated an unexpected underdog victory./观众为弱队意外获胜而欢呼。
    `],
    ["team", "Teams and Officials", "球队角色与战术", "Describe who does what and how a team prepares.", `
captain|noun|the player chosen to lead a team|队长|appoint a captain/任命队长;team captain/队长;wear the captain's armband/佩戴队长袖标|The manager appointed a new captain./主教练任命了一名新队长。;Our team captain spoke before the match./队长在赛前发言。;She wore the captain's armband for the first time./她第一次戴上队长袖标。
teammate|noun|someone who plays on the same team as you|队友|help a teammate/帮助队友;a former teammate/前队友;trust your teammates/信任队友|He stopped to help an injured teammate./他停下来帮助受伤的队友。;She trained with a former teammate during the break./休赛期间，她和一名前队友一起训练。;You need to trust your teammates on the pitch./在球场上，你需要信任队友。
substitute|noun|a player who can replace another during a game|替补队员|bring on a substitute/换上替补;a late substitute/最后阶段上场的替补;come on as a substitute/替补上场|The coach brought on a substitute after the break./教练下半场换上了一名替补。;A late substitute scored the winning goal./一名最后阶段上场的替补打进制胜球。;She came on as a substitute in the second half./她在下半场替补上场。
starting line-up|noun|the players selected to begin a match|首发阵容|name the starting line-up/公布首发阵容;make the starting line-up/进入首发阵容;change the starting line-up/更换首发阵容|The coach named the starting line-up shortly before kick-off./教练在开球前不久公布了首发阵容。;He made the starting line-up for Saturday's match./他进入了周六比赛的首发阵容。;They changed the starting line-up after a player fell ill./一名球员生病后，他们调整了首发阵容。
coach|noun|a person who trains and prepares athletes or a team|教练|a head coach/主教练;work with a coach/跟教练训练;appoint a coach/聘请教练|The head coach led a short training session./主教练带领队员做了一次简短训练。;She works with a coach twice a week./她每周跟教练训练两次。;The club appointed a coach for its junior team./俱乐部给青少年队聘请了一名教练。
referee|noun|the official who enforces the rules during a match|裁判|appoint a referee/指派裁判;the referee blows the whistle/裁判鸣哨;respect the referee/尊重裁判|A referee was appointed for the final./决赛指派了一名裁判。;The referee blew the whistle to stop play./裁判鸣哨暂停比赛。;Both teams agreed to respect the referee's decision./双方都同意尊重裁判决定。
tactics|plural noun|planned ways of playing intended to give a team an advantage|战术|discuss tactics/讨论战术;change tactics/改变战术;defensive tactics/防守战术|The team discussed tactics in the dressing room./球队在更衣室讨论战术。;We changed tactics at half-time./中场休息时我们调整了战术。;Their defensive tactics made it hard to score./他们的防守战术让对手很难得分。
formation|noun|the arrangement of players on the field|阵型|use a formation/采用阵型;switch formation/变换阵型;keep the formation/保持阵型|The team used a different formation away from home./球队在客场采用了不同的阵型。;The coach switched formation after the first goal./第一个进球后，教练变换了阵型。;The players kept their formation under pressure./球员顶着压力保持了阵型。
teamwork|noun|the act of working together to achieve a shared result|团队合作|show good teamwork/展现良好的团队合作;improve teamwork/改善团队协作;rely on teamwork/依靠团队合作|The players showed good teamwork on defence./球员在防守时表现出了良好的团队合作。;The exercise helped improve teamwork./这项练习改善了团队协作。;We relied on teamwork to get through the final minutes./我们靠团队合作撑过了最后几分钟。
home advantage|noun|the benefit of playing at your own venue|主场优势|have home advantage/拥有主场优势;make use of home advantage/利用主场优势;lose home advantage/失去主场优势|The hosts had home advantage in the final./主队在决赛中拥有主场优势。;They made use of home advantage and pressed early./他们利用主场优势，很早就开始逼抢。;The club lost home advantage when the venue changed./更换场地后，俱乐部失去了主场优势。
    `],
    ["play", "Following the Match", "读懂比赛进程", "Describe key moments in a football match and how the score changes.", `
kick-off|noun|the start of a football match or a period of play|开球；开赛|before kick-off/开球前;delay kick-off/推迟开球;after kick-off/开球后|We reached the stadium just before kick-off./我们在开球前刚赶到球场。;Heavy rain delayed kick-off by fifteen minutes./大雨让开球推迟了十五分钟。;The visitors scored shortly after kick-off./开球后不久，客队就进了球。
possession|noun|control of the ball by one player or team|控球权；控球|keep possession/保持控球;lose possession/失去球权;regain possession/重新获得球权|We kept possession for the last two minutes./最后两分钟，我们一直控着球。;They lost possession near their own goal./他们在自家球门附近丢掉球权。;The defender regained possession by the touchline./后卫在边线附近重新拿到球权。
pass|noun|an action that sends the ball to a teammate|传球|make a pass/传球;a short pass/短传;intercept a pass/拦截传球|She made a pass across the field./她把球横传过球场。;A short pass set up the goal./一次短传为进球创造了机会。;The defender intercepted the pass./后卫截住了这次传球。
tackle|noun|an attempt to take the ball from an opponent|抢断；铲抢|make a tackle/做出抢断;a clean tackle/干净的抢断;time a tackle/掌握抢断时机|She made a tackle near the edge of the box./她在禁区边缘做出了一次抢断。;A clean tackle stopped the attack./一次干净的抢断终止了进攻。;He timed his tackle well and won the ball./他掌握好时机，抢到了球。
foul|noun|an action that breaks the rules during a game|犯规|commit a foul/犯规;call a foul/判犯规;a deliberate foul/故意犯规|The defender committed a foul near the line./后卫在边线附近犯规了。;The referee called a foul after the collision./发生碰撞后，裁判判了犯规。;The replay suggested it was a deliberate foul./回放显示那可能是一次故意犯规。
penalty|noun|in football, a direct kick at goal from the penalty spot|点球|award a penalty/判罚点球;take a penalty/主罚点球;save a penalty/扑出点球|The referee awarded a penalty in the second half./下半场裁判判罚了点球。;The captain took the penalty./队长主罚了点球。;The goalkeeper saved a penalty in the final minute./守门员在最后一分钟扑出了点球。
equaliser|noun|a goal or point that makes the scores equal|扳平比分的进球或得分|score an equaliser/打进扳平球;a late equaliser/末段扳平球;find an equaliser/找到机会扳平比分|They scored an equaliser from a corner./他们利用角球打进了扳平球。;A late equaliser silenced the home crowd./比赛末段的扳平球让主场观众安静了下来。;The visitors kept pressing but couldn't find an equaliser./客队持续逼抢，却没能扳平比分。
lead|noun|an advantage in score over an opponent|领先；领先优势|take the lead/取得领先;hold the lead/保持领先;lose the lead/失去领先优势|They took the lead with a header./他们靠一记头球取得领先。;We held the lead until half-time./我们把领先优势保持到了中场休息。;The team lost the lead in the final five minutes./球队在最后五分钟丢掉了领先优势。
come back|phrasal verb|to recover after being behind in a match|追赶并扳回局势；反扑|come back from behind/在落后时追上;come back to draw/反扑扳平;come back to win/反扑取胜|She came back from behind to win the set./她在落后时反扑，赢下了这一盘。;The team came back to draw after trailing by two goals./球队在落后两球后反扑扳平。;We came back to win in the final minutes./我们在最后几分钟反扑取胜。
final whistle|noun|the referee's signal that a match has ended|终场哨声|blow the final whistle/吹响终场哨;after the final whistle/终场哨响后;play until the final whistle/拼到终场哨响|The referee blew the final whistle in heavy rain./裁判在大雨中吹响了终场哨。;Players shook hands after the final whistle./终场哨响后，球员们握了手。;The coach urged us to play until the final whistle./教练鼓励我们拼到终场哨响。
    `],
    ["athletics", "On the Track", "田径赛场", "Describe running events, times and close finishes.", `
sprint|noun|a short race or period of running at very high speed|短跑；冲刺|a 100-metre sprint/百米短跑;win a sprint/赢得短跑;finish with a sprint/以冲刺收尾|She entered the 100-metre sprint at the meet./她报名参加了这场运动会的百米短跑。;He won the sprint by a narrow margin./他以微弱优势赢得了短跑。;I finished the long run with a sprint./长跑最后我做了一段冲刺。
lane|noun|one of the marked paths used by individual runners or swimmers|跑道；泳道|stay in your lane/留在自己的赛道;draw lane four/抽到第四道;the outside lane/最外侧跑道|Runners must stay in their lanes in this event./这个项目的选手须留在各自跑道内。;She drew lane four for the final./她在决赛抽到了第四道。;The outside lane was wet after the rain./雨后最外侧跑道是湿的。
relay|noun|a race in which members of a team take successive turns|接力赛|run a relay/参加接力赛;a four-person relay/四人接力赛;win the relay/赢得接力赛|They ran a relay at the end of the meet./运动会最后他们跑了一场接力赛。;The club entered a four-person relay./俱乐部报名参加了四人接力赛。;The youngest team won the relay./年龄最小的那支队赢得了接力赛。
baton|noun|a short stick passed between runners in a relay|接力棒|pass the baton/交接接力棒;drop the baton/掉接力棒;receive the baton/接到接力棒|He passed the baton to the last runner./他把接力棒交给最后一棒选手。;The team lost time when a runner dropped the baton./一名选手掉了棒，全队因此损失了时间。;She received the baton with a small lead./她接棒时，队伍略微领先。
lap|noun|one complete circuit of a track or course|一圈|complete a lap/跑完一圈;the final lap/最后一圈;lead for several laps/领先数圈|I completed one lap before checking my watch./我跑完一圈才看了表。;She sped up on the final lap./她在最后一圈加速。;He led for several laps before being overtaken./他领先了几圈后被超过。
pace|noun|the speed at which someone runs, swims or moves|速度；配速|keep a steady pace/保持稳定配速;pick up the pace/加快速度;set the pace/领跑；决定速度|We kept a steady pace for the first half./前半程我们保持了稳定配速。;The runners picked up the pace near the end./跑手们在接近终点时加快了速度。;The defending champion set the pace early on./卫冕冠军早早开始领跑。
personal best|noun|the best result an individual has achieved in an event|个人最好成绩|set a personal best/创造个人最好成绩;beat your personal best/超过个人最好成绩;match your personal best/追平个人最好成绩|She set a personal best in the 800 metres./她在八百米项目创造了个人最好成绩。;He beat his personal best by two seconds./他把个人最好成绩提高了两秒。;I matched my personal best in the final./我在决赛追平了个人最好成绩。
record|noun|the best officially measured result in a particular event or category|纪录|break a record/打破纪录;hold a record/保持纪录;set a new record/创下新纪录|The swimmer broke a club record./这名游泳选手打破了俱乐部纪录。;She still holds the national record./她仍保持着全国纪录。;The relay team set a new record for the event./接力队创下了该赛事的新纪录。
photo finish|noun|a finish so close that a camera is used to decide the result|极接近的终点；需要照片判定的结果|win in a photo finish/在照片判定的比赛中险胜;a dramatic photo finish/戏剧性的照片判定;wait for the photo finish result/等待照片判定结果|The runner in blue won in a photo finish./穿蓝色衣服的选手经照片判定险胜。;A dramatic photo finish ended the race./比赛最后以戏剧性的照片判定决出胜负。;The crowd waited for the photo finish result./观众等待照片判定结果。
podium|noun|a raised platform where the top finishers receive their awards|领奖台|stand on the podium/站上领奖台;finish on the podium/获得前三名;a podium place/前三名的位置|She stood on the podium for the first time./她第一次站上领奖台。;Two athletes from the club finished on the podium./俱乐部有两名选手进入前三。;He missed a podium place by one point./他以一分之差无缘领奖台。
    `],
    ["review", "Results and Reaction", "赛果、评价与体育精神", "Discuss performances, fair play, decisions and the season.", `
performance|noun|how well an athlete or team does in a particular event|表现|a strong performance/出色的表现;review a performance/回顾表现;improve your performance/改善表现|The team gave a strong performance in difficult weather./天气不好，但球队表现出色。;The coach reviewed the performance on Monday./教练周一回顾了比赛表现。;She wanted to improve her performance in the second half./她想改善自己下半场的表现。
sportsmanship|noun|fair and respectful behaviour towards others in sport|体育精神；风度|show sportsmanship/展现体育精神;good sportsmanship/良好的体育风度;an act of sportsmanship/体现体育精神的举动|Both players showed sportsmanship at the net./两位选手在网前展现了体育风度。;The coach praised the team's good sportsmanship./教练称赞全队有体育风度。;Helping the other runner up was an act of sportsmanship./扶起另一位跑者是体现体育精神的举动。
fair play|noun|honest behaviour that respects the rules and gives everyone a fair chance|公平竞赛|promote fair play/倡导公平竞赛;a commitment to fair play/对公平竞赛的承诺;a fair-play award/公平竞赛奖|The school uses sport to promote fair play./学校利用体育活动倡导公平竞赛。;The clubs renewed their commitment to fair play./各家俱乐部重申了公平竞赛的承诺。;The youngest team won the fair-play award./年龄最小的队赢得了公平竞赛奖。
controversial|adjective|causing strong disagreement or debate|有争议的|a controversial decision/有争议的决定;a controversial call/有争议的判罚;prove controversial/引发争议|A controversial decision changed the course of the match./一次有争议的决定改变了比赛走势。;The commentators discussed a controversial call./解说员讨论了一次有争议的判罚。;The new qualification rule proved controversial./新的晋级规则引发了争议。
appeal|noun|a formal request to reconsider a decision|申诉；申请复核|lodge an appeal/提出申诉;reject an appeal/驳回申诉;hear an appeal/审理申诉|The club lodged an appeal against the penalty./俱乐部对处罚提出了申诉。;Officials rejected the appeal after reviewing the footage./官员查看录像后驳回了申诉。;The committee will hear the appeal on Friday./委员会将于周五审理申诉。
disqualify|verb|to exclude someone from a competition for breaking a rule or failing to meet a condition|取消资格|disqualify a competitor/取消参赛者资格;be disqualified from a race/被取消比赛资格;disqualify someone for a false start/因抢跑取消某人资格|The officials disqualified a competitor after checking the result./官员核查结果后取消了一名参赛者的资格。;He was disqualified from the race./他被取消了比赛资格。;A runner was disqualified for a false start./一名选手因抢跑被取消资格。
medal|noun|a metal award given for achievement in a competition|奖牌|win a medal/赢得奖牌;a silver medal/银牌;present a medal/颁发奖牌|She won a medal in her first competition./她第一次参赛就赢得了奖牌。;Our team brought home a silver medal./我们队带回了一枚银牌。;The organiser presented the medals after the final./主办方在决赛后颁发了奖牌。
supporter|noun|a person who follows and cheers for a team|支持者；球迷|a loyal supporter/忠实球迷;home supporters/主队球迷;travel with supporters/和球迷一起前往|He has been a loyal supporter since childhood./他从小就是这支球队的忠实球迷。;Home supporters filled the main stand./主队球迷坐满了主看台。;We travelled with supporters to the away match./我们和球迷一起去看了客场比赛。
commentary|noun|a spoken account of a sports event as it happens|赛事解说|provide live commentary/提供实时解说;listen to the commentary/听解说;radio commentary/广播解说|Two former athletes provided live commentary./两位退役运动员做了实时解说。;I listened to the commentary while on the bus./我在公交车上听比赛解说。;The station carried radio commentary of the final./电台播出了决赛的广播解说。
season|noun|the period of the year in which a sport is regularly played|赛季|start the season/开始赛季;finish the season/结束赛季;a full season/完整赛季|They started the season with three home matches./他们赛季开头连打三场主场。;The club finished the season in second place./俱乐部以第二名结束赛季。;This was her first full season with the team./这是她随队参加的第一个完整赛季。
    `],
  ];

  const assetRoot = "assets/images/sport-competition";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid sport-competition translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const sources = { event: 0, team: 1, play: 1, athletics: 2, review: 0 };
  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "sport-competition-" + slug(display));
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
        scenes: [id], tags: ["sport and competition", title, titleZh],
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
    ["a level playing field","a situation in which everyone has an equal chance","公平的竞争环境","Shared equipment gave the teams a level playing field./共用器材让各队有了公平的竞争条件。;The organisers changed the entry rules to create a level playing field./主办方调整了报名规则，以创造公平的竞争环境。;The coach argued that both clubs needed a level playing field./教练认为两家俱乐部需要公平的竞争条件。"],
    ["neck and neck","so close in a contest that neither side has a clear lead","不相上下；并驾齐驱","The runners were neck and neck with one lap left./还剩一圈时两名选手不相上下。;The teams stayed neck and neck all season./整个赛季两队一直难分高下。;The two swimmers were neck and neck at the turn./转身时两名游泳选手几乎并排。"],
    ["throw in the towel","to stop trying and admit that you cannot succeed","认输；放弃努力","Even after the early goal, we refused to throw in the towel./即使一开场就丢球，我们也不肯认输。;He nearly threw in the towel after losing the first two sets./连输两盘后，他差点放弃。;The coach said it was too early to throw in the towel./教练说现在认输还太早。"],
    ["keep your eye on the ball","to stay focused on the task that matters","专注于要紧的事","The coach told us to keep our eye on the ball during the last week of training./教练让我们在最后一周训练中保持专注。;She kept her eye on the ball despite the noise in the stands./看台很吵，但她依然保持专注。;With the final approaching, we had to keep our eye on the ball./决赛临近，我们得把注意力放在该做的事上。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["sport-competition"] = { topic, vocabulary, scenes, idioms };
})();
