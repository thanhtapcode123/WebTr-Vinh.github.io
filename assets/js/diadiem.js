 let currentSlide = 0;
let currentImages = [];

const modal = document.getElementById("modal");
const slidesContainer = document.querySelector(".slides");
const contentBox = document.querySelector(".content");

/* =========================
   DATA HÌNH ẢNH + VIDEO
========================= */

const imageData = [
  // 0 - Ba Động
  [
    { type: "image", src: "assets/images/badong1.png"},
    { type: "image", src: "assets/images/badong2.png" },
    { type: "youtube", src: "https://www.youtube.com/watch?v=Xyce-y4w6t8" }, // 👈 video thay ảnh
  ],

  // 1 - Ao Bà Om
  [
    { type: "image", src: "assets/images/aobaom1.jpg" },
    { type: "image", src: "assets/images/aobaom2.jpg" },
    { type: "youtube", src: "https://www.youtube.com/watch?v=HmDEUBO3y1Q" }, // 👈 video thay ảnh
  ],

  // 2 CU lao long tri
  [
    { type: "image", src: "assets/images/culaolongtri1.jpg" },
    { type: "image", src: "assets/images/culaolongtri2.jpg" },
    { type: "youtube", src: "https://www.youtube.com/watch?v=WotfJC7wkGY" }, // 👈 video thay ảnh    
  ],

  // 3 Thien vien truc lam tra vinh
  [
    { type: "image", src: "assets/images/thienvientruclamtravinh1.jpg" },
    { type: "image", src: "assets/images/thienvientruclamtravinh2.jpg" },
    { type: "youtube", src: "https://www.youtube.com/watch?v=Ez7m5CWLd10" }, // 👈 video thay ảnh    
  ],

  // 4 Den tho bac ho
  [
    { type: "image", src: "assets/images/denthobac1.jpg" },
    { type: "image", src: "assets/images/denthobac2.jpg" },
    { type: "youtube", src: "https://www.youtube.com/watch?v=JP1uHt-ZLNI" }, // 👈 video thay ảnh     
  ]
];


/* =========================
   DATA NỘI DUNG
========================= */

const contentData = [
  `
<h2 style="text-align:center; font-style:italic;">BA ĐỘNG</h2>

<p><strong>- Tọa lạc:</strong> 
xã Trường Long Hòa, thị xã Duyên Hải, tỉnh Trà Vinh;
cách trung tâm TP. Trà Vinh khoảng 50-55 km.
</p>
<p><strong>- Vì sao nổi tiếng:</strong> 
Là bãi biển đẹp và hoang sơ của Trà Vinh, nổi bật với bờ cát dài, 
hàng phi lao xanh mát và không gian biển yên bình đặc trưng vùng Đồng bằng sông Cửu Long.
</p>

<p><strong>- Điều gì đặc biệt:</strong></p>

<ul>
  <li><strong>Thiên nhiên:</strong> 
    Bãi cát trải dài hơn 10km, gió biển mát rượi quanh năm, 
    hàng dương ven biển tạo khung cảnh thơ mộng.
  </li>

  <li><strong>Trải nghiệm:</strong> 
    Tắm biển, ngắm bình minh – hoàng hôn, 
    cắm trại, picnic và thưởng thức hải sản tươi sống.
  </li>

  <li><strong>Cảnh quan độc đáo:</strong> 
    Gần khu điện gió với những tua-bin khổng lồ, 
    là background sống ảo được nhiều du khách yêu thích.
  </li>
</ul>

<p><strong>- Những giá trị nổi bật:</strong></p>

<ul>
  <li><strong>Giá trị du lịch:</strong> 
    Một trong những bãi biển hiếm hoi của miền Tây Nam Bộ, 
    phù hợp nghỉ dưỡng cuối tuần cùng gia đình và bạn bè.
  </li>

  <li><strong>Không gian thiên nhiên:</strong> 
    Không khí trong lành, yên tĩnh, vẫn giữ được nét đẹp hoang sơ.
  </li>
</ul>

<p><strong>+ Địa điểm sống ảo:</strong></p>

<ul>
  <li>Hoàng hôn trên biển và rặng phi lao là góc chụp ảnh được yêu thích.</li>
  <li>Khu điện gió gần biển tạo khung cảnh hiện đại pha thiên nhiên.</li>
</ul>

<p><strong>+ Nên đi lúc nào:</strong></p>

<ul>
  <li><strong>Mùa khô (tháng 12 – tháng 4):</strong> 
    Thời tiết đẹp, biển êm, thích hợp tham quan và chụp ảnh.
  </li>

  <li><strong>Cuối tuần:</strong> 
    Phù hợp dã ngoại, thư giãn và tận hưởng không khí biển.
  </li>
</ul>
`,

`


  <h2 style="text-align:center; font-style:italic;">AO BÀ OM</h2>

  <p><strong>- Tọa lạc:</strong> khóm 3, phường 8, thành phố Trà Vinh, tỉnh Trà Vinh, Cách trung tâm khoảng 5-7 km.</p>

  <p><strong>- Vì sao nổi tiếng:</strong> Nổi tiếng với vẻ đẹp độc đáo của một ao nước ngọt hình vuông
  và những cây cổ thụ rễ kỳ lạ. Đây còn là di tích lịch sử - văn hóa cấp quốc gia.</p>

  <p><strong>- Điều đặc biệt:</strong></p>

  <ul>
    <li><strong>Thiên nhiên:</strong> Mặt nước xanh biếc, phẳng lặng được bao bọc bởi hàng trăm cây cổ thụ lâu năm.</li>
    <li><strong>Truyền thuyết:</strong> Gắn liền với câu chuyện về trí tuệ và sự khéo léo của người phụ nữ Khmer.</li>
    <li><strong>Di tích:</strong> Thuộc quần thể gồm chùa Âng và Bảo tàng Văn hóa Khmer.</li>
  </ul>
  <p><strong>+ Nên đi lúc nào:</strong></p>

<ul>
  <li>
    <strong>Dịp lễ hội Ok Om Bok:</strong> 
    Vào rằm tháng 10 âm lịch hằng năm, Ao Bà Om trở nên náo nhiệt 
    và đầy màu sắc với các hoạt động văn hóa truyền thống của người Khmer.
  </li>

  <li>
    <strong>Cuối tuần:</strong> 
    Bạn có thể ghé thăm để hóng gió, picnic hoặc đơn giản là thư giãn 
    vào những ngày cuối tuần.
  </li>
</ul>
  `,

  

 `
<h2 style="text-align:center; font-style:italic;">CÙ LAO LONG TRỊ</h2>

<p><strong>- Tọa lạc:</strong> 
Xã Long Đức, thành phố Trà Vinh, tỉnh Trà Vinh; 
nằm giữa sông Cổ Chiên, cách trung tâm thành phố khoảng 3–4km.
</p>

<p><strong>- Vì sao nổi tiếng:</strong> 
Là điểm du lịch sinh thái đặc trưng của Trà Vinh, nổi bật với không gian sông nước hữu tình, 
vườn cây ăn trái xanh mát và đời sống miệt vườn đậm chất Nam Bộ.
</p>

<p><strong>- Điều gì đặc biệt:</strong></p>

<ul>
  <li><strong>Thiên nhiên:</strong> 
    Không gian xanh mát quanh năm, kênh rạch chằng chịt, 
    vườn chôm chôm, nhãn, mận và nhiều loại trái cây đặc sản.
  </li>

  <li><strong>Trải nghiệm:</strong> 
    Đi xuồng tham quan cù lao, thưởng thức trái cây tại vườn, 
    câu cá, dã ngoại và tìm hiểu đời sống người dân địa phương.
  </li>

  <li><strong>Văn hóa miệt vườn:</strong> 
    Mang đậm nét sinh hoạt truyền thống vùng sông nước, 
    thân thiện và mộc mạc.
  </li>
</ul>

<p><strong>- Những giá trị nổi bật:</strong></p>

<ul>
  <li><strong>Giá trị du lịch sinh thái:</strong> 
    Là điểm đến lý tưởng cho du khách yêu thiên nhiên và muốn trải nghiệm cuộc sống miệt vườn.
  </li>

  <li><strong>Không gian yên bình:</strong> 
    Không khí trong lành, tránh xa sự ồn ào của phố thị.
  </li>
</ul>

<p><strong>+ Địa điểm sống ảo:</strong></p>

<ul>
  <li>Những con đường nhỏ rợp bóng cây và khung cảnh sông nước thơ mộng.</li>
  <li>Vườn trái cây xanh mát tạo background tự nhiên, gần gũi.</li>
</ul>

<p><strong>+ Nên đi lúc nào:</strong></p>

<ul>
  <li><strong>Mùa trái cây (tháng 5 – tháng 8):</strong> 
    Thời điểm vườn cây sai quả, thích hợp tham quan và thưởng thức tại chỗ.
  </li>

  <li><strong>Cuối tuần:</strong> 
    Phù hợp dã ngoại, thư giãn cùng gia đình và bạn bè.
  </li>
</ul>
`,



 `
<h2 style="text-align:center; font-style:italic;">THIỀN VIỆN TRÚC LÂM TRÀ VINH</h2>

<p><strong>- Tọa lạc:</strong> 
Ấp Khoán Tiều, xã Trường Long Hòa, thị xã Duyên Hải, tỉnh Trà Vinh
nằm gần biển Ba Động, cách trung tâm thành phố Trà Vinh khoảng 55km.
</p>

<p><strong>- Vì sao nổi tiếng:</strong> 
Là công trình Phật giáo lớn theo hệ phái Trúc Lâm Yên Tử tại Trà Vinh, 
nổi bật với kiến trúc trang nghiêm, không gian thanh tịnh và vị trí gần biển thoáng đãng.
</p>

<p><strong>- Điều gì đặc biệt:</strong></p>

<ul>
  <li><strong>Kiến trúc:</strong> 
    Được xây dựng theo phong cách truyền thống của Thiền phái Trúc Lâm 
    với chánh điện rộng lớn, mái cong đặc trưng và khuôn viên hài hòa.
  </li>

  <li><strong>Không gian tâm linh:</strong> 
    Không khí yên bình, thích hợp thiền định, tham quan và chiêm bái.
  </li>

  <li><strong>Cảnh quan:</strong> 
    Khuôn viên rộng rãi, cây xanh bao quanh tạo cảm giác thanh tịnh, 
    gần gũi với thiên nhiên.
  </li>
</ul>

<p><strong>- Những giá trị nổi bật:</strong></p>

<ul>
  <li><strong>Giá trị tâm linh:</strong> 
    Là nơi sinh hoạt Phật giáo quan trọng của người dân địa phương.
  </li>

  <li><strong>Giá trị kiến trúc:</strong> 
    Công trình quy mô lớn, góp phần làm phong phú thêm cảnh quan đô thị Duyên Hải.
  </li>
</ul>

<p><strong>+ Địa điểm sống ảo:</strong></p>

<ul>
  <li>Chánh điện uy nghiêm và cổng tam quan là góc chụp ảnh được nhiều du khách yêu thích.</li>
  <li>Khuôn viên rộng với cây xanh và lối đi lát đá tạo khung hình trang nhã, thanh tịnh.</li>
</ul>

<p><strong>+ Nên đi lúc nào:</strong></p>

<ul>
  <li><strong>Các dịp lễ Phật giáo:</strong> 
    Như lễ Vu Lan, Phật Đản để cảm nhận không khí trang nghiêm và ý nghĩa.
  </li>

  <li><strong>Cuối tuần:</strong> 
    Thích hợp tham quan, vãn cảnh và tìm không gian thư giãn yên bình.
  </li>
</ul>
`,




 `
<h2 style="text-align:center; font-style:italic;">DI TÍCH ĐỀN THỜ BÁC HỒ</h2>

<p><strong>- Tọa lạc:</strong> 
Ấp Vĩnh Hội, xã Long Đức, thành phố Trà Vinh, tỉnh Trà Vinh; 
cách trung tâm thành phố khoảng 5km.
</p>

<p><strong>- Vì sao nổi tiếng:</strong> 
Là nơi nhân dân Trà Vinh lập đền thờ Chủ tịch Hồ Chí Minh 
ngay sau khi Người qua đời (1969), thể hiện lòng kính yêu sâu sắc của nhân dân miền Nam đối với Bác.
</p>

<p><strong>- Điều gì đặc biệt:</strong></p>

<ul>
  <li><strong>Giá trị lịch sử:</strong> 
    Được xây dựng trong thời kỳ kháng chiến chống Mỹ, 
    từng bị địch phá hoại nhiều lần nhưng vẫn được nhân dân bảo vệ và trùng tu.
  </li>

  <li><strong>Không gian trang nghiêm:</strong> 
    Khu đền được xây dựng khang trang, có nhà trưng bày tư liệu, hình ảnh về cuộc đời và sự nghiệp của Bác Hồ.
  </li>

  <li><strong>Khuôn viên rộng rãi:</strong> 
    Có nhiều cây xanh, tạo không gian yên tĩnh và trang trọng.
  </li>
</ul>

<p><strong>- Những giá trị nổi bật:</strong></p>

<ul>
  <li><strong>Giá trị lịch sử - cách mạng:</strong> 
    Là di tích cấp quốc gia, ghi dấu tinh thần yêu nước và lòng trung thành với Bác Hồ.
  </li>

  <li><strong>Giá trị giáo dục:</strong> 
    Là địa điểm tham quan, học tập truyền thống cho học sinh, sinh viên và du khách.
  </li>
</ul>

<p><strong>+ Địa điểm tham quan:</strong></p>

<ul>
  <li>Khu đền chính thờ Bác Hồ.</li>
  <li>Nhà trưng bày hình ảnh, tư liệu lịch sử.</li>
  <li>Khuôn viên cây xanh, bia tưởng niệm.</li>
</ul>

<p><strong>+ Nên đi lúc nào:</strong></p>

<ul>
  <li><strong>Ngày 19/5 và 2/9:</strong> 
    Các dịp kỷ niệm lớn, không khí trang nghiêm và ý nghĩa.
  </li>

  <li><strong>Trong năm:</strong> 
    Phù hợp tham quan, tìm hiểu lịch sử và giáo dục truyền thống.
  </li>
</ul>
`,

];



/* =========================
   MỞ MODAL
========================= */

function openModal(index){

  modal.style.display = "flex";
  currentSlide = 0;
  currentImages = imageData[index];

  slidesContainer.innerHTML = "";

  currentImages.forEach(item => {

    if(item.type === "image"){
      slidesContainer.innerHTML += `
        <img src="${item.src}">
      `;
    }

    if(item.type === "video"){
      slidesContainer.innerHTML += `
        <video controls>
          <source src="${item.src}" type="video/mp4">
        </video>
      `;
    }
    else if(item.type === "youtube"){   // 👈 THÊM XỬ LÝ YOUTUBE
    // Chuyển đổi link sang dạng embed
    let embedUrl = item.src;
    if(embedUrl.includes("youtube.com/watch?v=")){
      embedUrl = embedUrl.replace("watch?v=", "embed/");
      // Loại bỏ tham số phụ (nếu có)
      const ampIndex = embedUrl.indexOf("&");
      if(ampIndex !== -1) embedUrl = embedUrl.substring(0, ampIndex);
    } else if(embedUrl.includes("youtu.be/")){
      embedUrl = embedUrl.replace("youtu.be/", "youtube.com/embed/");
    }
    slidesContainer.innerHTML += `
      <iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>
    `;
  }
});
  contentBox.innerHTML = contentData[index];

  // ===== STICKER =====
  const oldSticker = document.querySelector(".sticker-dynamic");
  if(oldSticker) oldSticker.remove();

  const sticker = document.createElement("img");
  sticker.src = stickerData[index];
  sticker.classList.add("sticker-dynamic");

  document.querySelector(".slider").appendChild(sticker);

  updateSlide();
}


/* =========================
   ĐÓNG MODAL
========================= */

function closeModal(){
  modal.style.display = "none";

  // dừng tất cả video khi đóng
  document.querySelectorAll("video").forEach(v=>{
    v.pause();
  });
}


/* =========================
   SLIDER
========================= */

function updateSlide(){

  slidesContainer.style.transform = 
    `translateX(-${currentSlide * 100}%)`;

  // Dừng tất cả video
  document.querySelectorAll("video").forEach(v=>{
    v.pause();
  });

  // Nếu slide hiện tại là video → tự play
  const active = slidesContainer.children[currentSlide];

  if(active && active.tagName === "VIDEO"){
    active.play();
  }
}


function nextSlide(){
  currentSlide = (currentSlide + 1) % currentImages.length;
  updateSlide();
}

function prevSlide(){
  currentSlide = 
    (currentSlide - 1 + currentImages.length) % currentImages.length;
  updateSlide();
}