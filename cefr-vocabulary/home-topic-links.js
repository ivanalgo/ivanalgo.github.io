(() => {
  const topics = (window.CEFR_TOPICS || []).filter(topic => topic.level === "B2");
  const list = document.getElementById("cefr-topic-links");
  if (!list || topics.length === 0) return;

  const links = topics.map(topic => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const english = document.createElement("small");
    link.href = "./cefr-vocabulary/#" + encodeURIComponent(topic.id);
    link.textContent = topic.titleZh;
    english.textContent = topic.title;
    english.lang = "en";
    link.append(english);
    item.append(link);
    return item;
  });

  list.replaceChildren(...links);
})();
