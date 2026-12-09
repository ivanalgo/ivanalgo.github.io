/* Original bilingual teaching material for B2 leisure, hobbies and recreation. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "leisure-hobbies-recreation");
  const vocabulary = [
    {
      "id": "leisure-hobbies-recreation-downtime",
      "display": "downtime",
      "partOfSpeech": "noun",
      "ipa": "/ˈdaʊntaɪm/",
      "sense": {
        "definition": "a period when you stop working or being busy so you can rest and recover your energy",
        "definitionZh": "休整时间；恢复精力的歇班时段",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "downtime to recover",
        "during downtime",
        "needed downtime"
      ],
      "collocationsZh": [
        "用来恢复的休整时间",
        "在休整时段",
        "必要的休整"
      ],
      "examples": [
        "After the busy month, she needed downtime to recover.",
        "I read quietly during my downtime at the weekend.",
        "A quiet evening gives me the downtime I need to rest."
      ],
      "examplesZh": [
        "忙碌了一个月后，她需要休整来恢复精力。",
        "周末休整时我安静地读读书。",
        "一个安静的晚上给了我需要的休整时间。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-carve-out-time",
        "leisure-hobbies-recreation-pastime"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-carve-out-time",
      "display": "carve out time",
      "partOfSpeech": "verb phrase",
      "ipa": "/kɑːv aʊt taɪm/",
      "sense": {
        "definition": "to deliberately free up a period for something, even when your schedule is busy",
        "definitionZh": "（在忙碌中）主动挤出时间；划出一段时间",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "carve out time for a hobby",
        "carve out time to practise",
        "carve out time in a busy week"
      ],
      "collocationsZh": [
        "为爱好挤出时间",
        "挤出时间练习",
        "在忙碌的一周里挤出时间"
      ],
      "examples": [
        "She carved out time for her hobby despite a heavy workload.",
        "He carved out time to practise the guitar every evening.",
        "It is hard to carve out time in a busy week for a craft."
      ],
      "examplesZh": [
        "尽管工作繁重，她还是为爱好挤出了时间。",
        "他每天晚上挤出时间练吉他。",
        "忙碌的一周里，很难为一门手艺挤出时间。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-pastime",
        "leisure-hobbies-recreation-spare-time"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-pastime",
      "display": "pastime",
      "partOfSpeech": "noun",
      "ipa": "/ˈpɑːstaɪm/",
      "sense": {
        "definition": "an activity that you do regularly for enjoyment in your free time",
        "definitionZh": "消遣；业余活动",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "a favourite pastime",
        "a popular pastime",
        "enjoy a pastime"
      ],
      "collocationsZh": [
        "最喜欢的消遣",
        "流行的消遣",
        "享受某项消遣"
      ],
      "examples": [
        "Birdwatching has become her favourite pastime.",
        "Jigsaw puzzles are a popular pastime in the village.",
        "He enjoys the quiet pastime of fishing by the river."
      ],
      "examplesZh": [
        "观鸟成了她最喜欢的消遣。",
        "拼拼图是村里流行的消遣。",
        "他喜欢在河边钓鱼这一安静的消遣。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-spare-time",
        "leisure-hobbies-recreation-wind-down"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-spare-time",
      "display": "spare time",
      "partOfSpeech": "noun phrase",
      "ipa": "/speə(r) taɪm/",
      "sense": {
        "definition": "time free from work, chores and other obligations, which you can use as you wish",
        "definitionZh": "业余时间；事务之外可自由支配的时间",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "in your spare time",
        "fill your spare time",
        "little spare time"
      ],
      "collocationsZh": [
        "在业余时间",
        "填满空余时间",
        "几乎没有空余时间"
      ],
      "examples": [
        "What do you do in your spare time?",
        "She fills her spare time with drawing and cooking.",
        "With two jobs, he has very little spare time."
      ],
      "examplesZh": [
        "你业余时间都做什么？",
        "她把空余时间都用来画画和做饭。",
        "打两份工，他几乎没有空余时间。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-wind-down",
        "leisure-hobbies-recreation-devote-time-to"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-wind-down",
      "display": "wind down",
      "partOfSpeech": "phrasal verb",
      "ipa": "/waɪnd daʊn/",
      "sense": {
        "definition": "to relax gradually after a busy or tense period",
        "definitionZh": "慢慢放松下来；缓解一天的紧张",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "wind down after work",
        "help someone wind down",
        "a way to wind down"
      ],
      "collocationsZh": [
        "下班后慢慢放松",
        "帮人放松",
        "一种放松方式"
      ],
      "examples": [
        "I wind down with a gentle walk after work.",
        "Soft music helps her wind down in the evening.",
        "A long bath is my favourite way to wind down."
      ],
      "examplesZh": [
        "下班后我散散步，慢慢放松下来。",
        "轻柔的音乐帮她在晚上放松下来。",
        "泡个热水澡是我最喜欢的放松方式。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-devote-time-to",
        "leisure-hobbies-recreation-leisure-activity"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-devote-time-to",
      "display": "devote time to",
      "partOfSpeech": "verb phrase",
      "ipa": "/dɪˈvəʊt taɪm tuː/",
      "sense": {
        "definition": "to give time regularly to an activity or interest",
        "definitionZh": "抽出时间投入；把时间用于",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "devote time to a hobby",
        "devote time to a craft",
        "devote enough time"
      ],
      "collocationsZh": [
        "为爱好投入时间",
        "把时间用于手艺",
        "投入足够时间"
      ],
      "examples": [
        "She devotes two evenings a week to her hobby.",
        "He finally devoted time to learning the guitar.",
        "The neighbours devote time to repairing old bikes."
      ],
      "examplesZh": [
        "她每周抽出两个晚上投入自己的爱好。",
        "他终于腾出时间学吉他。",
        "邻居们把时间用来修理旧自行车。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-leisure-activity",
        "leisure-hobbies-recreation-change-of-pace"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-leisure-activity",
      "display": "leisure activity",
      "partOfSpeech": "noun phrase",
      "ipa": "/ˈleʒər ækˈtɪvəti/",
      "sense": {
        "definition": "an organised or planned activity you take part in for enjoyment, rather than a routine personal hobby",
        "definitionZh": "安排好的休闲项目；有计划的娱乐活动",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "join a leisure activity",
        "outdoor leisure activities",
        "organise a leisure activity"
      ],
      "collocationsZh": [
        "参加一项安排好的休闲活动",
        "户外休闲活动",
        "组织休闲活动"
      ],
      "examples": [
        "She signed up for pottery as a planned leisure activity.",
        "The guide lists outdoor leisure activities in the area.",
        "We organised a leisure activity for the neighbours."
      ],
      "examplesZh": [
        "她报名参加陶艺，作为一项安排好的休闲项目。",
        "手册列出了当地安排好的户外休闲项目。",
        "我们为邻居们安排了一次休闲活动。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-change-of-pace",
        "leisure-hobbies-recreation-time-off"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-change-of-pace",
      "display": "change of pace",
      "partOfSpeech": "noun phrase",
      "ipa": "/tʃeɪndʒ əv peɪs/",
      "sense": {
        "definition": "a shift to a calmer, slower or different kind of activity for variety",
        "definitionZh": "节奏的调整；换换节奏",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "a welcome change of pace",
        "a change of pace from work",
        "provide a change of pace"
      ],
      "collocationsZh": [
        "可喜的节奏变化",
        "与工作不同的节奏",
        "带来节奏变化"
      ],
      "examples": [
        "Gardening is a welcome change of pace from screen work.",
        "The weekend by the sea offered a change of pace.",
        "Slow handcrafts provide a change of pace after deadlines."
      ],
      "examplesZh": [
        "园艺与对着屏幕工作不同，让人换了个节奏。",
        "海边周末让我们换了个节奏。",
        "赶完截止日期后，慢节奏手工让人换换节奏。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-time-off",
        "leisure-hobbies-recreation-pursue-an-interest"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-time-off",
      "display": "time off",
      "partOfSpeech": "noun phrase",
      "ipa": "/taɪm ɒf/",
      "sense": {
        "definition": "a period when you are excused from your usual work or duties, such as approved leave",
        "definitionZh": "休假；获准暂离正常职责的时间",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "take time off",
        "have time off",
        "a week's time off"
      ],
      "collocationsZh": [
        "休假",
        "有假期",
        "一周假期"
      ],
      "examples": [
        "I took time off to learn watercolour painting.",
        "She has time off over the Christmas period.",
        "The whole office gets a week's time off after the project."
      ],
      "examplesZh": [
        "我休假去学水彩画。",
        "她在圣诞节前后有假期。",
        "项目结束后，整个办公室都有一周假期。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-pursue-an-interest",
        "leisure-hobbies-recreation-downtime"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-pursue-an-interest",
      "display": "pursue an interest",
      "partOfSpeech": "verb phrase",
      "ipa": "/pəˈsjuː ən ˈɪntrəst/",
      "sense": {
        "definition": "to develop and spend time on an activity you enjoy",
        "definitionZh": "培养并坚持个人兴趣",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "pursue an interest seriously",
        "pursue a creative interest",
        "continue to pursue an interest"
      ],
      "collocationsZh": [
        "认真发展兴趣",
        "追求创作类兴趣",
        "继续发展兴趣"
      ],
      "examples": [
        "He pursued an interest in photography after retirement.",
        "She encourages her children to pursue their interests.",
        "I finally have time to pursue my interest in weaving."
      ],
      "examplesZh": [
        "退休后他发展了摄影这一兴趣。",
        "她鼓励孩子们发展各自的兴趣。",
        "我终于有时间发展编织这一兴趣了。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-downtime",
        "leisure-hobbies-recreation-carve-out-time"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Making Time for Hobbies"
      },
      "scenes": [
        "downtime"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "downtime",
        "给爱好留时间"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-handicraft",
      "display": "handicraft",
      "partOfSpeech": "noun",
      "ipa": "/ˈhændikrɑːft/",
      "sense": {
        "definition": "an object made by hand with skill, often using traditional methods",
        "definitionZh": "手工艺品",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "make a handicraft",
        "traditional handicrafts",
        "sell handicrafts"
      ],
      "collocationsZh": [
        "制作手工艺品",
        "传统手工艺品",
        "售卖手工艺品"
      ],
      "examples": [
        "She displayed her handicrafts at the local fair.",
        "The stall displayed traditional handicrafts made by local weavers.",
        "He bought a small handicraft as a gift."
      ],
      "examplesZh": [
        "她在当地集市上展出手工艺品。",
        "摊位上陈列着当地织工制作的传统手工艺品。",
        "他买了一件小手工艺品当礼物。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-knitting",
        "leisure-hobbies-recreation-embroidery"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-knitting",
      "display": "knitting",
      "partOfSpeech": "noun",
      "ipa": "/ˈnɪtɪŋ/",
      "sense": {
        "definition": "the activity of making fabric or items by looping yarn with needles",
        "definitionZh": "编织；针织工艺",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "do some knitting",
        "knitting needles",
        "a knitting project"
      ],
      "collocationsZh": [
        "做点编织",
        "编织针",
        "一件编织作品"
      ],
      "examples": [
        "She does some knitting on the train.",
        "The knitting needles clicked softly beside the fire.",
        "Her current knitting project is a wool scarf."
      ],
      "examplesZh": [
        "她在火车上做编织。",
        "编织针在炉火旁轻轻作响。",
        "她正在织的是一条羊毛围巾。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-embroidery",
        "leisure-hobbies-recreation-woodworking"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-embroidery",
      "display": "embroidery",
      "partOfSpeech": "noun",
      "ipa": "/ɪmˈbrɔɪdəri/",
      "sense": {
        "definition": "the art of decorating cloth with a needle and coloured thread",
        "definitionZh": "刺绣；绣活",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "do embroidery",
        "hand embroidery",
        "an embroidery hoop"
      ],
      "collocationsZh": [
        "做刺绣",
        "手工刺绣",
        "绣绷"
      ],
      "examples": [
        "She learnt embroidery from her grandmother.",
        "The cushion is decorated with hand embroidery.",
        "He held the embroidery hoop tight while stitching."
      ],
      "examplesZh": [
        "她从祖母那里学会了刺绣。",
        "靠垫上装饰着手工刺绣。",
        "他握紧绣绷再下针。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-woodworking",
        "leisure-hobbies-recreation-origami"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-woodworking",
      "display": "woodworking",
      "partOfSpeech": "noun",
      "ipa": "/ˈwʊdwɜːkɪŋ/",
      "sense": {
        "definition": "the activity of making items from wood with hand or power tools",
        "definitionZh": "木工；木作手艺",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "take up woodworking",
        "a woodworking bench",
        "basic woodworking skills"
      ],
      "collocationsZh": [
        "开始学木工",
        "木工工作台",
        "基础木工技能"
      ],
      "examples": [
        "He took up woodworking during the lockdown.",
        "The woodworking bench is covered in sawdust.",
        "The class teaches basic woodworking skills."
      ],
      "examplesZh": [
        "封控期间他开始学木工。",
        "木工工作台上落满木屑。",
        "课程教授基础木工技能。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-origami",
        "leisure-hobbies-recreation-handmade"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-origami",
      "display": "origami",
      "partOfSpeech": "noun",
      "ipa": "/ˌɒrɪˈɡɑːmi/",
      "sense": {
        "definition": "the Japanese art of folding paper into shapes and figures",
        "definitionZh": "折纸艺术",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "fold origami",
        "an origami crane",
        "origami paper"
      ],
      "collocationsZh": [
        "折纸",
        "一只折纸鹤",
        "折纸专用纸"
      ],
      "examples": [
        "She folded origami cranes for the wedding.",
        "The origami crane stood on a sheet of coloured paper.",
        "He bought a pack of origami paper."
      ],
      "examplesZh": [
        "她为婚礼折了许多纸鹤。",
        "折纸鹤立在一张彩纸上。",
        "他买了一包折纸专用纸。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-handmade",
        "leisure-hobbies-recreation-sew"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-handmade",
      "display": "handmade",
      "partOfSpeech": "adjective",
      "ipa": "/ˌhændˈmeɪd/",
      "sense": {
        "definition": "made by hand rather than by machine, often with care",
        "definitionZh": "手工制作的",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "handmade gifts",
        "handmade jewellery",
        "completely handmade"
      ],
      "collocationsZh": [
        "手工礼物",
        "手工首饰",
        "纯手工制作"
      ],
      "examples": [
        "She gave handmade gifts to her colleagues.",
        "The shop sells handmade jewellery and pottery.",
        "Each bowl is completely handmade."
      ],
      "examplesZh": [
        "她送给同事手工礼物。",
        "店里出售手工首饰和陶器。",
        "每只碗都是纯手工制作的。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-sew",
        "leisure-hobbies-recreation-jewellery-making"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-sew",
      "display": "sew",
      "partOfSpeech": "verb",
      "ipa": "/səʊ/",
      "sense": {
        "definition": "to join pieces of cloth or attach things using a needle and thread",
        "definitionZh": "缝；缝制",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "sew a seam",
        "sew by hand",
        "sew on a button"
      ],
      "collocationsZh": [
        "缝一道接缝",
        "手工缝制",
        "缝上纽扣"
      ],
      "examples": [
        "She sewed the two fabric pieces together.",
        "The hem was sewn by hand.",
        "He sewed on a new button himself."
      ],
      "examplesZh": [
        "她把两块布缝在一起。",
        "下摆是手工缝的。",
        "他自己缝上了一颗新纽扣。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-jewellery-making",
        "leisure-hobbies-recreation-patchwork"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-jewellery-making",
      "display": "jewellery making",
      "partOfSpeech": "noun phrase",
      "ipa": "/ˈdʒuːəlri ˌmeɪkɪŋ/",
      "sense": {
        "definition": "the craft of designing and making rings, necklaces, bracelets and earrings",
        "definitionZh": "首饰制作",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "take up jewellery making",
        "jewellery making tools",
        "a jewellery making kit"
      ],
      "collocationsZh": [
        "开始做首饰",
        "首饰制作工具",
        "首饰制作套装"
      ],
      "examples": [
        "She took up jewellery making after work.",
        "The tray holds jewellery making tools and pliers.",
        "The gift arrived in a jewellery making kit."
      ],
      "examplesZh": [
        "下班后她开始做首饰。",
        "托盘里放着首饰制作工具和钳子。",
        "礼物是一套首饰制作材料包。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-patchwork",
        "leisure-hobbies-recreation-upcycling"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-patchwork",
      "display": "patchwork",
      "partOfSpeech": "noun",
      "ipa": "/ˈpætʃwɜːk/",
      "sense": {
        "definition": "the craft of sewing many small pieces of fabric together into one larger piece",
        "definitionZh": "拼布工艺；拼缝布料",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "a patchwork quilt",
        "patchwork pieces",
        "make patchwork"
      ],
      "collocationsZh": [
        "一床拼布被",
        "拼布碎块",
        "做拼布"
      ],
      "examples": [
        "She made a patchwork quilt from old scarves.",
        "The patchwork pieces were sorted by colour.",
        "Patchwork is her favourite winter craft."
      ],
      "examplesZh": [
        "她用旧围巾拼了一床被子。",
        "拼布碎块按颜色分好。",
        "拼布是她最喜欢的冬季手作。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-upcycling",
        "leisure-hobbies-recreation-handicraft"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-upcycling",
      "display": "upcycling",
      "partOfSpeech": "noun",
      "ipa": "/ˌʌpˈsaɪklɪŋ/",
      "sense": {
        "definition": "the practice of turning old or unwanted items into something new and useful",
        "definitionZh": "旧物改造升级；升级再造",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "upcycling old furniture",
        "an upcycled item",
        "upcycling ideas"
      ],
      "collocationsZh": [
        "改造旧家具",
        "一件改造品",
        "旧物改造点子"
      ],
      "examples": [
        "A few neighbours meet to practise upcycling old furniture.",
        "The lamp shade is an upcycled glass jar.",
        "Her blog shares upcycling ideas for beginners."
      ],
      "examplesZh": [
        "几位邻居聚在一起改造旧家具。",
        "灯罩是一只改造的玻璃罐。",
        "她的博客分享适合新手的旧物改造点子。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-handicraft",
        "leisure-hobbies-recreation-knitting"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Creative Hobbies"
      },
      "scenes": [
        "making"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "making",
        "创意手作"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-countryside",
      "display": "countryside",
      "partOfSpeech": "noun",
      "ipa": "/ˈkʌntrisaɪd/",
      "sense": {
        "definition": "the land outside towns and cities, with fields, woods and villages",
        "definitionZh": "乡村；郊外田野",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "in the countryside",
        "the surrounding countryside",
        "countryside views"
      ],
      "collocationsZh": [
        "在乡下",
        "周边郊野",
        "郊野景色"
      ],
      "examples": [
        "We spent the weekend in the countryside.",
        "The hotel overlooks the surrounding countryside.",
        "They enjoy countryside walks on Sundays."
      ],
      "examplesZh": [
        "我们在乡下度过周末。",
        "旅馆俯瞰周边的郊野。",
        "他们喜欢周日去郊外散步。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-meadow",
        "leisure-hobbies-recreation-campsite"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-meadow",
      "display": "meadow",
      "partOfSpeech": "noun",
      "ipa": "/ˈmedəʊ/",
      "sense": {
        "definition": "a field of grass and wild flowers, usually left to grow naturally",
        "definitionZh": "草甸；野花草地",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "a wildflower meadow",
        "walk through a meadow",
        "a sunny meadow"
      ],
      "collocationsZh": [
        "野花草甸",
        "穿过草地",
        "阳光草地"
      ],
      "examples": [
        "The path crosses a meadow full of buttercups.",
        "We sat in the meadow and watched the clouds.",
        "A narrow trail leads into the sunny meadow."
      ],
      "examplesZh": [
        "小路穿过一片长满毛茛的草地。",
        "我们坐在草地上看云。",
        "一条窄径通向阳光明媚的草甸。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-campsite",
        "leisure-hobbies-recreation-campfire"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-campsite",
      "display": "campsite",
      "partOfSpeech": "noun",
      "ipa": "/ˈkæmpsaɪt/",
      "sense": {
        "definition": "an area where people stay overnight in tents or caravans for leisure",
        "definitionZh": "露营地；营位",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "book a campsite",
        "a quiet campsite",
        "set up at a campsite"
      ],
      "collocationsZh": [
        "预订营地",
        "安静的营地",
        "在营地扎营"
      ],
      "examples": [
        "We booked a campsite near the lake.",
        "The campsite has pitches under the trees.",
        "They set up at a small campsite in the valley."
      ],
      "examplesZh": [
        "我们预订了湖边的营地。",
        "营地里有树荫下的营位。",
        "他们在山谷里的小营地扎营。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-campfire",
        "leisure-hobbies-recreation-picnic"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-campfire",
      "display": "campfire",
      "partOfSpeech": "noun",
      "ipa": "/ˈkæmpfaɪə/",
      "sense": {
        "definition": "a small fire built outdoors at a campsite for warmth, cooking or light",
        "definitionZh": "营火；篝火",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "light a campfire",
        "sit around a campfire",
        "a campfire pit"
      ],
      "collocationsZh": [
        "点燃营火",
        "围坐营火旁",
        "篝火坑"
      ],
      "examples": [
        "We lit a campfire after sunset.",
        "Everyone sat around the campfire roasting marshmallows.",
        "The stones marked the campfire pit."
      ],
      "examplesZh": [
        "日落后我们点起营火。",
        "大家围坐篝火旁烤棉花糖。",
        "石块围成了篝火坑。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-picnic",
        "leisure-hobbies-recreation-wilderness"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-picnic",
      "display": "picnic",
      "partOfSpeech": "noun",
      "ipa": "/ˈpɪknɪk/",
      "sense": {
        "definition": "a meal eaten outdoors, often on a blanket in a park or countryside",
        "definitionZh": "野餐",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "have a picnic",
        "a picnic basket",
        "pack a picnic"
      ],
      "collocationsZh": [
        "去野餐",
        "野餐篮",
        "准备野餐食物"
      ],
      "examples": [
        "We had a picnic under the oak tree.",
        "The picnic basket held bread, cheese and fruit.",
        "She packed a picnic before setting off."
      ],
      "examplesZh": [
        "我们在橡树下野餐。",
        "野餐篮里装着面包、奶酪和水果。",
        "出发前她备好了野餐食物。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-wilderness",
        "leisure-hobbies-recreation-nature-reserve"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-wilderness",
      "display": "wilderness",
      "partOfSpeech": "noun",
      "ipa": "/ˈwɪldənəs/",
      "sense": {
        "definition": "a wild natural area with few people, roads or buildings",
        "definitionZh": "荒野；未开发的野外",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "remote wilderness",
        "explore the wilderness",
        "wilderness area"
      ],
      "collocationsZh": [
        "偏远荒野",
        "探索荒野",
        "荒野地带"
      ],
      "examples": [
        "The trail leads deep into the wilderness.",
        "They camped alone in the remote wilderness.",
        "The park protects a vast wilderness area."
      ],
      "examplesZh": [
        "小路通向荒野深处。",
        "他们独自在偏远荒野扎营。",
        "公园保护着一片广阔的荒野地带。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-nature-reserve",
        "leisure-hobbies-recreation-ramble"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-nature-reserve",
      "display": "nature reserve",
      "partOfSpeech": "noun phrase",
      "ipa": "/ˈneɪtʃə rɪˈzɜːv/",
      "sense": {
        "definition": "an area protected to preserve its wildlife, plants and natural habitats",
        "definitionZh": "自然保护区",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "visit a nature reserve",
        "a local nature reserve",
        "walk around a nature reserve"
      ],
      "collocationsZh": [
        "参观自然保护区",
        "本地自然保护区",
        "在保护区漫步"
      ],
      "examples": [
        "We visited a nature reserve to watch birds.",
        "The local nature reserve has a boardwalk over the marsh.",
        "Families walk around the reserve at weekends."
      ],
      "examplesZh": [
        "我们去自然保护区观鸟。",
        "本地保护区有条横跨湿地的木栈道。",
        "周末人们在保护区里散步。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-ramble",
        "leisure-hobbies-recreation-birdwatching"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-ramble",
      "display": "ramble",
      "partOfSpeech": "verb",
      "ipa": "/ˈræmbl/",
      "sense": {
        "definition": "to walk slowly and casually in the countryside for pleasure",
        "definitionZh": "悠闲漫步；散步闲逛",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "ramble through the woods",
        "go rambling",
        "ramble along the lane"
      ],
      "collocationsZh": [
        "穿过树林漫步",
        "去郊野散步",
        "沿小路漫步"
      ],
      "examples": [
        "We rambled through the woods after lunch.",
        "They go rambling most weekends.",
        "She rambled along the lane at an easy pace."
      ],
      "examplesZh": [
        "午饭后我们穿过树林悠闲散步。",
        "他们多数周末都去郊野散步。",
        "她沿小路慢悠悠地走着。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-birdwatching",
        "leisure-hobbies-recreation-stargazing"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-birdwatching",
      "display": "birdwatching",
      "partOfSpeech": "noun",
      "ipa": "/ˈbɜːdwɒtʃɪŋ/",
      "sense": {
        "definition": "the hobby of watching wild birds in their natural environment",
        "definitionZh": "观鸟",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "go birdwatching",
        "birdwatching binoculars",
        "a birdwatching hide"
      ],
      "collocationsZh": [
        "去观鸟",
        "观鸟望远镜",
        "观鸟棚"
      ],
      "examples": [
        "We go birdwatching at the reserve in spring.",
        "He carried small birdwatching binoculars in a case.",
        "The birdwatching hide overlooks the lake."
      ],
      "examplesZh": [
        "春天我们去保护区观鸟。",
        "他把小型观鸟望远镜装在套里带着。",
        "观鸟棚俯瞰湖面。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-stargazing",
        "leisure-hobbies-recreation-countryside"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-stargazing",
      "display": "stargazing",
      "partOfSpeech": "noun",
      "ipa": "/ˈstɑːɡeɪzɪŋ/",
      "sense": {
        "definition": "the activity of observing stars and the night sky for enjoyment",
        "definitionZh": "观星；仰望星空",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "go stargazing",
        "stargazing on a clear night",
        "a stargazing spot"
      ],
      "collocationsZh": [
        "去观星",
        "晴朗夜晚观星",
        "观星地点"
      ],
      "examples": [
        "We go stargazing away from the town lights.",
        "On a clear night, stargazing is best from the meadow.",
        "The hill is a popular stargazing spot."
      ],
      "examplesZh": [
        "我们到远离城镇灯光的地方观星。",
        "晴朗夜晚，草甸是最佳观星处。",
        "这座小山是受人喜欢的观星地点。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-countryside",
        "leisure-hobbies-recreation-meadow"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Exploring the Outdoors"
      },
      "scenes": [
        "outdoors"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "outdoors",
        "户外休闲"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-board-game",
      "display": "board game",
      "partOfSpeech": "noun",
      "ipa": "/ˈbɔːd ɡeɪm/",
      "sense": {
        "definition": "a game played on a marked board, with pieces or counters moved according to fixed rules.",
        "definitionZh": "棋盘游戏；桌游",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "play a board game",
        "a classic board game",
        "set up a board game"
      ],
      "collocationsZh": [
        "玩一局桌游",
        "经典桌游",
        "摆好桌游"
      ],
      "examples": [
        "We play a board game every Friday evening.",
        "In this board game, you place letter tiles on a grid to form words.",
        "They set up the board game after dinner."
      ],
      "examplesZh": [
        "我们每周五晚上玩一局桌游。",
        "在这款桌游里，你要把字母块放在格子上拼成单词。",
        "晚饭后他们摆好了桌游。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-puzzle",
        "leisure-hobbies-recreation-jigsaw"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-puzzle",
      "display": "puzzle",
      "partOfSpeech": "noun",
      "ipa": "/ˈpʌzl/",
      "sense": {
        "definition": "a problem or game designed to test reasoning, patience or ingenuity.",
        "definitionZh": "益智游戏；谜题",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "solve a puzzle",
        "a jigsaw puzzle",
        "work on a puzzle"
      ],
      "collocationsZh": [
        "解开谜题",
        "拼图游戏",
        "琢磨一道谜题"
      ],
      "examples": [
        "She solved the puzzle in ten minutes.",
        "The children spent the afternoon on a jigsaw puzzle.",
        "I enjoy working on puzzles on rainy weekends."
      ],
      "examplesZh": [
        "她十分钟就解开了谜题。",
        "孩子们花了一下午拼一幅拼图。",
        "雨天的周末我喜欢琢磨谜题。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-jigsaw",
        "leisure-hobbies-recreation-crossword"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-jigsaw",
      "display": "jigsaw",
      "partOfSpeech": "noun",
      "ipa": "/ˈdʒɪɡsɔː/",
      "sense": {
        "definition": "a picture cut into many curved interlocking pieces that must be fitted together.",
        "definitionZh": "拼图；拼图游戏",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "complete a jigsaw",
        "a thousand-piece jigsaw",
        "work on a jigsaw"
      ],
      "collocationsZh": [
        "拼完一幅拼图",
        "一千片的拼图",
        "拼拼图"
      ],
      "examples": [
        "They completed the jigsaw before lunch.",
        "My aunt gave me a thousand-piece jigsaw for Christmas.",
        "We worked on the jigsaw together on Sunday morning."
      ],
      "examplesZh": [
        "午饭前他们拼完了这幅拼图。",
        "姑姑送了我一幅一千片的拼图当圣诞礼物。",
        "周日上午我们一起拼拼图。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-crossword",
        "leisure-hobbies-recreation-dice"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-crossword",
      "display": "crossword",
      "partOfSpeech": "noun",
      "ipa": "/ˈkrɒswɜːd/",
      "sense": {
        "definition": "a grid of black-and-white squares where words are filled in from numbered clues.",
        "definitionZh": "纵横字谜；填字游戏",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "do a crossword",
        "a daily crossword",
        "finish a crossword"
      ],
      "collocationsZh": [
        "做填字游戏",
        "每日填字游戏",
        "完成填字游戏"
      ],
      "examples": [
        "He does a crossword on the train each morning.",
        "The paper includes a daily crossword on the back page.",
        "She finished the crossword without any help."
      ],
      "examplesZh": [
        "他每天早上在火车上做填字游戏。",
        "这份报纸后页有每日填字游戏。",
        "她没找人帮忙就完成了填字游戏。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-dice",
        "leisure-hobbies-recreation-counter"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-dice",
      "display": "dice",
      "partOfSpeech": "noun plural",
      "ipa": "/daɪs/",
      "sense": {
        "definition": "small cubes with numbered spots on each face, thrown to decide moves or scores in a game.",
        "definitionZh": "骰子",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "roll the dice",
        "a pair of dice",
        "throw the dice"
      ],
      "collocationsZh": [
        "掷骰子",
        "一对骰子",
        "扔骰子"
      ],
      "examples": [
        "It's your turn to roll the dice.",
        "The box comes with a pair of dice.",
        "He threw the dice and moved his counter forward."
      ],
      "examplesZh": [
        "轮到你掷骰子了。",
        "盒子里附带一对骰子。",
        "他扔出骰子，把棋子往前挪。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-counter",
        "leisure-hobbies-recreation-rule"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-counter",
      "display": "counter",
      "partOfSpeech": "noun",
      "ipa": "/ˈkaʊntə(r)/",
      "sense": {
        "definition": "a small flat disc or piece moved around the board as a player's marker.",
        "definitionZh": "（桌游的）棋子；筹码",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "move a counter",
        "a coloured counter",
        "place your counter"
      ],
      "collocationsZh": [
        "移动棋子",
        "彩色棋子",
        "放好你的棋子"
      ],
      "examples": [
        "Each player moves one counter along the track.",
        "She chose a green counter for her piece.",
        "Place your counter on the starting square."
      ],
      "examplesZh": [
        "每位玩家沿赛道移动一枚棋子。",
        "她选了一枚绿色棋子当自己的标识。",
        "把棋子放在起始格上。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-rule",
        "leisure-hobbies-recreation-turn"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-rule",
      "display": "rule",
      "partOfSpeech": "noun",
      "ipa": "/ruːl/",
      "sense": {
        "definition": "an agreed instruction that says what players may or may not do during a game.",
        "definitionZh": "规则",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "explain the rules",
        "follow the rules",
        "change a rule"
      ],
      "collocationsZh": [
        "讲解规则",
        "遵守规则",
        "修改规则"
      ],
      "examples": [
        "The host explained the rules before the first round.",
        "Everyone agreed to follow the rules fairly.",
        "We changed one rule to make the game shorter."
      ],
      "examplesZh": [
        "主持人在第一轮前讲解了规则。",
        "大家都同意公平遵守规则。",
        "我们改了一条规则，让游戏时间短一些。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-turn",
        "leisure-hobbies-recreation-clue"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-turn",
      "display": "turn",
      "partOfSpeech": "noun",
      "ipa": "/tɜːn/",
      "sense": {
        "definition": "a player's established time to act before the next person in a game.",
        "definitionZh": "（轮到某人的）回合；轮次",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "take your turn",
        "wait for your turn",
        "skip a turn"
      ],
      "collocationsZh": [
        "轮到你行动",
        "等候轮到自己",
        "跳过一回合"
      ],
      "examples": [
        "It's your turn to choose the next card.",
        "The children waited for their turn without interrupting.",
        "You lose a point if you skip a turn."
      ],
      "examplesZh": [
        "轮到你选下一张牌了。",
        "孩子们安静等候轮到自己。",
        "跳过一回合会扣一分。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-clue",
        "leisure-hobbies-recreation-logic"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-clue",
      "display": "clue",
      "partOfSpeech": "noun",
      "ipa": "/kluː/",
      "sense": {
        "definition": "a hint or piece of information that helps someone solve a puzzle or answer a question.",
        "definitionZh": "线索；提示",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "give a clue",
        "solve a clue",
        "a helpful clue"
      ],
      "collocationsZh": [
        "给出提示",
        "解出提示",
        "有用的线索"
      ],
      "examples": [
        "She gave us a clue about the answer.",
        "The team solved every clue on the scavenger hunt.",
        "The picture below the text is a helpful clue."
      ],
      "examplesZh": [
        "她给了我们一条关于答案的提示。",
        "队伍解开了寻宝游戏里的每条线索。",
        "文字下方的图片是一条有用的提示。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-logic",
        "leisure-hobbies-recreation-board-game"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-logic",
      "display": "logic",
      "partOfSpeech": "noun",
      "ipa": "/ˈlɒdʒɪk/",
      "sense": {
        "definition": "the ordered reasoning used to work out why something fits or what comes next.",
        "definitionZh": "逻辑；推理",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "use logic",
        "sound logic",
        "test your logic"
      ],
      "collocationsZh": [
        "运用逻辑",
        "合理的推理",
        "考验逻辑思维"
      ],
      "examples": [
        "Solving this puzzle relies on logic rather than luck.",
        "There is no sound logic behind that move.",
        "The online game tests your logic under pressure."
      ],
      "examplesZh": [
        "解这道谜题靠的是逻辑，而不是运气。",
        "那一步没有合理的推理依据。",
        "这款在线游戏在压力下考验你的逻辑思维。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-board-game",
        "leisure-hobbies-recreation-puzzle"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Board Games & Puzzles"
      },
      "scenes": [
        "games"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "games",
        "桌游与益智游戏"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-club",
      "display": "club",
      "partOfSpeech": "noun",
      "ipa": "/klʌb/",
      "sense": {
        "definition": "an informal group of people who meet regularly to share a common interest.",
        "definitionZh": "社团；俱乐部",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "join a club",
        "a walking club",
        "run a club"
      ],
      "collocationsZh": [
        "加入社团",
        "徒步社团",
        "组织社团"
      ],
      "examples": [
        "I joined a photography club last spring.",
        "The walking club meets every Saturday morning.",
        "She has run the poetry club for three years."
      ],
      "examplesZh": [
        "去年春天我加入了一个摄影社团。",
        "徒步社团每周六早上活动。",
        "她组织诗歌社团已经三年了。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-member",
        "leisure-hobbies-recreation-volunteer"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-member",
      "display": "member",
      "partOfSpeech": "noun",
      "ipa": "/ˈmembə(r)/",
      "sense": {
        "definition": "a person who belongs to a club, group or organisation.",
        "definitionZh": "成员；会员",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "become a member",
        "club members",
        "welcome a new member"
      ],
      "collocationsZh": [
        "成为成员",
        "社团成员",
        "欢迎新成员"
      ],
      "examples": [
        "He became a member of the choir in September.",
        "Club members received a newsletter by email.",
        "The group welcomed its newest member at the meeting."
      ],
      "examplesZh": [
        "他九月成为合唱团成员。",
        "社团成员通过邮件收到了通讯。",
        "聚会时大家欢迎了最新加入的成员。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-volunteer",
        "leisure-hobbies-recreation-gather"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-volunteer",
      "display": "volunteer",
      "partOfSpeech": "noun and verb",
      "ipa": "/ˌvɒlənˈtɪə(r)/",
      "sense": {
        "definition": "a person who offers time or help without being paid; to offer this help.",
        "definitionZh": "志愿者；自愿帮忙",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "volunteer to help",
        "a community volunteer",
        "volunteer at an event"
      ],
      "collocationsZh": [
        "自愿帮忙",
        "社区志愿者",
        "在活动中做志愿工作"
      ],
      "examples": [
        "She volunteered to run the stall at the fair.",
        "The event was organised by a team of volunteers.",
        "He volunteers at the local youth club every Friday."
      ],
      "examplesZh": [
        "她自愿在集市上负责摊位。",
        "活动由一队志愿者筹办。",
        "他每周五在本地青年社团做志愿工作。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-gather",
        "leisure-hobbies-recreation-outing"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-gather",
      "display": "gather",
      "partOfSpeech": "verb",
      "ipa": "/ˈɡæðə(r)/",
      "sense": {
        "definition": "to come together in one place as a group; to bring people together.",
        "definitionZh": "聚集；集合",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "gather in the hall",
        "gather around a table",
        "gather for a meeting"
      ],
      "collocationsZh": [
        "在大厅集合",
        "围桌而坐",
        "聚在一起开会"
      ],
      "examples": [
        "Members gather in the hall before the workshop starts.",
        "We gathered around the table to look at the photos.",
        "Neighbours gathered for a summer evening event."
      ],
      "examplesZh": [
        "工作坊开始前，成员们在大厅集合。",
        "我们围到桌边一起看照片。",
        "邻居们聚在一起参加夏夜活动。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-outing",
        "leisure-hobbies-recreation-workshop"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-outing",
      "display": "outing",
      "partOfSpeech": "noun",
      "ipa": "/ˈaʊtɪŋ/",
      "sense": {
        "definition": "a short organised trip or visit taken by a group for pleasure.",
        "definitionZh": "集体短途出行；郊游",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "organise an outing",
        "a group outing",
        "go on an outing"
      ],
      "collocationsZh": [
        "组织集体出行",
        "团体郊游",
        "参加集体出行"
      ],
      "examples": [
        "The club organised an outing to the coastal gardens.",
        "Our group outing includes a boat ride along the river.",
        "Families went on an outing to the museum last weekend."
      ],
      "examplesZh": [
        "社团组织了一次去海滨花园的集体出行。",
        "团体郊游安排了沿河乘船。",
        "上周末各家庭结伴去博物馆参观。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-workshop",
        "leisure-hobbies-recreation-committee"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-workshop",
      "display": "workshop",
      "partOfSpeech": "noun",
      "ipa": "/ˈwɜːkʃɒp/",
      "sense": {
        "definition": "a short practical session in which a group learns a skill by doing it together.",
        "definitionZh": "实操工作坊；研习班",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "attend a workshop",
        "a pottery workshop",
        "run a workshop"
      ],
      "collocationsZh": [
        "参加工作坊",
        "陶艺工作坊",
        "主持工作坊"
      ],
      "examples": [
        "She attended a watercolour workshop on Sunday.",
        "The centre runs a pottery workshop every other week.",
        "We learnt simple stitching in the sewing workshop."
      ],
      "examplesZh": [
        "她周日参加了一个水彩工作坊。",
        "中心隔周开一次陶艺工作坊。",
        "缝纫工作坊里我们学了基础针法。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-committee",
        "leisure-hobbies-recreation-enrol"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-committee",
      "display": "committee",
      "partOfSpeech": "noun",
      "ipa": "/kəˈmɪti/",
      "sense": {
        "definition": "a small group chosen to manage decisions, plans or events for a larger membership.",
        "definitionZh": "委员会；筹备小组",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "join the committee",
        "a club committee",
        "committee meetings"
      ],
      "collocationsZh": [
        "加入筹备小组",
        "社团委员会",
        "委员会会议"
      ],
      "examples": [
        "She joined the committee to help plan the festival.",
        "The club committee reviews the budget each spring.",
        "Committee meetings are held on the first Tuesday."
      ],
      "examplesZh": [
        "她加入筹备小组，帮忙策划节日活动。",
        "社团委员会每年春天审核预算。",
        "委员会会议定在第一个周二。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-enrol",
        "leisure-hobbies-recreation-regular"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-enrol",
      "display": "enrol",
      "partOfSpeech": "verb",
      "ipa": "/ɪnˈrəʊl/",
      "sense": {
        "definition": "to add your name to a list so you can join a club, class or activity.",
        "definitionZh": "报名；登记加入",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "enrol in a club",
        "enrol for a course",
        "enrol online"
      ],
      "collocationsZh": [
        "报名加入社团",
        "报名课程",
        "在线报名"
      ],
      "examples": [
        "I enrolled in the local cycling club this month.",
        "Members can enrol for the autumn workshops in September.",
        "She enrolled online before the first session."
      ],
      "examplesZh": [
        "这个月我报名加入了本地骑行社团。",
        "成员可在九月报名秋季工作坊。",
        "她在第一节课前在线报了名。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-regular",
        "leisure-hobbies-recreation-shared-interest"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-regular",
      "display": "regular",
      "partOfSpeech": "adjective",
      "ipa": "/ˈreɡjələ(r)/",
      "sense": {
        "definition": "attending a group or event habitually, on a fixed repeated basis.",
        "definitionZh": "经常参加的；固定的",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "a regular member",
        "regular attendees",
        "take part regularly"
      ],
      "collocationsZh": [
        "固定成员",
        "常来的参与者",
        "定期参加"
      ],
      "examples": [
        "He is a regular member of the board-game evening.",
        "Regular attendees know each other well by now.",
        "She takes part regularly in the community garden."
      ],
      "examplesZh": [
        "他是桌游之夜的固定成员。",
        "常来的参与者如今彼此都很熟。",
        "她定期参加社区花园活动。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-shared-interest",
        "leisure-hobbies-recreation-club"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    },
    {
      "id": "leisure-hobbies-recreation-shared-interest",
      "display": "shared interest",
      "partOfSpeech": "noun phrase",
      "ipa": "/ʃeəd ˈɪntrəst/",
      "sense": {
        "definition": "a liking for the same activity or topic that brings people together.",
        "definitionZh": "共同兴趣",
        "cefr": "B2",
        "cefrEvidence": {
          "status": "inferred",
          "reference": "https://dictionary.cambridge.org/topics/games-and-activities/pastimes-general-words/"
        }
      },
      "collocations": [
        "a shared interest in photography",
        "bond over a shared interest",
        "develop a shared interest"
      ],
      "collocationsZh": [
        "对摄影的共同兴趣",
        "因共同兴趣拉近关系",
        "培养起共同兴趣"
      ],
      "examples": [
        "The friendship grew from a shared interest in birdwatching.",
        "Members meet through their shared interest in handcrafts.",
        "They bonded over a shared interest in local history."
      ],
      "examplesZh": [
        "这段友谊源于对观鸟的共同兴趣。",
        "成员因对手工的共同兴趣相聚。",
        "他们因对本地历史的共同兴趣拉近了关系。"
      ],
      "relatedWords": [
        "leisure-hobbies-recreation-club",
        "leisure-hobbies-recreation-member"
      ],
      "topic": {
        "category": "Games and activities",
        "subtopic": "Clubs & Local Events"
      },
      "scenes": [
        "community"
      ],
      "tags": [
        "leisure-hobbies-recreation",
        "community",
        "兴趣社团与社区活动"
      ]
    }
  ];
  const scenes = [
    {
      "id": "downtime",
      "title": "Making Time for Hobbies",
      "titleZh": "给爱好留时间",
      "subtopic": "Making Time for Hobbies",
      "description": "Talk about free time, leisure activities and setting aside time for personal interests outside work.",
      "descriptionZh": "谈论空闲时间、休闲活动，以及在工作之外为个人兴趣留出时间。",
      "accent": "#3f6a5c",
      "accent2": "#a6743a",
      "image": "assets/images/leisure-hobbies-recreation/downtime.webp",
      "labels": [
        {
          "id": "leisure-hobbies-recreation-downtime",
          "x": 10,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-carve-out-time",
          "x": 29,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-pastime",
          "x": 48,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-spare-time",
          "x": 67,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-wind-down",
          "x": 86,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-devote-time-to",
          "x": 10,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-leisure-activity",
          "x": 29,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-change-of-pace",
          "x": 48,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-time-off",
          "x": 67,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-pursue-an-interest",
          "x": 86,
          "y": 65
        }
      ],
      "visualCards": [
        {
          "id": "leisure-hobbies-recreation-downtime",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/downtime.webp",
          "alt": "downtime · 休整时间；恢复精力的歇班时段"
        },
        {
          "id": "leisure-hobbies-recreation-carve-out-time",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/carve-out-time.webp",
          "alt": "carve out time · （在忙碌中）主动挤出时间；划出一段时间"
        },
        {
          "id": "leisure-hobbies-recreation-pastime",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/pastime.webp",
          "alt": "pastime · 消遣；业余活动"
        },
        {
          "id": "leisure-hobbies-recreation-spare-time",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/spare-time.webp",
          "alt": "spare time · 业余时间；事务之外可自由支配的时间"
        },
        {
          "id": "leisure-hobbies-recreation-wind-down",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/wind-down.webp",
          "alt": "wind down · 慢慢放松下来；缓解一天的紧张"
        },
        {
          "id": "leisure-hobbies-recreation-devote-time-to",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/devote-time-to.webp",
          "alt": "devote time to · 抽出时间投入；把时间用于"
        },
        {
          "id": "leisure-hobbies-recreation-leisure-activity",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/leisure-activity.webp",
          "alt": "leisure activity · 安排好的休闲项目；有计划的娱乐活动"
        },
        {
          "id": "leisure-hobbies-recreation-change-of-pace",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/change-of-pace.webp",
          "alt": "change of pace · 节奏的调整；换换节奏"
        },
        {
          "id": "leisure-hobbies-recreation-time-off",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/time-off.webp",
          "alt": "time off · 休假；获准暂离正常职责的时间"
        },
        {
          "id": "leisure-hobbies-recreation-pursue-an-interest",
          "image": "assets/images/leisure-hobbies-recreation/downtime-cards/pursue-an-interest.webp",
          "alt": "pursue an interest · 培养并坚持个人兴趣"
        }
      ]
    },
    {
      "id": "making",
      "title": "Creative Hobbies",
      "titleZh": "创意手作",
      "subtopic": "Creative Hobbies",
      "description": "Describe hands-on crafts and handmade projects, from fabric and yarn to paper and wood.",
      "descriptionZh": "描述布艺、毛线、纸艺、木工等动手创作的手作项目。",
      "accent": "#3f6a5c",
      "accent2": "#a6743a",
      "image": "assets/images/leisure-hobbies-recreation/making.webp",
      "labels": [
        {
          "id": "leisure-hobbies-recreation-handicraft",
          "x": 10,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-knitting",
          "x": 29,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-embroidery",
          "x": 48,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-woodworking",
          "x": 67,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-origami",
          "x": 86,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-handmade",
          "x": 10,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-sew",
          "x": 29,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-jewellery-making",
          "x": 48,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-patchwork",
          "x": 67,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-upcycling",
          "x": 86,
          "y": 65
        }
      ],
      "visualCards": [
        {
          "id": "leisure-hobbies-recreation-handicraft",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/handicraft.webp",
          "alt": "handicraft · 手工艺品"
        },
        {
          "id": "leisure-hobbies-recreation-knitting",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/knitting.webp",
          "alt": "knitting · 编织；针织工艺"
        },
        {
          "id": "leisure-hobbies-recreation-embroidery",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/embroidery.webp",
          "alt": "embroidery · 刺绣；绣活"
        },
        {
          "id": "leisure-hobbies-recreation-woodworking",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/woodworking.webp",
          "alt": "woodworking · 木工；木作手艺"
        },
        {
          "id": "leisure-hobbies-recreation-origami",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/origami.webp",
          "alt": "origami · 折纸艺术"
        },
        {
          "id": "leisure-hobbies-recreation-handmade",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/handmade.webp",
          "alt": "handmade · 手工制作的"
        },
        {
          "id": "leisure-hobbies-recreation-sew",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/sew.webp",
          "alt": "sew · 缝；缝制"
        },
        {
          "id": "leisure-hobbies-recreation-jewellery-making",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/jewellery-making.webp",
          "alt": "jewellery making · 首饰制作"
        },
        {
          "id": "leisure-hobbies-recreation-patchwork",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/patchwork.webp",
          "alt": "patchwork · 拼布工艺；拼缝布料"
        },
        {
          "id": "leisure-hobbies-recreation-upcycling",
          "image": "assets/images/leisure-hobbies-recreation/making-cards/upcycling.webp",
          "alt": "upcycling · 旧物改造升级；升级再造"
        }
      ]
    },
    {
      "id": "outdoors",
      "title": "Exploring the Outdoors",
      "titleZh": "户外休闲",
      "subtopic": "Exploring the Outdoors",
      "description": "Talk about countryside trips, natural places and low-key outdoor recreation.",
      "descriptionZh": "谈论郊野出行、自然场所和轻松的户外活动。",
      "accent": "#3f6a5c",
      "accent2": "#a6743a",
      "image": "assets/images/leisure-hobbies-recreation/outdoors.webp",
      "labels": [
        {
          "id": "leisure-hobbies-recreation-countryside",
          "x": 10,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-meadow",
          "x": 29,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-campsite",
          "x": 48,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-campfire",
          "x": 67,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-picnic",
          "x": 86,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-wilderness",
          "x": 10,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-nature-reserve",
          "x": 29,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-ramble",
          "x": 48,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-birdwatching",
          "x": 67,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-stargazing",
          "x": 86,
          "y": 65
        }
      ],
      "visualCards": [
        {
          "id": "leisure-hobbies-recreation-countryside",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/countryside.webp",
          "alt": "countryside · 乡村；郊外田野"
        },
        {
          "id": "leisure-hobbies-recreation-meadow",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/meadow.webp",
          "alt": "meadow · 草甸；野花草地"
        },
        {
          "id": "leisure-hobbies-recreation-campsite",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/campsite.webp",
          "alt": "campsite · 露营地；营位"
        },
        {
          "id": "leisure-hobbies-recreation-campfire",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/campfire.webp",
          "alt": "campfire · 营火；篝火"
        },
        {
          "id": "leisure-hobbies-recreation-picnic",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/picnic.webp",
          "alt": "picnic · 野餐"
        },
        {
          "id": "leisure-hobbies-recreation-wilderness",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/wilderness.webp",
          "alt": "wilderness · 荒野；未开发的野外"
        },
        {
          "id": "leisure-hobbies-recreation-nature-reserve",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/nature-reserve.webp",
          "alt": "nature reserve · 自然保护区"
        },
        {
          "id": "leisure-hobbies-recreation-ramble",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/ramble.webp",
          "alt": "ramble · 悠闲漫步；散步闲逛"
        },
        {
          "id": "leisure-hobbies-recreation-birdwatching",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/birdwatching.webp",
          "alt": "birdwatching · 观鸟"
        },
        {
          "id": "leisure-hobbies-recreation-stargazing",
          "image": "assets/images/leisure-hobbies-recreation/outdoors-cards/stargazing.webp",
          "alt": "stargazing · 观星；仰望星空"
        }
      ]
    },
    {
      "id": "games",
      "title": "Board Games & Puzzles",
      "titleZh": "桌游与益智游戏",
      "subtopic": "Board Games & Puzzles",
      "description": "Talk about tabletop games, pieces, rules and the puzzle-solving side of leisure.",
      "descriptionZh": "谈论桌面游戏、棋子、规则以及休闲中的解谜环节。",
      "accent": "#3f6a5c",
      "accent2": "#a6743a",
      "image": "assets/images/leisure-hobbies-recreation/games.webp",
      "labels": [
        {
          "id": "leisure-hobbies-recreation-board-game",
          "x": 10,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-puzzle",
          "x": 29,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-jigsaw",
          "x": 48,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-crossword",
          "x": 67,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-dice",
          "x": 86,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-counter",
          "x": 10,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-rule",
          "x": 29,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-turn",
          "x": 48,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-clue",
          "x": 67,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-logic",
          "x": 86,
          "y": 65
        }
      ],
      "visualCards": [
        {
          "id": "leisure-hobbies-recreation-board-game",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/board-game.webp",
          "alt": "board game · 棋盘游戏；桌游"
        },
        {
          "id": "leisure-hobbies-recreation-puzzle",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/puzzle.webp",
          "alt": "puzzle · 益智游戏；谜题"
        },
        {
          "id": "leisure-hobbies-recreation-jigsaw",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/jigsaw.webp",
          "alt": "jigsaw · 拼图；拼图游戏"
        },
        {
          "id": "leisure-hobbies-recreation-crossword",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/crossword.webp",
          "alt": "crossword · 纵横字谜；填字游戏"
        },
        {
          "id": "leisure-hobbies-recreation-dice",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/dice.webp",
          "alt": "dice · 骰子"
        },
        {
          "id": "leisure-hobbies-recreation-counter",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/counter.webp",
          "alt": "counter · （桌游的）棋子；筹码"
        },
        {
          "id": "leisure-hobbies-recreation-rule",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/rule.webp",
          "alt": "rule · 规则"
        },
        {
          "id": "leisure-hobbies-recreation-turn",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/turn.webp",
          "alt": "turn · （轮到某人的）回合；轮次"
        },
        {
          "id": "leisure-hobbies-recreation-clue",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/clue.webp",
          "alt": "clue · 线索；提示"
        },
        {
          "id": "leisure-hobbies-recreation-logic",
          "image": "assets/images/leisure-hobbies-recreation/games-cards/logic.webp",
          "alt": "logic · 逻辑；推理"
        }
      ]
    },
    {
      "id": "community",
      "title": "Clubs & Local Events",
      "titleZh": "兴趣社团与社区活动",
      "subtopic": "Clubs & Local Events",
      "description": "Talk about joining clubs, meeting people locally and taking part in community activities.",
      "descriptionZh": "谈论加入社团、结识本地人以及参与社区活动。",
      "accent": "#3f6a5c",
      "accent2": "#a6743a",
      "image": "assets/images/leisure-hobbies-recreation/community.webp",
      "labels": [
        {
          "id": "leisure-hobbies-recreation-club",
          "x": 10,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-member",
          "x": 29,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-volunteer",
          "x": 48,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-gather",
          "x": 67,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-outing",
          "x": 86,
          "y": 20
        },
        {
          "id": "leisure-hobbies-recreation-workshop",
          "x": 10,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-committee",
          "x": 29,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-enrol",
          "x": 48,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-regular",
          "x": 67,
          "y": 65
        },
        {
          "id": "leisure-hobbies-recreation-shared-interest",
          "x": 86,
          "y": 65
        }
      ],
      "visualCards": [
        {
          "id": "leisure-hobbies-recreation-club",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/club.webp",
          "alt": "club · 社团；俱乐部"
        },
        {
          "id": "leisure-hobbies-recreation-member",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/member.webp",
          "alt": "member · 成员；会员"
        },
        {
          "id": "leisure-hobbies-recreation-volunteer",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/volunteer.webp",
          "alt": "volunteer · 志愿者；自愿帮忙"
        },
        {
          "id": "leisure-hobbies-recreation-gather",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/gather.webp",
          "alt": "gather · 聚集；集合"
        },
        {
          "id": "leisure-hobbies-recreation-outing",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/outing.webp",
          "alt": "outing · 集体短途出行；郊游"
        },
        {
          "id": "leisure-hobbies-recreation-workshop",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/workshop.webp",
          "alt": "workshop · 实操工作坊；研习班"
        },
        {
          "id": "leisure-hobbies-recreation-committee",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/committee.webp",
          "alt": "committee · 委员会；筹备小组"
        },
        {
          "id": "leisure-hobbies-recreation-enrol",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/enrol.webp",
          "alt": "enrol · 报名；登记加入"
        },
        {
          "id": "leisure-hobbies-recreation-regular",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/regular.webp",
          "alt": "regular · 经常参加的；固定的"
        },
        {
          "id": "leisure-hobbies-recreation-shared-interest",
          "image": "assets/images/leisure-hobbies-recreation/community-cards/shared-interest.webp",
          "alt": "shared interest · 共同兴趣"
        }
      ]
    }
  ];
  const idioms = [
    {
      "phrase": "draw a blank",
      "meaning": "to be unable to remember, find or solve something.",
      "meaningZh": "想不起来；脑子一片空白；一无所获",
      "examples": [
        "I drew a blank on the last crossword clue.",
        "She asked my name and I completely drew a blank.",
        "We searched the box for the missing piece and drew a blank."
      ],
      "examplesZh": [
        "最后一条填字提示我怎么也想不出来。",
        "她问起我的名字，我却一时完全想不起来。",
        "我们在盒子里找缺失的那块拼图，却一无所获。"
      ]
    },
    {
      "phrase": "follow suit",
      "meaning": "to do the same thing as someone else has just done.",
      "meaningZh": "照样做；跟着做",
      "examples": [
        "One player showed a card, and the next followed suit.",
        "She joined the club, and her brother followed suit.",
        "When one member brought homemade biscuits, the others followed suit."
      ],
      "examplesZh": [
        "一位玩家先出了牌，下一位就跟着出同花色。",
        "她加入了社团，她弟弟也跟着加入了。",
        "一位成员带了自制饼干，其他人也照着做了。"
      ]
    },
    {
      "phrase": "on the same wavelength",
      "meaning": "to share similar interests and opinions, so communication feels easy.",
      "meaningZh": "志趣相投；想法一致",
      "examples": [
        "At the first meeting, we realised we were on the same wavelength.",
        "The two pottery members are on the same wavelength about design.",
        "It's easier to plan events with people on your wavelength."
      ],
      "examplesZh": [
        "第一次聚会我们就发现彼此志趣相投。",
        "两位陶艺成员在设计看法上很一致。",
        "和想法一致的人一起策划活动更顺畅。"
      ]
    },
    {
      "phrase": "on board",
      "meaning": "willing to take part in or support an idea or activity.",
      "meaningZh": "愿意加入；赞同支持",
      "examples": [
        "Are you on board for the weekend outing?",
        "Most members were on board with the new venue.",
        "Once she heard the plan, she was fully on board."
      ],
      "examplesZh": [
        "周末的集体出行你愿意参加吗？",
        "多数成员支持更换新场地。",
        "听完计划后，她完全赞成并愿意参与。"
      ]
    }
  ];
  window.CEFR_ADDITIONAL_TOPIC_PACKS["leisure-hobbies-recreation"] = { topic, vocabulary, scenes, idioms };
})();
