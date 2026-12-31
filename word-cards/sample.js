"use strict";
(() => {
  const lang = document.documentElement.lang;
  const column = ["en","ja","km","zh-CN"].indexOf(lang);
  // English prompts with Japanese, Khmer and Chinese translations.
  const sets = [
    ["apple|りんご|ផ្លែប៉ោម|苹果","banana|バナナ|ចេក|香蕉","grape|ぶどう|ទំពាំងបាយជូរ|葡萄","orange|オレンジ|ក្រូច|橙子","mango|マンゴー|ស្វាយ|芒果","lemon|レモン|ក្រូចឆ្មា|柠檬","pear|なし|សារី|梨","pineapple|パイナップル|ម្នាស់|菠萝"],
    ["red|赤|ក្រហម|红色","blue|青|ខៀវ|蓝色","yellow|黄|លឿង|黄色","green|緑|បៃតង|绿色","white|白|ស|白色","black|黒|ខ្មៅ|黑色","pink|ピンク|ផ្កាឈូក|粉色","purple|紫|ស្វាយ|紫色"],
    ["cat|ねこ|ឆ្មា|猫","dog|いぬ|ឆ្កែ|狗","bird|とり|បក្សី|鸟","fish|さかな|ត្រី|鱼","elephant|ぞう|ដំរី|大象","rabbit|うさぎ|ទន្សាយ|兔子","horse|うま|សេះ|马","monkey|さる|ស្វា|猴子"],
    ["Hello|こんにちは|សួស្តី|你好","Good morning|おはよう|អរុណសួស្តី|早上好","Good night|おやすみ|រាត្រីសួស្តី|晚安","Thank you|ありがとう|អរគុណ|谢谢","Goodbye|さようなら|លាហើយ|再见","Sorry|ごめんなさい|សុំទោស|对不起","See you|またね|ជួបគ្នាពេលក្រោយ|回头见","Welcome|ようこそ|សូមស្វាគមន៍|欢迎"]
  ];
  const definitions = {
    apple:"a round fruit, often red or green", banana:"a long yellow fruit", grape:"a small round fruit that grows in bunches",
    orange:"a round orange fruit", mango:"a sweet tropical fruit", lemon:"a sour yellow fruit", pear:"a sweet fruit, narrow at the top",
    pineapple:"a large tropical fruit with spiky skin", red:"the color of a ripe tomato", blue:"the color of a clear sky",
    yellow:"the color of a lemon", green:"the color of leaves", white:"the color of snow", black:"the darkest color",
    pink:"a pale red color", purple:"a color made from red and blue", cat:"a small animal that says meow",
    dog:"an animal that says woof", bird:"an animal with wings and feathers", fish:"an animal that lives in water",
    elephant:"a very large animal with a long trunk", rabbit:"a small animal with long ears", horse:"a large animal people can ride",
    monkey:"an animal that climbs trees", "Hello":"a greeting when you meet someone", "Good morning":"a greeting in the morning",
    "Good night":"words you say before sleep", "Thank you":"words you say when someone helps you",
    "Goodbye":"words you say when you leave", "Sorry":"words you say when you made a mistake",
    "See you":"words you say when you hope to meet again", "Welcome":"words you say to greet a guest"
  };
  const $ = id => document.getElementById(id);
  const topics = [...document.querySelectorAll("[data-topic]")];
  const status = document.querySelector("#sample [role=status]");
  let topic = 0, index = 0;
  function pair(row) {
    const words = row.split("|");
    return {w:words[0], m:column === 0 ? (definitions[words[0]] || words[0]) : words[column]};
  }
  function show(){
    const {w,m} = pair(sets[topic][index]);
    $("word").textContent = (index+1)+"/8 · "+w;
    $("word").lang = "en";
    $("meaning").textContent = m;
    $("meaning").lang = lang;
    $("meaning").hidden = true;
    $("flip").setAttribute("aria-expanded","false");
    status.textContent = "";
  }
  topics.forEach((button,i) => button.onclick = () => {
    topic = i;
    index = 0;
    topics.forEach(b => b.setAttribute("aria-pressed",String(b===button)));
    show();
  });
  $("flip").onclick = () => {
    $("meaning").hidden = !$("meaning").hidden;
    $("flip").setAttribute("aria-expanded",String(!$("meaning").hidden));
  };
  $("next").onclick = () => { index = (index+1)%sets[topic].length; show(); };
  function save(topic) {
    const name = "🃏 "+topics[topic].textContent+" · "+lang;
    const keys = ["kabo_word_cards","kabo_word_decks","kabo_word_curdeck"];
    const old = [];
    let written = 0;
    try {
      keys.forEach(k => old.push(localStorage.getItem(k)));
      const cards = JSON.parse(old[0] ?? "[]");
      const decks = JSON.parse(old[1] ?? '[""]');
      if (!Array.isArray(cards) || !Array.isArray(decks)) throw Error();
      const prefix = "sample-"+lang+"-"+topic+"-";
      if (decks.includes(name) || cards.some(c => c.deck===name || String(c.id).startsWith(prefix))) {
        status.textContent = ["Already present. Nothing changed.","登録済みです。変更はありません。","មានរួចហើយ។ មិនបានផ្លាស់ប្តូរទេ។","已存在，未更改。"][column];
        return;
      }
      if (!decks.length) decks.push("");
      sets[topic].forEach((row,i) => cards.push({...pair(row),deck:name,id:prefix+Date.now()+"-"+i,learned:false}));
      decks.push(name);
      const values = [JSON.stringify(cards),JSON.stringify(decks),name];
      for (const key of keys) {
        localStorage.setItem(key,values[written]);
        written++;
      }
      status.textContent = ["Saved","保存しました","បានរក្សាទុក","已保存"][column]+" · "+name;
    } catch {
      while (written) {
        const i = --written;
        if (old[i]===null) localStorage.removeItem(keys[i]);
        else localStorage.setItem(keys[i],old[i]);
      }
      status.textContent = ["Could not save.","保存できませんでした。","មិនអាចរក្សាទុកបានទេ។","无法保存。"][column];
    }
  }
  $("save").onclick = async () => {
    const selected = topic;
    const button = $("save");
    button.disabled = true;
    try {
      // Use the same lock as the cards page to avoid competing writes.
      if (!navigator.locks) return save(selected);
      await navigator.locks.request("kabo-word-cards-presence-v1", {ifAvailable:true}, lock => {
        if (!lock) throw Error();
        if (topic === selected) save(selected);
      });
    } catch {
      status.textContent = ["Close other word card tabs and try again.","ほかの単語カードのタブを閉じてから、もう一度お試しください。","សូមបិទផ្ទាំងកាតពាក្យផ្សេងទៀត រួចព្យាយាមម្តងទៀត។","请关闭其他单词卡标签页后重试。"][column];
    } finally {
      button.disabled = false;
    }
  };
  show();
  $("sample").hidden = false;
})();
