/* Original bilingual teaching material for B2 art, design and creativity practice. */
(function () {
  const topic = window.CEFR_TOPICS.find(item => item.id === "art-design-creativity");
  const groups = [
    ["studio", "Drawing & Painting", "绘画工作室", "Describe what artists use and how they build up a picture.", `
sketch|noun|a quick drawing that captures the main idea or shape|素描；速写|a rough sketch/粗略的速写;make a quick sketch/画一张速写;a pencil sketch/铅笔素描|The architect made a rough sketch on a napkin./建筑师在餐巾纸上画了张草图。;I made a quick sketch while waiting for the bus./等公交时，我画了一张速写。;The exhibition includes a pencil sketch of her father./展览中有一张她父亲的铅笔素描。
charcoal|noun|a dark material made from burnt wood and used for drawing|绘画用炭笔；木炭|draw in charcoal/用炭笔画;a charcoal drawing/炭笔画;a stick of charcoal/一根绘画用炭条|She drew the figure in charcoal to get deep shadows./她用炭笔画人物，以获得浓重的阴影。;His charcoal drawing smudged when he touched it./他一碰，炭笔画就被蹭花了。;Hold the stick of charcoal sideways for wider marks./把炭条横着握，就能画出更宽的笔迹。
watercolour|noun|paint mixed with water to make transparent washes|水彩颜料|paint in watercolour/用水彩作画;a set of watercolours/一套水彩颜料;watercolour paper/水彩纸|She paints in watercolour when she travels./她旅行时会用水彩作画。;A small set of watercolours fits in my pocket./一小套水彩颜料可以放进口袋。;Thick watercolour paper stays flatter when wet./较厚的水彩纸遇水后更平整。
canvas|noun|strong cloth stretched over a frame for painting|画布|a blank canvas/空白画布;stretch a canvas/绷画布;oil on canvas/布面油画|A blank canvas stood on the easel by the window./窗边的画架上放着一块空白画布。;We learnt how to stretch a canvas without leaving folds./我们学会了怎样把画布绷平，不留褶皱。;The label describes the work as oil on canvas./展签注明这是一幅布面油画。
brushstroke|noun|a single mark left by a brush on a surface|笔触|bold brushstrokes/大胆有力的笔触;visible brushstrokes/清晰可见的笔触;a single brushstroke/一笔|Bold brushstrokes give the sea a sense of movement./有力的笔触让海面显得在涌动。;Look for visible brushstrokes around the flowers./注意花朵周围清晰可见的笔触。;She suggested the branch with a single brushstroke./她用一笔勾勒出树枝。
shade|noun|a particular light or dark version of a colour|色调；深浅|a darker shade/更深的色调;shades of blue/深浅不同的蓝色;a warm shade/暖色调|Use a darker shade to show the underside of the leaf./用更深的色调表现叶片背面。;The vase is decorated with three shades of blue./花瓶用三种深浅不同的蓝色装饰。;A warm shade of yellow suits the late-afternoon light./暖黄色很适合傍晚的光线。
texture|noun|the way a surface looks or feels, such as rough or smooth|质感；肌理|rough texture/粗糙的质感;add texture/增添肌理;surface texture/表面质感|The rough texture catches the evening light./粗糙的表面在傍晚的光线下格外显眼。;She used thick paint to add texture to the wall in the picture./她用厚涂颜料给画中的墙增添肌理。;Side lighting makes the surface texture easier to see./侧光能让表面的质感更容易看清。
palette|noun|a flat board on which a painter puts and mixes colours|调色板|a wooden palette/木制调色板;mix paint on a palette/在调色板上调色;clean the palette/清洗调色板|The wooden palette still had patches of green paint on it./木制调色板上还留着几块绿色颜料。;Mix your paint on the palette before you touch the canvas./先在调色板上调好颜料，再往画布上画。;We cleaned the palette at the end of the lesson./下课时我们清洗了调色板。
blend|verb|to mix colours or soften the point where they meet|调和；使颜色自然过渡|blend two colours/调和两种颜色;blend smoothly/自然过渡;blend into the background/融入背景|Blend the two colours while the paint is still wet./趁颜料还湿，把两种颜色调和起来。;The pink blends smoothly into the orange./粉色自然过渡到橙色。;She softened the edges so the shadow would blend into the background./她柔化了边缘，让阴影融入背景。
layer|noun|one coat of material over another|一层；涂层|a thin layer/薄薄一层;a layer of paint/一层颜料;build up layers/逐层叠加|Apply a thin layer of blue over the dry orange shapes./在干透的橙色图形上薄薄涂一层蓝色。;Let each layer of paint dry before adding the next./每一层颜料干透后再涂下一层。;He builds up layers to make the shadows richer./他逐层叠涂，让阴影显得更丰富。
    `],
    ["viewing", "Looking at Art", "看懂一幅画", "Compare kinds of pictures and explain how visual choices guide the viewer.", `
portrait|noun|a picture or sculpture that shows a particular person|肖像|paint a portrait/画肖像;a self-portrait/自画像;a family portrait/家庭肖像|He painted a portrait of his grandmother by the window./他给坐在窗边的祖母画了一幅肖像。;The self-portrait shows the artist at work./这幅自画像描绘了艺术家工作时的样子。;The family portrait hangs beside the stairs./家庭肖像挂在楼梯旁。
landscape|noun|a picture that shows an area of countryside or natural scenery|风景画|paint a landscape/画风景画;a mountain landscape/山景画;a landscape painter/风景画家|She painted a landscape from the top of the hill./她在山顶画了一幅风景画。;The mountain landscape is full of soft blues./这幅山景画用了许多柔和的蓝色。;He worked as a landscape painter for most of his life./他一生中大部分时间都在画风景画。
still life|noun|a picture of arranged objects such as fruit, flowers or dishes|静物画|paint a still life/画静物画;a still life with fruit/水果静物画;set up a still life/布置静物写生对象|We painted a still life of cups and pears./我们画了一幅杯子和梨的静物画。;The museum bought a small still life with fruit./博物馆购入了一幅小幅水果静物画。;The tutor set up a still life by the window./老师在窗边摆好了一组静物。
abstract|adjective|using shapes, marks or colours without trying to represent recognisable subjects realistically|抽象的|abstract art/抽象艺术;an abstract painting/抽象画;an abstract design/抽象图案|The class talked about how abstract art can suggest movement./课堂上大家讨论了抽象艺术如何表现动感。;Her abstract painting uses overlapping orange circles./她的抽象画用了相互重叠的橙色圆形。;An abstract design covers the front of the notebook./笔记本封面印着抽象图案。
composition|noun|the arrangement of elements within a picture or design|构图|a balanced composition/均衡的构图;the centre of the composition/构图中心;improve the composition/改进构图|A balanced composition makes the three objects feel connected./均衡的构图让三个物体显得相互呼应。;The red chair sits near the centre of the composition./红椅子靠近构图中心。;Moving the lamp left improved the composition./把台灯往左移后，构图更好了。
foreground|noun|the part of a picture that appears closest to the viewer|前景|in the foreground/在前景;fill the foreground/占据前景;foreground detail/前景细节|There are bright flowers in the foreground./前景里有鲜艳的花。;The two figures fill most of the foreground./这两个人物占据了大部分前景。;Extra foreground detail makes the distant hills seem farther away./多一些前景细节，远处的山就显得更远了。
background|noun|the part of a picture behind the main subject|背景|in the background/在背景里;a plain background/素净的背景;soften the background/柔化背景|A pale tower is just visible in the background./背景里隐约可见一座浅色塔楼。;A plain background keeps attention on the face./素净的背景让视线集中在脸上。;She softened the background so the figure would stand out./她柔化了背景，让人物更加突出。
perspective|noun|a way of showing depth and distance on a flat surface|透视；透视法|one-point perspective/一点透视;draw in perspective/用透视法画;a sense of perspective/空间纵深感|In one-point perspective the railway tracks seem to meet in the distance./用一点透视画出来，铁轨仿佛在远处汇合。;Drawing the table in perspective made it look solid./用透视法画桌子，让它看起来有了立体感。;Smaller houses in the distance give the scene a sense of perspective./远处画得更小的房屋让画面有了纵深感。
contrast|noun|a clear difference between colours, tones or shapes|对比；反差|strong contrast/强烈对比;contrast between light and dark/明暗对比;increase the contrast/增强对比|Strong contrast makes the print readable from across the room./强烈的对比让人在房间另一头也能看清版画。;Notice the contrast between light and dark in the face./留意脸上的明暗对比。;She increased the contrast by making the shadows darker./她加深了阴影来增强对比。
interpret|verb|to explain or understand what a work of art may mean|解读；诠释|interpret a painting/解读一幅画;interpret the work differently/以不同方式解读作品;interpret a symbol/解读一个象征|The guide asked us to interpret the painting for ourselves./讲解员让我们自己解读这幅画。;The two visitors interpreted the work differently./两位参观者对这件作品有不同解读。;I interpreted the empty chair as a symbol of loss./我把那把空椅子理解为失去的象征。
    `],
    ["making", "Materials & Making", "材料与工艺", "Talk about shaping materials and making three-dimensional or printed work.", `
sculpture|noun|a work of art made by shaping a material in three dimensions|雕塑|a bronze sculpture/青铜雕塑;make a sculpture/制作雕塑;a public sculpture/公共雕塑|A bronze sculpture stands outside the library./图书馆外立着一座青铜雕塑。;The children made a sculpture from cardboard tubes./孩子们用纸筒做了一件雕塑。;The town asked residents where to put the new public sculpture./镇上征询居民意见，看看新公共雕塑放在哪里合适。
carve|verb|to shape a hard material by cutting away parts of it|雕刻|carve wood/雕刻木头;carve a figure/雕出人物;carve into stone/在石头上雕刻|He learnt to carve wood with his grandfather./他跟祖父学木雕。;She carved a bird out of a block of limewood./她用一块椴木雕了一只鸟。;Someone carved the year into the stone above the door./有人把年份刻在门上方的石头上。
mould|noun|a hollow form used to shape a soft or liquid material|模具|use a mould/使用模具;a plaster mould/石膏模具;remove from the mould/脱模|We used a mould to make six identical tiles./我们用模具做出六块一样的瓷砖。;A plaster mould helps the bowl keep its shape./石膏模具能让碗保持形状。;Wait until the material is firm before removing it from the mould./等材料变结实后再脱模。
ceramics|noun|objects made from clay and hardened by heat|陶瓷制品|handmade ceramics/手工陶瓷;decorative ceramics/装饰陶瓷;a collection of ceramics/一批陶瓷藏品|The shop sells handmade ceramics from local studios./这家店出售本地工作室的手工陶瓷。;The wall tiles are decorative ceramics made in the 1960s./墙砖是二十世纪六十年代制作的装饰陶瓷。;The museum has a small collection of ceramics from the region./博物馆收藏了少量当地陶瓷。
pottery wheel|noun|a rotating tool for shaping clay into round objects|陶轮；拉坯机|use a pottery wheel/使用陶轮;centre clay on a pottery wheel/在陶轮上给泥团找中心;work at a pottery wheel/在陶轮前操作|This was my first time using a pottery wheel./这是我第一次用陶轮。;She centred the clay on the pottery wheel before shaping the bowl./给碗塑形前，她先把泥团在陶轮上找正中心。;He spent all morning working at the pottery wheel./他整个上午都在陶轮前操作。
glaze|verb|to coat pottery with a substance that hardens during firing|给陶器上釉|glaze a bowl/给碗上釉;glaze by hand/手工上釉;glaze the inside/给内壁上釉|She glazed the bowl a deep green./她给碗上了一层深绿色釉。;We glaze every cup by hand./每只杯子都由我们手工上釉。;He glazed the inside of the jug to make it watertight./他给壶的内壁上釉，让它不漏水。
collage|noun|an image made by fixing different pieces of material onto a surface|拼贴画|make a collage/制作拼贴画;a paper collage/纸质拼贴画;a collage of photographs/照片拼贴画|The students made a collage from torn maps./学生用撕开的地图做了一幅拼贴画。;Her paper collage uses different shades of orange./她的纸质拼贴画用了深浅不同的橙色。;A collage of old photographs hangs in the studio./工作室里挂着一幅由老照片拼成的画。
printmaking|noun|the process of making art by transferring an image onto paper or another surface|版画制作|learn printmaking/学习版画制作;a printmaking workshop/版画工坊;traditional printmaking techniques/传统版画技法|I signed up to learn printmaking on Saturdays./我报名参加了周六的版画课。;The printmaking workshop supplies the paper and ink./版画工坊提供纸和油墨。;She mixes traditional printmaking techniques with digital drawing./她把传统版画技法和数字绘画结合起来。
installation|noun|a work of art arranged in a particular space, often using several objects or materials|装置艺术作品|an interactive installation/互动装置;a site-specific installation/为特定场地创作的装置;walk through an installation/穿过装置作品|The interactive installation reacts when visitors clap./参观者一拍手，互动装置就会作出反应。;The artist designed a site-specific installation for the station./艺术家为这座车站量身创作了一件装置。;Visitors can walk through the installation and look up at the paper clouds./参观者可以穿过装置，仰头看纸做的云。
craftsmanship|noun|the skill and care shown in making something|工艺水平；做工|fine craftsmanship/精湛的工艺;show craftsmanship/体现工艺水平;attention to craftsmanship/重视做工|The wooden joints show fine craftsmanship./这些木接头体现了精湛的工艺。;Even the underside of the chair shows careful craftsmanship./就连椅子的底面也体现了细致的做工。;The studio is known for its attention to craftsmanship./这家工作室以讲究做工闻名。
    `],
    ["design", "From Brief to Prototype", "从需求到原型", "Explain design decisions and how an idea improves through testing.", `
brief|noun|a description of what a project needs to achieve|设计任务说明；需求简报|a design brief/设计任务书;write a brief/写任务说明;meet the brief/符合任务要求|The design brief calls for a lamp small enough for a shelf./设计任务书要求台灯小到能放在搁板上。;The client wrote a brief before meeting the team./客户与团队见面前写好了需求说明。;The second proposal met the brief and stayed within budget./第二套方案符合任务要求，也没超预算。
brainstorm|verb|to generate many ideas before choosing which to develop|集思广益；头脑风暴|brainstorm ideas/一起想点子;brainstorm solutions/集思广益找解决方案;brainstorm as a team/团队一起做头脑风暴|We brainstormed ideas for the poster before drawing anything./动笔之前，我们先一起想海报的点子。;They brainstormed solutions to the problem of glare./他们集思广益，想办法解决眩光问题。;Let's brainstorm as a team before we pick a direction./选定方向前，我们先一起想想办法。
concept|noun|the main idea behind a design or work of art|设计理念；创意构想|an initial concept/初步构想;develop a concept/发展一个构想;present a concept/展示设计理念|The initial concept was a light that folds flat./最初的构想是做一盏能折平的灯。;They developed a concept based on folded paper fans./他们以折纸扇为灵感发展出一套构想。;She presented the concept with a drawing and a model./她用草图和模型展示了设计理念。
layout|noun|the way text, images or objects are arranged in a given space|版式；布局|a magazine layout/杂志版式;adjust the layout/调整版式;a clear layout/清晰的布局|I moved the photo to the top of the magazine layout./我把照片移到了杂志版面的上方。;We adjusted the layout to leave more room for the heading./我们改了版式，给标题多留了些空间。;A clear layout makes the form easier to complete./清晰的布局使表格更容易填写。
typography|noun|the choice and arrangement of letters in printed or digital design|字体排印|use bold typography/使用醒目的字体设计;typography choices/字体排印选择;clear typography/清晰的字体排印|The poster uses bold typography to catch your eye./海报用了醒目的字体来吸引视线。;Their typography choices gave the website a calmer feel./他们选的字体排印让网站显得更沉静。;Clear typography makes the directions easier to read from a distance./清晰的字体排印让人从远处也容易看清指引。
prototype|noun|an early version made to test how a design works|原型|build a prototype/制作原型;test a prototype/测试原型;a working prototype/可运行的原型|We built a prototype from cardboard and tape./我们用纸板和胶带做了一个原型。;Users tested the prototype in their own kitchens./用户在自己的厨房测试了原型。;The first working prototype could be folded with one hand./第一个可用的原型可以单手折叠。
feedback|noun|comments that help someone understand how to improve their work|反馈意见|ask for feedback/征求反馈;give feedback/给出反馈;act on feedback/根据反馈采取行动|We asked for feedback from people who use the signs every day./我们向每天使用这些标识的人征求反馈。;The client gave feedback on the colours and the layout./客户就颜色和布局提出了意见。;We acted on the feedback and made the handle wider./我们根据反馈把手柄做得更宽。
refine|verb|to improve something by making small and careful changes|细化；改进|refine a design/改进设计;refine the details/打磨细节;refine an idea/完善想法|They refined the design after testing three handles./试过三种把手后，他们改进了设计。;The team spent another week refining the details./团队又花了一周打磨细节。;Talking it through helped us refine the idea./详细讨论让我们把想法完善了。
functional|adjective|designed to work well for a practical purpose|实用的；有实际功能的|a functional design/实用的设计;simple and functional/简单实用;functional features/实用功能|The wide handle is part of a functional design./宽把手是实用设计的一部分。;We wanted a shelf that was simple and functional./我们想要一个简单实用的架子。;The removable tray is one of its most useful functional features./可拆卸托盘是它最实用的功能之一。
minimalist|adjective|using very few elements and little decoration|极简主义的；极简的|a minimalist style/极简风格;minimalist interiors/极简风格的室内空间;a minimalist poster/极简风格的海报|The studio is furnished in a minimalist style./工作室布置得很简约。;Minimalist interiors can still feel warm and welcoming./极简风格的室内空间也能让人感觉温暖亲切。;The minimalist poster uses only two colours and one image./这张极简风格的海报只用了两种颜色和一张图片。
    `],
    ["gallery", "At the Exhibition", "画廊与展览", "Describe how art is chosen, presented, commissioned and experienced.", `
gallery|noun|a place where people can see or buy works of art|画廊；美术馆|an art gallery/美术馆;a local gallery/本地画廊;visit a gallery/参观画廊|A new art gallery opened in the old station./一家新美术馆在旧车站开馆了。;A local gallery sells her prints./一家本地画廊出售她的版画。;We visited a gallery on the last day of our trip./旅行的最后一天，我们参观了一家画廊。
exhibition|noun|an organised public presentation of works or objects|展览|hold an exhibition/举办展览;a solo exhibition/个人展览;a temporary exhibition/临时展览|The library is holding an exhibition of student work./图书馆正在举办学生作品展。;Her first solo exhibition opens in April./她的首次个展四月开幕。;There's a temporary exhibition of ceramic bowls upstairs./楼上有一场陶瓷碗的临时展览。
curator|noun|someone who looks after a collection or selects works for an exhibition|策展人；藏品管理人|a museum curator/博物馆策展人;the curator of an exhibition/展览策展人;work with a curator/和策展人合作|The museum curator showed us how the drawings are stored./博物馆策展人给我们看了这些画是怎么保存的。;The curator of the exhibition chose work from three decades./这场展览的策展人选取了横跨三十年的作品。;The artist worked with a curator to plan the lighting./艺术家与策展人合作规划照明。
collection|noun|a group of works or objects kept together|藏品；收藏系列|a permanent collection/永久馆藏;build a collection/建立一套收藏;part of a collection/藏品的一部分|Entry to the permanent collection is free./参观永久馆藏免费。;They built a collection of prints by local artists./他们逐渐收藏了一批本地艺术家的版画。;The vase is part of a collection that rarely travels./这只花瓶属于一批很少外借展出的藏品。
display|verb|to arrange and show something where people can see it|展示；陈列|display artwork/展示艺术作品;display in a glass case/在玻璃柜中陈列;display publicly/公开展示|The café displays artwork by local students./这家咖啡馆展示本地学生的艺术作品。;The museum displays the vase in a glass case./博物馆把花瓶陈列在玻璃柜里。;The designs are publicly displayed for one week./这些设计会公开展示一周。
commission|verb|to formally ask and pay someone to create a work|委托创作|commission a mural/委托创作壁画;commission an artist/委托艺术家创作;commission a piece/委托创作一件作品|The café commissioned a mural for its back wall./咖啡馆委托创作了一幅后墙壁画。;The city commissioned an artist to design the new signs./市政府委托一位艺术家设计新标识。;Her parents commissioned a piece for the new house./她的父母为新家委托创作了一件作品。
original|noun|the first or authentic work from which copies may be made|原作；真迹|see the original/看原作;the signed original/有签名的原作;compare with the original/与原作比较|I'd seen photos but had never seen the original./我看过照片，但从来没看过原作。;The signed original is kept in a secure room./有签名的原作保存在安保室内。;Compare the print with the original to see how the colours have changed./把印刷品和原作对比一下，就能看出颜色有何变化。
replica|noun|a copy made to look like a particular original object|复制品；仿制品|a life-size replica/等身复制品;make a replica/制作复制品;an exact replica/一模一样的复制品|A life-size replica stands in the entrance hall./入口大厅里立着一件等身复制品。;They made a replica so visitors could touch it./他们制作了一个复制品供参观者触摸。;It looks like an exact replica until you compare the bases./在比较底座之前，它看起来像是完全一样的复制品。
innovative|adjective|using a new and original idea or method|创新的；有创意的|an innovative approach/创新方法;an innovative design/创新设计;highly innovative/很有创新性|She took an innovative approach to displaying fragile work./她用一种创新的方法展出易碎作品。;The bicycle-powered artwork is an innovative design./这件用自行车驱动的艺术品很有创意。;The judges found the lighting system highly innovative./评委认为这套照明系统很有创新性。
inspire|verb|to give someone an idea or the desire to create something|启发；给……灵感|inspire a design/为设计提供灵感;be inspired by nature/从大自然获得灵感;inspire someone to create/激发某人去创作|The pattern on a shell inspired the chair design./贝壳上的纹路给这把椅子的设计带来了灵感。;The installation was inspired by shapes found in nature./这件装置的灵感来自自然界的形状。;The visit inspired him to create a series of prints./这次参观启发他创作了一系列版画。
    `],
  ];

  const assetRoot = "assets/images/art-design-creativity";
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function bilingualPairs(value) {
    return value.split(";").map(pair => {
      const separator = pair.indexOf("/");
      if (separator < 1 || separator === pair.length - 1) throw new Error("Invalid art-design-creativity translation");
      return [pair.slice(0, separator), pair.slice(separator + 1)];
    });
  }

  const sources = { studio: 0, viewing: 1, making: 2, design: 3, gallery: 4 };
  const vocabulary = [];
  const scenes = groups.map(([id, title, titleZh, description, source]) => {
    const rows = source.trim().split("\n").map(row => row.split("|"));
    const ids = rows.map(([display]) => "art-design-creativity-" + slug(display));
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
        scenes: [id], tags: ["art design and creativity", title, titleZh],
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
    ["think outside the box","to look for ideas beyond the usual approaches","打破常规思考","We had to think outside the box when the gallery ran out of space./画廊空间不够时，我们只好打破常规想办法。;Try thinking outside the box before you settle on another poster./在决定再做一张海报之前，试着跳出常规思路。;The team thought outside the box and turned old signs into shelves./团队想了个新办法，把旧标牌改造成架子。"],
    ["go back to the drawing board","to start planning again because the first idea failed","推倒重来；重新设计","The lamp kept tipping over, so we went back to the drawing board./台灯老是翻倒，于是我们重新设计。;If the client rejects both layouts, we'll have to go back to the drawing board./如果客户两套版式都不接受，我们就得从头再来。;Their first plan was too expensive and sent them back to the drawing board./他们的第一套方案太贵，只得重新规划。"],
    ["get the creative juices flowing","to help yourself or others begin having creative ideas","激发创意；打开思路","We drew with our non-dominant hands to get the creative juices flowing./为了打开思路，我们用不常用的那只手画画。;A walk often gets my creative juices flowing./散个步常能激发我的灵感。;The tutor used a five-minute collage exercise to get our creative juices flowing./老师用五分钟的拼贴练习激发我们的创意。"],
    ["a blank canvas","a situation or space where you can create freely without existing limits","可自由发挥的空间；全新的起点","The empty shop was a blank canvas for the exhibition team./这间空店给展览团队提供了自由发挥的空间。;The editor saw the new magazine as a blank canvas./编辑把这本新杂志视为一个可以自由发挥的新起点。;With no set theme, the workshop gave us a blank canvas./工坊没有规定主题，任由我们自由发挥。"],
  ].map(([phrase, meaning, meaningZh, text]) => {
    const examples = bilingualPairs(text);
    return { phrase, meaning, meaningZh, examples: examples.map(([en]) => en), examplesZh: examples.map(([, zh]) => zh) };
  });
  window.CEFR_ADDITIONAL_TOPIC_PACKS["art-design-creativity"] = { topic, vocabulary, scenes, idioms };
})();
