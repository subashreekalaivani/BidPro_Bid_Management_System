const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => '₹' + Number(n).toLocaleString('en-IN');
const initials = name => name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
const seed = {
 orders:[
 {id:'DP-2081',customer:'Priya Sharma',restaurant:'The Pizza Lab',items:'Margherita Pizza, Garlic Bread',amount:649,status:'Out for Delivery',time:'12:42 PM',method:'UPI',partner:'Rahul Kumar'},
 {id:'DP-2080',customer:'Arjun Menon',restaurant:'Wok This Way',items:'Veg Hakka Noodles',amount:389,status:'Preparing',time:'12:38 PM',method:'Credit Card',partner:'Unassigned'},
 {id:'DP-2079',customer:'Meera Iyer',restaurant:'Burger Boulevard',items:'Classic Cheese Burger',amount:459,status:'Pending',time:'12:31 PM',method:'Cash on Delivery',partner:'Unassigned'},
 {id:'DP-2078',customer:'Karthik R',restaurant:'Spice Route',items:'Paneer Biryani, Raita',amount:529,status:'Delivered',time:'12:20 PM',method:'UPI',partner:'Sanjay P'},
 {id:'DP-2077',customer:'Ananya Das',restaurant:'The Pizza Lab',items:'Farmhouse Pizza',amount:799,status:'Delivered',time:'12:12 PM',method:'Credit Card',partner:'Rahul Kumar'},
 {id:'DP-2076',customer:'Vikram Nair',restaurant:'Green Bowl Co.',items:'Avocado Power Bowl',amount:349,status:'Preparing',time:'12:05 PM',method:'UPI',partner:'Unassigned'},
 {id:'DP-2075',customer:'Divya S',restaurant:'Spice Route',items:'South Indian Meals',amount:299,status:'Cancelled',time:'11:54 AM',method:'UPI',partner:'—'},
 {id:'DP-2074',customer:'Rohan Kapoor',restaurant:'Burger Boulevard',items:'Double Smash Burger',amount:599,status:'Out for Delivery',time:'11:48 AM',method:'Net Banking',partner:'Sanjay P'}
 ],
 restaurants:[
 {name:'The Pizza Lab',cuisine:'Italian · Pizza',location:'T. Nagar, Chennai',rating:4.8,orders:324,open:true,image:'photo-1513104890138-7c749659a591'},
 {name:'Wok This Way',cuisine:'Asian · Chinese',location:'Nungambakkam, Chennai',rating:4.7,orders:286,open:true,image:'photo-1512058564366-18510be2db19'},
 {name:'Burger Boulevard',cuisine:'American · Burgers',location:'Adyar, Chennai',rating:4.6,orders:251,open:true,image:'photo-1568901346375-23c9450c58cd'},
 {name:'Spice Route',cuisine:'Indian · Biryani',location:'Mylapore, Chennai',rating:4.9,orders:418,open:true,image:'photo-1563379091339-03246963d96a'},
 {name:'Green Bowl Co.',cuisine:'Healthy · Salads',location:'Anna Nagar, Chennai',rating:4.5,orders:174,open:false,image:'photo-1512621776951-a57141f2eefd'},
 {name:'Sweet Cravings',cuisine:'Desserts · Bakery',location:'Velachery, Chennai',rating:4.8,orders:198,open:true,image:'photo-1565958011703-44f9829ba187'}
 ],
 partners:[
 {name:'Rahul Kumar',phone:'+91 98765 43210',vehicle:'Motorcycle',rating:4.9,deliveries:284,status:'On Delivery'},
 {name:'Sanjay P',phone:'+91 98401 22334',vehicle:'Scooter',rating:4.8,deliveries:231,status:'On Delivery'},
 {name:'Naveen Raj',phone:'+91 97908 11223',vehicle:'Motorcycle',rating:4.7,deliveries:198,status:'Available'},
 {name:'Arun Kumar',phone:'+91 90031 44556',vehicle:'Bicycle',rating:4.6,deliveries:156,status:'Available'},
 {name:'Vishal M',phone:'+91 98840 66778',vehicle:'Scooter',rating:4.8,deliveries:312,status:'Break'},
 {name:'Suresh Babu',phone:'+91 94444 33221',vehicle:'Motorcycle',rating:4.5,deliveries:142,status:'Offline'}
 ],
 customers:[
 {name:'Priya Sharma',email:'priya.sharma@email.com',phone:'+91 98765 11001',orders:18,spent:8420,last:'Today, 12:42 PM'},
 {name:'Arjun Menon',email:'arjun.m@email.com',phone:'+91 98401 22002',orders:12,spent:5680,last:'Today, 12:38 PM'},
 {name:'Meera Iyer',email:'meera.iyer@email.com',phone:'+91 97908 33003',orders:24,spent:12650,last:'Today, 12:31 PM'},
 {name:'Karthik R',email:'karthik.r@email.com',phone:'+91 90031 44004',orders:9,spent:3890,last:'Today, 12:20 PM'},
 {name:'Ananya Das',email:'ananya.d@email.com',phone:'+91 98840 55005',orders:16,spent:7190,last:'Today, 12:12 PM'},
 {name:'Vikram Nair',email:'vikram.n@email.com',phone:'+91 94444 66006',orders:7,spent:2640,last:'Today, 12:05 PM'}
 ],
 reviews:[
 {name:'Priya Sharma',restaurant:'The Pizza Lab',rating:5,text:'The pizza arrived hot and perfectly packed. Loved the quick delivery and the friendly rider!',date:'Today · 12:45 PM'},
 {name:'Arjun Menon',restaurant:'Wok This Way',rating:5,text:'Great flavours and the packaging was neat. The order tracking was super helpful.',date:'Today · 11:30 AM'},
 {name:'Meera Iyer',restaurant:'Spice Route',rating:4,text:'Delicious food and generous portions. Delivery was a little late, but worth the wait.',date:'Yesterday · 8:10 PM'},
 {name:'Karthik R',restaurant:'Burger Boulevard',rating:5,text:'Best burger in town. Easy ordering experience and arrived earlier than expected.',date:'Yesterday · 7:20 PM'},
 {name:'Ananya Das',restaurant:'Green Bowl Co.',rating:4,text:'Fresh ingredients and tasty dressing. Would love to see more healthy options.',date:'Yesterday · 1:15 PM'},
 {name:'Vikram Nair',restaurant:'Sweet Cravings',rating:5,text:'The dessert was amazing. Everything was fresh and beautifully presented.',date:'Dec 10 · 6:45 PM'}
 ]
};
let data = JSON.parse(localStorage.getItem('deliveryProData')||'null') || seed;
let currentFilter='All';
const save=()=>localStorage.setItem('deliveryProData',JSON.stringify(data));
const statusClass=s=>s.toLowerCase().replaceAll(' ','-');
const badge=s=>`<span class="status ${statusClass(s)}">${s}</span>`;
const avatar=n=>`<span class="tiny-avatar">${initials(n)}</span>`;
function toast(msg){const el=document.createElement('div');el.className='toast';el.innerHTML='✓ &nbsp;'+msg;$('#toastContainer').append(el);setTimeout(()=>el.remove(),2800)}
function go(page){$$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===page));$('#breadcrumbPage').textContent=page==='dashboard'?'Overview':page[0].toUpperCase()+page.slice(1);$('#sidebar').classList.remove('open');renderPage(page);window.scrollTo(0,0)}
function renderStats(target,items){$(target).innerHTML=items.map(x=>`<div class="stat-card"><div class="stat-top">${x.label}<span class="stat-icon">${x.icon}</span></div><div class="stat-value">${x.value}</div><div class="stat-foot">${x.foot}</div></div>`).join('')}
function renderDashboard(){
 const active=data.orders.filter(o=>['Pending','Preparing','Out for Delivery'].includes(o.status)).length;
 renderStats('#statsGrid',[
 {label:'Total revenue',icon:'₹',value:money(284650),foot:'<span class="positive">↑ 12.8%</span> vs. last month'},
 {label:'Total orders',icon:'▤',value:'1,284',foot:'<span class="positive">↑ 8.2%</span> vs. last month'},
 {label:'Active deliveries',icon:'🛵',value:active+22,foot:'Across all delivery zones'},
 {label:'Avg. order value',icon:'◈',value:'₹486',foot:'<span class="positive">↑ 4.6%</span> vs. last month'}
 ]);
 $('#heroActive').textContent=active+22;$('#orderNavCount').textContent=data.orders.length;
 $('#recentOrders').innerHTML=data.orders.slice(0,5).map(orderRow).join('');
 $('#barChart').innerHTML=[42,65,52,80,60,91,72].map((v,i)=>`<div class="bar-group"><div class="bar target" style="height:${v*.78}%"></div><div class="bar" style="height:${v}%"></div><span class="bar-label">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span></div>`).join('');
 const counts=['Pending','Preparing','Out for Delivery','Delivered'].map(s=>data.orders.filter(o=>o.status===s).length);
 $('#donutTotal').textContent=data.orders.length;
 const colors=['#f97316','#ffc18e','#75c9a6','#e9edf1'];let start=0;const total=counts.reduce((a,b)=>a+b,0)||1;
 $('#donutChart').style.background=`conic-gradient(${counts.map((n,i)=>{const a=`${colors[i]} ${start/total*100}% ${(start+n)/total*100}%`;start+=n;return a}).join(',')})`;
 $('#donutLegend').innerHTML=['Pending','Preparing','On the way','Delivered'].map((s,i)=>`<span><i style="background:${colors[i]}"></i>${s} <b>${counts[i]}</b></span>`).join('');
}
function orderRow(o){return `<tr><td class="id-cell">${o.id}</td><td><div class="customer-cell">${avatar(o.customer)}${o.customer}</div></td><td>${o.restaurant}</td><td>${money(o.amount)}</td><td>${badge(o.status)}</td><td>${o.time}</td></tr>`}
function renderOrders(){
 renderStats('#orderStats',[{label:'All orders',icon:'▤',value:data.orders.length,foot:'Across all order statuses'},{label:'Pending',icon:'◷',value:data.orders.filter(o=>o.status==='Pending').length,foot:'Awaiting confirmation'},{label:'Preparing',icon:'♨',value:data.orders.filter(o=>o.status==='Preparing').length,foot:'Being prepared now'},{label:'On the way',icon:'🛵',value:data.orders.filter(o=>o.status==='Out for Delivery').length,foot:'Currently with riders'}]);
 const q=($('#orderSearch')?.value||'').toLowerCase();
 $('#ordersTable').innerHTML=data.orders.filter(o=>(currentFilter==='All'||o.status===currentFilter)&&[o.id,o.customer,o.restaurant].join(' ').toLowerCase().includes(q)).map(o=>`<tr><td class="id-cell">${o.id}</td><td><div class="customer-cell">${avatar(o.customer)}${o.customer}</div></td><td>${o.restaurant}</td><td>${o.items}</td><td><b>${money(o.amount)}</b></td><td>${badge(o.status)}</td><td><button class="action-btn" data-edit-order="${o.id}">Update</button></td></tr>`).join('')||'<tr><td colspan="7">No orders match your search.</td></tr>';
}
function renderRestaurants(){$('#restaurantGrid').innerHTML=data.restaurants.map((r,i)=>`<article class="restaurant-card"><div class="restaurant-cover" style="background-image:url(https://images.unsplash.com/${r.image}?auto=format&fit=crop&w=700&q=80)">${badge(r.open?'Available':'Offline')}</div><div class="restaurant-body"><h3>${r.name}</h3><p>${r.cuisine} · ${r.location}</p><div class="restaurant-meta"><span>★ ${r.rating} rating</span><span>${r.orders} orders</span></div><div class="restaurant-actions"><button class="action-btn" data-toggle-restaurant="${i}">${r.open?'Set offline':'Set available'}</button><button class="action-btn" data-delete-restaurant="${i}">Remove</button></div></div></article>`).join('')}
function renderPartners(){const avail=data.partners.filter(p=>p.status==='Available').length;renderStats('#partnerStats',[{label:'Total partners',icon:'♧',value:data.partners.length,foot:'Registered delivery fleet'},{label:'Available now',icon:'✓',value:avail,foot:'Ready for new assignments'},{label:'On delivery',icon:'🛵',value:data.partners.filter(p=>p.status==='On Delivery').length,foot:'Currently completing orders'},{label:'Average rating',icon:'★',value:'4.7 / 5',foot:'Customer feedback score'}]);$('#partnersTable').innerHTML=data.partners.map((p,i)=>`<tr><td><div class="customer-cell">${avatar(p.name)}<b>${p.name}</b></div></td><td>${p.phone}</td><td>${p.vehicle}</td><td>★ ${p.rating}</td><td>${p.deliveries}</td><td>${badge(p.status)}</td><td><button class="action-btn" data-partner-status="${i}">Change status</button></td></tr>`).join('')}
function renderTracking(){const active=data.orders.filter(o=>o.status==='Out for Delivery');$('#activeCount').textContent=active.length+' ACTIVE';$('#trackingOrders').innerHTML=active.map(o=>`<div class="track-item"><div class="track-food">🍱</div><div class="track-info"><strong>${o.id} · ${o.customer}</strong><p>${o.restaurant} → Customer address</p><small>${o.partner}</small></div><div class="track-time">12 min</div></div>`).join('')||'<p class="muted">No orders are currently out for delivery.</p>'}
function renderPayments(){const paid=data.orders.filter(o=>o.status!=='Cancelled');renderStats('#paymentStats',[{label:'Total collected',icon:'₹',value:money(paid.reduce((s,o)=>s+o.amount,0)),foot:'From successful order payments'},{label:'Transactions',icon:'▣',value:paid.length,foot:'Recorded transactions'},{label:'UPI payments',icon:'↗',value:paid.filter(o=>o.method==='UPI').length,foot:'Most popular payment method'},{label:'Pending settlement',icon:'◷',value:money(12450),foot:'Estimated settlement amount'}]);const f=$('#paymentFilter').value;$('#paymentsTable').innerHTML=paid.filter(o=>f==='All'||o.method===f).map((o,i)=>`<tr><td class="id-cell">TXN-${3090+i}</td><td>${o.id}</td><td>${o.customer}</td><td>${o.method}</td><td>12 Dec 2026</td><td><b>${money(o.amount)}</b></td><td>${badge('Completed')}</td></tr>`).join('')}
function renderCustomers(){const q=($('#customerSearch')?.value||'').toLowerCase();$('#customersTable').innerHTML=data.customers.filter(c=>(c.name+c.email).toLowerCase().includes(q)).map(c=>`<tr><td><div class="customer-cell">${avatar(c.name)}<b>${c.name}</b></div></td><td>${c.email}</td><td>${c.phone}</td><td>${c.orders}</td><td><b>${money(c.spent)}</b></td><td>${c.last}</td></tr>`).join('')}
function renderReviews(){$('#reviewsGrid').innerHTML=data.reviews.map(r=>`<article class="review-card"><div class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><p>“${r.text}”</p><div class="review-person">${avatar(r.name)}<div><strong>${r.name}</strong><small>${r.restaurant} · ${r.date}</small></div></div></article>`).join('')}
function renderReports(){renderStats('#reportStats',[{label:'Gross revenue',icon:'₹',value:money(284650),foot:'<span class="positive">↑ 12.8%</span> month over month'},{label:'Orders completed',icon:'✓',value:'1,146',foot:'89.2% completion rate'},{label:'New customers',icon:'♙',value:'248',foot:'This month'},{label:'Customer rating',icon:'★',value:'4.8 / 5',foot:'Based on customer reviews'}]);$('#topRestaurants').innerHTML=[...data.restaurants].sort((a,b)=>b.orders-a.orders).slice(0,5).map((r,i)=>`<div class="rank-row"><span class="rank-number">${i+1}</span><div class="rank-main"><strong>${r.name}</strong><small>${r.cuisine}</small></div><span class="rank-value">${r.orders} orders</span></div>`).join('');$('#paymentMethods').innerHTML=['UPI','Credit Card','Cash on Delivery','Net Banking'].map((m,i)=>`<div class="method-row"><span>${m}</span><div class="method-track"><i style="width:${[72,48,35,18][i]}%"></i></div><b>${[42,28,20,10][i]}%</b></div>`).join('')}
function renderPage(p){({dashboard:renderDashboard,orders:renderOrders,restaurants:renderRestaurants,partners:renderPartners,tracking:renderTracking,payments:renderPayments,customers:renderCustomers,reviews:renderReviews,reports:renderReports}[p]||renderDashboard)()}
function openModal(title,body,submit){$('#modal').innerHTML=`<div class="modal-head"><h3>${title}</h3><button class="modal-close" id="closeModal">×</button></div><form id="modalForm">${body}<div class="modal-actions"><button type="button" class="btn btn-outline" id="cancelModal">Cancel</button><button class="btn btn-primary" type="submit">Save changes</button></div></form>`;$('#modalBackdrop').classList.remove('hidden');$('#closeModal').onclick=closeModal;$('#cancelModal').onclick=closeModal;$('#modalForm').onsubmit=e=>{e.preventDefault();submit(new FormData(e.target));closeModal()}}
function closeModal(){$('#modalBackdrop').classList.add('hidden')}
function field(label,name,placeholder='',type='text',value=''){return `<div class="form-field"><label>${label}</label><input name="${name}" type="${type}" placeholder="${placeholder}" value="${value}" required></div>`}
function newOrder(){const restaurantOptions=data.restaurants.map(r=>`<option>${r.name}</option>`).join('');openModal('Create a new order',`<div class="form-grid">${field('Customer name','customer','e.g. Aditi Rao')}${field('Order amount (₹)','amount','450','number')}<div class="form-field"><label>Restaurant</label><select name="restaurant">${restaurantOptions}</select></div><div class="form-field"><label>Payment method</label><select name="method"><option>UPI</option><option>Credit Card</option><option>Cash on Delivery</option><option>Net Banking</option></select></div><div class="form-field full-field"><label>Items</label><input name="items" placeholder="e.g. Paneer wrap, lemonade" required></div></div>`,f=>{const id='DP-'+(2082+data.orders.length);data.orders.unshift({id,customer:f.get('customer'),restaurant:f.get('restaurant'),amount:+f.get('amount'),method:f.get('method'),items:f.get('items'),status:'Pending',time:'Just now',partner:'Unassigned'});save();renderPage('orders');toast('Order '+id+' created successfully')})}
function addRestaurant(){openModal('Add restaurant',`<div class="form-grid">${field('Restaurant name','name','e.g. Coastal Kitchen')}${field('Cuisine','cuisine','Indian · Seafood')}${field('Location','location','Adyar, Chennai')}${field('Rating','rating','4.5','number')}</div>`,f=>{data.restaurants.push({name:f.get('name'),cuisine:f.get('cuisine'),location:f.get('location'),rating:+f.get('rating'),orders:0,open:true,image:'photo-1517248135467-4c7edcad34c4'});save();renderRestaurants();toast('Restaurant added')})}
function addPartner(){openModal('Add delivery partner',`<div class="form-grid">${field('Full name','name','Partner name')}${field('Phone number','phone','+91 98765 43210') }<div class="form-field"><label>Vehicle</label><select name="vehicle"><option>Motorcycle</option><option>Scooter</option><option>Bicycle</option></select></div><div class="form-field"><label>Initial status</label><select name="status"><option>Available</option><option>Offline</option></select></div></div>`,f=>{data.partners.push({name:f.get('name'),phone:f.get('phone'),vehicle:f.get('vehicle'),status:f.get('status'),rating:5,deliveries:0});save();renderPartners();toast('Delivery partner added')})}
function editOrder(id){const o=data.orders.find(x=>x.id===id);openModal('Update order · '+id,`<div class="form-field"><label>Order status</label><select name="status">${['Pending','Preparing','Out for Delivery','Delivered','Cancelled'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="form-field"><label>Assign delivery partner</label><select name="partner"><option>Unassigned</option>${data.partners.map(p=>`<option ${o.partner===p.name?'selected':''}>${p.name}</option>`).join('')}</select></div>`,f=>{o.status=f.get('status');o.partner=f.get('partner');save();renderOrders();toast('Order status updated')})}
function exportCSV(rows,name){const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name;a.click();URL.revokeObjectURL(a.href);toast('CSV report exported')}
function init(){
 $('#loginForm').onsubmit=e=>{e.preventDefault();$('#loginScreen').classList.add('hidden');$('#appShell').classList.remove('hidden');renderDashboard();toast('Welcome to DeliveryPro')};
 $('#demoLogin').onclick=()=>{$('#loginScreen').classList.add('hidden');$('#appShell').classList.remove('hidden');renderDashboard();toast('Demo workspace ready')};
 $('#logoutBtn').onclick=()=>{$('#appShell').classList.add('hidden');$('#loginScreen').classList.remove('hidden')};
 $$('.nav-link').forEach(b=>b.onclick=()=>go(b.dataset.page));
 $('#mobileMenu').onclick=()=>$('#sidebar').classList.toggle('open');
 $('#themeToggle').onclick=()=>document.body.classList.toggle('dark');
 $('#notificationBtn').onclick=()=>toast('You are all caught up!');
 $('#supportBtn').onclick=()=>toast('Support chat is a demo feature.');
 $('#modalBackdrop').onclick=e=>{if(e.target.id==='modalBackdrop')closeModal()};
 document.addEventListener('click',e=>{
  const a=e.target.closest('[data-action]');if(a){if(a.dataset.action==='new-order')newOrder();if(a.dataset.action==='add-restaurant')addRestaurant();if(a.dataset.action==='add-partner')addPartner()}
  const goBtn=e.target.closest('[data-go]');if(goBtn)go(goBtn.dataset.go);
  const edit=e.target.closest('[data-edit-order]');if(edit)editOrder(edit.dataset.editOrder);
  const tog=e.target.closest('[data-toggle-restaurant]');if(tog){const r=data.restaurants[+tog.dataset.toggleRestaurant];r.open=!r.open;save();renderRestaurants();toast(r.name+' availability updated')}
  const del=e.target.closest('[data-delete-restaurant]');if(del){if(confirm('Remove this restaurant?')){data.restaurants.splice(+del.dataset.deleteRestaurant,1);save();renderRestaurants();toast('Restaurant removed')}}
  const ps=e.target.closest('[data-partner-status]');if(ps){const p=data.partners[+ps.dataset.partnerStatus];const states=['Available','On Delivery','Break','Offline'];p.status=states[(states.indexOf(p.status)+1)%states.length];save();renderPartners();toast(p.name+' status changed')}
 });
 $('#orderFilters').onclick=e=>{const b=e.target.closest('button[data-filter]');if(!b)return;currentFilter=b.dataset.filter;$$('#orderFilters button').forEach(x=>x.classList.toggle('selected',x===b));renderOrders()};
 $('#orderSearch').oninput=renderOrders;$('#customerSearch').oninput=renderCustomers;$('#paymentFilter').onchange=renderPayments;
 $('#exportPayments').onclick=()=>exportCSV([['Transaction','Order','Customer','Method','Amount'],...data.orders.map((o,i)=>['TXN-'+(3090+i),o.id,o.customer,o.method,o.amount])],'deliverypro-payments.csv');
 $('#exportCustomers').onclick=()=>exportCSV([['Name','Email','Phone','Orders','Total spent'],...data.customers.map(c=>[c.name,c.email,c.phone,c.orders,c.spent])],'deliverypro-customers.csv');
 $('#exportReport').onclick=()=>exportCSV([['Order ID','Customer','Restaurant','Items','Amount','Status','Payment'],...data.orders.map(o=>[o.id,o.customer,o.restaurant,o.items,o.amount,o.status,o.method])],'deliverypro-report.csv');
 $('#globalSearch').onkeydown=e=>{if(e.key==='Enter'){go('orders');$('#orderSearch').value=e.target.value;renderOrders()}};
 renderDashboard();
}
init();
