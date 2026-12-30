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
  function resolve(card, field, ui) {
    const side = field === "ex" ? "w" : field;
    const text = (field === "w" && card.readWord) ||
      (field === "m" && card.readMeaning) || card[field];
    const pref = settings(card.deck)[side];
    let fallback = "auto";
    try { fallback = JSON.parse(localStorage.getItem("kabo_word_cards_speech"))?.lang || "auto"; }
    catch (_) {}
    const choice = pref || fallback;
    const lang = Object.hasOwn(tags,choice) ? choice : detect(text,ui);
    return {text, lang, tag:tags[lang]};
  }
  return {key, settings, resolve};
})();
