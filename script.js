const auctions=[
{id:1,name:"Industrial CNC Machine",cat:"Machinery",bid:125000,time:"02h 18m"},
{id:2,name:"Commercial Office Space",cat:"Property",bid:85000,time:"05h 42m"},
{id:3,name:"Electric Delivery Fleet",cat:"Vehicles",bid:64500,time:"01h 09m"},
{id:4,name:"Enterprise Server Rack",cat:"Technology",bid:48200,time:"08h 30m"},
{id:5,name:"Solar Panel Equipment",cat:"Energy",bid:39200,time:"03h 55m"}];
let bids=[];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
function render(list=auctions){document.getElementById("auctionRows").innerHTML=list.map(a=>`<tr><td><strong>${a.name}</strong></td><td>${a.cat}</td><td>${money(a.bid)}</td><td>${a.time}</td><td><span class="tag">Live</span></td><td><button onclick="placeBid(${a.id})">Place bid</button></td></tr>`).join("")}
function placeBid(id){const a=auctions.find(x=>x.id===id);const value=prompt(`Current bid ${money(a.bid)}. Enter your bid (must be higher):`);if(value===null)return;const n=Number(value);if(!Number.isFinite(n)||n<=a.bid){alert("Enter an amount higher than the current bid.");return}a.bid=n;bids.unshift({name:a.name,amount:n,date:new Date().toLocaleDateString(),status:"Leading"});render();document.getElementById("bidRows").innerHTML=bids.map(b=>`<tr><td>${b.name}</td><td>${money(b.amount)}</td><td>${b.date}</td><td><span class="tag">${b.status}</span></td></tr>`).join("");document.getElementById("activeCount").textContent=String(bids.length+8).padStart(2,"0")}
document.getElementById("search").addEventListener("input",e=>render(auctions.filter(a=>a.name.toLowerCase().includes(e.target.value.toLowerCase())||a.cat.toLowerCase().includes(e.target.value.toLowerCase()))));
document.getElementById("theme").onclick=()=>document.body.classList.toggle("dark");
document.getElementById("saveAuto").onclick=()=>{const n=Number(document.getElementById("autoMax").value);document.getElementById("autoMessage").textContent=n>0?`Demo auto-bid limit saved: ${money(n)}.`:"Please enter a valid maximum amount."};
document.getElementById("export").onclick=()=>{const rows=[["Auction","Your Bid","Date","Status"],...bids.map(b=>[b.name,b.amount,b.date,b.status])];const csv=rows.map(r=>r.join(",")).join("\\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="bidpro-history.csv";a.click()};
render();