/* Original bilingual teaching material for B2 illness treatment and healthcare practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "illness-treatment-healthcare");
  const groups = [
    ["symptoms", "Describing Symptoms", "描述症状", "Name how you feel and explain when symptoms started.", `
symptom|noun|a physical or mental change that may be caused by illness|症状|describe your symptoms/描述症状;notice a symptom/留意到症状;symptoms persist/症状持续|She described her symptoms to the nurse./她向护士描述了自己的症状。;I noticed the first symptom on Monday./我周一注意到第一个症状。;The symptoms persisted throughout the weekend./整个周末症状都没有消失。
fever|noun|a body temperature higher than normal, often during an illness|发热；发烧|have a fever/发烧;develop a fever/开始发烧;a high fever/高烧|He had a fever during the night./他夜里发烧了。;She developed a fever after feeling unwell all afternoon./她整个下午都不舒服，后来发烧了。;I told the nurse I had had a high fever the previous evening./我告诉护士，前一天晚上我发了高烧。
cough|noun|a repeated sudden release of air from the lungs, or a condition that causes it|咳嗽|a dry cough/干咳;a persistent cough/持续咳嗽;develop a cough/开始咳嗽|A dry cough kept him awake./干咳使他睡不着。;She mentioned a persistent cough during the appointment./她就诊时提到自己一直咳嗽。;I developed a cough after the weekend./周末过后，我开始咳嗽。
sore throat|noun|pain or irritation in the throat|喉咙痛；咽痛|have a sore throat/喉咙痛;wake up with a sore throat/醒来时咽痛;a painful sore throat/很疼的喉咙痛|I had a sore throat for most of the week./这一周大部分时间我都喉咙痛。;She woke up with a sore throat on Tuesday./她周二醒来时喉咙痛。;A painful sore throat made it hard for him to talk./他喉咙疼得很厉害，说话都费劲。
rash|noun|an area of red or irritated skin with a noticeable change in appearance|皮疹|develop a rash/起疹子;an itchy rash/发痒的皮疹;a rash on your arm/手臂上的皮疹|She developed a rash during the trip./旅行期间她起了疹子。;An itchy rash appeared on my wrist./我手腕上起了发痒的疹子。;The clinician asked when the rash on his arm had appeared./医生问他手臂上的皮疹是什么时候出现的。
swelling|noun|the condition of part of the body becoming larger than usual|肿胀|notice swelling/发现肿胀;swelling around the ankle/脚踝周围肿胀;the swelling goes down/肿胀消退|I noticed swelling shortly after the fall./摔倒后不久，我发现那里肿了。;The nurse recorded swelling around the ankle./护士记录了脚踝周围的肿胀。;The swelling had gone down by the next visit./下次就诊时，肿胀已经消退了。
dizziness|noun|a feeling that you are unsteady or that everything around you is spinning|头晕；眩晕感|experience dizziness/感到头晕;a spell of dizziness/一阵头晕;report dizziness/报告头晕症状|She experienced dizziness when she stood up./她站起来时感到头晕。;A spell of dizziness made me sit down./我一阵头晕，只好坐下。;He reported dizziness to the clinician at his next visit./他下次就诊时向医生说了头晕的情况。
fatigue|noun|a state of strong or lasting tiredness|疲劳；乏力|experience fatigue/感到疲劳;severe fatigue/严重疲劳;ongoing fatigue/持续疲劳|She experienced fatigue for several weeks./她持续几周都觉得疲劳。;Severe fatigue made everyday tasks difficult./严重的疲劳让日常事务都变得困难。;He spoke to the clinician about his ongoing fatigue./他向医生说起了持续乏力的问题。
nausea|noun|the feeling that you may vomit|恶心；想吐|feel nausea/感到恶心;a wave of nausea/一阵恶心;report nausea/报告恶心症状|She felt nausea during the car journey./坐车途中她感觉恶心。;A sudden wave of nausea made me stop walking./突然一阵恶心，我停下了脚步。;He reported nausea during the consultation./他就诊时提到自己有恶心的感觉。
shortness of breath|noun|difficulty breathing fully or getting enough air|气短；呼吸困难|experience shortness of breath/出现气短;report shortness of breath/报告呼吸困难;shortness of breath on exertion/活动时气短|She experienced shortness of breath while climbing stairs./她上楼梯时出现了气短。;He reported shortness of breath during the appointment./他就诊时说自己有呼吸困难。;The clinician noted shortness of breath on exertion./医生记录了活动时气短的情况。
    `],
    ["appointment", "From Appointment to Diagnosis", "从预约到诊断", "Explain what happens before and during a consultation.", `
GP|noun|a general practitioner who provides everyday medical care|全科医生|see a GP/看全科医生;a GP appointment/全科门诊预约;register with a GP/向全科医生登记|She arranged to see a GP on Friday./她约了周五看全科医生。;My GP appointment was moved to the afternoon./我的全科门诊预约改到了下午。;He asked how to register with a GP in his new area./他问在新住处附近怎样登记全科医生。
appointment|noun|an arrangement to receive a professional service at a set time|就诊预约|make an appointment/预约就诊;cancel an appointment/取消预约;a follow-up appointment/复诊预约|I made an appointment at the local clinic./我预约了当地诊所的门诊。;She called to cancel her appointment./她打电话取消了预约。;The clinic arranged a follow-up appointment./诊所安排了复诊预约。
receptionist|noun|a person at the front desk who greets visitors and handles enquiries|前台接待员|ask the receptionist/向前台接待员询问;a clinic receptionist/诊所前台;inform the receptionist/告知前台接待员|I asked the receptionist where to wait./我问前台接待员在哪儿候诊。;The clinic receptionist checked my name and appointment time./诊所前台核对了我的姓名和预约时间。;Please inform the receptionist if your contact details change./如果联系方式有变，请告知前台。
medical history|noun|a record or account of a person's past health and treatment|病史；既往健康记录|take a medical history/询问病史;review a medical history/查看病史;a family medical history/家族病史|The nurse took my medical history before the examination./检查前，护士询问了我的病史。;The clinician reviewed the medical history before we talked./交谈前，医生查看了病史。;The form includes a space for family medical history./表格留了一栏填写家族病史。
physical examination|noun|a check of the body carried out by a healthcare professional|体格检查；查体|perform a physical examination/进行体格检查;a routine physical examination/常规体格检查;findings from a physical examination/体格检查结果|The clinician explained what the physical examination would involve./医生讲解了体格检查要做什么。;I was asked to attend a routine physical examination./对方请我去做一次常规体格检查。;The clinician recorded the findings from the physical examination./医生记录了体格检查结果。
blood test|noun|a laboratory test of a sample of blood|验血；血液检查|have a blood test/做血液检查;request a blood test/要求做血液检查;blood test results/验血结果|I had a blood test before the next appointment./下次就诊前，我做了血液检查。;The clinician requested a blood test to investigate the symptoms./为了弄清症状，医生要求做血液检查。;The clinic called when the blood test results were ready./验血结果出来后，诊所打来了电话。
scan|noun|a medical examination that produces images of the inside of the body|影像检查；扫描|have a scan/做影像检查;arrange a scan/安排扫描;review a scan/查看扫描结果|He had a scan in the afternoon./他下午做了影像检查。;The specialist arranged a scan for the following week./专科医生把影像检查安排在了下一周。;They reviewed the scan together before discussing the findings./他们一起看了扫描结果，再讨论发现了什么。
referral|noun|an arrangement for a patient to see another healthcare professional or use another service|转诊；转介|make a referral/办理转诊;a referral to a specialist/转诊至专科;wait for a referral/等待转诊|The GP made a referral after the visit./全科医生在就诊后办理了转诊。;I received a referral to a specialist./我收到了转诊至专科的安排。;She waited for the referral letter before calling the clinic./她等转诊信到了才给诊所打电话。
specialist|noun|a healthcare professional who focuses on a particular area of medicine|专科医生；专科医务人员|see a specialist/看专科医生;a specialist clinic/专科诊所;refer someone to a specialist/把某人转诊给专科医生|I saw a specialist at the hospital./我在医院看了专科医生。;The next visit will be at a specialist clinic./下次就诊会在专科诊所进行。;The GP referred him to a specialist./全科医生把他转诊给了专科医生。
diagnosis|noun|the identification of a disease or condition based on assessment|诊断；诊断结果|make a diagnosis/作出诊断;receive a diagnosis/得到诊断;a confirmed diagnosis/已经确认的诊断|The clinician considered the test results before making a diagnosis./医生根据检查结果作出诊断。;She received a diagnosis at her second visit./她第二次就诊时得到了诊断。;The letter records the confirmed diagnosis./信里记录了已经确认的诊断。
    `],
    ["treatment", "Treatment and Medicines", "治疗与用药沟通", "Understand common words used to discuss treatment and pharmacy visits.", `
treatment|noun|care that aims to relieve, manage or cure a health condition|治疗；处理|receive treatment/接受治疗;a course of treatment/一个疗程;discuss treatment options/讨论治疗方案|She received treatment at the local clinic./她在当地诊所接受了治疗。;He started a course of treatment after the consultation./他就诊后开始了一个疗程。;The clinician discussed treatment options with the patient./医生和患者讨论了治疗方案。
prescription|noun|a healthcare professional's written or electronic order for a medicine|处方|write a prescription/开处方;collect a prescription/领取处方药;a repeat prescription/续开的处方|The doctor wrote a prescription after the consultation./医生在问诊后开了处方。;I collected my prescription from the pharmacy./我到药房取了处方药。;She asked how to request a repeat prescription./她问怎么申请续开处方。
pharmacist|noun|a qualified professional who prepares or supplies medicines and gives advice about them|药剂师；药师|ask a pharmacist/咨询药师;a community pharmacist/社区药师;speak to the pharmacist/与药剂师交谈|I asked a pharmacist about the instructions on the label./我向药师咨询了药品标签上的说明。;A community pharmacist helped explain how the new service worked./一位社区药师解释了这项新服务如何运作。;She spoke to the pharmacist before leaving./离开前她和药剂师谈了谈。
dose|noun|an amount of medicine taken or given at one time|一次剂量|a prescribed dose/处方剂量;miss a dose/漏服一次;record the dose/记录剂量|The label listed the prescribed dose./标签上注明了处方剂量。;He told the pharmacist he had missed a dose./他告诉药师自己漏服了一次。;The nurse recorded the dose in the chart./护士在记录表中记下了剂量。
side effect|noun|an effect of a medicine or treatment in addition to its intended one, often unwanted|副作用|a possible side effect/可能的副作用;experience a side effect/出现副作用;report side effects/报告副作用|I asked whether drowsiness was a possible side effect./我问嗜睡是不是一种可能的副作用。;She told the clinician she had experienced a side effect./她告诉医生，自己出现了副作用。;The leaflet explains where to report side effects./说明书说明了可向哪里报告副作用。
over-the-counter|adjective|available from a pharmacy or shop without a prescription|非处方的|an over-the-counter medicine/非处方药;an over-the-counter product/非处方产品;available over the counter/无需处方即可购买|She asked about an over-the-counter medicine./她咨询了一种非处方药。;The pharmacist explained what was in the over-the-counter product./药师解释了这个非处方产品含有什么。;They checked whether the product was available over the counter./他们查了这个产品是不是不用处方就能买到。
allergy|noun|a condition in which the body reacts to a substance that is normally harmless to most people|过敏；过敏症|have an allergy/有过敏症;a known allergy/已知过敏;declare an allergy/说明过敏情况|He told the nurse he had an allergy to latex./他告诉护士自己对乳胶过敏。;The form asks about known allergies./表格询问是否有已知的过敏情况。;She declared the allergy before the examination./检查前她说明了自己的过敏情况。
pain relief|noun|the reduction or removal of pain, or treatment intended to achieve it|缓解疼痛；止痛|provide pain relief/提供止痛处理;discuss pain relief/讨论缓解疼痛的方法;offer pain relief/提供止痛措施|The patient asked what could provide pain relief./患者问有什么办法能缓解疼痛。;We discussed pain relief before the procedure./操作前，我们讨论了缓解疼痛的方法。;The nurse explained what pain relief the clinic could offer./护士解释了诊所能提供哪些止痛措施。
physiotherapy|noun|treatment that helps restore movement or physical function through approaches such as exercise|物理治疗；康复理疗|have physiotherapy/接受物理治疗;a physiotherapy session/一次物理治疗;be referred for physiotherapy/转诊接受物理治疗|He had physiotherapy after the injury./受伤后，他接受了物理治疗。;We talked about progress in the physiotherapy session./我们在物理治疗时讨论了恢复进度。;She was referred for physiotherapy at the hospital./她被转诊到医院做物理治疗。
follow-up|noun|a later check or contact to find out what happened after an earlier visit|后续检查；随访|arrange a follow-up/安排随访;a follow-up visit/复诊;a telephone follow-up/电话随访|The practice arranged a follow-up for the next month./诊所把随访安排在了下个月。;We reviewed the results at a follow-up visit./复诊时，我们一起看了检查结果。;I had a telephone follow-up with the nurse./护士给我做了电话随访。
    `],
    ["hospital", "Care in Hospital", "医院就诊与住院", "Talk about emergency care, hospital stays and leaving hospital.", `
emergency department|noun|the hospital department that assesses and treats people needing urgent care|急诊科|go to the emergency department/去急诊科;an emergency department nurse/急诊科护士;in the emergency department/在急诊科|The ambulance took him to the emergency department./救护车把他送到了急诊科。;An emergency department nurse recorded her details./急诊科护士记录了她的信息。;We waited in the emergency department for news./我们在急诊科等待消息。
triage|noun|the process of deciding how urgently patients need to be assessed or treated|分诊；按紧急程度分类|go through triage/接受分诊;a triage nurse/分诊护士;the triage process/分诊流程|He went through triage soon after arriving./他到达后不久就接受了分诊。;The triage nurse asked when the pain began./分诊护士问疼痛是何时开始的。;A sign explained the triage process to patients./一块告示向患者说明了分诊流程。
admission|noun|the process of formally accepting a patient into hospital for care|入院；收治|hospital admission/办理入院;on admission/入院时;an admission form/入院登记表|The team discussed hospital admission with the family./医护团队和家属商量了住院事宜。;On admission, the clerk checked my contact details./入院时，工作人员核对了我的联系方式。;She filled in an admission form at the desk./她在服务台填了一份入院登记表。
ward|noun|a section of a hospital where patients are looked after|病区；病房|a surgical ward/外科病区;transfer to a ward/转入住院病区;visit someone on the ward/到病房探望某人|She spent the night on a surgical ward./她在外科病区住了一晚。;He was transferred to a ward after the assessment./评估后，他被转入住院病区。;We visited our friend on the ward that afternoon./那天下午我们到病房探望了朋友。
inpatient|noun|a patient admitted to hospital to stay for care|住院患者|an inpatient stay/住院期间;receive inpatient care/接受住院治疗;be treated as an inpatient/作为住院患者接受治疗|Her inpatient stay lasted two nights./她住了两晚医院。;He received inpatient care after the operation./手术后，他接受了住院治疗。;The team decided that she should be treated as an inpatient./团队决定让她接受住院治疗。
outpatient|noun|a patient who visits for care without staying in hospital overnight|门诊患者|an outpatient clinic/门诊部;an outpatient appointment/门诊预约;be seen as an outpatient/接受门诊就诊|The outpatient clinic is next to the main entrance./门诊部在主入口旁边。;I have an outpatient appointment on Thursday./我约了周四去看门诊。;He was seen as an outpatient and went home that afternoon./他看了门诊，当天下午就回家了。
procedure|noun|a medical action carried out in an organised way, such as a test or operation|医疗操作；医疗程序|carry out a procedure/进行医疗操作;a minor procedure/简单医疗操作;explain a procedure/解释医疗操作|The specialist explained how the procedure would be carried out./专科医生解释了会怎样进行这项操作。;She came to the clinic for a minor procedure./她来诊所做了一项简单的医疗操作。;A nurse explained the procedure before it began./操作开始前，护士解释了过程。
consent|noun|a patient's informed and freely given agreement to care or a procedure|知情同意|give consent/给予同意;obtain consent/取得同意;a consent form/知情同意书|The patient gave consent after asking several questions./患者问了几个问题，随后表示同意。;The team obtained consent before the examination./团队在检查前取得了同意。;She read the consent form before signing it./她先阅读了知情同意书，然后才签字。
discharge|noun|the formal process of letting a patient leave hospital|出院；出院手续|arrange discharge/安排出院;a discharge summary/出院小结;after discharge/出院后|The nurse arranged discharge for Friday morning./护士安排周五上午出院。;He received a discharge summary before leaving./他离开前拿到了出院小结。;The clinic called two days after discharge./诊所在出院两天后打来了电话。
patient record|noun|information a healthcare service keeps about a person's health and care|患者档案；病历|check a patient record/核对患者档案;update a patient record/更新病历;keep patient records secure/妥善保管病历|The clerk checked the patient record before printing the letter./工作人员打印信件前核对了患者档案。;The clinician updated the patient record after the consultation./就诊结束后，医生更新了病历。;Staff are trained to keep patient records secure./工作人员接受过妥善保管病历的培训。
    `],
    ["recovery", "Recovery and Ongoing Care", "康复与后续照护", "Describe progress, ongoing health needs and follow-up care.", `
recovery|noun|the process of becoming well again after an illness or injury|恢复；康复|make a full recovery/完全康复;support recovery/支持康复;the road to recovery/康复过程|He made a full recovery after several months./几个月后他完全康复了。;Her community offered practical help to support her recovery./社区提供实际帮助，支持她康复。;She described the road to recovery in her diary./她在日记里记下了康复过程。
aftercare|noun|care given after an illness, operation or course of treatment|后续照护；善后护理|provide aftercare/提供后续照护;arrange aftercare/安排后续照护;aftercare instructions/后续照护说明|The clinic provides aftercare by telephone./诊所通过电话提供后续照护。;The nurse arranged aftercare before he went home./他回家前，护士安排了后续照护。;I asked for a copy of the aftercare instructions./我要了一份后续照护说明。
care plan|noun|a written description of someone's care needs and how they will be met|照护计划；护理计划|draw up a care plan/制订照护计划;agree on a care plan/商定照护计划;review a care plan/审查照护计划|The team drew up a care plan with the patient./团队与患者共同制订了照护计划。;They agreed on a care plan at the meeting./他们在会上商定了照护计划。;The nurse reviewed the care plan the following month./护士次月重新审查了照护计划。
monitor|verb|to check or record a person's condition regularly over time|监测；持续观察|monitor symptoms/监测症状;monitor progress/跟踪进展;monitor a condition/持续监测病情|The team monitored her symptoms during the stay./住院期间，团队持续监测她的症状。;The therapist monitored his progress over several weeks./治疗师跟踪了他几周的进展。;The clinic continued to monitor the condition over time./诊所继续定期监测病情。
improve|verb|to become better or less severe|好转；改善|symptoms improve/症状好转;improve gradually/逐步改善;improve over time/随着时间好转|Her symptoms improved during the second week./第二周，她的症状有所好转。;His movement improved gradually./他的活动能力逐步改善。;The readings improved over time./随着时间推移，监测读数有了改善。
relapse|noun|a return of illness or symptoms after a period of improvement|复发；再次恶化|have a relapse/出现复发;a risk of relapse/复发风险;report a relapse/报告复发|She had a relapse after several months of feeling better./她的状况好转几个月后又复发了。;The clinician discussed the risk of relapse at the follow-up./随访时，医生谈到了复发的风险。;He reported a relapse during the next visit./他在下次就诊时报告了复发情况。
chronic condition|noun|a health condition that lasts a long time or recurs over time|慢性病；长期健康状况|live with a chronic condition/长期与慢性病共处;manage a chronic condition/管理慢性病;support people with chronic conditions/支持慢性病患者|She has lived with a chronic condition for several years./她患慢性病已经好几年了。;The app helps him keep records while managing a chronic condition./这款应用帮助他在管理慢性病时做好记录。;The clinic supports people with chronic conditions./这家诊所为慢性病患者提供支持。
acute illness|noun|an illness that begins suddenly and usually lasts a relatively short time|急性疾病|develop an acute illness/突然患上急性病;a case of acute illness/一例急性病;recover from an acute illness/从急性病中康复|He developed an acute illness while away from home./他离家在外时突然患上了急性病。;The nurse recorded a case of acute illness at the clinic./护士在诊所记录了一例急性病。;She returned to work after recovering from an acute illness./急性病康复后，她回到了工作岗位。
preventive care|noun|healthcare intended to prevent problems or find them early|预防性保健；预防性医疗|provide preventive care/提供预防性保健;access preventive care/获得预防性保健;preventive care services/预防性保健服务|The practice provides preventive care as well as treatment./这家诊所既提供治疗，也提供预防性保健。;The project helped people access preventive care./这项计划帮助人们获得预防性保健。;The letter lists preventive care services available at the clinic./信中列出了诊所可提供的预防性保健服务。
second opinion|noun|another professional's assessment of a diagnosis or proposed treatment|第二诊疗意见；另一位专家的意见|seek a second opinion/寻求第二诊疗意见;get a second opinion/获得另一位专家的意见;ask for a second opinion/请求另一位专家评估|She sought a second opinion before deciding what to do next./决定下一步之前，她寻求了第二诊疗意见。;He got a second opinion from a different specialist./他听取了另一位专科医生的意见。;I asked for a second opinion about the diagnosis./我请另一位专家对这项诊断作出评估。
    `],
  ];

  const assetRoot = "assets/images/illness-treatment-healthcare";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid illness-treatment-healthcare translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const sources = { symptoms: 0, appointment: 1, treatment: 2, hospital: 2, recovery: 2 };
  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "illness-treatment-healthcare-" + slug(display));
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
        scenes: [id], tags: ["illness treatment and healthcare", title, titleZh],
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
    ["under the weather","feeling slightly ill","身体不太舒服","I felt under the weather on Monday./我周一身体不太舒服。;She stayed home because she was under the weather./她身体不舒服，就留在了家里。;He sounded a little under the weather on the phone./电话里听起来他有点不舒服。"],
    ["on the mend","getting better after an illness or injury","正在康复；开始好转","My aunt is on the mend after her operation./我姑妈手术后正在康复。;I was glad to hear you were on the mend./听说你在好转，我很高兴。;His ankle is on the mend and he can walk farther now./他的脚踝在好转，现在能走得更远了。"],
    ["back on your feet","well or able to do everyday things again after a difficulty","恢复健康；重新站起来","It took her a few weeks to get back on her feet./她花了几周才恢复过来。;His family helped him get back on his feet after the illness./他生病后，家人帮助他恢复日常生活。;I'm glad you're back on your feet and able to visit again./很高兴你恢复了，又能来看我们了。"],
    ["a clean bill of health","a statement that someone is in good health after a check","体检无异常；健康证明","The doctor gave her a clean bill of health after the examination./检查后，医生告诉她身体没有异常。;He was relieved to receive a clean bill of health./得知检查无异常，他松了一口气。;She went home with a clean bill of health./她得知检查结果正常后回了家。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["illness-treatment-healthcare"] = { topic, vocabulary, scenes, idioms };
})();
