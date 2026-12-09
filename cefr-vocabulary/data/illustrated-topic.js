/* Register a bilingual topic with one overview and ten individually illustrated entries per scene. */
(function () {
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  window.CEFR_REGISTER_ILLUSTRATED_TOPIC = function (id, groups, idioms) {
    const topic = window.CEFR_TOPICS.find(item => item.id === id);
    const assetRoot = "assets/images/" + id;
    const vocabulary = [];
    const scenes = groups.map(group => {
      const ids = group.entries.map(([word]) => id + "-" + slug(word));
      const visualCards = group.entries.map((entry, index) => {
        const [display, partOfSpeech, definition, definitionZh, c1, zc1, c2, zc2, c3, zc3, e1, ze1, e2, ze2, e3, ze3] = entry;
        const wordId = ids[index];
        vocabulary.push({
          id: wordId, display, partOfSpeech, ipa: "",
          sense: { definition, definitionZh, cefr: topic.level, cefrEvidence: { status: "inferred", reference: topic.taxonomyReferences[0] } },
          collocations: [c1, c2, c3], collocationsZh: [zc1, zc2, zc3],
          examples: [e1, e2, e3], examplesZh: [ze1, ze2, ze3],
          relatedWords: [ids[(index + 1) % ids.length], ids[(index + 2) % ids.length]],
          topic: { category: topic.category, subtopic: group.title },
          scenes: [group.id], tags: [topic.title, group.title, group.titleZh],
        });
        return { id: wordId, image: assetRoot + "/" + group.id + "-cards/" + slug(display) + ".webp", alt: display + " · " + definitionZh };
      });
      return {
        id: group.id, title: group.title, titleZh: group.titleZh, subtopic: group.title, description: group.description,
        image: assetRoot + "/" + group.id + ".webp", accent: topic.accent, accent2: topic.accent2,
        labels: ids.map((wordId, i) => ({ id: wordId, x: 10 + (i % 5) * 20, y: i < 5 ? 25 : 75 })),
        visualCards,
      };
    });
    window.CEFR_ADDITIONAL_TOPIC_PACKS[id] = { topic, vocabulary, scenes, idioms };
  };
})();
