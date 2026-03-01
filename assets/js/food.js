const foods = [
  {
    name:"Bánh canh Bến Có",
    price:"40.000 VNĐ",
    desc:`
<strong>1. Nội dung miêu tả món ăn:</strong><br>
Bánh canh làm từ gạo tươi, sợi dài – tròn – dai
<br><br>

<strong>2. Hương vị:</strong><br>
- Ngọt thanh tự nhiên từ xương hầm.<br>
- Sợi bánh mềm nhưng vẫn dai
<br><br>

<strong>3. Địa điểm nổi tiếng:</strong><br>
Nổi tiếng nhất là quán Bánh Canh Bến Có gốc tại ấp Bến Có, xã Nguyệt Hóa, huyện Châu Thành, tỉnh Trà Vinh - Tồn tại lâu đời và được truyền bán từ thập niên 1980.
<br><br>

<strong>4. Địa chỉ:</strong><br>
📍 Quốc lộ 53, ấp Bến Có, xã Nguyệt Hóa, huyện Châu Thành , tỉnh Trà Vinh
`,
    media:[
      {type:"image",src:"assets/images/Banhcanhbenco.webp"},
      {type:"image",src:"assets/images/banhcanhbenco2.webp"},
      {type:"youtube",src:"https://www.youtube.com/watch?v=sv40GUNU654"}
    ]
  },

  {
    name:"Bánh tét Trà Cuôn",
    price:"80.000 ~ 170.000 VNĐ",
    desc:`,
<strong>1. Nội dung miêu tả món ăn:</strong><br>
Bánh tét Trà Cuôn có hình dáng chắc nịch, cầm trên tay cảm nhận rõ độ nặng và đầm hơn so với nhiều loại bánh tét khác. Bên ngoài là lớp nếp xanh đậm ôm trọn phần nhân gồm đậu xanh, thịt mỡ, tôm khô và trứng muối hấp dẫn.
<br><br>

<strong>2. Hương vị:</strong><br>
Khi thưởng thức, lớp nếp dẻo thơm, mềm nhưng không nhão hòa quyện cùng vị béo của đậu xanh, chút mằn mặn và bùi bùi từ thịt mỡ, trứng muối và tôm khô, tạo nên hương vị đậm đà, khó quên.
<br><br>

<strong>3. Địa điểm nổi tiếng:</strong><br>
Nổi tiếng nhất là quán Bánh Tét Trà Cuôn tại khu vực Trà Cuôn – nơi món ăn này ra đời và được truyền bán từ lâu đời.
<br><br>

<strong>4. Địa chỉ:</strong><br>
📍 Xã Kim Hòa , Huyện Cầu Ngang , Tỉnh Trà Vinh
`,
    media:[
      {type:"image",src:"assets/images/Banhtettracuon.jpeg"},
      {type:"image",src:"assets/images/tracuon2.jpg"},
      {type:"youtube",src:"https://www.youtube.com/watch?v=UUGGpYWh_-M"}
    ]
  },

  {
    name:"Bún nước lèo Trà Vinh",
    price:"50.000 ~ 70.000 VNĐ",
    desc:`
<strong>1. Nội dung miêu tả món ăn:</strong><br>
Bún nước lèo Trà Vinh là món đặc sản mang nét giao thoa ẩm thực của
người Việt, Khmer và người Hoa. Tô bún gồm bún tươi mềm,
nước lèo nấu từ mắm bò hóc đặc trưng kết hợp cá lóc hoặc cá kèo,
tôm hoặc tép, thịt heo quay giòn rụm.
Ăn kèm là nhiều loại rau sống như bắp chuối bào, bông súng,
rau muống chẻ và các loại rau thơm tươi mát.
<br><br>

<strong>2. Hương vị:</strong><br>
- Nước lèo đậm đà, thơm mùi mắm bò hóc đặc trưng.<br>
- Vị ngọt thanh từ xương hầm hoặc nước dừa.<br>
- Cá lóc ngọt thịt, heo quay giòn rụm hấp dẫn.<br>
- Rau sống tươi – giòn giúp cân bằng tổng thể hương vị.
<br><br>

<strong>3. Địa điểm nổi tiếng:</strong><br>
- Bún nước lèo Dũng Chưởng – 94A Đồng Khởi, P.6, TP. Trà Vinh.<br>
- Bún nước lèo Ao Bà Ôm – Số 4 Nguyễn Thái Học, TP. Trà Vinh.<br>
- Bún nước lèo Cây Sung – 676 Võ Nguyên Giáp, P.8, TP. Trà Vinh.
<br><br>

<strong>4. Địa chỉ đặc trưng vùng:</strong><br>
📍 Thành phố Trà Vinh, tỉnh Trà Vinh.
`,
    media:[
      {type:"image",src:"assets/images/nuocleo1.jpeg"},
      {type:"image",src:"assets/images/nuocleo2.jpg"},
      {type:"youtube",src:"https://www.youtube.com/watch?v=ABVXd4jXkcs"}
    ]
  },

  {
    name:"Xíu mại Chén Châu Thành",
    price:"10.000 ~ 15.000 VNĐ",
    desc:`<strong>1. Nội dung miêu tả món ăn:</strong><br>
Xíu mại chén Châu Thành (Trà Vinh) là món ăn dân dã nhưng rất nổi tiếng
trong vùng. Mỗi phần xíu mại được đựng trong những chiếc chén nhỏ,
xếp ngay ngắn trong xửng hấp luôn nóng hổi.
Viên xíu mại được làm từ thịt heo xay nhuyễn, trộn cùng hành tím,
nấm mèo, tiêu và gia vị đặc trưng miền Tây.
Khi hấp chín, viên thịt mềm, thơm và giữ được độ ngọt tự nhiên.
Chén xíu mại thường được chan thêm nước sốt trong,
hơi sánh nhẹ, phía trên rắc hành lá hoặc tóp mỡ hấp dẫn.
<br><br>

<strong>2. Hương vị:</strong><br>
- Thịt mềm, ngọt và béo vừa phải.<br>
- Nước sốt ngọt thanh từ xương hầm, không ngấy.<br>
- Thơm nhẹ mùi hành phi và tiêu cay ấm.<br>
- Ăn kèm bánh mì hoặc bún càng đậm đà, tròn vị.
<br><br>

<strong>3. Địa điểm nổi tiếng:</strong><br>
Xíu mại chén nổi tiếng nhất nằm tại khu vực gần chợ Châu Thành,
thu hút đông đảo người dân địa phương và du khách.
<br><br>

<strong>4. Địa chỉ:</strong><br>
📍 Khóm 2, Phường 1, huyện Châu Thành, tỉnh Trà Vinh.
`,
    media:[
      {type:"image",src:"assets/images/xiumai1.jpg"},
      {type:"image",src:"assets/images/xiumai2.jpg"},
      {type:"youtube",src:"https://www.youtube.com/watch?v=lYFgyanPQ10"}
    ]
  },

  {
    name:"Bún suông",  
    price:"50.000 VNĐ",
    desc:`
<strong>1. Nội dung miêu tả món ăn:</strong><br>
Bún suông là món đặc sản nổi tiếng của Trà Vinh, mang đậm nét giao thoa
ẩm thực của ba dân tộc Kinh – Khmer – Hoa.
Điểm đặc trưng của món ăn nằm ở những miếng chả tôm thon dài,
“suông” đuột, được nặn thủ công từ tôm tươi xay nhuyễn cùng tỏi,
hành, tiêu và gia vị.
Chả được quết nhiều lần để đạt độ dai mịn, sau đó nặn trực tiếp
vào nồi nước dùng đang sôi.
Nước dùng được ninh từ xương heo nhiều giờ, có thêm me và tương hột
tạo vị chua thanh nhẹ và màu nâu đặc trưng.
<br><br>

<strong>2. Hương vị:</strong><br>
- Chả tôm dai mềm, ngọt tự nhiên từ tôm tươi.<br>
- Nước dùng chua – ngọt hài hòa, béo nhẹ nhưng không ngấy.<br>
- Thoang thoảng mùi dầu điều và tiêu thơm.<br>
- Ăn kèm thịt ba chỉ, giá trụng, rau sống và chấm tương ớt xay đậm đà.
<br><br>

<strong>3. Địa điểm nổi tiếng:</strong><br>
Bún suông thường được bán vào buổi chiều tối trên đường Điện Biên Phủ
hoặc các quán lâu năm trên đường Hùng Vương, TP. Trà Vinh.
<br><br>

<strong>4. Địa chỉ đặc trưng vùng:</strong><br>
📍 Thành phố Trà Vinh, tỉnh Trà Vinh.
`,
    media:[
      {type:"image",src:"assets/images/bunsuong.jpg"},
      {type:"image",src:"assets/images/bunsuong2.png"},
      {type:"youtube",src:"https://www.youtube.com/watch?v=82ISXVkZm9k"}
    ]
  }
];


/* =========================
   RENDER CARD
========================= */

const container = document.getElementById("food-container");

foods.forEach((food,index)=>{
  container.innerHTML += `
    <div class="food-card" onclick="openPopup(${index})">
      <img src="${food.media[0].src}">
    <div class="food-info">
  <span style="white-space:nowrap; overflow:hidden;">
    ${food.name}
  </span>
  ${food.price}
</div>
      <div class="food-overlay">Xem chi tiết</div>
    </div>
  `;
});


/* =========================
   POPUP + SLIDER
========================= */

let currentSlide = 0;
let currentMedia = [];

const slidesContainer = document.querySelector(".popup-slides");

function openPopup(index){

  const food = foods[index];

  document.getElementById("popup-title").innerText = food.name;
  document.getElementById("popup-price").innerText = "Giá: " + food.price;
  document.getElementById("popup-desc").innerHTML = food.desc;

  currentSlide = 0;
  currentMedia = food.media;

  slidesContainer.innerHTML = "";

  currentMedia.forEach(item=>{

    const div = document.createElement("div");
    div.classList.add("slide-item");

    if(item.type === "image"){
      div.innerHTML = `<img src="${item.src}">`;
    }

    if(item.type === "video"){
      div.innerHTML = `
        <video controls>
          <source src="${item.src}" type="video/mp4">
        </video>
      `;
    }
    else if(item.type === "youtube") {
  // Chuyển link YouTube sang dạng embed
  let embedUrl = item.src;
  if(embedUrl.includes("youtube.com/watch?v=")) {
    embedUrl = embedUrl.replace("watch?v=", "embed/");
    // Cắt bỏ phần &... nếu có
    const ampIndex = embedUrl.indexOf("&");
    if(ampIndex !== -1) embedUrl = embedUrl.substring(0, ampIndex);
  } else if(embedUrl.includes("youtu.be/")) {
    embedUrl = embedUrl.replace("youtu.be/", "youtube.com/embed/");
  }
  div.innerHTML = `<iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`;
}

    slidesContainer.appendChild(div);
  });

  updateSlide();

  document.getElementById("popup").style.display = "flex";
}


function closePopup(){
  document.getElementById("popup").style.display = "none";

  document.querySelectorAll("video").forEach(v=>{
    v.pause();
    v.currentTime = 0;
  });
}


/* =========================
   SLIDER CONTROL
========================= */

function updateSlide(){

  slidesContainer.style.transform =
    `translateX(-${currentSlide * 100}%)`;

  document.querySelectorAll("video").forEach(v=>{
    v.pause();
    v.currentTime = 0;
  });

  const active = slidesContainer.children[currentSlide];

  if(active){
    const video = active.querySelector("video");
    if(video){
      video.play();
    }
  }
}

function nextSlide(){
  currentSlide = (currentSlide + 1) % currentMedia.length;
  updateSlide();
}

function prevSlide(){
  currentSlide =
    (currentSlide - 1 + currentMedia.length) % currentMedia.length;
  updateSlide();
}


/* Click ngoài popup để đóng */
window.onclick = function(e){
  if(e.target.id === "popup"){
    closePopup();
  }
}
