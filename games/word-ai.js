// KABO AI Link. No provider SDK, account, persisted draft, or clipboard read.
window.kaboAI = (() => {
  "use strict";
  const providers = [
    {name:"ChatGPT",url:"https://chatgpt.com/",terms:"https://openai.com/policies/terms-of-use/",enabled:true},
    {name:"Gemini",url:"https://gemini.google.com/app",terms:"https://support.google.com/gemini/answer/13278668",enabled:true}
  ];
  // Japanese, US English, Khmer and Simplified Chinese. Last two pending teacher review.
  const labels = {
    title:["先生用・AIで教材を作る","For teachers · Create a lesson","សម្រាប់គ្រូ · បង្កើតមេរៀន","教师制作教材"],
    safety:[
      "外部AIは任意です。成人の先生が年齢・地域・登録・料金・データ利用条件を確認して操作してください。児童の顔・氏名・成績・連絡先などの個人情報や、送信する権利のない資料は渡さないでください。",
      "AI is optional. Adult teachers should check age, region, account, fee and data policies. Never share student faces, names, grades, contact details, other personal data or material you lack permission to share.",
      "AI ជាជម្រើស។ គ្រូពេញវ័យត្រូវពិនិត្យលក្ខខណ្ឌអាយុ តំបន់ គណនី ថ្លៃសេវា និងការប្រើទិន្នន័យ។ កុំផ្ញើរូបមុខ ឈ្មោះ ពិន្ទុ លេខទំនាក់ទំនង ព័ត៌មានផ្ទាល់ខ្លួន ឬឯកសារដែលគ្មានសិទ្ធិចែករំលែក។",
      "外部 AI 可选。请由成年教师操作，核对年龄、地区、账号、收费和数据使用条件。请勿上传学生面部照片、姓名、成绩、联系方式等个人信息或无权分享的资料。"],
    terms:["利用条件","Requirements","លក្ខខណ្ឌ","使用条件"],
    prepare:["1　教材を選ぶ","1　Choose a format","១　ជ្រើសទម្រង់","1　选择教材格式"],
    question:["質問文（英語）","Prompt in English","សំណួរជាភាសាអង់គ្លេស","英文提示词"],
    copy:["質問をコピー","Copy prompt","ចម្លងសំណួរ","复制提示词"],
    copied:["コピーしました。再コピーすると前の内容は消えます。","Copied. Copying again replaces your clipboard.","បានចម្លង។ ការចម្លងម្ដងទៀតនឹងជំនួសអត្ថបទចាស់។","已复制。再次复制会覆盖剪贴板。"],
    open:["2　外部AIを開く","2　Open an external AI","២　បើក AI ខាងក្រៅ","2　打开外部 AI"],
    send:["質問を貼り、写真やPDFはAI側で添付して送信します。このサイトからは送信しません。","Paste the prompt and attach your photo or PDF there. Only you send it.","បិទភ្ជាប់សំណួរ ហើយភ្ជាប់រូបថត ឬ PDF នៅក្នុង AI រួចផ្ញើដោយខ្លួនឯង។","请在 AI 页面粘贴提示词，附上照片或 PDF 并自行发送。本站不会代发。"],
    return:["回答のデータ部分を末尾の KABO-END 行までコピーし、元のタブへ戻ります。開けない場合は通常の学習に戻れます。単語帳が見当たらない場合は元のブラウザーに戻ってください。","Copy the data through KABO-END and return to this tab. If AI is unavailable, keep studying normally. If your book is missing, return to the original browser.","ចម្លងទិន្នន័យដល់បន្ទាត់ KABO-END រួចត្រឡប់មកផ្ទាំងដើម។ បើ AI មិនដំណើរការ អាចរៀនធម្មតា។ បើរកសៀវភៅមិនឃើញ សូមត្រឡប់ទៅកម្មវិធីរុករកដើម។","复制数据直到 KABO-END 行，回到原标签页。AI 不可用时可正常学习。找不到单词本时请回到原浏览器。"],
    check:["3　回答を確認して追加","3　Review and add","៣　ពិនិត្យរួចបន្ថែម","3　核对后添加"],
    paste:["回答を貼る（100行・64 KiBまで）","Paste answer (100 rows, 64 KiB max)","បិទភ្ជាប់ចម្លើយ (អតិបរមា ១០០ ជួរ 64 KiB)","粘贴回答（最多100行、64 KiB）"],
    review:["AIの回答を確認","Review AI answer","ពិនិត្យចម្លើយរបស់ AI","核对 AI 回答"],
    warning:["末尾や件数が合いません。再取得を推奨します。続ける場合はここを確認し、追加する行を選び直してください。","Ending or count mismatch. Request the answer again, or acknowledge here and select rows individually.","ចំនួន ឬបន្ទាត់ចុងក្រោយមិនត្រូវ។ សូមសុំចម្លើយម្ដងទៀត ឬធីកទីនេះ រួចជ្រើសជួរឡើងវិញ។","结尾或数量不符。建议重新获取，或勾选此处确认并逐行重新选择。"],
    undo:["今の追加を取り消す（再読込・編集前のみ）","Undo before reloading or editing","មិនធ្វើវិញ មុនពេលផ្ទុកឡើងវិញ ឬកែប្រែ","撤销本次添加（刷新或编辑前）"],
    exit:["通常の取り込みへ","Use regular import","នាំចូលតាមធម្មតា","使用普通导入"],
    limit:["分割してください。100行・64 KiBまでです。","Split into at most 100 rows and 64 KiB.","សូមបែងចែកជា ១០០ ជួរ និង 64 KiB ឬតិចជាងនេះ។","请拆分为每份最多100行、64 KiB。"],
    wrong:["質問文です。AIの回答を貼ってください。","That is the prompt. Paste the answer.","នេះជាសំណួរ។ សូមបិទភ្ជាប់ចម្លើយ។","这是提示词，请粘贴回答。"],
    format:["形式・区切り・必須欄を確認","Check format, separators and required fields","ពិនិត្យទម្រង់ សញ្ញាបំបែក និងចន្លោះចាំបាច់","请检查格式、分隔符及必填项"],
    duplicate:["完全一致・除外","Exact duplicate · skipped","ស្ទួនទាំងស្រុង · រំលង","完全重复，已跳过"],
    similar:["同じ単語・内容を確認","Same word · check details","ពាក្យដូចគ្នា · ពិនិត្យខ្លឹមសារ","同词，请核对内容"],
    candidates:["候補","Candidates","ជួរអាចបន្ថែម","候选"],
    omitted:["除外","Skipped","រំលង","排除"],
    add:["確認して追加","Confirm and add","បញ្ជាក់ហើយបន្ថែម","确认添加"],
    added:["保存しました","Saved","បានរក្សាទុក","已保存"],
    blocked:["保存を中止しました。他の単語カードのタブを閉じ、回答を控えてから再読込してください。安全に保存できないブラウザーではAI取り込みを使えません。","Not saved. Close other card tabs, keep a copy of your answer, then reload. AI import requires a browser with safe locking.","មិនបានរក្សាទុក។ បិទផ្ទាំងកាតផ្សេង ចម្លងចម្លើយ រួចផ្ទុកឡើងវិញ។ ត្រូវប្រើកម្មវិធីរុករកដែលមានការចាក់សោសុវត្ថិភាព។","未保存。请关闭其他单词卡标签页，复制回答后刷新。浏览器需支持安全锁定。"],
    manual:["質問を選択して手動でコピーしてください。","Select and copy the prompt manually.","សូមជ្រើសនិងចម្លងសំណួរដោយដៃ។","请手动选择并复制提示词。"],
    guide:["先生用「KABO AI Link」で形式を選び、質問をコピー。外部AIで資料を添付し、回答を元の画面に貼り、確認して追加します。","In KABO AI Link, choose a format, copy the prompt, attach the material in the AI service, then paste, review and add the answer here.","ក្នុង KABO AI Link ជ្រើសទម្រង់ ចម្លងសំណួរ ភ្ជាប់ឯកសារនៅក្នុង AI រួចបិទភ្ជាប់ ពិនិត្យ និងបន្ថែមចម្លើយនៅទីនេះ។","在 KABO AI Link 中选择格式并复制提示词，在外部 AI 中附上资料。回到此处粘贴、核对并添加回答。"]
  };
  const langs=["ja","en","km","zh"];
  const tr=k=>labels[k][langs.indexOf(LANG)];
  const types=[...$("aiTypes").querySelectorAll("button")];
  const formats=["word=meaning","word=meaning=example","word=meaning==hint","word=meaning=example=hint"];
  let mode=0, preview=null, undo=null, saving=false;
  const msg=text=>{$("aiMessage").textContent=text};
  function reset(){
    preview=null;
    $("aiPreview").hidden=true;
    $("aiRows").replaceChildren();
    msg("");
  }
  function promptText(){
    const language=$("meaningLang").value.trim()||["Japanese","English","Khmer","Simplified Chinese"][langs.indexOf(LANG)];
    const hint=$("hintWhat").value.trim()||"short learning hint";
    return [
      "KABO-PROMPT v1",
      "Extract up to 100 vocabulary entries from my photo or PDF. Keep the original words. Write the meanings in "+language+".",
      "Use exactly this format without a header: "+formats[mode]+".",
      mode>=2?"Replace hint with: "+hint+".":"",
      mode===2?"Keep the empty third field.":"",
      "Use one line per entry. No equals signs or newlines inside fields. Omit unclear entries instead of guessing.",
      "Return one plain text code block. Its last line must be KABO-END n (replace n with the number of entries).",
      "Do not repeat the prompt. Outside the block report uncertainties and identify any examples you created."
    ].filter(Boolean).join("\n");
  }
  function configure(){
    reset();
    types.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===mode)));
    $("aiPrompt").value=promptText();
    $("aiCopyStatus").textContent="";
  }
  function translate(){
    $("kabo-ai").querySelectorAll("[data-ai]").forEach(el=>el.textContent=tr(el.dataset.ai));
    document.querySelector('[data-nt="m7"]').textContent=tr("guide");
    $("aiTerms").replaceChildren();$("aiSites").replaceChildren();
    for(const provider of providers.filter(p=>p.enabled)){
      for(const terms of [false,true]){
        const a=document.createElement("a");
        a.target="_blank";a.rel="noopener noreferrer";
        a.href=terms?provider.terms:provider.url;
        a.textContent=provider.name+(terms?" · "+tr("terms"):"")+" ↗";
        $(terms?"aiTerms":"aiSites").append(a);
      }
    }
    books();configure();
  }
  function books(){
    const dest=$("aiDest");
    const prev=dest.value,keep=dest.dataset.book===currentDeck&&dest.options.length&&decks.includes(prev);
    dest.dataset.book=currentDeck;
    dest.replaceChildren(...decks.map(d=>new Option(deckName(d),d)));
    dest.value=keep?prev:currentDeck;
    if(!keep)reset();
  }
  const cardKey=c=>JSON.stringify([c.w,c.m,c.ex||"",c.zh||""]);
  function analyze(raw,dest){
    if(new Blob([raw]).size>65536)return {error:"limit"};
    if(/KABO-PROMPT/i.test(raw))return {error:"wrong"};
    const lines=raw.replace(/^\uFEFF/,"").split(/\r\n?|\n/).map(x=>x.trim()).filter(Boolean);
    if(/^\x60{3}(?:text|plaintext|txt)?$/i.test(lines[0])&&lines.at(-1)==="\x60\x60\x60"){
      lines.shift();lines.pop();
    }
    const end=lines.at(-1)?.match(/^KABO-END (\d+)$/);
    if(end)lines.pop();
    if(lines.length>100)return {error:"limit"};
    if(!lines.length)return {error:"format"};
    const existing=deckCards(dest);
    const seen=new Set(existing.map(cardKey)),words=new Set(existing.map(c=>c.w));
    let valid=0;
    const rows=lines.map(line=>{
      const fields=line.split("=").map(s=>s.trim());
      const [w,m,ex="",zh=""]=fields;
      const card={w,m,ex,zh};
      if(fields.length!==formats[mode].split("=").length || !w || !m ||
         ((mode===1||mode===3)!==Boolean(ex)) || (mode>=2&&!zh) ||
         /[<>|＝\u0000-\u001f\u200b\ufeff]|KABO-END|https?:\/\/|www\.|javascript:|\x60/i.test(line) ||
         /^(?:[#>*•-]|\d+[.)、]\s*|word\s*=\s*meaning|単語\s*=\s*意味)/i.test(line))
        return {line,reason:"format"};
      try{validCard(card)}catch{return {line,reason:"format"}}
      valid++;
      const id=cardKey(card);
      if(seen.has(id))return {line,reason:"duplicate"};
      seen.add(id);
      const reason=words.has(w)?"similar":null;
      words.add(w);
      return {line,reason,card};
    });
    const warning=!end||Number(end[1])!==valid||lines.some(s=>/KABO-END/i.test(s));
    return {rows,warning};
  }
  function snapshot(){
    return JSON.stringify([$("aiAnswer").value,mode,$("aiDest").value,version,deckVersion,currentDeck]);
  }
  function selection(){
    return preview.rows.filter(r=>r.box?.checked&&!r.box.disabled);
  }
  function count(){
    $("aiCommit").textContent=tr("add")+" · "+deckName(preview.dest)+" ("+selection().length+")";
    $("aiCommit").disabled=saving||!selection().length;
  }
  function review(){
    reset();
    if(!safeVersion()||!decks.includes($("aiDest").value))return msg(tr("blocked"));
    const dest=$("aiDest").value;
    const result=analyze($("aiAnswer").value,dest);
    if(result.error)return msg(tr(result.error));
    const {rows,warning}=result;
    preview={dest,rows,stamp:snapshot()};
    const n=rows.filter(r=>r.card).length;
    msg(deckName(dest)+" · "+tr("candidates")+" "+n+" · "+tr("omitted")+" "+(rows.length-n));
    $("aiWarning").hidden=!warning||!n;
    $("aiAccept").checked=false;
    $("aiAccept").onchange=()=>{
      for(const r of rows)if(r.box){r.box.checked=false;r.box.disabled=!$("aiAccept").checked}
      count();
    };
    for(const r of rows){
      const label=document.createElement("label");
      if(r.card){
        const box=document.createElement("input");
        box.type="checkbox";box.disabled=warning;box.checked=!warning&&!r.reason;
        box.onchange=count;r.box=box;label.append(box);
      }
      label.append(r.line);
      if(r.reason){
        const note=document.createElement("small");
        note.textContent=tr(r.reason);label.append(note);
      }
      $("aiRows").append(label);
    }
    count();$("aiPreview").hidden=false;
  }

  // Shared presence for each cards page. AI additions and undo require the
  // only open cards tab. Existing synchronous writes never wait on another tab.
  const lockName="kabo-word-cards-presence-v1";
  let release=null, presence;
  function enter(ready){
    if(!navigator.locks){ready?.();return}
    let started=false;
    presence=navigator.locks.request(lockName,{mode:"shared"},()=>{
      started=true;
      const hold=new Promise(resolve=>{release=resolve});
      ready?.();return hold;
    }).catch(()=>{changing=false;if(!started)ready?.()});
  }
  function leave(){release?.();release=null}
  async function exclusive(action){
    if(saving||!release||busy||!safeVersion()){msg(tr("blocked"));return}
    saving=true;leave();
    $("aiCommit").disabled=$("aiUndo").disabled=true;
    try{
      await presence;
      await navigator.locks.request(lockName,{ifAvailable:true},lock=>{
        if(!lock||busy||!safeVersion()){msg(tr("blocked"));return}
        try{action()}catch{msg(nt("bad"))}
      });
    }catch{msg(tr("blocked"))}
    finally{
      saving=false;
      $("aiUndo").disabled=false;
      if(preview)count();
      enter();
    }
  }
  // Older books omit deck or learned. Match the defaults used by loadCards/loadDecks.
  function storedCardsMatch(){
    const saved=JSON.parse(version);
    for(const c of saved){
      if(typeof c.learned!=="boolean")c.learned=false;
      if(c.deck==null)c.deck=decks[0]||"";
    }
    return JSON.stringify(saved)===JSON.stringify(cards);
  }
  function add(){
    if(!preview||preview.stamp!==snapshot()||!decks.includes(preview.dest)||
       !storedCardsMatch()||JSON.stringify(decks)!==deckVersion){
      reset();msg(tr("blocked"));return;
    }
    const dest=preview.dest;
    const selected=selection();
    if(!selected.length)return;
    const batch=selected.map(r=>({...validCard(r.card),id:newCardId(),deck:dest,learned:false}));
    commitBook(cards.concat(batch),decks,dest);
    undo={ids:new Set(batch.map(c=>c.id)),version,deckVersion};
    reset();afterBook();
    $("aiUndo").hidden=false;
    msg(tr("added")+" · "+deckName(dest)+" ("+batch.length+")");
  }
  function undoAdd(){
    if(!undo||version!==undo.version||deckVersion!==undo.deckVersion||
       JSON.stringify(cards)!==version){msg(tr("blocked"));return}
    commitBook(cards.filter(c=>!undo.ids.has(c.id)),decks,currentDeck);
    undo=null;$("aiUndo").hidden=true;
    reset();afterBook();msg(nt("undone"));
  }
  function openPanel(){
    if(location.hash!=="#kabo-ai")return;
    $("kabo-ai").open=true;
    requestAnimationFrame(()=>$("kabo-ai").scrollIntoView({block:"start"}));
  }
  function init(){
    const panel=$("kabo-ai");
    panel.hidden=false;
    panel.ontoggle=()=>{if(panel.open)books()};
    types.forEach((b,i)=>b.onclick=()=>{mode=i;configure()});
    $("meaningLang").oninput=$("hintWhat").oninput=configure;
    $("aiCopy").onclick=async()=>{
      const prompt=$("aiPrompt");
      try{await navigator.clipboard.writeText(prompt.value);$("aiCopyStatus").textContent=tr("copied")}
      catch{prompt.focus();prompt.select();$("aiCopyStatus").textContent=tr("manual")}
    };
    $("aiAnswer").oninput=$("aiDest").onchange=reset;
    $("aiReview").onclick=review;
    $("aiCommit").onclick=()=>exclusive(add);
    $("aiUndo").onclick=()=>exclusive(undoAdd);
    $("aiExit").onclick=()=>{panel.open=false};
    window.addEventListener("hashchange",openPanel);
    openPanel();
  }
  function start(boot){
    window.addEventListener("pagehide",leave);
    window.addEventListener("pageshow",e=>{if(e.persisted&&!release)enter()});
    enter(()=>{boot();init()});
  }
  function imageEdited(id){if(undo?.ids.has(id)){undo=null;$("aiUndo").hidden=true}}
  return {start,translate,books,imageEdited};
})();
