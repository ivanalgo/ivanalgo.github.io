/* Original bilingual teaching copy for B2 economy and employment practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "economy-employment");
  const groups = [
    ["economy", "The Economy", "经济运行", "Describe output, prices and economic change.", `
economy|noun|the system by which a place produces, sells and uses goods and services|经济；经济体系|local economy/当地经济;the economy grows/经济增长;support the economy/支持经济|Tourism supports the local economy./旅游业支撑着当地经济。;The economy grew as factories increased output./随着工厂增产，经济实现了增长。;The festival supports the economy by attracting visitors./节庆吸引游客，带动了经济。
economic growth|noun|an increase in the amount of goods and services an economy produces|经济增长|strong economic growth/强劲的经济增长;slow economic growth/缓慢的经济增长;drive economic growth/推动经济增长|New factories contributed to strong economic growth./新工厂助力经济强劲增长。;The report predicted slow economic growth./报告预计经济增长缓慢。;Tourism helped drive economic growth in the region./旅游业推动了该地区的经济增长。
recession|noun|a period of weak economic activity when the economy gets smaller|经济衰退|enter a recession/陷入衰退;a deep recession/严重衰退;during a recession/在衰退期间|The country entered a recession after output fell./产出下降后，该国陷入衰退。;Many shops closed during the deep recession./严重衰退期间，许多商店关门了。;People may delay big purchases during a recession./衰退期间，人们可能会推迟大额消费。
recovery|noun|an improvement in economic activity after a decline|经济复苏|economic recovery/经济复苏;a gradual recovery/逐步复苏;signs of recovery/复苏迹象|The city saw an economic recovery after visitors returned./游客回归后，这座城市迎来了经济复苏。;The café hired again during the gradual recovery./随着经济逐步复苏，咖啡馆又开始招人。;Busier markets were the first signs of recovery./集市重新热闹起来，是复苏的最初迹象。
inflation|noun|a general rise in prices over time|通货膨胀|rising inflation/通胀上升;the rate of inflation/通胀率;bring inflation down/降低通胀|Rising inflation made our weekly shop more expensive./通胀上升让我们每周买菜花得更多。;The chart compares the rate of inflation across several years./图表比较了几年的通胀率。;The measures were intended to bring inflation down./这些措施旨在降低通胀。
cost of living|noun|the amount of money needed for everyday necessities|生活成本|a high cost of living/较高的生活成本;the rising cost of living/不断上涨的生活成本;cover the cost of living/负担生活开支|A high cost of living made it hard to stay in the city./生活成本高，让人难以继续住在城里。;The rising cost of living changed what we bought each week./生活成本不断上涨，改变了我们每周买的东西。;His income barely covered the cost of living./他的收入勉强够支付生活开支。
interest rate|noun|the percentage used to work out the cost of borrowing or the return on savings|利率|raise interest rates/提高利率;cut interest rates/降低利率;a fixed interest rate/固定利率|The central bank raised interest rates in this example./这个例子里，央行提高了利率。;The article explains why a central bank might cut interest rates./文章解释了央行为什么可能降息。;Their loan had a fixed interest rate for two years./他们的贷款在两年内采用固定利率。
investment|noun|the use of money to develop something or earn a future return|投资|attract investment/吸引投资;public investment/公共投资;investment in equipment/设备投资|The rail link helped attract investment to the area./这条铁路帮助当地吸引了投资。;Public investment paid for the new bridge./这座新桥由公共投资出资修建。;Investment in equipment made the workshop more efficient./设备投资提高了工坊的效率。
productivity|noun|the amount of work or goods produced for the time or resources used|生产率|improve productivity/提高生产率;labour productivity/劳动生产率;a rise in productivity/生产率上升|A better layout helped improve productivity./更合理的布局提高了生产率。;The report compares labour productivity across factories./报告比较了各家工厂的劳动生产率。;Fewer delays led to a rise in productivity./延误减少，生产率随之提高。
demand|noun|the amount of a product or service people want and are willing to buy|需求|strong demand/需求旺盛;meet demand/满足需求;demand for housing/住房需求|There was strong demand for the new model./新款需求旺盛。;We added a shift to meet demand./我们加了一个班次来满足需求。;Demand for housing grew near the station./车站附近的住房需求增加了。
    `],
    ["trade", "Trade & Supply", "贸易与供应", "Follow goods from producers to markets.", `
supply|noun|the amount of something available to buy or use|供应量；供应|a limited supply/供应有限;increase supply/增加供应;disrupt supply/扰乱供应|A limited supply kept vegetable prices high./供应有限，菜价居高不下。;Growers increased supply in summer./种植户在夏天增加了供应。;Flooding disrupted the supply of fresh produce./洪水影响了新鲜农产品的供应。
import|noun|a product brought into a country from abroad to be sold|进口商品|food imports/进口食品;rely on imports/依赖进口;cheap imports/廉价进口商品|Food imports arrive at this port daily./每天都有进口食品运到这个港口。;The island relies on imports of fuel./这个岛依靠进口燃料。;Cheap imports put pressure on local makers./廉价进口商品给本地制造商带来了压力。
export|noun|a product sold and sent to another country|出口商品|agricultural exports/农产品出口;increase exports/增加出口;major export/主要出口商品|Agricultural exports leave by rail each morning./农产品出口货物每天早晨通过铁路运出。;The firm increased exports by finding buyers overseas./公司通过开拓海外买家增加了出口。;Tea was once the region's major export./茶叶曾是该地区的主要出口商品。
shipment|noun|a quantity of goods sent together from one place to another|一批货；货运|track a shipment/追踪一批货;a delayed shipment/延误的货物;receive a shipment/收到一批货|We tracked the shipment as it crossed the country./这批货横穿全国时，我们一直在追踪。;A delayed shipment left the shop short of stock./一批货延误，导致商店库存不足。;The warehouse received a shipment of spare parts./仓库收到了一批备件。
customs|noun|the authorities that check goods entering a country|海关|go through customs/通过海关;clear customs/完成清关;customs officers/海关人员|The boxes had to go through customs first./这些箱子得先过海关。;The shipment cleared customs on Friday./这批货周五完成了清关。;Customs officers checked the paperwork./海关人员查验了单据。
tariff|noun|a tax charged on goods imported into a country|关税|impose a tariff/征收关税;reduce tariffs/降低关税;a tariff on imports/进口关税|The example shows what happens when a country imposes a tariff./这个例子展示了一国征收关税时会发生什么。;The two sides agreed to reduce tariffs on some goods./双方同意降低部分商品的关税。;A tariff on imports made the parts more expensive./进口关税使零件变贵了。
exchange rate|noun|the price of one currency expressed in another|汇率|a favourable exchange rate/有利的汇率;check the exchange rate/查看汇率;exchange rate changes/汇率波动|The shop benefited from a favourable exchange rate./有利的汇率让这家商店受益。;I checked the exchange rate before changing money./换钱前我查了汇率。;Exchange rate changes affected the cost of imported fabric./汇率波动影响了进口布料的成本。
distribution|noun|the process of delivering goods to shops or customers|配送；分销|distribution network/配送网络;distribution costs/配送成本;manage distribution/管理配送|The company built a distribution network with local stores./公司与本地商店一起建立了分销网络。;Higher fuel prices increased distribution costs./燃油涨价推高了配送成本。;A regional team manages distribution to small shops./一个区域团队负责给小商店配送。
supply chain|noun|the connected businesses and steps that make and deliver a product|供应链|a global supply chain/全球供应链;disrupt the supply chain/扰乱供应链;supply chain problems/供应链问题|A global supply chain brings these parts together./全球供应链把这些零件集中到一起。;The strike disrupted the supply chain for several days./罢工导致供应链中断了几天。;Supply chain problems delayed the new model./供应链问题延误了新款上市。
domestic producer|noun|a business that makes goods within its own country|本国生产商|support domestic producers/支持本国生产商;compete with domestic producers/与本国生产商竞争;buy from a domestic producer/向本国生产商采购|The retailer chose to support domestic producers./这家零售商选择支持本国生产商。;Imported goods compete with domestic producers' products./进口商品与本国生产商的产品竞争。;The shop bought its baskets from a domestic producer./商店从本国生产商那里采购篮子。
    `],
    ["jobs", "Getting a Job", "求职与招聘", "Talk about vacancies, qualifications and contracts.", `
labour market|noun|the system in which people look for work and employers look for workers|劳动力市场|enter the labour market/进入劳动力市场;local labour market/当地劳动力市场;a tight labour market/劳动力市场供给偏紧|Many graduates enter the labour market in summer./许多毕业生在夏天进入劳动力市场。;The local labour market relies heavily on tourism./当地劳动力市场很依赖旅游业。;A tight labour market made it harder to recruit drivers./劳动力供应偏紧，司机更难招了。
unemployment|noun|the state of being out of work and looking for a job|失业|high unemployment/高失业率;reduce unemployment/减少失业;long-term unemployment/长期失业|High unemployment affected the whole town./高失业率影响了整个镇子。;The training scheme aims to reduce unemployment./这项培训计划旨在减少失业。;Long-term unemployment can make it harder to return to work./长期失业会增加重返职场的难度。
vacancy|noun|a job that is available because no one currently fills it|职位空缺|advertise a vacancy/刊登招聘广告;fill a vacancy/填补职位空缺;check current vacancies/查看当前空缺|The café advertised a vacancy in its window./咖啡馆在橱窗上贴出了招聘启事。;It took a month to fill the vacancy./这个职位空缺一个月后才招到人。;Check current vacancies before sending an application./投递申请前先看看有哪些空缺。
recruit|verb|to find and attract people for a job|招募；招聘|recruit staff/招聘员工;recruit locally/在当地招聘;recruit experienced workers/招募有经验的工人|The hotel recruits staff before the summer season./酒店在夏季旺季到来前招聘员工。;The factory decided to recruit locally./工厂决定在当地招聘。;We recruited experienced workers to train the new team./我们招来有经验的工人培训新团队。
applicant|noun|a person who formally asks to be considered for a job or other opportunity|申请人；求职者|a suitable applicant/合适的求职者;shortlist applicants/筛选候选人;notify applicants/通知申请者|Three suitable applicants were invited to interview./三位合适的求职者获邀面试。;They shortlisted applicants who had worked with customers./他们选出了有客户服务经验的求职者进入候选名单。;The recruiter notified applicants by email./招聘人员通过电子邮件通知了申请者。
qualification|noun|an official record showing that someone has completed training or passed an exam|资格证书；资历|an academic qualification/学历资格;gain a qualification/取得资格证书;check qualifications/核查资历|The job does not require an academic qualification./这份工作没有学历要求。;She gained a qualification in electrical installation./她取得了电气安装资格证书。;The employer checked his qualifications before making an offer./提出聘用前，雇主核查了他的资历。
on-the-job training|noun|training you receive while doing your job|在岗培训|provide on-the-job training/提供在岗培训;receive on-the-job training/接受在岗培训;complete on-the-job training/完成在岗培训|The workshop provides on-the-job training for new staff./工坊为新员工提供在岗培训。;I received on-the-job training from an experienced technician./一位经验丰富的技术员给我做了在岗培训。;She completed her on-the-job training last month./她上个月完成了在岗培训。
shift|noun|a scheduled period of work within a day or night|班次|work the night shift/上夜班;swap shifts/换班;cover a shift/代班|He works the night shift at the hotel./他在酒店上夜班。;We swapped shifts so I could attend the interview./为了让我能去面试，我们换了班。;Could you cover my shift on Friday?/周五你能帮我代个班吗？
part-time|adjective|working fewer hours than a full-time work schedule|兼职的；非全日制的|a part-time job/一份兼职;a part-time worker/兼职员工;part-time hours/兼职工时|I took a part-time job while I studied./我上学时做了一份兼职。;A part-time worker covers the lunch period./午餐时段由一名兼职员工顶班。;Part-time hours made it easier to care for her father./兼职的工时让她更方便照顾父亲。
fixed-term contract|noun|an employment agreement with a specified end date or duration|固定期限合同|sign a fixed-term contract/签订固定期限合同;renew a fixed-term contract/续签固定期限合同;a six-month fixed-term contract/为期六个月的固定期限合同|She signed a fixed-term contract to cover a colleague's leave./她签了固定期限合同，顶替休假的同事。;The school renewed his fixed-term contract./学校和他续签了固定期限合同。;The library offered a six-month fixed-term contract./图书馆给出了一份为期六个月的固定期限合同。
    `],
    ["pay", "Pay & Working Conditions", "薪酬与工作条件", "Discuss pay, leave, benefits and working conditions.", `
wage|noun|money paid for work, often calculated by the hour or week|工资（常按小时或周计算）|an hourly wage/时薪;earn a wage/挣工资;raise wages/提高工资|The hourly wage was printed on the job advert./招聘广告上注明了时薪。;He first earned a wage at a local café./他第一次挣工资是在一家本地咖啡馆。;The factory raised wages to keep experienced staff./工厂提高了工资以留住熟练员工。
salary|noun|a fixed amount paid regularly for a job, usually stated as a yearly amount|固定薪金；薪水|an annual salary/年薪;a starting salary/起薪;discuss salary/讨论薪资|The job has an annual salary paid in monthly instalments./这份工作的年薪按月发放。;The advert included the starting salary./招聘广告里写明了起薪。;We discussed salary before I accepted the offer./我接受工作邀请前谈了薪资。
overtime|noun|time worked beyond your normal working hours|加班；额外工时|work overtime/加班;paid overtime/有薪加班;claim overtime/申报加班|We worked overtime to finish the delivery./我们加班完成了这批交货。;Paid overtime was available during the busy season./旺季时有带薪加班的机会。;She claimed overtime for the extra hours./她申报了额外的加班工时。
pay rise|noun|an increase in the amount someone is paid for their work|加薪|ask for a pay rise/要求加薪;get a pay rise/获得加薪;agree to a pay rise/同意加薪|I asked for a pay rise after taking on extra duties./承担更多职责后，我提出了加薪要求。;The drivers got a pay rise in April./司机们四月份涨了工资。;Management agreed to a pay rise for the team./管理层同意给团队加薪。
working conditions|noun|the circumstances in which people do their jobs, including safety and hours|工作条件|improve working conditions/改善工作条件;safe working conditions/安全的工作条件;poor working conditions/恶劣的工作条件|The new ventilation improved working conditions./新的通风设备改善了工作条件。;The company trained managers to maintain safe working conditions./公司培训经理如何保持工作环境安全。;Several workers complained about poor working conditions./几名员工投诉工作条件差。
trade union|noun|an organisation that represents workers and protects their interests|工会|join a trade union/加入工会;a trade union representative/工会代表;negotiate with a trade union/与工会谈判|He joined a trade union soon after starting work./他入职后不久就加入了工会。;A trade union representative attended the meeting./一位工会代表出席了会议。;The employer negotiated with the trade union over schedules./雇主就排班问题与工会进行了谈判。
strike|noun|an organised refusal to work, usually in order to demand changes|罢工|go on strike/举行罢工;call off a strike/取消罢工;a planned strike/计划中的罢工|The workers went on strike over pay./工人们因薪资问题举行了罢工。;The union called off the strike after an agreement was reached./达成协议后，工会取消了罢工。;A planned strike could delay deliveries./一场计划中的罢工可能导致配送延误。
annual leave|noun|paid holiday time an employee can take each year|带薪年假|take annual leave/休年假;book annual leave/申请安排年假;unused annual leave/未休的年假|I took annual leave to visit relatives./我休年假去探亲。;She booked annual leave for the first week of June./她申请了六月第一周的年假。;I checked how much unused annual leave I had left./我查了查自己还有多少年假没休。
employee benefits|noun|extras provided by an employer in addition to pay|员工福利|offer employee benefits/提供员工福利;compare employee benefits/比较员工福利;a range of employee benefits/多种员工福利|The firm offers employee benefits such as subsidised meals./公司提供餐补等员工福利。;I compared employee benefits as well as pay./我既比较薪酬，也比较员工福利。;The new contract includes a range of employee benefits./新合同包含多种员工福利。
work-life balance|noun|a good division of time and energy between work and personal life|工作与生活的平衡|improve work-life balance/改善工作与生活的平衡;maintain work-life balance/保持工作与生活的平衡;a better work-life balance/更好的工作与生活平衡|Shorter meetings helped improve work-life balance./缩短会议有助于改善工作与生活的平衡。;She turns off work messages at dinner to maintain work-life balance./她吃晚饭时关掉工作消息，以保持工作生活平衡。;He changed roles for a better work-life balance./为了更好地平衡工作与生活，他换了岗位。
    `],
    ["change", "Changes at Work", "职场变化", "Talk about job losses, new careers and changing ways to work.", `
redundancy|noun|loss of a job because the employer no longer needs the role|裁员；岗位取消|face redundancy/面临裁员;voluntary redundancy/自愿接受裁员;redundancy notice/裁员通知|Staff faced redundancy when the branch closed./分店关门后，员工面临裁员。;Some staff chose voluntary redundancy./一些员工选择自愿接受裁员。;He received a redundancy notice on Monday./他周一收到了裁员通知。
job cuts|noun|reductions in the number of jobs at an organisation|裁减岗位|announce job cuts/宣布裁员;avoid job cuts/避免裁员;further job cuts/进一步裁员|The factory announced job cuts after orders fell./订单减少后，工厂宣布裁员。;Shorter shifts helped the firm avoid job cuts./缩短班次帮助公司避免裁员。;The union warned of further job cuts./工会警告可能会进一步裁员。
promotion|noun|a move to a more senior job|晋升|get a promotion/获得晋升;apply for a promotion/申请晋升;turn down a promotion/拒绝晋升|She got a promotion after leading the team for a year./她带队一年后获得了晋升。;He applied for a promotion to shift supervisor./他申请晋升为值班主管。;I turned down a promotion that would have meant moving abroad./我拒绝了一项需要搬到国外的晋升。
retrain|verb|to learn the skills needed for a different job|重新培训；转岗培训|retrain as a technician/接受培训转做技术员;help workers retrain/帮助工人转岗培训;retrain for a new career/为转行重新培训|She retrained as a technician after the factory closed./工厂关闭后，她参加培训，转做了技术员。;The college helps workers retrain in the evenings./学院帮助工人在晚上参加转岗培训。;He retrained for a new career in healthcare./他为转行进入医疗行业重新接受了培训。
career change|noun|a decision to move into a different kind of work|转行；职业转换|make a career change/转行;consider a career change/考虑转行;a major career change/重大的职业转变|I made a career change after ten years in retail./我在零售业工作十年后转了行。;She's considering a career change to spend more time outdoors./她想多在户外活动，因此正考虑转行。;Teaching was a major career change for him./当老师对他来说是一次重大的职业转变。
self-employed|adjective|working for yourself instead of being employed by someone else|自雇的；个体经营的|become self-employed/成为自雇人士;a self-employed carpenter/个体经营的木匠;work as a self-employed designer/做自由设计师|She became self-employed after leaving the agency./她离开公司后开始自己接活。;A self-employed carpenter made our kitchen shelves./一位个体经营的木匠给我们做了厨房搁板。;He works as a self-employed designer from his studio./他在工作室里做自由设计师。
gig economy|noun|a part of the economy based on short jobs or individual tasks|零工经济|work in the gig economy/在零工经济中工作;gig economy workers/零工从业者;the growth of the gig economy/零工经济的发展|Many couriers work in the gig economy./许多配送员从事零工工作。;Gig economy workers may be paid per delivery./零工从业者可能按配送单结算。;The report examines the growth of the gig economy./报告研究了零工经济的发展。
remote work|noun|work done away from the usual workplace, often using the internet|远程工作|offer remote work/提供远程工作选项;a remote work policy/远程工作政策;switch to remote work/转为远程办公|The firm offers remote work for some roles./公司部分岗位可以远程办公。;Our remote work policy includes a weekly video meeting./我们的远程办公政策安排了每周一次的视频会议。;We switched to remote work while the office was being repaired./办公室维修期间，我们改成远程办公。
automation|noun|the use of machines or software to carry out tasks with little human input|自动化|introduce automation/引入自动化;invest in automation/投资自动化;the impact of automation/自动化的影响|The warehouse introduced automation to sort parcels./仓库用自动化设备分拣包裹。;The factory invested in automation for routine tasks./工厂投资自动化以处理常规任务。;The class discussed the impact of automation on jobs./课堂上讨论了自动化对就业的影响。
retirement|noun|the period after someone stops working, usually because of age|退休；退休生活|plan for retirement/规划退休;take early retirement/提前退休;enjoy retirement/享受退休生活|She started planning for retirement in her fifties./她五十多岁时开始规划退休生活。;He took early retirement and moved closer to family./他提前退休，搬到离家人更近的地方。;My aunt enjoys retirement and volunteers at the library./姨妈很享受退休生活，还在图书馆做志愿者。
    `],
  ];

  const assetRoot = "assets/images/economy-employment";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid economy-employment translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "economy-employment-" + slug(display));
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
        scenes: [id], tags: ["economy and employment", title, titleZh],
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
    ["make ends meet","to have just enough money to pay for essentials","勉强维持生计","She took extra shifts to make ends meet./她多上了几个班，好勉强维持生计。;It became harder to make ends meet after the rent went up./房租上涨后，维持生计更难了。;The family cut travel costs to make ends meet./为了维持生计，这家人减少了出行开支。"],
    ["bring home the bacon","to earn money to support your household","赚钱养家（非正式）","With a new baby at home, both parents took turns bringing home the bacon./家里有了新生儿后，父母轮流挣钱养家。;Her day job brings home the bacon while she builds her design business./她一边靠日常工作养家，一边发展自己的设计事业。;He jokes that the dog never has to bring home the bacon./他开玩笑说，家里的狗可从来不用挣钱养家。"],
    ["on the breadline","having barely enough money for basic needs","生活在贫困线上","Losing two shifts a week left them on the breadline./每周少了两个班，他们的生活陷入了贫困。;The charity provides meals for people on the breadline./这家慈善机构为生活贫困的人提供餐食。;Even a small increase in heating costs can affect families on the breadline./即使取暖费只涨一点，也会影响生活在贫困线上的家庭。"],
    ["get back on your feet","to recover after a difficult period","重新站稳脚跟；恢复过来","A training course helped him get back on his feet after losing his job./失业后，一门培训课帮他重新站稳了脚跟。;The café took a year to get back on its feet./这家咖啡馆花了一年才恢复正常经营。;Her sister helped her get back on her feet while she looked for work./她找工作期间，姐姐帮助她渡过了难关。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["economy-employment"] = { topic, vocabulary, scenes, idioms };
})();
