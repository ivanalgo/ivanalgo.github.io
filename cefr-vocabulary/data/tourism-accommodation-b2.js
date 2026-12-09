/* Original bilingual teaching material for B2 tourism and accommodation practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "tourism-accommodation");
  const groups = [
    ["planning", "Planning the Trip", "规划旅程", "Choose a destination, prepare an itinerary and read the booking terms.", `
itinerary|noun|a plan of where you will go and what you will do during a trip|行程安排|plan an itinerary/规划行程;a flexible itinerary/灵活的行程;follow the itinerary/按行程走|We planned an itinerary around the coastal trains./我们按沿海列车班次规划了行程。;A flexible itinerary leaves a day for bad weather./灵活的行程会预留一天应对坏天气。;We followed the itinerary until the museum closed unexpectedly./博物馆临时关闭之前，我们一直按行程走。
destination|noun|the place a traveller plans to reach or visit|目的地|choose a destination/选择目的地;a popular destination/热门目的地;reach your destination/到达目的地|We chose a destination we could reach by rail./我们选了一个坐火车就能到的目的地。;The island is a popular destination in summer./夏天这座岛是个热门目的地。;We reached our destination just before dark./我们快天黑时才到目的地。
package holiday|noun|a holiday sold for one price with things such as transport and a hotel included|包价旅游；机酒套餐|book a package holiday/预订包价游;an all-inclusive package holiday/全包式度假套餐;compare package holidays/比较旅行套餐|We booked a package holiday with flights and a hotel./我们订了包含航班和酒店的套餐。;Their all-inclusive package holiday covered food and drinks./他们的全包式度假套餐包含餐饮。;Compare package holidays before you decide what to book./决定预订前，先比较一下旅行套餐。
travel agency|noun|a business that arranges trips, transport or accommodation|旅行社|contact a travel agency/联系旅行社;book through a travel agency/通过旅行社预订;a local travel agency/本地旅行社|I contacted a travel agency about a rail tour./我联系旅行社咨询铁路旅行。;They booked the ferry through a travel agency./他们通过旅行社订了渡轮。;A local travel agency arranged an airport transfer./本地旅行社安排了机场接送。
guidebook|noun|a book with information for visitors to a place|旅行指南|consult a guidebook/查阅旅行指南;a guidebook to the city/城市旅行指南;carry a guidebook/带一本旅行指南|We consulted a guidebook for the old town walk./我们查阅旅行指南，找到了老城步行路线。;The guidebook to the city includes free museums./这本城市指南介绍了免费开放的博物馆。;She carried a guidebook even with the map on her phone./手机里虽然有地图，她还是带了本旅行指南。
high season|noun|the busiest part of the year for tourism in a place|旅游旺季|travel in high season/旺季出游;high-season prices/旺季价格;the start of high season/旺季开始|Travel in high season means booking rooms well ahead./旺季出游意味着要提前很久订房。;High-season prices are higher on weekends./旺季周末的价格更高。;The ferry added sailings at the start of high season./旺季一开始，渡轮就加开了班次。
low season|noun|the quietest part of the year for tourism in a place|旅游淡季|visit in low season/淡季到访;low-season rates/淡季房价;close for the low season/淡季停业|We visited in low season and had the beach mostly to ourselves./我们淡季到访，海滩上几乎只有我们。;The inn offered lower rates in the low season./小旅馆淡季房价较低。;The café closes for the low season every November./这家咖啡馆每年十一月进入淡季就停业。
travel insurance|noun|a policy that covers certain losses or costs while travelling|旅行保险|take out travel insurance/购买旅行保险;check your travel insurance/查看旅行保险;make a travel insurance claim/申请旅行保险理赔|They took out travel insurance before the trip./他们出发前买了旅行保险。;I checked my travel insurance to see whether it covered hiking./我查了旅行保险是否涵盖徒步。;She made a travel insurance claim for her lost bag./她为丢失的包申请了旅行保险理赔。
booking confirmation|noun|a message or document showing that a booking has been accepted|预订确认；确认单|receive a booking confirmation/收到预订确认;show your booking confirmation/出示预订确认;save the booking confirmation/保存预订确认|We received a booking confirmation by email./我们通过电子邮件收到了预订确认。;Show your booking confirmation at reception./请在前台出示预订确认单。;I saved the booking confirmation on my phone./我把预订确认单存到了手机上。
cancellation policy|noun|the rules about cancelling a booking and any charges involved|取消政策；退订规则|read the cancellation policy/阅读取消政策;a flexible cancellation policy/灵活的取消政策;explain the cancellation policy/解释退订规则|Read the cancellation policy before paying the deposit./付订金前请先阅读取消政策。;We chose a hotel with a flexible cancellation policy./我们选了一家退订政策灵活的酒店。;The receptionist explained the cancellation policy when I called./我打电话时，前台解释了退订规则。
    `],
    ["stay", "Booking and Arrival", "预订与入住", "Find accommodation, arrange your stay and speak to reception.", `
accommodation|noun|a place or places where travellers can stay|住宿；住处|find accommodation/找住宿;book accommodation/预订住宿;affordable accommodation/价格实惠的住宿|We found accommodation near the harbour./我们在港口附近找到了住处。;Book accommodation early if you're going in August./如果八月出游，早点订住宿。;The town has affordable accommodation for cyclists./镇上有适合骑行者的实惠住宿。
reception|noun|the area in a hotel where guests check in and ask for help|酒店前台|ask at reception/去前台问;leave a key at reception/把钥匙留在前台;call reception/给前台打电话|Ask at reception for a bus map./可以去前台要一份公交地图。;We left our key at reception before going out./我们出门前把钥匙留在了前台。;Call reception if you need another blanket./如果还需要一条毯子，请给前台打电话。
check in|phrasal verb|to register your arrival at a hotel or other accommodation|办理入住|check in online/在线办理入住;check in at reception/在前台办理入住;check in after two/两点后办理入住|We checked in online before arriving at the hotel./到酒店前我们在线办了入住。;The guests checked in at reception with their passports./客人用护照在前台办了入住。;You can check in any time after two./两点以后随时都能办理入住。
check out|phrasal verb|to complete the steps for leaving your accommodation after a stay|办理退房|check out early/提前退房;check out by noon/中午前退房;check out of the hotel/办理酒店退房|We checked out early to catch the first boat./我们提前退房去赶第一班船。;Guests must check out by noon on Sunday./客人须在周日中午前退房。;After checking out of the hotel, we left our bags at reception./办完退房后，我们把行李寄存在前台。
vacancy|noun|a room or space that is available for a guest|空房；空位|have a vacancy/有空房;no vacancies/客满;ask about a vacancy/询问空房|Does the guesthouse have a vacancy for tonight?/这家民宿今晚有空房吗？;The window sign said there were no vacancies./窗上的牌子写着房间已满。;I called to ask about a vacancy for Saturday./我打电话问周六还有没有空房。
reservation|noun|an arrangement to keep a room, seat or table for someone|预订；预留|make a reservation/办理预订;confirm a reservation/确认预订;cancel a reservation/取消预订|I made a reservation for dinner at seven./我预订了七点吃晚饭的位子。;Could you confirm my reservation for two nights?/能确认一下我订的两晚住宿吗？;We cancelled the reservation when our plans changed./行程变动后，我们取消了预订。
deposit|noun|money paid in advance to secure a booking, sometimes returned later|订金；押金|pay a deposit/付订金;a refundable deposit/可退押金;ask for a deposit/要求付订金|We paid a deposit to reserve the cottage./我们付了订金预订小屋。;The host takes a refundable deposit for the keys./房东收一笔可以退还的钥匙押金。;Most cottages ask for a deposit at the time of booking./大多数度假小屋在预订时要求付订金。
self-catering|adjective|providing a kitchen so guests can prepare their own meals|可自炊的；带厨房可自己做饭的|self-catering accommodation/自炊式住宿;a self-catering apartment/可自炊的公寓;go self-catering/选择自炊|Self-catering accommodation helped us save on meals./自炊式住宿让我们省了些餐费。;The self-catering apartment has a small oven./这间可自炊的公寓有一个小烤箱。;We usually go self-catering when travelling with our children./和孩子一起旅行时，我们通常选带厨房的住处。
half board|noun|a hotel arrangement that includes breakfast and one other meal, usually dinner|半膳；含早餐和另一顿正餐的住宿|book half board/预订半膳;stay on a half-board basis/按半膳安排入住;a half-board rate/半膳房价|We booked half board because the hotel was far from town./酒店离镇上远，所以我们订了半膳。;Guests staying on a half-board basis can choose their dinner at breakfast./订了半膳的客人可以在早餐时选晚餐。;The half-board rate includes breakfast and dinner./半膳房价包含早餐和晚餐。
amenities|plural noun|facilities or services that make a place convenient or pleasant|便利设施；配套服务|hotel amenities/酒店配套设施;basic amenities/基本设施;use the amenities/使用配套设施|The hotel amenities include a small pool./酒店配套设施包括一个小泳池。;The campsite has basic amenities such as showers./营地有淋浴等基本设施。;Guests can use the amenities even before their room is ready./即使房间还没准备好，住客也能使用配套设施。
    `],
    ["room", "Rooms and Guest Services", "客房与住客服务", "Compare rooms, request services and describe common problems.", `
twin room|noun|a hotel room with two separate single beds|双床房|book a twin room/预订双床房;request a twin room/要求双床房;a twin room with a view/有景观的双床房|We booked a twin room for the two children./我们给两个孩子订了一间双床房。;She requested a twin room rather than a double./她要了一间双床房，因为需要两张床。;The hotel offered a twin room with a view of the harbour./酒店提供了一间能看见港口的双床房。
en suite|adjective|having a private bathroom directly connected to the bedroom|带独立卫浴的|an en-suite bathroom/房内独立卫浴;an en-suite room/带独立卫浴的房间;an en-suite shower/房内独立淋浴|Each bedroom has an en-suite bathroom./每间卧室都配有独立卫浴。;Ask whether an en-suite room is available./问问还有没有带独立卫浴的房间。;The cottage has an en-suite shower upstairs./小屋楼上的卧室内有独立淋浴间。
accessible room|noun|a room designed for guests who need accessibility features|无障碍客房|book an accessible room/预订无障碍客房;an accessible room with a roll-in shower/带轮椅可推入式淋浴间的客房;check accessible room availability/确认无障碍客房是否有空|I called to book an accessible room./我打电话预订无障碍客房。;They asked for an accessible room with a roll-in shower./他们要求一间带轮椅可推入式淋浴间的无障碍客房。;Reception checked whether an accessible room was available for both nights./前台查了两晚是否都有无障碍客房。
room service|noun|a hotel service that brings food or drink to a guest's room|客房送餐服务|order room service/叫客房送餐;a room-service menu/客房送餐菜单;room service is available/可提供客房送餐|We ordered room service after a late arrival./我们到得晚，就叫了客房送餐。;The room-service menu included a hot soup./客房送餐菜单上有热汤。;Room service is available until ten at night./客房送餐服务到晚上十点。
housekeeping|noun|the hotel service responsible for cleaning rooms and changing linen|客房清洁服务；客房部|call housekeeping/联系客房部;housekeeping staff/客房清洁人员;daily housekeeping/每日客房清洁|I called housekeeping to ask for fresh towels./我联系客房部换干净毛巾。;The housekeeping staff found my watch under the bed./客房清洁人员在床底找到了我的手表。;Daily housekeeping is included in the rate./房价包含每日清洁。
complimentary|adjective|provided without an extra charge|免费赠送的|complimentary breakfast/免费早餐;complimentary water/免费饮用水;a complimentary drink/免费赠饮|We had complimentary breakfast on the first morning./第一天早上我们吃了免费早餐。;There was complimentary water by the bed./床边放了免费饮用水。;The host offered each guest a complimentary drink./主人给每位客人提供了一杯免费饮料。
upgrade|noun|a change to a better room, seat or service|升级；升房|offer an upgrade/提供升级;a free room upgrade/免费升房;pay for an upgrade/付费升级|The hotel offered an upgrade because our room was being repaired./我们订的房间在维修，酒店为我们提供了升级。;A free room upgrade gave us a balcony./免费升房后，我们有了阳台。;We paid for an upgrade to a larger room./我们付费换到了一间更大的房间。
overbooked|adjective|having accepted more bookings than there are places available|超额预订的|an overbooked hotel/超额预订的酒店;be overbooked for the night/当晚超订;an overbooked flight/超卖的航班|The overbooked hotel found us a room nearby./这家超订的酒店帮我们在附近安排了房间。;We arrived to learn the hotel was overbooked for the night./我们到达后才知道酒店当晚超订了。;They asked for volunteers to take a later flight because this one was overbooked./这趟航班超卖，工作人员征询是否有人愿意改乘下一班。
refund|noun|money returned to you after a payment|退款|request a refund/申请退款;receive a full refund/收到全额退款;issue a refund/办理退款|We requested a refund for the unused night./我们申请退还没有入住的那晚房费。;She received a full refund after the tour was cancelled./旅行团取消后，她收到了全额退款。;The hotel issued a refund to the same card./酒店把钱退回了原来那张卡。
complaint|noun|a statement that you are unhappy with something|投诉；不满|make a complaint/提出投诉;handle a complaint/处理投诉;a complaint about noise/关于噪声的投诉|I made a complaint about the broken shower./我就淋浴坏了的问题提出投诉。;The manager handled the complaint in person./经理亲自处理了投诉。;A complaint about noise led to a room change./因为客人投诉噪声，酒店安排了换房。
    `],
    ["tour", "Out and About", "游览与观光", "Talk about tickets, tours, attractions and local stops.", `
guided tour|noun|a visit led by someone who explains what you see|有讲解的游览；导览|take a guided tour/参加导览;a guided walking tour/步行导览;book a guided tour/预订导览|We took a guided tour of the old market./我们参加了老市场的导览。;A guided walking tour starts at the bridge./步行导览从桥边出发。;Book a guided tour if you want to visit the tower./如果想参观塔楼，请预订导览。
landmark|noun|a notable building or feature that helps identify a place|地标|a famous landmark/著名地标;a local landmark/本地地标;photograph a landmark/拍摄地标|The clock tower is a famous landmark./钟楼是一座著名地标。;A painted water tower has become a local landmark./一座彩绘水塔成了本地地标。;We stopped to photograph the landmark from across the river./我们停下来从河对岸拍摄这座地标。
admission|noun|permission to enter a place, or the charge made for entry|入场；门票费|free admission/免费入场;pay for admission/支付门票费;an admission charge/入场费|The gallery offers free admission on Tuesdays./美术馆周二免费入场。;We paid for admission at the door./我们在入口处买了门票。;There is a separate admission charge for the garden./进入花园须另外付费。
audio guide|noun|a recording or device that explains what to look at during a visit|语音导览|rent an audio guide/租语音导览设备;listen to an audio guide/听语音导览;a multilingual audio guide/多语言语音导览|We rented an audio guide at the entrance./我们在入口处租了语音导览设备。;I listened to the audio guide in the sculpture room./我在雕塑展厅听了语音导览。;The museum provides a multilingual audio guide./博物馆提供多语言语音导览。
observation deck|noun|a high platform built so visitors can look at the surrounding view|观景台|go up to the observation deck/登上观景台;an outdoor observation deck/户外观景台;views from the observation deck/观景台上的景色|We went up to the observation deck after sunset./日落后我们登上了观景台。;The outdoor observation deck closes in strong winds./大风天气会关闭户外观景台。;The views from the observation deck reach across the bay./从观景台可以望到海湾对岸。
excursion|noun|a short organised trip, often as part of a holiday|短途游；短途游览|go on an excursion/参加短途游;a boat excursion/乘船游览;an excursion to an island/去岛上的短途游|We went on an excursion from the resort./我们从度假村出发参加了一次短途游。;The boat excursion included a stop at a lighthouse./乘船游览途中在灯塔停了一站。;An excursion to an island was included in the price./价格里包含一次小岛短途游。
souvenir|noun|an object kept or bought to remember a place or trip|纪念品|buy a souvenir/购买纪念品;a souvenir shop/纪念品商店;take home a souvenir/带回纪念品|I bought a souvenir for my niece./我给侄女买了件纪念品。;The souvenir shop sells pottery from nearby towns./纪念品店卖周边小镇出产的陶器。;We took home a painted magnet as a souvenir./我们带回一个彩绘冰箱贴作纪念。
local produce|noun|food grown or made in the surrounding area|本地农产品；本地食材|buy local produce/购买本地农产品;serve local produce/供应本地食材;fresh local produce/新鲜本地农产品|We bought local produce at the Friday market./我们在周五的集市上买了本地农产品。;The inn serves local produce at dinner./小旅馆的晚餐用本地食材。;Stalls sold fresh local produce from the valley./摊位上卖的都是山谷出产的新鲜农产品。
scenic|adjective|offering attractive natural views|风景优美的|a scenic route/风景优美的路线;a scenic drive/风景优美的自驾路段;a scenic viewpoint/风景优美的观景点|We took the scenic route along the coast./我们走了沿海的风景路线。;It's a scenic drive through the hills./开车穿过这些山丘景色很好。;The trail passes a scenic viewpoint above the village./这条步道经过村庄上方一个景色很好的观景点。
off the beaten track|adverbial phrase|in or to a place that few tourists usually visit|远离热门路线；游客较少|go off the beaten track/避开热门线路;a place off the beaten track/游客不多的地方;stay off the beaten track/住在冷门地点|We went off the beaten track and found a quiet beach./我们避开热门路线，找到了一处安静的海滩。;The farm is a little off the beaten track./那座农场位置有点偏，游客很少。;They stayed off the beaten track in a small fishing village./他们住在远离热门路线的小渔村。
    `],
    ["responsible", "Travelling Responsibly", "负责任的旅游", "Describe how visits affect communities, heritage and natural places.", `
sustainable tourism|noun|tourism planned to limit harm and support places and communities over time|可持续旅游|promote sustainable tourism/推广可持续旅游;a sustainable tourism project/可持续旅游项目;support sustainable tourism/支持可持续旅游|The island promotes sustainable tourism through its network of walking trails./这座岛通过步道网络推广可持续旅游。;A sustainable tourism project pays local guides to train new staff./一个可持续旅游项目出资请当地导游培训新员工。;We supported sustainable tourism by booking with a local cooperative./我们向当地合作社预订行程，以支持可持续旅游。
conservation|noun|the work of protecting nature or historic places from harm|保护；保育|support conservation/支持保护工作;a conservation project/保护项目;nature conservation/自然保护|The ticket price helps support conservation at the reserve./门票收入有助于支持保护区的保育工作。;Volunteers helped with a conservation project on the dunes./志愿者参与了沙丘保护项目。;The visitor centre runs workshops on nature conservation./游客中心举办自然保护工作坊。
heritage site|noun|a place protected or valued for its historic or cultural importance|文化遗产地；遗址|visit a heritage site/参观遗产地;protect a heritage site/保护遗产地;a protected heritage site/受保护的遗产地|We visited a heritage site built around an old abbey./我们参观了一处以古老修道院为核心的遗产地。;The town introduced a visitor limit to protect the heritage site./镇上为保护遗产地开始限流。;The old fort is a protected heritage site./这座古堡是一处受保护的遗产地。
respectful|adjective|showing care for other people's customs, wishes or feelings|表示尊重的；守礼的|be respectful of local customs/尊重当地习俗;remain respectful/保持礼貌;a respectful visitor/有礼的游客|Be respectful of local customs when entering a place of worship./进入宗教场所时，请尊重当地习俗。;The guide asked everyone to remain respectful during the ceremony./导游请大家在仪式期间保持礼貌。;A respectful visitor asks before taking someone's photo./有礼的游客会先询问对方是否愿意拍照。
overtourism|noun|a situation in which too many visitors cause problems for a place or its residents|过度旅游；游客过多造成的问题|tackle overtourism/应对过度旅游;the effects of overtourism/过度旅游的影响;suffer from overtourism/受到过度旅游的困扰|The council is trying to tackle overtourism in the old town./市议会在想办法应对老城的过度旅游。;Crowded paths are one of the effects of overtourism./步道拥挤是过度旅游的影响之一。;The village suffers from overtourism during the summer weekends./夏季周末，这座村庄深受游客过多困扰。
carbon footprint|noun|the amount of greenhouse gas emissions associated with an activity or person|碳足迹；相关温室气体排放量|reduce your carbon footprint/减少碳足迹;estimate a carbon footprint/估算碳足迹;compare carbon footprints/比较碳足迹|We travelled by train to reduce our carbon footprint./我们坐火车出行，以减少碳足迹。;The planner estimates the carbon footprint of each journey./这个规划工具估算每段旅程的碳足迹。;We compared the carbon footprints of two transport options./我们比较了两种交通方式的碳足迹。
visitor centre|noun|a place that provides information and services for visitors to an area|游客中心|stop at the visitor centre/到游客中心停留;ask at the visitor centre/向游客中心咨询;a national park visitor centre/国家公园游客中心|We stopped at the visitor centre for a trail map./我们在游客中心停了一下，拿了份步道地图。;Ask at the visitor centre whether the lower trail is open./可以到游客中心问问低处那条步道是否开放。;The national park visitor centre opens at nine./国家公园游客中心九点开门。
trail|noun|a marked path through countryside or an outdoor area|步道；小径|follow a trail/沿步道走;a marked trail/有标记的步道;stay on the trail/沿步道行走|We followed a trail through the woodland./我们沿着一条步道穿过树林。;A marked trail leads to the waterfall./一条有标记的步道通往瀑布。;Please stay on the trail to protect the wildflowers./请沿步道走，以免踩到野花。
permit|noun|an official document that gives you permission to do something|许可；许可证|apply for a permit/申请许可证;a camping permit/露营许可证;show your permit/出示许可证|Visitors must apply for a permit to enter that part of the reserve./游客进入保护区的那个区域须申请许可证。;Our camping permit was valid for one night./我们的露营许可证只在一晚内有效。;We showed our permit to the ranger at the gate./我们在入口把许可证出示给了护林员。
local economy|noun|the activity of businesses, jobs and spending in a particular area|地方经济|support the local economy/支持地方经济;benefit the local economy/让地方经济受益;depend on the local economy/依赖地方经济|Shopping at the market helps support the local economy./在集市购物有助于支持地方经济。;A longer tourist season could benefit the local economy./拉长旅游季可能会让地方经济受益。;Independent shops depend on a healthy local economy./独立店铺的生意依赖当地经济的活力。
    `],
  ];

  const assetRoot = "assets/images/tourism-accommodation";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid tourism-accommodation translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const sources = { planning: 0, stay: 1, room: 1, tour: 0, responsible: 0 };
  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "tourism-accommodation-" + slug(display));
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
        scenes: [id], tags: ["tourism and accommodation", title, titleZh],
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
    ["travel light","to travel with very little luggage","轻装旅行","I try to travel light when I have to change trains./需要换乘火车时，我尽量轻装出行。;We travelled light and shared one suitcase./我们轻装出游，两人共用一个行李箱。;If you travel light, the long walk to the hotel is easier./轻装出行的话，走很远去酒店也会轻松些。"],
    ["a home from home","a place that feels as comfortable as your own home","像家一样自在的地方","The cottage felt like a home from home./住在那间小屋就像在自己家一样自在。;The guesthouse became a home from home for our family./那家民宿成了让我们全家倍感自在的地方。;The staff made the hotel feel like a home from home./工作人员让我们在酒店里感到像在家一样自在。"],
    ["get away from it all","to go somewhere to escape everyday worries and routines","远离日常烦扰；出去放松","We went to the coast to get away from it all./我们去海边远离日常烦扰，放松一下。;She booked a quiet cabin to get away from it all./她订了一间安静的小屋，想出去清静几天。;A weekend walk is sometimes enough to get away from it all./有时周末出去走走，就足以暂时放下烦心事。"],
    ["a stone's throw away","very close to a place","近在咫尺；离得很近","The beach is a stone's throw away from the hotel./海滩离酒店只有几步路。;We stayed a stone's throw away from the harbour./我们住的地方离港口很近。;There is a bakery just a stone's throw away./附近走几步就有一家面包店。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["tourism-accommodation"] = { topic, vocabulary, scenes, idioms };
})();
