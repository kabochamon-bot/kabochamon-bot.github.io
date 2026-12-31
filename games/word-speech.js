// The card fields keep their language even in reverse study mode.
const wordSpeech = (() => {
  const tags = {ja:"ja-JP", zh:"zh-CN", km:"km-KH", en:"en-US"};
  const key = deck => "kabo_word_voice_v1:" + (deck || "");
  function settings(deck) {
    try { return JSON.parse(localStorage.getItem(key(deck))) || {}; }
    catch (_) { return {}; }
  }
  function detect(text, ui) {
    if (/[\u1780-\u17ff]/u.test(text)) return "km";
    if (/[\u3040-\u30ff]/u.test(text)) return "ja";
    if (/\p{Script=Han}/u.test(text)) return ui === "ja" ? "ja" : "zh";
    return "en";
  }
  // Only the optional pronunciation is filtered. A vocabulary item may itself be a language.
  const languageNames = new Set([
    "日本語","にほんご","英語","えいご","中国語","簡体字中国語","クメール語","カンボジア語",
    "english","japanese","chinese","mandarin","simplified chinese","khmer","cambodian",
    "中文","汉语","简体中文","简体字中国语","英语","英文","日语","日文","高棉语","柬埔寨语",
    "ខ្មែរ","ភាសាខ្មែរ","ភាសាចិន","ភាសាជប៉ុន","ភាសាអង់គ្លេស","ចិន","ជប៉ុន","អង់គ្លេស"
  ]);
  function pronunciation(value) {
    if(typeof value!=="string")return "";
    const name=value.normalize("NFKC").trim().toLowerCase();
    return languageNames.has(name)?"":value.trim();
  }
  const labels={
    ja:["読み上げ言語","単語","意味","共通設定","自動","保存できませんでした","ことばのヒント"],
    en:["Reading language","Word","Meaning","Default","Auto","Could not save","Word hint"],
    km:["ភាសាសម្រាប់អាន","ពាក្យ","អត្ថន័យ","តាមការកំណត់រួម","ស្វ័យប្រវត្តិ","មិនអាចរក្សាទុកបានទេ","ពាក្យគន្លឹះ"],
    zh:["朗读语言","单词","释义","跟随全局设置","自动","无法保存","单词提示"]
  };
  function controls(panel, deck, ui, both=false, changed=()=>{}) {
    const [title,word,meaning,inherit,auto,error,hint]=labels[ui];
    const summary=document.createElement("summary");
    summary.textContent="🔊 "+title+(deck?" · "+deck:"");
    const status=document.createElement("small");status.setAttribute("role","status");
    panel.replaceChildren(summary);
    for(const side of both?["w","m","zh"]:["w"]){
      const label=document.createElement("label"),select=document.createElement("select");
      label.textContent=side==="w"?word:(side==="m"?meaning:hint);
      select.dataset.side=side;
      for(const [id,text] of Object.entries({"":inherit,auto,en:"English",ja:"日本語",km:"ខ្មែរ",zh:"中文"}))
        select.add(new Option(text,id));
      select.value=settings(deck)[side]||"";
      select.onchange=()=>{
        try{
          localStorage.setItem(key(deck),JSON.stringify({...settings(deck),[side]:select.value}));
          status.textContent="";changed();
        }catch(e){select.value=settings(deck)[side]||"";status.textContent=error}
      };
      label.append(select);panel.append(label);
    }
    panel.append(status);
  }
  function resolve(card, field, ui) {
    const side = field === "ex" ? "w" : field;
    const text = (field === "w" && pronunciation(card.readWord)) ||
      (field === "m" && pronunciation(card.readMeaning)) || card[field];
    const pref = settings(card.deck)[side];
    let fallback = "auto";
    try { fallback = JSON.parse(localStorage.getItem("kabo_word_cards_speech"))?.lang || "auto"; }
    catch (_) {}
    const choice = pref || (field === "zh" ? "auto" : fallback);
    const lang = Object.hasOwn(tags,choice) ? choice : detect(text, field === "zh" ? "zh" : ui);
    return {text, lang, tag:tags[lang]};
  }
  return {key, settings, resolve, controls};
})();
