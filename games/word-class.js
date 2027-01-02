// Classroom controls. Khmer and Simplified Chinese are drafts for teacher review.
const messages = {
 workshop:["🖼 画像をまとめて割り当てる","🖼 Assign pictures","🖼 ផ្គូផ្គងរូបភាព","🖼 批量分配图片"],
 assignHelp:["画像を選び、単語をタップ。ドラッグでも置けます。未割当の画像は再読込で消えます。","Tap a photo, then a word, or drag it. Unused photos clear on reload.","ចុចរូប រួចចុចពាក្យ ឬអូស។ រូបមិនទាន់ប្រើនឹងបាត់ពេលផ្ទុកឡើងវិញ។","先点图片再点单词，也可拖动。刷新会清空未分配的图片。"],
 choosePhotos:["画像を選ぶ（最大40枚ずつ）","Choose up to 40 photos","ជ្រើសរូបរហូតដល់ 40","选择图片（每次最多40张）"],
 readyPhoto:["割当済み","Assigned","បានដាក់","已分配"],
 waitingPhoto:["未割当","Not assigned","មិនទាន់ដាក់","未分配"],
 lesson:["📦 画像付き教材","📦 Picture lessons","📦 មេរៀនមានរូប","📦 图片教材"],
 lessonNote:["選択中の1冊の単語・意味・例文・ヒント・画像を保存。学習記録は含みません。個人情報や顔写真は入れないでね。保存したファイルはLINE・Telegramに添付できます。","Save this book’s words, meanings, examples, hints and images without progress. Leave out faces and private details. Attach the file in LINE or Telegram.","រក្សាទុកពាក្យ អត្ថន័យ ឧទាហរណ៍ ពាក្យគន្លឹះ និងរូប ដោយគ្មានកំណត់ត្រារៀន។ កុំដាក់មុខ ឬព័ត៌មានផ្ទាល់ខ្លួន។ ផ្ញើតាម LINE ឬ Telegram។","保存当前词本的单词、释义、例句、提示和图片，不含进度。请勿放入人脸或个人信息。可用 LINE 或 Telegram 发送文件。"],
 sendLesson:["教材を保存","Save lesson","រក្សាទុកមេរៀន","保存教材"],
 sendFile:["ファイルを共有","Share file","ចែករំលែកឯកសារ","分享文件"],
 receive:["教材を新しい単語帳に取り込む","Import into a new book","បញ្ចូលក្នុងសៀវភៅថ្មី","导入新词本"],
 personal:["🔒 自分用の控え","🔒 Personal copies","🔒 ច្បាប់ចម្លងផ្ទាល់ខ្លួន","🔒 个人副本"],
 privateTip:["選択中の1冊の画像・学習履歴・スター・弱点・テスト日を含みます。配布しないでね。復元先は新しい単語帳です。","Includes this book’s images, history, stars, weak words and test date. Keep private. Restore as a new book.","រួមមានរូប ប្រវត្តិ ផ្កាយ ពាក្យខ្សោយ និងថ្ងៃប្រឡង។ កុំចែករំលែក។ ស្ដារជាសៀវភៅថ្មី។","含本册图片、学习记录、星标、易错词和考试日期。请勿分享。恢复为新词本。"],
 savePersonal:["この1冊をバックアップ","Back up this book","ចម្លងសៀវភៅនេះ","备份本册"],
 restore:["控えを復元","Restore a copy","ស្ដារច្បាប់ចម្លង","恢复副本"],
 bad:["読み込めません。形式・サイズ・空き容量を確認してください。","Check format, size and free space.","ពិនិត្យទម្រង់ ទំហំ និងកន្លែងទំនេរ។","请检查格式、大小和剩余空间。"],
 stale:["保存を停止しました。別タブの変更またはデータ異常を確認し、再読込してください。","Saving paused. Check data and other tabs, then reload.","ផ្អាកការរក្សាទុក។ ពិនិត្យទិន្នន័យនិងផ្ទាំងផ្សេង រួចផ្ទុកឡើងវិញ។","暂停保存。请检查数据和其他标签页后刷新。"],
 mergeTo:["合わせる先","Merge into","បញ្ចូលទៅ","合并到"],
 mergeNow:["今の単語帳を合わせる","Merge this book","បញ្ចូលសៀវភៅនេះ","合并本册"],
 mergeCheck:["カードをすべて移動し、元の単語帳を閉じます。移動先の設定を使います。","Move every card and remove the original book. Keep destination settings.","ផ្ទេរកាតទាំងអស់ ហើយលុបសៀវភៅដើម។ ប្រើការកំណត់គោលដៅ។","移动所有卡片并移除原词本。使用目标词本设置。"],
 qrWarning:["QRは選択中の1冊の単語・意味・例文・ヒント用。画像は教材ファイルで送ってね。個人情報は入れないでください。複数枚は同じブラウザーで全て読み取ります。","QR shares this book’s words, meanings, examples and hints. Use a lesson file for images. Omit personal details. Scan all parts in the same browser.","QR មានពាក្យ អត្ថន័យ ឧទាហរណ៍ និងពាក្យគន្លឹះ។ ផ្ញើរូបតាមឯកសារ។ កុំដាក់ព័ត៌មានផ្ទាល់ខ្លួន។ ស្កេនគ្រប់ផ្នែកក្នុងកម្មវិធីតែមួយ។","二维码包含当前词本的单词、释义、例句和提示。图片请用教材文件。请勿加入个人信息。用同一浏览器扫描全部分片。"],
 qrBatch:["全QRを保存","Save all QR codes","រក្សាទុក QR ទាំងអស់","保存全部二维码"],
 qrSend:["全QRを共有","Share all QR codes","ចែករំលែក QR ទាំងអស់","分享全部二维码"],
 doneBook:["取り込み済み","Imported","បានបញ្ចូល","已导入"],
 missing:["残りの番号","Still needed","លេខនៅសល់","待扫描编号"],
 reviewSteps:["復習の目安は1・3・7・14・30・60・90日後。正解が続くと間隔が延び、覚えた語を間違えると翌日に復習します。準備率はこの単語帳で覚えた割合です。","Review after about 1, 3, 7, 14, 30, 60 and 90 days. Correct answers extend intervals. Miss a learned word and review tomorrow. Readiness is the learned share of this book.","រំលឹកក្រោយប្រហែល 1, 3, 7, 14, 30, 60 និង 90 ថ្ងៃ។ ឆ្លើយត្រូវពន្យារពេល។ ពាក្យចេះហើយតែខុស រំលឹកថ្ងៃស្អែក។ ភាពត្រៀមគឺភាគរយពាក្យចេះ។","约在1、3、7、14、30、60、90天后复习。连续答对会延长间隔，已掌握的词答错后次日复习。准备率是本册已掌握比例。"],
 large:["教材を分けてください。QRは最大128枚、ファイルは24 MiBまで。","Split the book. Limit 128 QR codes or 24 MiB per file.","បំបែកសៀវភៅ។ អតិបរមា 128 QR ឬ 24 MiB។","请拆分词本。最多128个二维码或每个文件24 MiB。"],
 csvLabel:["CSV・テキスト","CSV or text","CSV ឬអត្ថបទ","CSV或文本"],
};
for(const [key,row] of Object.entries(messages)){
 NEWSTR[key]=Object.fromEntries(["ja","en","km","zh"].map((l,i)=>[l,row[i]]));
}
STR.srs_help=NEWSTR.reviewSteps;
STR.qr_save=NEWSTR.qrBatch;
STR.qr_share=NEWSTR.qrSend;
let blockedStore=false, version, deckVersion, qrFiles=[], lessonFile=null;
const MB=1024*1024, weakKey="kabo_play_weak";
function statusText(text){
 const box=$("receiveStatus");box.hidden=false;box.textContent=text;
}
function rememberVersion(){version=localStorage.getItem(CARDS_KEY);deckVersion=localStorage.getItem(DECKS_KEY)}
function safeVersion(){
 if(!blockedStore && (version===undefined||version===localStorage.getItem(CARDS_KEY)&&deckVersion===localStorage.getItem(DECKS_KEY)))return true;
 statusText(nt("stale"));return false;
}
// Roll back a failed multi-key update. Commit the cards last.
function commitBook(next,books,name,extra=[]){
 if(!safeVersion())throw Error("stale");
 const changes=[...extra,[DECKS_KEY,JSON.stringify(books)],[CURDECK_KEY,name],[CARDS_KEY,JSON.stringify(next)]];
 const before=changes.map(([k])=>[k,localStorage.getItem(k)]);
 let i=0;
 try{for(const [k,v] of changes){localStorage.setItem(k,v);i++}}
 catch(e){
   while(i){const [k,v]=before[--i];if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}
   throw e;
 }
 cards=next;decks=books;currentDeck=name;rememberVersion();
}
function afterBook(){
 clearQR();renderList();refreshImportDest(true);buildDeck(true);
}
function lessonFields(c){
 const out={w:c.w,m:c.m};
 if(c.ex)out.ex=c.ex;
 if(c.zh)out.zh=c.zh;
 return out;
}
function check(ok){if(!ok)throw Error("invalid")}
function validCard(c){
 check(c&&typeof c.w==="string"&&c.w.trim()&&typeof c.m==="string"&&c.m.trim());
 for(const k of ["w","m","ex","zh"])check(c[k]===undefined||typeof c[k]==="string"&&c[k].length<=16000);
 return lessonFields(c);
}
function uniqueBook(base){
 let name=base,i=1;
 while(decks.includes(name)||name==="__new__")name=base+" ("+(++i)+")";
 return name;
}
function download(file){
 const a=document.createElement("a");a.download=file.name;a.href=URL.createObjectURL(file);
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
async function sendFiles(files){
 try{
   if(navigator.canShare?.({files})){await navigator.share({files});return}
 }catch(e){if(e.name==="AbortError")return}
 download(files.length===1?files[0]:archive(files));
}
async function digest(text){
 const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
 return b64urlEncode(new Uint8Array(hash));
}
async function unpack(encoded){
 check(encoded.length<=160000);
 const reader=new Blob([b64urlDecode(encoded)]).stream().pipeThrough(new DecompressionStream("deflate")).getReader();
 let chunks=[],size=0;
 while(true){
   const {done,value}=await reader.read();if(done)break;
   size+=value.length;
   if(size>2*MB){await reader.cancel();throw Error("size")}
   chunks.push(value);
 }
 return new Blob(chunks).text();
}
// ZIP STORE: PNG is already compressed. File names are ASCII and numbered.
function archive(files){
 const filesArea=[],directory=[];
 let offset=0,dirSize=0;
 const header=(n,signature)=>{
   const view=new DataView(new ArrayBuffer(n));
   view.setUint32(0,signature,true);
   return view;
 };
 files.forEach(file=>{
   const bytes=file.png,name=new TextEncoder().encode(file.name);
   let crc=-1;
   for(const x of bytes){
     crc^=x;
     for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
   }
   const local=header(30,0x04034b50),entry=header(46,0x02014b50);
   local.setUint16(4,20,true);local.setUint16(12,33,true);
   local.setUint32(14,~crc,true);local.setUint32(18,bytes.length,true);
   local.setUint32(22,bytes.length,true);local.setUint16(26,name.length,true);
   entry.setUint16(4,20,true);
   new Uint8Array(entry.buffer).set(new Uint8Array(local.buffer,4),6);
   entry.setUint32(42,offset,true);
   filesArea.push(local,name,bytes);directory.push(entry,name);
   offset+=30+name.length+bytes.length;dirSize+=46+name.length;
 });
 const end=header(22,0x06054b50);
 end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
 end.setUint32(12,dirSize,true);end.setUint32(16,offset,true);
 return new File([...filesArea,...directory,end],"lesson-QR.zip",{type:"application/zip"});
}
function saveQR(){if(qrFiles.length)download(qrFiles.length===1?qrFiles[0]:archive(qrFiles))}
function shareQR(){if(qrFiles.length)return sendFiles(qrFiles)}
async function makeQR(){
 clearQR();
 const dc=deckCards(currentDeck);
 if(!dc.length){$("qrMsg").textContent=t("export_empty");return}
 const snap={name:currentDeck,count:dc.length,text:qrText(dc)};
 if(!confirmQR(snap))return;
 $("qrBtn").disabled=true;
 try{
   dc.forEach(validCard);
   const root=location.origin+location.pathname+"?lang="+LANG;
   const limit=950-root.length-85;
   check(limit>100);
   if(new Blob([snap.text]).size>2*MB||dc.length>3000)throw RangeError();
   const encoded=await packToParam(snap.text);
   const count=Math.ceil(encoded.length/limit);
   if(count>128)throw RangeError();
   const id=await digest(encoded);
   const list=[],links=[],box=document.createDocumentFragment();
   for(let i=0;i<count;i++){
     const piece=encoded.slice(i*limit,(i+1)*limit);
     const part=(i+1)+"."+count+"."+piece;
     const url=root+"#kc2="+id+"."+(await digest(part)).slice(0,12)+"."+part;
     const qr=qrcode(0,"M");qr.addData(url);qr.make();
     const size=qr.getModuleCount(),scale=6;
     const canvas=document.createElement("canvas");canvas.width=canvas.height=(size+8)*scale;
     const ctx=canvas.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height);
     ctx.fillStyle="black";
     for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
     const blob=await new Promise(r=>canvas.toBlob(r));
     const file=new File([blob],"QR-"+id.slice(0,7)+"-"+String(i+1).padStart(3,"0")+"-of-"+count+".png",{type:"image/png"});
     file.png=new Uint8Array(await blob.arrayBuffer());
     const img=document.createElement("img");img.loading="lazy";img.alt="QR "+(i+1)+"/"+count;
     img.src=URL.createObjectURL(file);
     const link=document.createElement("a");link.href=img.src;link.download=file.name;link.textContent="⬇ "+img.alt;
     box.append(img,link);list.push(file);links.push(url);
     $("qrMsg").textContent=img.alt;
   }
   if(!qrStillCurrent(snap)){box.querySelectorAll("img").forEach(img=>URL.revokeObjectURL(img.src));return}
   qrSnapshot=snap;qrFiles=list;window.qrLinks=links;$("qrBox").append(box);
   for(const k of ["qrSaveBtn","qrShareBtn","qrLinkBtn","qrLinkShareBtn"])$(k).classList.remove("hidden");
   $("qrMsg").textContent=t("qr_done",{n:dc.length})+" · "+count+" QR";
 }catch(e){$("qrMsg").textContent=nt(e instanceof RangeError?"large":"bad")}
 finally{$("qrBtn").disabled=false}
}
async function readQR(){
 const legacy=new URLSearchParams(location.search).get("pack");
 const hash=location.hash.slice(1);
 if(!legacy&&!hash.startsWith("kc2="))return;
 const marker="kc2.done.";
 let data,id,keys=[],progress="";
 if(legacy){
   id=await digest(legacy);
   data=legacy;
 }else{
   const match=/^kc2=([\w-]{43})\.([\w-]{12})\.(\d{1,3})\.(\d{1,3})\.([\w-]{1,950})$/.exec(hash);
   check(match);
   const [,code,tag,a,b,piece]=match;
   id=code;const n=Number(b);
   check(+a>=1&&+a<=n&&n<=128&&tag===(await digest(a+"."+b+"."+piece)).slice(0,12));
   if(!localStorage.getItem(marker+id)){
     const prefix="kc2.part."+id+"."+n+".";
     keys=Array.from({length:n},(_,i)=>prefix+(i+1));
     localStorage.setItem(prefix+(+a),piece);
     const parts=keys.map(k=>localStorage.getItem(k));
     const missing=keys.flatMap((_,i)=>parts[i]?[]:[i+1]);
     progress="QR "+(n-missing.length)+"/"+n+" · ";
     if(missing.length){statusText(progress+nt("missing")+" "+missing.join(", "));return}
     data=parts.join("");check(await digest(data)===id);
   }
 }
 const existing=localStorage.getItem(marker+id);
 if(existing&&decks.includes(existing)){
   if(safeVersion()){localStorage.setItem(CURDECK_KEY,existing);currentDeck=existing;rememberVersion();afterBook()}
   statusText(nt("doneBook")+" · "+existing+" · "+deckCards(existing).length);return
 }
 if(existing){localStorage.removeItem(marker+id);return readQR()}
 const raw=await unpack(data);
 let items=legacy?parseRows(raw):JSON.parse(raw);
 let voiceMeta=null;
 if(Array.isArray(items)&&items[0]&&items[0].__voice){voiceMeta=items[0].__voice;items=items.slice(1)}
 check(Array.isArray(items)&&items.length>0&&items.length<=3000);
 const name=uniqueBook("QR "+id.slice(0,7));
 const batch=items.map(c=>({...validCard(c),id:newCardId(),deck:name,learned:false}));
 check(safeVersion());
 if(!confirm(progress+name+" · "+batch.length+"\n"+nt("receive")+"?"))return;
 const extras=[[marker+id,name]];
 if(voiceMeta&&window.wordSpeech){const vv={};for(const k of ["w","m","zh"])if(typeof voiceMeta[k]==="string"&&voiceMeta[k])vv[k]=voiceMeta[k];if(Object.keys(vv).length)extras.push([wordSpeech.key(name),JSON.stringify(vv)])}
 commitBook(cards.concat(batch),decks.concat(name),name,extras);
 keys.forEach(k=>localStorage.removeItem(k));
 afterBook();statusText(progress+nt("doneBook")+" · "+name);
}
async function loadPackFromURL(){
 if(!location.hash.startsWith("#kc2=")&&!new URLSearchParams(location.search).has("pack"))return;
 try{
   if(navigator.locks)await navigator.locks.request("kabo-class-qr",readQR);
   else await readQR();
   history.replaceState(null,"",location.pathname+"?lang="+LANG);
 }catch(e){statusText(nt(!safeVersion()?"stale":"bad"))}
}
// CSV state machine retains quoted delimiters, newlines and escaped quotes.
function parseRows(raw){
 raw=raw.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").trim();
 const first=raw.split("\n")[0];
 const sep=first.includes("\t")?"\t":first.includes("=")&&!first.startsWith('"')?"=":first.includes(",")?",":first.includes(";")?";":null;
 const rows=[];
 if(!sep||sep==="="){
   if(sep)raw=raw.replace(/\s+(?=[A-Za-z][A-Za-z'-]*=)/g,"\n");
   for(const line of raw.split("\n")){
     if(!line.trim())continue;
     const parts=sep?line.split("="):line.split(/[:：、]|\s{2,}|　|\s+(?=[\u1780-\u17ff\u3040-\u30ff\u4e00-\u9fff])/);
     rows.push(sep?parts:[parts.shift(),parts.join(" ")]);
   }
 }else{
   let quoted=false,row=[],field="";
   for(let i=0;i<=raw.length;i++){
     const ch=raw[i]??"\n";
     if(quoted&&ch==='"'&&raw[i+1]==='"'){field+='"';i++}
     else if(ch==='"'&&(quoted||field===""))quoted=!quoted;
     else if(!quoted&&(ch===sep||ch==="\n")){
       row.push(field);field="";
       if(ch==="\n"){if(row.some(s=>s.trim()))rows.push(row);row=[]}
     }else field+=ch;
   }
   check(!quoted);
 }
 if(rows[0]&&/^(word|単語|单词|ពាក្យ)$/i.test(rows[0][0].trim())&&/^(meaning|意味|释义|អត្ថន័យ)$/i.test(rows[0][1]?.trim()))rows.shift();
 return rows.map(row=>{
   const [w,m,ex,...hint]=row.map(normWs);
   return {w,m,ex,zh:hint.join(sep||" ")};
 });
}
function doImport(){
 const msg=$("importMsg");
 try{
   let dest=$("importDest").value;
   if(dest==="__new__"){dest=prompt(nt("new_deck_name"))?.trim();if(!dest)return}
   const seen=new Set(deckCards(dest).map(x=>JSON.stringify([x.w,x.m,x.ex||"",x.zh||""])));
   const rows=parseRows($("importTa").value),added=[];
   for(const c of rows){
     const key=JSON.stringify([c.w,c.m,c.ex,c.zh]);
     if(!c.w||!c.m||seen.has(key))continue;
     seen.add(key);added.push({...validCard(c),id:newCardId(),learned:false,deck:dest});
   }
   if(added.length){
     commitBook(cards.concat(added),[...new Set([...decks,dest])],dest);
     lastImportIds=added.map(c=>c.id);$("importUndoBtn").classList.remove("hidden");
     if(added.length===rows.length)$("importTa").value="";
     try{afterBook()}catch(e){}
   }
   msg.textContent=t("import_result",{a:added.length,b:rows.length-added.length});
 }catch(e){msg.textContent=nt("bad")}
}
const tray=new Map();
let picked=null,painting=0,busy=false;
async function resizePhoto(file){
 check(file.size>0&&file.size<=12*MB&&/^image\/(jpeg|png|webp)$/.test(file.type));
 const image=await createImageBitmap(file);
 try{
   check(image.width*image.height<=32000000);
   const factor=Math.min(1,640/Math.max(image.width,image.height));
   const canvas=document.createElement("canvas");
   canvas.width=Math.max(1,Math.round(image.width*factor));
   canvas.height=Math.max(1,Math.round(image.height*factor));
   const ctx=canvas.getContext("2d");
   ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
   const blob=await new Promise(r=>canvas.toBlob(r,"image/jpeg",.78));check(blob);return blob;
 }finally{image.close()}
}
function photoButton(url,title){
 const b=document.createElement("button");b.type="button";
 if(url){const img=new Image();img.loading="lazy";img.src=url;img.alt="";img.draggable=false;b.append(img)}
 b.append(title);return b;
}
function paintTray(){
 const rail=$("assignTray");rail.replaceChildren();
 let n=0;
 for(const [url] of tray){
   const b=photoButton(url,"🖼 "+(++n));
   b.draggable=true;b.setAttribute("aria-pressed",String(picked===url));
   b.onclick=()=>{
     picked=picked===url?null:url;
     for(const item of rail.children)item.setAttribute("aria-pressed",String(picked===url&&item===b));
   };
   b.ondragstart=e=>e.dataTransfer.setData("text/plain",url);
   rail.append(b);
 }
}
async function assignPhoto(c,url){
 if(!tray.has(url)||busy||!safeVersion()||c.deck!==currentDeck||!cards.includes(c))return;
 busy=true;
 try{
   const previous=await imgTx("readonly",st=>st.get(c.id));
   await imgPut(c.id,tray.get(url));
   if(imgCache[c.id])URL.revokeObjectURL(imgCache[c.id]);
   delete imgCache[c.id];
   tray.delete(url);URL.revokeObjectURL(url);
   if(previous)tray.set(URL.createObjectURL(previous),previous);
   picked=null;renderList();
 }catch(e){$("assignCount").textContent=nt("bad")}
 finally{busy=false}
}
async function renderAssign(){
 const gen=++painting;
 if(!$("levelUp").open)return;
 paintTray();
 const rail=$("assignWords"),dc=deckCards(currentDeck);
 const scroll=rail.scrollLeft;
 rail.replaceChildren();let count=0;
 const targets=dc.map(c=>{
   const b=photoButton(null,c.w+" · "+c.m);
   b.onclick=()=>assignPhoto(c,picked);
   b.ondragover=e=>{e.preventDefault();b.classList.add("over")};
   b.ondragleave=()=>b.classList.remove("over");
   b.ondrop=e=>{e.preventDefault();b.classList.remove("over");assignPhoto(c,e.dataTransfer.getData("text/plain"))};
   rail.append(b);return b;
 });
 rail.scrollLeft=scroll;
 for(let i=0;i<dc.length;i++){
   const url=await imgGet(dc[i].id);
   if(gen!==painting)return;
   const b=targets[i];
   if(url){
     const img=new Image();img.loading="lazy";img.src=url;img.alt="";b.prepend(img);
     count++;b.classList.add("ready");
   }
   b.append(document.createElement("br"),nt(url?"readyPhoto":"waitingPhoto"));
 }
 $("assignCount").textContent=nt("readyPhoto")+" "+count+" / "+dc.length+" · "+nt("waitingPhoto")+" "+(dc.length-count);
}
function asData(blob){
 return new Promise((res,rej)=>{
   const fr=new FileReader();fr.onerror=rej;fr.onload=()=>res(fr.result);fr.readAsDataURL(blob);
 });
}
const studyKeys=["learned","star","wrong","lv","ef","iv","lapses","reps","due","readWord","readMeaning"];
function progress(c){
 const out={};
 for(const k of studyKeys){
   const v=c[k];if(v==null)continue;
   if(k==="learned"||k==="star")check(typeof v==="boolean");
   else if(k==="due")check(typeof v==="string"&&Number.isFinite(calendarDay(v)));
   else if(k.startsWith("read"))check(typeof v==="string"&&v.length<=120);
   else check(Number.isFinite(v)&&v>=0);
   out[k]=v;
 }
 return out;
}
function examKey(name){return "wc-exam:"+name}
function examValue(name){return localStorage.getItem(examKey(name))??localStorage.getItem("wc-exam")??""}
function weakList(){return JSON.parse(localStorage.getItem(weakKey)||"[]")}
async function makeFile(personal){
 const name=currentDeck,dc=deckCards(name);
 check(dc.length&&dc.length<=3000);
 const pack={format:personal?"personal-1":"lesson-1",name,cards:[]};
 if(personal){
   pack.exam=examValue(name);
   pack.voice=wordSpeech.settings(name);
   pack.weak=weakList().filter(x=>(x.deck||"")===name);
 }
 let size=0;
 for(const c of dc){
   const item=validCard(c);
   if(personal)Object.assign(item,progress(c));
   const image=await imgTx("readonly",st=>st.get(c.id));
   if(image){
     size+=image.size;
     if(size>18*MB)throw RangeError();
     item.img=await asData(image);
   }
   pack.cards.push(item);
 }
 const file=new File([JSON.stringify(pack)],(personal?"private-":"lesson-")+Date.now()+".json",{type:"application/json"});
 if(file.size>24*MB)throw RangeError();
 check(name===currentDeck&&safeVersion());
 return file;
}
async function importBook(file,personal){
 if(file.size>24*MB)throw RangeError();
 const pack=JSON.parse(await file.text());
 check(personal?pack.format==="personal-1":pack.format===undefined||pack.format==="lesson-1");
 check(Array.isArray(pack.cards)&&pack.cards.length&&pack.cards.length<=3000);
 check(typeof pack.name==="string"&&pack.name.length<=512);
 const name=uniqueBook(pack.name.trim()||"📚");
 const batch=pack.cards.map(c=>({...validCard(c),learned:false,...(personal?progress(c):{}),deck:name,id:newCardId()}));
 const extras=[],images=[];
 if(personal){
   check(!pack.exam||typeof pack.exam==="string"&&Number.isFinite(calendarDay(pack.exam)));
   const voice={};
   for(const k of ["w","m","zh"])if(typeof pack.voice?.[k]==="string"&&pack.voice[k])voice[k]=pack.voice[k];
   const weak=pack.weak.map(x=>{
     check(typeof x.w==="string"&&typeof x.m==="string"&&Number.isInteger(x.count)&&x.count>0);
     return {deck:name,w:x.w,m:x.m,count:x.count,last:0,streak:[1,2].includes(x.streak)?x.streak:0};
   });
   extras.push([examKey(name),pack.exam||""],[wordSpeech.key(name),JSON.stringify(voice)],[weakKey,JSON.stringify(weakList().concat(weak))]);
 }
 for(const [i,c] of pack.cards.entries()){
   if(c.img===undefined)continue;
   check(typeof c.img==="string"&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(c.img));
   const [header,data]=c.img.split(",");
   const blob=new Blob([b64urlDecode(data)],{type:header.slice(5,-7)});
   const photo=await resizePhoto(blob);
   images.push([batch[i].id,personal?blob:photo]);
 }
 check(safeVersion());
 if(!confirm(nt(personal?"restore":"receive")+" · "+name+" ("+batch.length+")"))return;
 if(images.length)await imgTx("readwrite",st=>{for(const [id,blob] of images)st.add(blob,id)});
 try{commitBook(cards.concat(batch),decks.concat(name),name,extras)}
 catch(e){if(images.length)await imgTx("readwrite",st=>{for(const [id] of images)st.delete(id)});throw e}
 afterBook();return nt("doneBook")+" · "+name;
}
function calendarDay(s){
 const match=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
 if(!match)return NaN;
 const [,y,m,d]=match.map(Number),v=new Date(Date.UTC(y,m-1,d));
 return v.getUTCMonth()===m-1&&v.getUTCDate()===d?v.getTime()/86400000:NaN;
}
function examUpdate(){
 const inp=$("examDate"),info=$("examInfo");
 inp.value=examValue(currentDeck);
 const list=deckCards(currentDeck),a=list.filter(c=>c.learned).length,b=list.length;
 const days=calendarDay(inp.value)-calendarDay(todayStr());
 info.textContent=inp.value?nt("exam_info",{d:Math.max(0,days),p:b?Math.round(100*a/b):0,a,b}):"";
}
function syncClass(){
 lessonFile=null;$("packShare").hidden=true;
 refreshMergeDest();examUpdate();renderAssign();
}
function mergeBooks(){
 const dest=$("mergeDest").value,src=currentDeck;
 if(!decks.includes(dest)||dest===src)return;
 if(!confirm(deckName(src)+" → "+deckName(dest)+"\n"+nt("mergeCheck")))return;
 try{
   const next=cards.map(c=>(c.deck||"")===src?{...c,deck:dest}:c);
   const weak=weakList().map(x=>(x.deck||"")===src?{...x,deck:dest}:x);
   commitBook(next,decks.filter(d=>d!==src),dest,[[weakKey,JSON.stringify(weak)]]);
   afterBook();$("mergeMsg").textContent="✓ "+deckName(dest);
 }catch(e){$("mergeMsg").textContent=nt("bad")}
}
async function task(fn){
 if(busy)return;
 busy=true;$("packMsg").textContent="…";
 try{$("packMsg").textContent=await fn()||""}
 catch(e){$("packMsg").textContent=nt(e instanceof RangeError?"large":"bad")}
 finally{busy=false}
}
function setupClass(){
 $("levelUp").ontoggle=renderAssign;
 $("bulkImg").onchange=async e=>{
   const files=Array.from(e.target.files);e.target.value="";
   if(files.length+tray.size>40){$("assignCount").textContent=nt("choosePhotos");return}
   let failed=0;
   for(const file of files){
     try{const photo=await resizePhoto(file);tray.set(URL.createObjectURL(photo),photo)}
     catch(e){failed++}
   }
   paintTray();if(failed)$("assignCount").textContent=nt("bad")+" × "+failed;
 };
 $("packShare").onclick=()=>{if(lessonFile)sendFiles([lessonFile])};
 for(const personal of [true,false]){
   const id=personal?"private":"pack";
   $(id+"Export").onclick=()=>task(async()=>{
     const file=await makeFile(personal);
     download(file);
     if(!personal){lessonFile=file;$("packShare").hidden=!navigator.canShare?.({files:[file]})}
     return "✓ "+file.name;
   });
   $(id+"Import").onchange=e=>{
     const file=e.target.files[0];e.target.value="";
     if(file)task(()=>importBook(file,personal));
   };
 }
 $("mergeBtn").onclick=mergeBooks;
 $("examDate").onchange=e=>{
   try{localStorage.setItem(examKey(currentDeck),e.target.value);examUpdate()}
   catch(e){showSaveFail("exam")}
 };
 $("importFile").onchange=async e=>{
   const file=e.target.files[0];if(!file)return;
   e.target.value="";
   if(file.size>2*MB){$("importMsg").textContent=nt("bad");return}
   $("importTa").value=await file.text();
 };
 $("importUndoBtn").onclick=()=>{
   try{commitBook(cards.filter(c=>!lastImportIds.includes(c.id)),decks,currentDeck)}catch(e){$("importMsg").textContent=nt("bad");return}
   lastImportIds=[];afterBook();$("importUndoBtn").classList.add("hidden");$("importMsg").textContent=nt("undone");
 };
}
window.addEventListener("hashchange",loadPackFromURL);
