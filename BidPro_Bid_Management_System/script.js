const auctions = [
 {id:1,title:"Vintage Rolex Watch",category:"Watches",price:24500,starting:18000,time:"02h 18m",icon:"⌚",desc:"Classic timepiece in excellent condition",art:"art-2"},
 {id:2,title:"MacBook Pro 14-inch",category:"Electronics",price:68500,starting:58000,time:"04h 42m",icon:"💻",desc:"M3 Pro · 16GB RAM · Space Black",art:""},
 {id:3,title:"Antique Brass Telescope",category:"Collectibles",price:8200,starting:6000,time:"05h 10m",icon:"🔭",desc:"Vintage brass nautical telescope",art:"art-3"},
 {id:4,title:"Modern Abstract Canvas",category:"Art",price:12700,starting:9000,time:"08h 35m",icon:"🖼️",desc:"Original contemporary acrylic artwork",art:"art-4"},
 {id:5,title:"Classic Vespa Scooter",category:"Vehicles",price:42000,starting:35000,time:"1d 02h",icon:"🛵",desc:"Restored 1980s classic scooter",art:"art-5"},
 {id:6,title:"Sony Alpha Camera Kit",category:"Electronics",price:38900,starting:32000,time:"1d 06h",icon:"📷",desc:"Mirrorless camera with 28–70mm lens",art:"art-6"}
];
let bids = [
 {id:"BP-1048",auction:1,amount:24000,status:"Outbid",date:"Today, 09:14 AM",type:"Manual Bid",note:""},
 {id:"BP-1046",auction:2,amount:68500,status:"Winning",date:"Today, 08:42 AM",type:"Manual Bid",note:""},
 {id:"BP-1042",auction:3,amount:8000,status:"Winning",date:"Yesterday, 06:18 PM",type:"Incremental Bid",note:""},
 {id:"BP-1039",auction:4,amount:12500,status:"Won",date:"Dec 16, 2026",type:"Manual Bid",note:""},
 {id:"BP-1032",auction:5,amount:41000,status:"Pending",date:"Dec 15, 2026",type:"Max Bid",note:""},
 {id:"BP-1028",auction:6,amount:36500,status:"Outbid",date:"Dec 14, 2026",type:"Manual Bid",note:""},
 {id:"BP-1021",auction:1,amount:22000,status:"Lost",date:"Dec 12, 2026",type:"Manual Bid",note:""},
 {id:"BP-1015",auction:3,amount:7200,status:"Won",date:"Dec 10, 2026",type:"Proxy Bid",note:""}
];
let history = [
 {icon:"↗",title:"You were outbid on Vintage Rolex Watch",detail:"A competing bidder placed a higher offer.",time:"Today · 09:20 AM"},
 {icon:"✓",title:"Bid placed on MacBook Pro 14-inch",detail:"Your bid of ₹68,500 is currently the highest.",time:"Today · 08:42 AM"},
 {icon:"↗",title:"You placed a bid on Antique Brass Telescope",detail:"Your offer of ₹8,000 was submitted successfully.",time:"Yesterday · 06:18 PM"},
 {icon:"♛",title:"Congratulations! You won Modern Abstract Canvas",detail:"Your winning bid was ₹12,500.",time:"Dec 16, 2026 · 04:30 PM"},
 {icon:"＋",title:"You started watching Classic Vespa Scooter",detail:"This auction has been added to your watchlist.",time:"Dec 15, 2026 · 02:10 PM"}
];
let rules=[{auction:2,max:75000,increment:500,enabled:true},{auction:3,max:12000,increment:250,enabled:false}];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const auction=id=>auctions.find(a=>a.id===Number(id));
function toast(msg){const el=document.createElement("div");el.className="toast";el.textContent=msg;$("#toastContainer").append(el);setTimeout(()=>el.remove(),3200)}
function statusClass(s){return "status-"+s.toLowerCase()}
function itemCell(a){return `<span class="item-cell"><span class="item-thumb">${a.icon}</span>${a.title}</span>`}
function bidRow(b){let a=auction(b.auction);return `<tr><td><strong>${b.id}</strong></td><td>${itemCell(a)}</td><td><strong>${money(b.amount)}</strong></td><td>${money(a.price)}</td><td><span class="status ${statusClass(b.status)}">${b.status}</span></td><td>${b.date}</td><td><button class="row-action" data-detail="${b.id}">⋯</button></td></tr>`}
function renderRecent(){ $("#recentBids").innerHTML=bids.slice(0,4).map(b=>{let a=auction(b.auction);return `<tr><td>${itemCell(a)}</td><td><strong>${money(b.amount)}</strong></td><td>${money(a.price)}</td><td><span class="status ${statusClass(b.status)}">${b.status}</span></td><td>${b.date.split(",")[0]}</td><td><button class="row-action" data-detail="${b.id}">⋯</button></td></tr>`}).join("");}
function card(a){return `<article class="auction-card"><div class="auction-art ${a.art}"><span class="auction-tag">${a.category}</span>${a.icon}</div><div class="auction-card-body"><h3>${a.title}</h3><p class="description">${a.desc}</p><div class="auction-card-foot"><div><small>Current highest bid</small><strong>${money(a.price)}</strong><small class="countdown">◷ ${a.time} left</small></div><button data-bid-auction="${a.id}">Place bid ↗</button></div></div></article>`}
function renderAuctions(){let list=[...auctions],q=($("#auctionSearch")?.value||"").toLowerCase(),cat=$("#auctionCategory")?.value||"all",sort=$("#auctionSort")?.value||"ending";list=list.filter(a=>(a.title+" "+a.category).toLowerCase().includes(q)&&(cat==="all"||a.category===cat));if(sort==="price-low")list.sort((a,b)=>a.price-b.price);if(sort==="price-high")list.sort((a,b)=>b.price-a.price);$("#allAuctions").innerHTML=list.map(card).join("")||'<div class="panel">No auctions match your search.</div>';$("#endingAuctions").innerHTML=auctions.slice(0,3).map(card).join("");$("#bidAuction").innerHTML=auctions.map(a=>`<option value="${a.id}">${a.title} — ${money(a.price)}</option>`).join("");$("#ruleAuction").innerHTML=$("#bidAuction").innerHTML;updateSelectedAuction()}
function renderBids(){let q=($("#bidSearch")?.value||"").toLowerCase(),s=$("#bidStatus")?.value||"all";let list=bids.filter(b=>(b.id+" "+auction(b.auction).title).toLowerCase().includes(q)&&(s==="all"||b.status.toLowerCase()===s.toLowerCase()));$("#allBids").innerHTML=list.map(bidRow).join("")||'<tr><td colspan="7">No bids found.</td></tr>';$("#totalBids").textContent=bids.length;$("#winningBids").textContent=bids.filter(b=>["Winning","Won"].includes(b.status)).length;$("#outbidBids").textContent=bids.filter(b=>b.status==="Outbid").length;$("#pendingBids").textContent=bids.filter(b=>b.status==="Pending").length}
function renderHistory(){$("#historyTimeline").innerHTML=history.map(h=>`<div class="timeline-item"><div class="timeline-icon">${h.icon}</div><div class="timeline-copy"><strong>${h.title}</strong><p>${h.detail}</p><small>${h.time}</small></div></div>`).join("")}
function renderRules(){$("#rulesList").innerHTML=rules.map((r,i)=>`<article class="rule-card"><div class="rule-head"><strong>${auction(r.auction).title}</strong><button class="switch ${r.enabled?"on":""}" data-toggle-rule="${i}" aria-label="Toggle rule"></button></div><p>${r.enabled?"Auto-bidding is active for this auction.":"This rule is currently paused."}</p><div class="rule-values"><div><small>Maximum bid</small><b>${money(r.max)}</b></div><div><small>Increment</small><b>${money(r.increment)}</b></div><div><small>Rule status</small><b class="${r.enabled?"text-green":""}">${r.enabled?"Active":"Paused"}</b></div></div></article>`).join("")}
function updateSelectedAuction(){let a=auction($("#bidAuction").value);if(!a)return;$("#selectedAuctionInfo").innerHTML=`Current highest bid: <strong>${money(a.price)}</strong> · Minimum next bid: <strong>${money(a.price+500)}</strong>`;$("#bidAmount").min=a.price+1;$("#minimumHint").textContent="Suggested minimum: "+money(a.price+500)}
function showPage(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));$$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===page));$("#crumb").textContent=({dashboard:"Dashboard",auctions:"Live auctions","place-bid":"Place a bid",bids:"My bids",history:"Bid history","auto-bid":"Auto-bid rules",analytics:"Bid analytics",reports:"Reports"})[page]||"Dashboard";location.hash=page;$("#sidebar").classList.remove("open");window.scrollTo(0,0)}
function openDetail(id){let b=bids.find(x=>x.id===id);if(!b)return;let a=auction(b.auction);$("#detailContent").innerHTML=`<div class="eyebrow">BID DETAILS · ${b.id}</div><h2>${a.title}</h2><p class="subheading">${a.category} auction · ${b.date}</p><div class="detail-meta"><div><small>Your bid</small><strong>${money(b.amount)}</strong></div><div><small>Current highest</small><strong>${money(a.price)}</strong></div><div><small>Status</small><strong><span class="status ${statusClass(b.status)}">${b.status}</span></strong></div><div><small>Bid type</small><strong>${b.type}</strong></div></div><p style="font-size:10px;color:#84928a">Auction closing: ${a.time} remaining. ${b.note||"No additional note added to this bid."}</p><button class="btn btn-primary btn-wide" id="detailBidAgain">Place another bid</button>`;$("#detailModal").classList.add("show");$("#detailBidAgain").onclick=()=>{$("#detailModal").classList.remove("show");$("#bidAuction").value=a.id;updateSelectedAuction();showPage("place-bid")}}
function exportCSV(filename,rows){let csv=rows.map(r=>r.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\n");let blob=new Blob([csv],{type:"text/csv;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);toast("Your report has been downloaded.");}
function bidCSV(list){return [["Bid ID","Auction","Your bid","Current bid","Status","Date","Bid type"],...list.map(b=>[b.id,auction(b.auction).title,b.amount,auction(b.auction).price,b.status,b.date,b.type])]}
$$(".nav-link").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showPage(a.dataset.page)}));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$("#menuBtn").onclick=()=>$("#sidebar").classList.toggle("open");
$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");$("#themeBtn").textContent=document.body.classList.contains("dark")?"☀":"☾"};
$("#notificationBtn").onclick=()=>toast("You’re all caught up! No new notifications.");
$("#profileBtn").onclick=()=>toast("Signed in as Suba Shree · Demo bidder account");
$("#helpBtn").onclick=()=>$("#guideModal").classList.add("show");
$$("[data-close]").forEach(b=>b.onclick=()=>b.closest(".modal-backdrop").classList.remove("show"));
["auctionSearch","auctionCategory","auctionSort"].forEach(id=>$("#"+id).addEventListener("input",renderAuctions));
["bidSearch","bidStatus"].forEach(id=>$("#"+id).addEventListener("input",renderBids));
$("#bidAuction").addEventListener("change",updateSelectedAuction);
$("#bidForm").addEventListener("submit",e=>{e.preventDefault();let a=auction($("#bidAuction").value),amount=Number($("#bidAmount").value);if(amount<a.price+1){toast("Your bid must be higher than the current bid.");return}let b={id:"BP-"+(1050+bids.length),auction:a.id,amount,status:"Winning",date:"Just now",type:$("#bidType").value,note:$("#bidNote").value};bids.unshift(b);a.price=amount;bids.forEach(x=>{if(x.auction===a.id&&x.id!==b.id&&x.status==="Winning")x.status="Outbid"});history.unshift({icon:"↗",title:"You placed a bid on "+a.title,detail:"Your offer of "+money(amount)+" was submitted successfully.",time:"Just now"});renderAll();e.target.reset();updateSelectedAuction();toast("Success! Your bid has been placed.");showPage("bids")});
$("#exportHistory").onclick=()=>exportCSV("bidpro-history.csv",[["Activity","Details","Time"],...history.map(h=>[h.title,h.detail,h.time])]);
$("#reportBids").onclick=()=>exportCSV("bidpro-bid-activity.csv",bidCSV(bids));
$("#reportSpend").onclick=()=>exportCSV("bidpro-spending-report.csv",[["Auction","Bid amount","Status"],...bids.map(b=>[auction(b.auction).title,b.amount,b.status])]);
$("#reportWins").onclick=()=>exportCSV("bidpro-winning-report.csv",bidCSV(bids.filter(b=>["Won","Winning"].includes(b.status))));
$("#addRuleBtn").onclick=()=>$("#ruleBuilder").hidden=false;$("#closeRule").onclick=()=>$("#ruleBuilder").hidden=true;
$("#ruleForm").addEventListener("submit",e=>{e.preventDefault();rules.push({auction:Number($("#ruleAuction").value),max:Number($("#ruleMax").value),increment:Number($("#ruleIncrement").value),enabled:true});renderRules();e.target.reset();$("#ruleBuilder").hidden=true;toast("Your auto-bid rule has been saved.")});
$("#rulesList").addEventListener("click",e=>{let b=e.target.closest("[data-toggle-rule]");if(b){let r=rules[Number(b.dataset.toggleRule)];r.enabled=!r.enabled;renderRules();toast("Auto-bid rule "+(r.enabled?"activated":"paused")+".")}});
document.addEventListener("click",e=>{let d=e.target.closest("[data-detail]"),p=e.target.closest("[data-bid-auction]");if(d)openDetail(d.dataset.detail);if(p){$("#bidAuction").value=p.dataset.bidAuction;updateSelectedAuction();showPage("place-bid")}});
$("#chartRange").addEventListener("change",()=>toast("Chart range updated to "+$("#chartRange").value+"."));
$("#analyticsRange").addEventListener("change",()=>toast("Analytics updated: "+$("#analyticsRange").value+"."));
function renderAll(){renderRecent();renderAuctions();renderBids();renderHistory();renderRules();$("#statActive").textContent=String(bids.filter(b=>["Winning","Outbid","Pending"].includes(b.status)).length).padStart(2,"0");$("#statWinning").textContent=String(bids.filter(b=>["Winning","Won"].includes(b.status)).length).padStart(2,"0");let total=bids.reduce((s,b)=>s+b.amount,0);$("#statValue").textContent=total>=100000?"₹"+(total/100000).toFixed(2)+"L":money(total)}
renderAll();
let initial=location.hash.replace("#","");if(initial&&$("#page-"+initial))showPage(initial);
