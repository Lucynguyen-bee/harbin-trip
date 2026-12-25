import {createWeather,WEATHER_DAYS,WEATHER_PLACES} from "./weather.js";
{
/* ---------------- DỮ LIỆU CHUYẾN ĐI ---------------- */
const DAYS=[
{n:1,title:"Hà Nội → Cáp Nhĩ Tân",img:"wm-sophia-07",route:"Bay qua Thành Đô",dist:"~7h bay + quá cảnh",veh:"Máy bay",meals:"Ăn tối",stay:"Taiping Lake Hot Spring Hotel (5★ địa phương) hoặc tương đương",wx:{hi:-13,lo:-24,where:"Cáp Nhĩ Tân"},
 outfit:"Tối đến nơi đã −20°C. Mặc sẵn lớp giữ nhiệt bên trong, để áo phao + mũ + găng trong balo xách tay, mặc vào trước khi ra khỏi sân bay.",
 stops:[
 {id:"d1-tap",g:["wm-hanoi-01","wm-hanoi-02"],t:"05:00",n:"Tập trung tại Vietravel",d:"Số 3 Hai Bà Trưng, phường Cửa Nam. Xe đưa đoàn ra Nội Bài."},
 {id:"d1-bay",g:["wm-noibai-01"],t:"09:00",n:"Sân bay Nội Bài · Bay đi Thành Đô",d:"Bay 3U3906 từ Nội Bài đến Thành Đô (09:00–12:10)."},
 {id:"d1-ctu",g:["wm-chengdu-02"],t:"12:10",n:"Quá cảnh sân bay Thành Đô",d:"Nối chuyến 3U6805 đi Cáp Nhĩ Tân (14:25–18:15). Hành lý chuyển thẳng, không cần lấy ở Thành Đô."},
 {id:"d1-den",g:["wm-harbinair-01","wm-harbinair-03"],t:"18:20",n:"Đến sân bay Thái Bình, Cáp Nhĩ Tân",d:"Làm thủ tục nhập cảnh. Cáp Nhĩ Tân là thủ phủ tỉnh Hắc Long Giang.",ll:[45.62,126.25],m:"r",f:"Cáp Nhĩ Tân từng có cộng đồng người Nga rất đông đầu thế kỷ 20, nên hay được gọi là “Moscow phương Đông”."},
 {id:"d1-toi",g:["wm-food-guobao-01"],t:"19:30",n:"Ăn tối, nhận phòng",d:"Hướng dẫn viên địa phương đón đoàn đi ăn tối rồi về khách sạn nghỉ."}]},
{n:2,title:"Khu trượt tuyết Yabuli",img:"wm-yabuli-00",route:"Cáp Nhĩ Tân → Yabuli",dist:"210 km · 3–3,5 tiếng",veh:"Ô tô",meals:"Sáng, trưa, tối",stay:"Yabuli Cloud Pine Resort hoặc tương đương",wx:{hi:-13,lo:-26,where:"Yabuli"},
 outfit:"Ngày trượt tuyết: quần chống thấm hoặc quần trượt tuyết, găng chống nước, kính chống chói. Tránh quần jeans vì ướt là lạnh buốt.",
 stops:[
 {id:"d2-sang",g:["wm-food-bf-01","wm-food-bf-02"],t:"07:00",n:"Ăn sáng, trả phòng",d:"Chuẩn bị đồ trượt tuyết trong balo đi ngày."},
 {id:"d2-di",g:["wm-yabuli-12"],t:"08:00",n:"Khởi hành đi Yabuli",d:"Đường cao tốc xuyên rừng tuyết, khoảng 3–3,5 tiếng."},
 {id:"d2-yab",t:"12:00",n:"Khu nghỉ dưỡng trượt tuyết quốc tế Yabuli",d:"Ăn trưa tại nhà hàng khu thắng cảnh, sau đó tham quan, chụp ảnh.",g:["wm-yabuli-00","wm-yabuli-05","wm-yabuli-11"],ll:[44.77,128.47],m:"r",f:"Yabuli từng tổ chức Đại hội Thể thao Mùa đông châu Á 1996, Universiade Mùa đông 2009, và các môn trượt tuyết núi cao của Á vận hội Mùa đông Cáp Nhĩ Tân 2025."},
 {id:"d2-ski",g:["wm-yabuli-07", "wm-yabuli-06"],t:"~13:30",n:"2 tiếng trượt tuyết",d:"Đã gồm giày, ván và gậy trượt. Người mới nên nhờ hướng dẫn tại chỗ và chọn dốc cho người mới tập.",inc:"Đã gồm trong tour"},
 {id:"d2-ngua",g: ["xe-ngua", "xe-ngua-1"],t:"~16:00",n:"Xe trượt tuyết ngựa kéo",d:"Phương tiện đặc trưng của vùng Đông Bắc từ khoảng 200 năm trước.",opt:"Tự túc 200 ¥"},
 {id:"d2-toi", img: "yabuli-cloud-pine-resort", t:"~18:00",n:"Ăn tối, nghỉ đêm tại Yabuli",d:"Ngủ ngay trong khu trượt tuyết lớn nhất vùng Cáp Nhĩ Tân."}]},
{n:3,title:"Làng Tuyết cổ tích",img:"wm-langtuyet-13",route:"Yabuli → Ga Yaxue → Làng Tuyết",dist:"90 km · 2,5–3 tiếng",veh:"Ô tô",meals:"Sáng, trưa, tối",stay:"Homestay Làng Tuyết (Xuexiang Linjia Meiyuan, Love Dogxiongling Inn hoặc tương đương)",wx:{hi:-15,lo:-28,where:"Làng Tuyết"},
 outfit:"Ngày lạnh nhất chuyến. Buổi tối làng lên đèn: áo phao màu nổi (đỏ, vàng, trắng kem) lên hình rất đẹp giữa tuyết trắng và đèn lồng đỏ. Thêm miếng dán giữ nhiệt ở lưng và bàn chân.",
 stops:[
 {id:"d3-sang",t:"07:00",n:"Ăn sáng giữa rừng tuyết",d:"Trả phòng, lên đường đi Làng Tuyết."},
 {id:"d3-hl",g:["wm-ref-snow-valley","wm-ref-tubing"],t:"~09:00",n:"Ga Yaxue · Hành lang tuyết Họa Lang",d:"Trải nghiệm xe kéo trượt tuyết và vòng quay trượt tuyết, trị giá 380 ¥.",inc:"Đã gồm trong tour",ll:[44.6,128.36],m:"r",f:"Tên “Yaxue” ghép từ chữ đầu của Yabuli (Á) và Xuexiang (Tuyết Hương), hai đầu của cung đường tuyết này."},
 {id:"d3-datu",g:["wm-ref-snowmobile"],t:"~10:30",n:"Mô tô tuyết lên đỉnh Đại Đồ Đỉnh Tử",d:"Xe kéo + mô tô trượt tuyết lên một trong những đỉnh cao nhất Hắc Long Giang, ngắm toàn cảnh rừng phủ tuyết.",opt:"Tự túc 480 ¥",ll:[44.46,128.08],m:"r",f:"Đại Đồ Đỉnh Tử cao khoảng 1.690 m, thường được xem là đỉnh cao nhất tỉnh Hắc Long Giang."},
 {id:"d3-trua",g:["wm-food-guobao-02"],t:"12:00",n:"Ăn trưa tại nhà hàng",d:""},
 {id:"d3-lang",t:"18:30",n:"Làng Tuyết Hương lên đèn",d:"Ăn tối, dạo làng dưới ánh đèn lồng và tuyết rơi, ngồi uống trà nóng ngắm tuyết. Nghỉ đêm trong homestay.",g:["wm-langtuyet-13","wm-langtuyet-06","wm-langtuyet-11","wm-langtuyet-05","wm-xuexiang-01"],ll:[44.39,128.27],m:"r",f:"Tuyết ở đây rơi tới 7 tháng mỗi năm và ẩm, dính nên đọng thành những “cây nấm tuyết” tròn trên mái nhà. Ngôi làng nổi tiếng sau khi show “Bố ơi mình đi đâu thế” bản Trung quay tại đây năm 2013."},
 {id:"d3-nuoc",g:["wm-xuexiang-water"],img:"te-nuoc",t:"~20:00",n:"Thử “tạt nước sôi thành tuyết”",d:"Ở −25°C, ca nước sôi hất lên trời biến thành mây băng tức thì. Hất theo chiều gió, tránh xa người khác."}]},
{n:4,title:"Phố Trung Ương & Thế giới Băng Tuyết",img:"wm-bangtuyet-09",route:"Làng Tuyết → Cáp Nhĩ Tân",dist:"~4–5 tiếng xe",veh:"Ô tô",meals:"Sáng, trưa, tối (buffet nướng)",stay:"Taiping Lake Hot Spring Hotel hoặc tương đương",wx:{hi:-13,lo:-24,where:"Cáp Nhĩ Tân"},
 outfit:"Đi bộ cả ngày, tối đứng lâu ngoài trời ở Thế giới Băng Tuyết. Mặc dày nhất, boot đế chống trượt (đá lát và mặt băng rất trơn), mang sạc dự phòng trong túi áo trong.",
 stops:[
 {id:"d4-sang",g:["wm-food-bf-05"],t:"07:00",n:"Ăn sáng, về Cáp Nhĩ Tân",d:""},
 {id:"d4-pho",t:"~11:30",n:"Phố đi bộ Trung Ương",d:"71 toà nhà phong cách châu Âu, 13 công trình Phục hưng, Baroque, Chiết trung được bảo tồn. Thử kem que và xúc xích đỏ nóng.",g:["wm-trungson-00","wm-trungson-07","wm-trungson-08","wm-trungson-11"],ll:[45.773,126.616],m:"c",f:"Mặt phố lát đá vuông từ năm 1924. Kem Madie'er bán ở đây từ năm 1906, người địa phương ăn kem ngay giữa trời −20°C."},
 {id:"d4-stalin",t:"~12:00",n:"Công viên Stalin & Tháp tưởng niệm lũ lụt",d:"Dải công viên ven sông Tùng Hoa với tháp kiểu Hy Lạp – La Mã và nhiều tượng điêu khắc.",g:["wm-river-00"],ll:[45.781,126.62],m:"c",f:"Tháp được dựng năm 1958 để ghi nhớ lần thành phố chống trận lũ lớn năm 1957. Mùa đông, mặt sông đóng băng dày, người dân trượt băng và chơi xe trượt ngay trên sông."},
 {id:"d4-choco",t:"~12:30",n:"Bảo tàng Socola thủ công Nga",d:"Nếm thử socola làm thủ công theo công thức kiểu Nga.",ll:[45.768,126.608],m:"c"},
 {id:"d4-trua",g:["wm-food-guobao-03"],t:"~13:00",n:"Ăn trưa",d:""},
 {id:"d4-nhahat",t:"~14:30",n:"Nhà hát lớn Cáp Nhĩ Tân",d:"Tham quan bên ngoài công trình kiến trúc uốn lượn như đồi tuyết.",g:["wm-opera-01","wm-opera-06","wm-opera-05"],ll:[45.806,126.596],m:"c",f:"Do văn phòng MAD của kiến trúc sư Mã Nham Tùng thiết kế, hoàn thành năm 2015, nằm giữa vùng đất ngập nước phía bắc sông."},
 {id:"d4-bang",t:"~16:00",n:"Thế giới Băng Tuyết",d:"Tượng băng khổng lồ phát sáng, cầu trượt băng và nhiều trò mùa đông. Đẹp nhất khi trời tối hẳn, khoảng sau 16:30.",g:["wm-bangtuyet-09","wm-bangtuyet-15","wm-bangtuyet-10","wm-bangtuyet-19"],inc:"Đã gồm vé",ll:[45.792,126.563],m:"c",f:"Lễ hội bắt đầu từ năm 1999 để đón thiên niên kỷ mới. Các khối băng được cắt từ chính mặt sông Tùng Hoa đóng băng."},
 {id:"d4-bbq",g:["wm-food-bbq-01","wm-food-bbq-02"],t:"20:00",n:"Buffet thịt nướng Đông Bắc",d:"Kết thúc ngày bằng bữa nướng nóng hổi."}]},
{n:5,title:"Volga Manor & phố cổ",img:"volga",route:"Cáp Nhĩ Tân ↔ Volga Manor",dist:"~1 tiếng mỗi chiều",veh:"Ô tô",meals:"Sáng, trưa, tối (lẩu Shangri-La)",stay:"Taiping Lake Hot Spring Hotel hoặc tương đương",wx:{hi:-13,lo:-24,where:"Cáp Nhĩ Tân"},
 outfit:"Nền kiến trúc Nga: thử măng tô dạ dài, mũ lông, khăn choàng hoặc khăn họa tiết, giữ nhiệt bên trong. Tối ăn lẩu trong nhà ấm, nên chọn lớp giữa dễ cởi.",
 stops:[
 {id:"d5-sang",g:["wm-food-bf-03"],t:"07:30",n:"Ăn sáng",d:""},
 {id:"d5-volga",t:"08:30",n:"Trang trại Volga Manor",d:"Công viên Nga thu nhỏ, điểm du lịch 5A quốc gia, cảnh quan và kiến trúc Nga.",img:"volga-2",inc:"Đã gồm vé",ll:[45.56,126.9],m:"r",f:"Nhà thờ Thánh Nicholas bằng gỗ gốc từng là biểu tượng đầu tiên của Cáp Nhĩ Tân, dựng khoảng năm 1900. Nhà thờ bị phá năm 1966, và bản phục dựng ở Volga Manor hoàn thành năm 2007."},
 {id:"d5-push",t:"~10:15",n:"Nhà triển lãm Pushkin",d:"Tranh, tượng và hiện vật về cuộc đời, sự nghiệp của Pushkin và văn hoá Nga. Thử vodka."},
 {id:"d5-trua",g:["wm-food-bbq-02"],t:"12:00",n:"Ăn trưa",d:""},
 {id:"d5-cau",t:"~13:45",n:"Cầu kính đường sắt Trung Đông",d:"Cầu sắt cũ bắc qua sông Tùng Hoa, nay thành lối đi bộ có sàn kính.",g:["wm-bridge-05","wm-bridge-07"],ll:[45.785,126.633],m:"c",f:"Cầu xây năm 1900–1901, là cây cầu đầu tiên bắc qua sông Tùng Hoa. Tàu ngừng chạy năm 2014, và cầu mở lại cho người đi bộ từ năm 2016."},
 {id:"d5-sophia",t:"~14:45",n:"Quảng trường Nhà thờ Sophia",d:"Nay là Bảo tàng nghệ thuật kiến trúc Cáp Nhĩ Tân. Lên đèn lúc chạng vạng là đẹp nhất.",g:["wm-sophia-00","wm-sophia-07","wm-sophia-11"],ll:[45.77,126.627],m:"c",f:"Nhà thờ gỗ ban đầu dựng năm 1907 cho quân Nga. Toà gạch đỏ ngày nay xây từ 1923 đến 1932, cao hơn 50 m, được coi là nhà thờ Chính thống giáo lớn nhất Viễn Đông."},
 {id:"d5-daowai",t:"~15:45",n:"Phố cổ Baroque Trung Hoa (Lão Đạo Ngoại)",d:"Mua quà lưu niệm, ăn vặt.",g:["wm-daowai-01"],ll:[45.779,126.648],m:"c",f:"Khu phố do thương nhân Trung Hoa xây những năm 1920: mặt tiền kiểu Baroque phương Tây nhưng trang trí hoa mẫu đơn, con dơi và chữ Hán."},
 {id:"d5-lau",g:["wm-food-hotpot-02"],t:"~18:00",n:"Lẩu Cung điện băng Shangri-La",d:"Bữa lẩu tặng kèm của tour, ngồi trong không gian dựng bằng băng.",inc:"Quà tặng tour",ll:[45.776,126.6],m:"c",f:"Không gian được dựng lại từ băng mỗi mùa đông, nên bên trong vẫn dưới 0°C. Nồi lẩu nóng giữa căn phòng băng chính là điểm thú vị."}]},
{n:6,title:"Cáp Nhĩ Tân → Hà Nội",img:"",route:"Bay qua Thành Đô",dist:"Cả ngày di chuyển",veh:"Máy bay",meals:"Ăn sáng đóng hộp",stay:"Nghỉ ở khách sạn gần sân bay Thành Đô khi quá cảnh",wx:{hi:10,lo:4,where:"Thành Đô",hi2:20,lo2:15,where2:"Hà Nội"},
 outfit:"Dậy 03:30, bay cả ngày, về Hà Nội ấm hơn 30–40°C. Mặc theo lớp thoải mái, gập áo phao bỏ balo hoặc vali.",
 stops:[
 {id:"d6-ra",g:["wm-food-bf-air","wm-harbinair-02"],t:"03:30",n:"Trả phòng, ra sân bay",d:"Ăn sáng đóng hộp của khách sạn. Bay 3U6810 (07:10–11:40) đi Thành Đô."},
 {id:"d6-ctu",g:["wm-chengdu-01","wm-chengdu-02"],t:"11:40",n:"Quá cảnh Thành Đô",d:"Lấy hành lý, check-in lại. Đoàn được nghỉ ở khách sạn gần sân bay."},
 {id:"d6-han",g:["wm-noibai-02"],t:"22:00",n:"Về tới Nội Bài",d:"Bay 3U3905 (20:40–22:00). Xe Vietravel đưa về điểm hẹn ban đầu."}]}
];
const CR={"wm-sophia-00": {"t": "201907 Saint Sophia Cathedral, Harbin under renovation", "a": "Jonashtand", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:201907_Saint_Sophia_Cathedral,_Harbin_under_renovation.jpg"}, "wm-sophia-07": {"t": "Saint Sophia Cathedral, Harbin 6", "a": "闫恩铭 / Enming Yan", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Saint_Sophia_Cathedral,_Harbin_6.jpg"}, "wm-sophia-11": {"t": "Harbin Saint Sophia Cathedral 2017 summer", "a": "Amarespeco", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Saint_Sophia_Cathedral_2017_summer.jpg"}, "wm-trungson-00": {"t": "Zhongyang Street, Central Street, Harbin 06.01.2026", "a": "SmallSonMarex", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Zhongyang_Street,_Central_Street,_Harbin_06.01.2026.jpg"}, "wm-trungson-07": {"t": "Central Street (Zhongyang Dajie), Harbin 15 Road sign", "a": "闫恩铭 / Enming Yan", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_15_Road_sign.jpg"}, "wm-trungson-11": {"t": "Central Street (Zhongyang Dajie), Harbin 12 Ice (snow) sculpture", "a": "闫恩铭 / Enming Yan", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_12_Ice_(snow)_sculpture.jpg"}, "wm-trungson-08": {"t": "Central Street (Zhongyang Dajie), Harbin 13 Ice (snow) sculpture", "a": "闫恩铭 / Enming Yan", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_13_Ice_(snow)_sculpture.jpg"}, "wm-bangtuyet-09": {"t": "Harbin Grand Icy World 2014-02 10", "a": "Tomskyhaha", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_10.jpg"}, "wm-bangtuyet-15": {"t": "Harbin Grand Icy World 2014-02 16", "a": "Tomskyhaha", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_16.jpg"}, "wm-bangtuyet-10": {"t": "Harbin Grand Icy World 2014-02 11", "a": "Tomskyhaha", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_11.jpg"}, "wm-bangtuyet-19": {"t": "Harbin Grand Icy World 2014-02 20", "a": "Tomskyhaha", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_20.jpg"}, "wm-langtuyet-13": {"t": "Xuexiang 3", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_3.jpg"}, "wm-langtuyet-06": {"t": "Xuexiang 14", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_14.jpg"}, "wm-langtuyet-11": {"t": "Xuexiang 19", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_19.jpg"}, "wm-langtuyet-12": {"t": "Xuexiang 2", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_2.jpg"}, "wm-langtuyet-05": {"t": "Xuexiang 13", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_13.jpg"}, "wm-yabuli-00": {"t": "Yabuli Ski Resort", "a": "Cameraton Cleric", "l": "CC BY-SA 3.0", "p": "https://commons.wikimedia.org/wiki/File:Yabuli_Ski_Resort.jpg"}, "wm-yabuli-05": {"t": "亚布力风光 - panoramio - 江上清风1961 (6)", "a": "江上清风1961", "l": "CC BY 3.0", "p": "https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E5%B8%83%E5%8A%9B%E9%A3%8E%E5%85%89_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(6).jpg"}, "wm-yabuli-11": {"t": "亚布力风光 - panoramio - 江上清风1961 (16)", "a": "江上清风1961", "l": "CC BY 3.0", "p": "https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E5%B8%83%E5%8A%9B%E9%A3%8E%E5%85%89_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(16).jpg"}, "wm-daowai-01": {"t": "Chinese Baroque Street Harbin", "a": "Mmuayy13", "l": "CC BY 4.0", "p": "https://commons.wikimedia.org/wiki/File:Chinese_Baroque_Street_Harbin.jpg"}, "wm-opera-06": {"t": "Harbin Grand Theatre 8", "a": "EditQ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Theatre_8.jpg"}, "wm-opera-01": {"t": "Harbin Grand Theatre 2", "a": "EditQ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Theatre_2.jpg"}, "wm-opera-05": {"t": "Harbin Grand Theatre 7", "a": "EditQ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Grand_Theatre_7.jpg"}, "wm-bridge-05": {"t": "Songhua River Railway Bridge 1", "a": "EditQ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Songhua_River_Railway_Bridge_1.jpg"}, "wm-bridge-07": {"t": "滨洲线松花江铁路桥 20120704", "a": "xue siyang (df45086)", "l": "CC BY-SA 3.0", "p": "https://commons.wikimedia.org/wiki/File:%E6%BB%A8%E6%B4%B2%E7%BA%BF%E6%9D%BE%E8%8A%B1%E6%B1%9F%E9%93%81%E8%B7%AF%E6%A1%A5_20120704.jpg"}, "wm-river-00": {"t": "Frozen Songhua River", "a": "ChiralJon", "l": "CC BY 2.0", "p": "https://commons.wikimedia.org/wiki/File:Frozen_Songhua_River.jpg"}};
const MAPQ={"d1-den":"Harbin Taiping International Airport","d2-yab":"Yabuli Ski Resort","d3-lang":"China Snow Town Xuexiang","d4-pho":"中央大街步行街 哈尔滨","d4-stalin":"Flood Control Monument Harbin","d4-choco":"中央大街步行街 哈尔滨","d4-nhahat":"Harbin Opera House","d4-bang":"哈尔滨冰雪大世界","d5-volga":"Volga Manor Harbin","d5-push":"Volga Manor Harbin","d5-cau":"中东铁路桥 哈尔滨","d5-sophia":"Saint Sophia Cathedral Harbin","d5-daowai":"中华巴洛克 老道外 哈尔滨","d5-lau":"Shangri-La Harbin","d2-ski":"Yabuli Ski Resort","d2-ngua":"Yabuli Ski Resort","d3-nuoc":"China Snow Town Xuexiang"};
Object.assign(MAPQ,{"d1-tap":"3 Hai Bà Trưng, Cửa Nam, Hà Nội, Vietnam","d1-bay":"Noi Bai International Airport Hanoi","d1-ctu":"Chengdu airport China","d3-hl":"Yaxue Snow Corridor Heilongjiang China","d3-datu":"Datudingzi Mountain Heilongjiang China","d6-ctu":"Chengdu airport China","d6-han":"Noi Bai International Airport Hanoi"});
Object.assign(CR,{"wm-hanoi-01": {"t": "Hai Bà Trưng Street, Hanoi 01", "a": "Ltn12345", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Hai_B%C3%A0_Tr%C6%B0ng_Street,_Hanoi_01.jpg", "d": "2022-06-05"}, "wm-hanoi-02": {"t": "Hai Bà Trưng Street, Hanoi 03", "a": "Ltn12345", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Hai_B%C3%A0_Tr%C6%B0ng_Street,_Hanoi_03.jpg", "d": "2022-06-05"}, "wm-noibai-01": {"t": "Noi Bai 1", "a": "Shyamal", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Noi_Bai_1.jpg", "d": "2022-08-08"}, "wm-noibai-02": {"t": "Domestic Terminal of Noi Bai International Airport 20231213", "a": "InterEdit88", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Domestic_Terminal_of_Noi_Bai_International_Airport_20231213.jpg", "d": "2023-12-13"}, "wm-harbinair-01": {"t": "Harbin Taiping Airport Terminal 1 (53704792224)", "a": "Jeremy Thompson", "l": "CC BY 2.0", "p": "https://commons.wikimedia.org/wiki/File:Harbin_Taiping_Airport_Terminal_1_(53704792224).jpg", "d": "2024-05-06"}, "wm-harbinair-02": {"t": "哈尔滨太平机场T2航站楼出口处", "a": "Liuxingy", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E5%A4%AA%E5%B9%B3%E6%9C%BA%E5%9C%BAT2%E8%88%AA%E7%AB%99%E6%A5%BC%E5%87%BA%E5%8F%A3%E5%A4%84.jpg", "d": "2026-08-07"}, "wm-harbinair-03": {"t": "哈尔滨太平机场T2航站楼行李提取处", "a": "Liuxingy", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:%E5%93%88%E5%B0%94%E6%BB%A8%E5%A4%AA%E5%B9%B3%E6%9C%BA%E5%9C%BAT2%E8%88%AA%E7%AB%99%E6%A5%BC%E8%A1%8C%E6%9D%8E%E6%8F%90%E5%8F%96%E5%A4%84.jpg", "d": "2026-08-07"}, "wm-chengdu-01": {"t": "202309 Baggage Claim Area of CTU T2", "a": "MNXANL", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:202309_Baggage_Claim_Area_of_CTU_T2.jpg", "d": "2023-09-03"}, "wm-chengdu-02": {"t": "Chengdu Shuangliu Intl Airport Terminal 2 Exterior", "a": "Airportsimages", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Chengdu_Shuangliu_Intl_Airport_Terminal_2_Exterior.jpg", "d": "2023-12-15"}, "wm-food-guobao-01": {"t": "Guobaorou at Zhenbutong, Changchun (20220826174428)", "a": "N509FZ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Guobaorou_at_Zhenbutong,_Changchun_(20220826174428).jpg", "d": "2022-08-26"}, "wm-food-guobao-02": {"t": "清真锅包肉", "a": "UjuiUjuMandan", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:%E6%B8%85%E7%9C%9F%E9%94%85%E5%8C%85%E8%82%89.jpg", "d": "2022-04-03"}, "wm-food-guobao-03": {"t": "Liaoning-style Guobaorou at Handsome Cooking Guys, Hopson One (20230306162321)", "a": "N509FZ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Liaoning-style_Guobaorou_at_Handsome_Cooking_Guys,_Hopson_One_(20230306162321).jpg", "d": "2023-03-06"}, "wm-food-bf-01": {"t": "Chinese refreshments in 20230612", "a": "Franklin Rainier", "l": "Public domain", "p": "https://commons.wikimedia.org/wiki/File:Chinese_refreshments_in_20230612.jpg", "d": "2023-06-12"}, "wm-food-bf-02": {"t": "Doufunao at a restaurant near Wanshousi, Beijing (20230313082412)", "a": "N509FZ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Doufunao_at_a_restaurant_near_Wanshousi,_Beijing_(20230313082412).jpg", "d": "2023-03-13"}, "wm-food-bf-03": {"t": "Doufunao at Xixinlitun Breakfast (20220324073656)", "a": "N509FZ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Doufunao_at_Xixinlitun_Breakfast_(20220324073656).jpg", "d": "2022-03-24"}, "wm-food-bf-05": {"t": "Breakfast selections at a restaurant near Wanshousi, Beijing (20230313082120)", "a": "N509FZ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Breakfast_selections_at_a_restaurant_near_Wanshousi,_Beijing_(20230313082120).jpg", "d": "2023-03-13"}, "wm-food-bf-air": {"t": "3U8861 CTU to TSN Economy Class Breakfast 20241008075223", "a": "TurnOnTheNight", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:3U8861_CTU_to_TSN_Economy_Class_Breakfast_20241008075223.jpg", "d": "2024-10-08"}, "wm-food-hotpot-02": {"t": "Hot pot dinner", "a": "3steph14", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Hot_pot_dinner.jpg", "d": "2022-04-23"}, "wm-food-bbq-01": {"t": "Self-service grilled beef short ribs", "a": "Suginami", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Self-service_grilled_beef_short_ribs.jpg", "d": "2025-05-18"}, "wm-food-bbq-02": {"t": "Zibo-style pork belly barbecue in Qingdao (20230428175506)", "a": "N509FZ", "l": "CC BY-SA 4.0", "p": "https://commons.wikimedia.org/wiki/File:Zibo-style_pork_belly_barbecue_in_Qingdao_(20230428175506).jpg", "d": "2023-04-28"}, "wm-yabuli-12": {"t": "绥满高速南侧亚布力服务区", "a": "HCCB3947", "l": "CC BY 4.0", "p": "https://commons.wikimedia.org/wiki/File:%E7%BB%A5%E6%BB%A1%E9%AB%98%E9%80%9F%E5%8D%97%E4%BE%A7%E4%BA%9A%E5%B8%83%E5%8A%9B%E6%9C%8D%E5%8A%A1%E5%8C%BA.jpg", "d": "2025-02-06"}, "wm-langtuyet-morning": {"t": "Xuexiang 3", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_3.jpg", "d": "2023-12-24"}, "wm-xuexiang-01": {"t": "Xuexiang 1", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_1.jpg", "d": "2023-12-24"}, "wm-xuexiang-sleigh": {"t": "Xuexiang 14", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_14.jpg", "d": "2023-12-24"}, "wm-xuexiang-water": {"t": "Xuexiang 2", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_2.jpg", "d": "2023-12-24"}, "wm-datu-01": {"t": "Xuexiang 4", "a": "EditQ", "l": "CC0", "p": "https://commons.wikimedia.org/wiki/File:Xuexiang_4.jpg", "d": "2023-12-24"}});
Object.assign(CR,{
  "wm-ref-snow-valley":{t:"Snow Valley, Heilongjiang 3",a:"EditQ",l:"CC0",p:"https://commons.wikimedia.org/wiki/File:Snow_Valley,_Heilongjiang_3.jpg",d:"2023-12-24",ref:"Ảnh tham khảo cảnh tuyết ở Snow Valley, Hắc Long Giang; không phải Ga Yaxue.",license:"https://creativecommons.org/publicdomain/zero/1.0/"},
  "wm-ref-tubing":{t:"China Xinjiang Urumqi County - panoramio (20)",a:"罗布泊",l:"CC BY 3.0",p:"https://commons.wikimedia.org/wiki/File:%E4%B8%AD%E5%9B%BD%E6%96%B0%E7%96%86%E4%B9%8C%E9%B2%81%E6%9C%A8%E9%BD%90%E5%8E%BF_China_Xinjiang_Urumqi_County,_China_Xinjiang_-_panoramio_(20).jpg",d:"2011-02-19",ref:"Ảnh tham khảo trượt phao tuyết ở Tân Cương; không phải Ga Yaxue.",license:"https://creativecommons.org/licenses/by/3.0/"},
  "wm-ref-snowmobile":{t:"Guided snowmobile group on the West Entrance Road",a:"Neal Herbert / National Park Service",l:"Public domain",p:"https://commons.wikimedia.org/wiki/File:Guided_snowmobile_group_on_the_West_Entrance_Road_(33414051690).jpg",d:"2017-01-29",ref:"Ảnh tham khảo mô tô tuyết ở Yellowstone, Mỹ; không phải Đại Đồ Đỉnh Tử."}
});
const mapUrl=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
const gmap=id=>mapUrl(MAPQ[id]);
const PLACE_LINKS=[
  ["Số 3 Hai Bà Trưng, phường Cửa Nam","3 Hai Bà Trưng, Cửa Nam, Hà Nội, Vietnam"],
  ["Taiping Lake Hot Spring Hotel","Taiping Lake Hot Spring Hotel Harbin"],
  ["Yabuli Cloud Pine Resort","Yabuli Cloud Pine Resort Heilongjiang"],
  ["Xuexiang Linjia Meiyuan","Xuexiang Linjia Meiyuan Homestay China Snow Town"],
  ["Love Dogxiongling Inn","Love Dogxiongling Inn China Snow Town"],
  ["Thế giới Băng Tuyết","Harbin Ice and Snow World"],
  ["Phố Trung Ương","Zhongyang Street Harbin"],
  ["Ga Yaxue","Yaxue Snow Corridor Heilongjiang China"],
  ["Đại Đồ Đỉnh Tử","Datudingzi Mountain Heilongjiang China"],
  ["Nhà hát lớn Cáp Nhĩ Tân","Harbin Opera House"],
  ["Nhà thờ Sophia","Saint Sophia Cathedral Harbin"],
  ["Công viên Stalin","Stalin Park Harbin"],
  ["sông Tùng Hoa","Songhua River Harbin"],
  ["Sân bay quốc tế Thái Bình","Harbin Taiping International Airport"],
  ["sân bay Thái Bình","Harbin Taiping International Airport"],
  ["sân bay Thành Đô","Chengdu airport China"],
  ["Nội Bài","Noi Bai International Airport Hanoi"],
  ["Hà Nội","Hanoi Vietnam"],
  ["Thành Đô","Chengdu Sichuan China"],
  ["Cáp Nhĩ Tân","Harbin Heilongjiang China"],
  ["Yabuli","Yabuli Ski Resort Heilongjiang China"],
  ["Làng Tuyết","China Snow Town Xuexiang Heilongjiang China"],
  ["Volga Manor","Volga Manor Harbin China"]
];
function mapText(value){
  const text=String(value??"");
  const pattern=new RegExp(PLACE_LINKS.map(([name])=>name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
  let html="",last=0,match;
  while((match=pattern.exec(text))){
    const query=PLACE_LINKS.find(([name])=>name===match[0])[1];
    html+=esc(text.slice(last,match.index))+`<a class="place-link" href="${esc(mapUrl(query))}" target="_blank" rel="noopener" aria-label="${esc(match[0])} · Google Maps">${esc(match[0])}</a>`;
    last=match.index+match[0].length;
  }
  return html+esc(text.slice(last));
}
const VLOG={
"d1-den":{a:"trans",trend:"Chuyển cảnh “30°C → −25°C”",shots:["Ở Nội Bài quay 2 giây mặc áo mỏng, đưa tay che camera hoặc vuốt sang ngang","Ở cửa sân bay Harbin lặp lại đúng động tác đó, lúc này đã mặc áo phao: ghép lại thành một cú chuyển cảnh liền mạch","Quay cận hơi thở trắng khi vừa bước ra ngoài, đây là cảnh mở đầu vlog rất “ăn” người xem"],tip:"Giữ cùng góc máy, cùng khoảng cách ở cả hai cảnh để cú chuyển mượt."},
"d2-yab":{a:"pov",trend:"POV cáp treo và trượt tuyết",shots:["Cáp treo: kẹp điện thoại ở ngực hoặc cầm thấp, quay toàn cảnh rừng tuyết bên dưới","Nhờ bạn quay góc thấp sát mặt tuyết khi bạn trượt qua, tuyết bắn lên khung hình","Giữ lại cảnh ngã hài hước, thường là đoạn được xem lại nhiều nhất"],tip:"Dùng dây đeo điện thoại. Rơi máy ở dốc tuyết gần như không tìm lại được."},
"d2-ngua":{a:"low",trend:"Slow-motion xe ngựa",shots:["Đứng thấp ngang vó ngựa, quay chậm (slow-mo) khi xe lướt qua","Ngồi trên xe quay POV về phía trước, có lưng ngựa trong khung"],tip:"Quay ngược sáng để thấy bụi tuyết bay lấp lánh."},
"d3-hl":{a:"follow",trend:"Đi bộ giữa hành lang băng",shots:["Bạn đi trước, người quay theo sau 2–3 m, giữ máy ngang ngực, bước chậm và đều","Vòng quay trượt tuyết: quay mặt mình bằng camera trước để bắt được tiếng hét và biểu cảm"],tip:"Bật chế độ chống rung (Action mode hoặc Stabilization) cho cảnh đi bộ."},
"d3-datu":{a:"wide",trend:"Toàn cảnh trên đỉnh",shots:["Quay pan thật chậm từ trái sang phải toàn bộ rừng tuyết","Một cảnh bạn đứng nhỏ ở góc khung để thấy sự rộng lớn"],tip:"Flycam ở Trung Quốc cần đăng ký, nhiều khu du lịch cấm bay: hỏi HDV trước, tốt nhất không mang."},
"d3-lang":{a:"night",trend:"Làng Tuyết lên đèn · đường Tuyết Vận",shots:["Có mặt khoảng 15:30–16:30, giờ trời chuyển xanh và đèn lồng bắt đầu sáng: đẹp nhất trong ngày","Cận cảnh “nấm tuyết” trên mái nhà có đèn vàng phía sau","Đặt máy cố định quay timelapse dòng người đi trên đường Tuyết Vận dưới đèn lồng đỏ","Mặc áo màu nổi (đỏ, vàng) để nổi bật trên nền tuyết trắng"],tip:"Ban đêm giảm phơi sáng (kéo thanh sáng xuống) để đèn lồng không bị cháy sáng."},
"d3-nuoc":{a:"splash",trend:"Tạt nước sôi thành mây băng (泼水成冰)",shots:["Dùng nước vừa sôi trong bình giữ nhiệt hoặc ca. Nước ấm sẽ không thành mây băng","Đứng quay lưng về phía gió, hất mạnh lên trời theo hình vòng cung ra sau lưng","Người quay đứng thấp, ngược sáng (đèn lồng hoặc mặt trời phía sau mây băng), quay slow-mo hoặc chụp liên tiếp","Càng lạnh càng đẹp; tối ở Làng Tuyết dưới −20°C là lý tưởng"],tip:"An toàn: đeo găng, không hất về phía người khác hay ngược gió, kiểm tra xung quanh trước khi hất."},
"d4-pho":{a:"close",trend:"Ăn kem giữa trời −20°C · mũ tai thú · áo hoa Đông Bắc",shots:["Cận tay cầm que kem Madie'er, sau đó cắn một miếng và phản ứng: cảnh “ăn kem giữa băng tuyết” rất được yêu thích","Đội mũ tai thú, mũ quả bông hoặc áo hoa đỏ xanh Đông Bắc: phong cách khách du lịch rất hay mặc ở đây","Walk-and-talk: vừa đi vừa nói, máy cầm tay ngang mặt, phía sau là các toà nhà châu Âu"],tip:"Áo, khăn hoa đỏ kiểu Đông Bắc mua được ngay trên phố, giá rẻ và lên hình rất vui."},
"d4-stalin":{a:"wide",trend:"Trò chơi trên sông Tùng Hoa đóng băng",shots:["Quay cảnh người trượt, xe trượt trên mặt sông đóng băng với tháp tưởng niệm phía sau","Đặt điện thoại sát mặt băng quay góc cực thấp khi bạn đi qua"],tip:"Chỉ ra mặt sông ở khu có tổ chức, không đi vào vùng băng không có người."},
"d4-nhahat":{a:"low",trend:"Kiến trúc uốn lượn",shots:["Ngồi thấp, quay ngửa lên theo đường cong của toà nhà","Đứng nhỏ giữa khung hình rộng để thấy quy mô"],tip:"Chạng vạng là lúc toà nhà và nền tuyết có màu đẹp nhất."},
"d4-bang":{a:"night",trend:"Đèn bật lúc chạng vạng · cầu trượt băng",shots:["Vào trước khi trời tối và đặt máy quay timelapse đúng lúc đèn bật sáng: chuyển cảnh ngày sang đêm rất “wow”","Cầu trượt băng: giữ chắc điện thoại bằng dây đeo, quay POV khi trượt","Đi chậm giữa các lâu đài băng, người quay đi sau, giữ cảnh sáng màu nền phía trước","Cận chi tiết bong bóng khí đông cứng trong khối băng"],tip:"Đứng ngoài trời lâu pin sẽ tụt rất nhanh: cứ 15–20 phút cất máy vào túi áo trong cho ấm."},
"d5-volga":{a:"follow",trend:"Phong cách Nga",shots:["Mặc măng tô dài, mũ lông, khăn choàng: đi chậm trên cầu với nhà thờ St. Nicholas phía sau","Quay cận ly vodka, quầy bar băng nếu có"],tip:"Buổi sáng ít người nhất, dễ có khung hình sạch."},
"d5-cau":{a:"low",trend:"Sàn kính trên sông băng",shots:["Quay thẳng xuống qua sàn kính thấy mặt sông đóng băng bên dưới","Đứng giữa đường ray, quay dọc theo cầu để các thanh sắt tạo đường dẫn vào điểm giữa khung"],tip:"Cuối chiều nắng xiên qua các khung thép, bóng đổ rất đẹp."},
"d5-sophia":{a:"wide",trend:"Chụp “công chúa” trước nhà thờ",shots:["Trend đang hot: thuê váy công chúa hoặc trang phục kiểu Nga ở các studio quanh quảng trường để chụp với nhà thờ","Đứng ở góc xa quảng trường để lấy trọn mái vòm xanh","Đợi chạng vạng khi đèn nhà thờ sáng lên, quay timelapse"],tip:"Nếu thuê váy, mặc đồ giữ nhiệt bên trong và chỉ cởi áo khoác lúc bấm máy."},
"d5-daowai":{a:"close",trend:"Đèn lồng đỏ và ăn vặt",shots:["Cận đồ ăn đường phố: kẹo hồ lô, lê đông lạnh, bốc khói trong không khí lạnh","Quay ngược lên dãy đèn lồng đỏ treo giữa các toà nhà Baroque"],tip:"Đồ ăn nóng bốc khói lên hình đẹp nhất khi có nền tối phía sau."},
"d5-lau":{a:"close",trend:"Lẩu nóng giữa phòng băng",shots:["Cận nồi lẩu bốc khói nghi ngút với tường băng phía sau: tương phản nóng và lạnh","Quay cận đũa gắp đồ ăn, hơi nước lên cao"],tip:"Lau ống kính trước khi quay vì vào phòng ấm sẽ bị đọng sương."}
};
const EX={"d2-yab": "wm-yabuli-00", "d2-ngua": "xe-ngua", "d3-lang": "wm-langtuyet-06", "d3-nuoc": "wm-langtuyet-12", "d4-stalin": "wm-river-00", "d4-nhahat": "wm-opera-06", "d4-bang": "wm-bangtuyet-10", "d5-cau": "wm-bridge-05", "d5-sophia": "wm-sophia-07", "d5-daowai": "wm-daowai-01"};
function vlogBlock(s){
  const v=VLOG[s.id];if(!v)return"";
  return `<details class="vg"><summary>Gợi ý quay vlog<span>${esc(v.trend)}</span></summary><div class="vgb">
  ${EX[s.id]?`<figure class="vga"><img src="img/${EX[s.id]}.jpg" alt="Ảnh ví dụ" data-lb="img/${EX[s.id]}.jpg" role="button" tabindex="0" ${CR[EX[s.id]]?`data-cr="${EX[s.id]}"`:""} loading="lazy"><figcaption>Ảnh thật làm ví dụ</figcaption></figure>`:""}
  <ol>${v.shots.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="vgt"><b>Mẹo:</b> ${esc(v.tip)}</p></div></details>`;
}
const INFO={
"d1-den":{p:"Sân bay quốc tế Thái Bình là cửa ngõ hàng không chính của tỉnh Hắc Long Giang, nằm ở ngoại ô phía tây nam thành phố. Từ đây về trung tâm mất khoảng 40–60 phút xe tuỳ đường.",h:["Cáp Nhĩ Tân lớn lên quanh tuyến Đường sắt Trung Đông do Nga xây từ năm 1898, nên phố xá mang nhiều dấu ấn kiến trúc Nga và châu Âu","Mùa đông trời tối rất sớm, khoảng 16:00 đã chạng vạng, nên lúc bạn hạ cánh (18:15) thành phố đã lên đèn"],n:"Ra khỏi nhà ga là lạnh ngay. Mặc áo phao, mũ, găng trước khi bước qua cửa."},
"d2-yab":{p:"Yabuli là khu trượt tuyết nổi tiếng nhất Trung Quốc, cách Cáp Nhĩ Tân khoảng 200 km về phía đông nam, nằm trong vùng núi rừng có mùa tuyết kéo dài từ tháng 11 đến tháng 3.",h:["Nơi tổ chức các môn trượt tuyết của Đại hội Thể thao Mùa đông châu Á 1996, Universiade Mùa đông 2009 và Á vận hội Mùa đông 2025","Có nhiều đường trượt từ dốc thoải cho người mới đến dốc dài cho người trượt giỏi, kèm cáp treo lên đỉnh","Ngoài trượt tuyết còn có xe ngựa kéo, phao trượt tuyết, mô tô tuyết"],t:"Nửa ngày đến một ngày",n:"Người chưa trượt bao giờ nên chọn dốc cho người mới và đi chậm. Mặc quần chống thấm vì sẽ ngã nhiều."},
"d2-ski":{p:"Tour đã gồm 2 tiếng trượt tuyết với giày, ván và gậy trượt. Bạn đi theo khu dành cho người mới tập, có thể thuê thêm huấn luyện viên tại chỗ.",h:["Tập cách phanh hình chữ V (mũi ván chụm vào nhau) trước khi xuống dốc","Khi ngã, ngồi nghiêng sang một bên thay vì chống tay ra sau"],n:"Thuê mũ bảo hiểm nếu có. Khăn và balo nhỏ nên gửi tủ để đỡ vướng."},
"d3-hl":{p:"Cung đường Á Tuyết (Yaxue) dài khoảng 93 km, thuộc quốc lộ G333, nối khu rừng quốc gia Yabuli với Làng Tuyết. Đây được coi là một trong những cung đường mùa đông đẹp nhất Trung Quốc.",h:["Hai bên đường là rừng phủ tuyết và sương muối bám trắng cành cây (rime), đẹp nhất vào buổi sáng","Ga Á Tuyết là trạm dừng có hành lang tuyết Họa Lang, xe kéo trượt tuyết và vòng quay trượt tuyết","Khu này thường có góc chụp với áo bông hoa đỏ kiểu Đông Bắc"],t:"1–2 tiếng",n:"Ngồi phía cửa sổ trên xe để quay cảnh rừng sương muối dọc đường."},
"d3-datu":{p:"Đại Đồ Đỉnh Tử (Datudingzi) cao khoảng 1.690 m, là đỉnh cao nhất tỉnh Hắc Long Giang. Khách lên đỉnh bằng mô tô tuyết xuyên qua rừng.",h:["Trên đỉnh nhìn thấy toàn cảnh rừng núi phủ tuyết trắng trải dài","Tuyết trên đỉnh dày và xốp, có thể nằm dài chụp ảnh in hình trên tuyết"],t:"Khoảng 40 phút đến 1 tiếng",n:"Trên đỉnh gió rất mạnh và lạnh hơn dưới chân núi nhiều. Che kín mặt, đeo kính chống chói. Đây là hoạt động tự túc 480 ¥."},
"d3-lang":{p:"Làng Tuyết (Trung Quốc Tuyết Hương) là một ngôi làng nhỏ trong nông trường lâm nghiệp Song Phong, thuộc thành phố Hải Lâm, tỉnh Hắc Long Giang. Làng nằm trong thung lũng giữa rừng núi, tuyết rơi khoảng 7 tháng mỗi năm.",h:["Làng gần như vô danh cho đến năm 1999, khi một bức ảnh chụp nơi đây đoạt giải nhiếp ảnh","Tuyết ẩm và dính nên đọng thành những khối tròn như cây nấm trên mái nhà, hàng rào, đống củi","Đường Tuyết Vận (Xueyun) là phố chính, buổi tối treo đầy đèn lồng đỏ","Núi Dương Thảo gần làng là điểm ngắm bình minh, hoàng hôn trên biển rừng tuyết"],t:"Một buổi tối và sáng hôm sau (tour ngủ lại homestay)",n:"Đường trong làng là băng nén, rất trơn. Mang đinh chống trượt gắn đế giày. Homestay thường sưởi bằng giường lò (kang) nên trong phòng khá nóng."},
"d4-pho":{p:"Phố Trung Ương là phố đi bộ biểu tượng của Cáp Nhĩ Tân, dài khoảng 1,4 km, chạy từ phố Kinh Vĩ đến bờ sông Tùng Hoa ngay tháp tưởng niệm lũ lụt.",h:["Phố hình thành từ cuối thế kỷ 19, khi người Nga xây đường sắt Trung Đông","Hai bên là 71 toà nhà phong cách châu Âu, nhiều kiểu Phục hưng, Baroque, Art Nouveau","Mặt đường lát đá vuông từ năm 1924, đến giờ vẫn dùng","Khách sạn và quán kem Madie'er (Modern) mở từ năm 1906, nổi tiếng với kem que vani"],t:"1–2 tiếng",n:"Mùa đông có tượng băng dọc phố. Ghé các quán bánh mì Nga lớn, xúc xích đỏ, kẹo hồ lô."},
"d4-stalin":{p:"Công viên Stalin là dải công viên dài chạy dọc bờ nam sông Tùng Hoa, nối thẳng với cuối phố Trung Ương. Điểm nhấn là Tháp tưởng niệm Phòng chống lũ lụt.",h:["Tháp được dựng năm 1958 để ghi nhớ trận lũ lớn năm 1957, khi người dân cả thành phố cùng đắp đê giữ thành phố","Tháp có hàng cột kiểu Hy Lạp – La Mã bao quanh và nhiều tượng điêu khắc dọc công viên","Mùa đông mặt sông đóng băng dày, thành sân chơi lớn: xe trượt, con quay băng, xe đạp trên băng"],t:"30–45 phút",n:"Chỉ xuống mặt sông ở khu vực có tổ chức trò chơi, không tự đi ra vùng băng vắng."},
"d4-choco":{p:"Điểm dừng nhỏ gần khu phố Trung Ương, giới thiệu socola làm thủ công theo phong cách Nga. Khách được xem, nếm thử và mua làm quà.",h:["Socola và kẹo Nga là món quà rất phổ biến ở Cáp Nhĩ Tân vì nhiều cửa hàng nhập hàng trực tiếp từ Nga"],t:"20–30 phút",n:"Đây là điểm mua sắm của tour. Bạn không bắt buộc phải mua."},
"d4-nhahat":{p:"Nhà hát lớn Cáp Nhĩ Tân nằm ở vùng đất ngập nước bờ bắc sông Tùng Hoa, do văn phòng kiến trúc MAD của Mã Nham Tùng thiết kế và hoàn thành năm 2015.",h:["Toà nhà phủ nhôm trắng uốn lượn, mô phỏng những đồi tuyết bị gió điêu khắc","Bên trong có một nhà hát lớn và một nhà hát nhỏ, sảnh ốp gỗ ấm áp","Đây là một trong những công trình kiến trúc hiện đại nổi tiếng nhất Trung Quốc"],t:"20–30 phút (tham quan bên ngoài)",n:"Quảng trường trước nhà hát rộng và lộng gió, nên đứng chụp nhanh rồi lên xe."},
"d4-bang":{p:"Thế giới Băng Tuyết là công viên chủ đề băng tuyết lớn nhất thế giới. Công viên được xây lại hoàn toàn mỗi mùa đông bằng những khối băng lấy từ sông Tùng Hoa.",h:["Ra đời năm 1999 để đón thiên niên kỷ mới, đến nay đã hơn 25 mùa","Mùa 2026–2027 dự kiến rộng kỷ lục 1,25 triệu m², dùng khoảng 400.000 m³ băng tuyết","Mùa trước có cầu trượt băng dài 521 m, tháp băng chính khổng lồ và đèn tự động bật sáng lúc chạng vạng","Có vòng quay, sân khấu biểu diễn và nhiều trò chơi trên băng"],t:"3–4 tiếng",n:"Nên vào khi trời còn sáng để thấy lúc đèn bật. Cầu trượt băng hay xếp hàng lâu, đi sớm thì đỡ. Thỉnh thoảng vào nhà nghỉ ấm để sưởi và giữ pin."},
"d5-volga":{p:"Volga Manor là công viên văn hoá chủ đề Nga ở ngoại ô Cáp Nhĩ Tân, bên bờ sông A Thập, rộng khoảng 60 ha, mở cửa từ năm 2012.",h:["Có hơn 30 toà nhà kiểu Nga, phục dựng lại những công trình cổ của Cáp Nhĩ Tân đã mất","Nổi bật nhất là bản sao Nhà thờ Thánh Nicholas bằng gỗ (2007). Nhà thờ gốc từng là biểu tượng của thành phố và bị phá năm 1966","Cung điện nghệ thuật Petrov mái vàng, nhà triển lãm Pushkin, nhà hàng món Nga, bảo tàng vodka"],t:"2–3 tiếng",n:"Khuôn viên rộng, đi bộ nhiều trên tuyết. Buổi sáng ít khách, chụp ảnh đẹp hơn."},
"d5-push":{p:"Nhà triển lãm Pushkin trong khuôn viên Volga Manor, trưng bày tranh, tượng và hiện vật về đại thi hào Nga Alexander Pushkin (1799–1837) cùng văn hoá Nga.",h:["Pushkin được xem là cha đẻ của văn học Nga hiện đại","Khách có thể nếm thử vodka trong chuyến tham quan"],t:"20–30 phút",n:"Trong nhà ấm, nên cởi bớt áo khoác để không đổ mồ hôi."},
"d5-cau":{p:"Cầu sắt đường sắt Trung Đông (cầu Tân Châu) bắc qua sông Tùng Hoa, xây năm 1900–1901. Đây là cây cầu đầu tiên vượt sông Tùng Hoa, gắn với lịch sử hình thành thành phố.",h:["Hơn một thế kỷ tàu hoả chạy qua cầu, đến năm 2014 thì ngừng khai thác","Năm 2016 cầu mở lại thành lối đi bộ trên cao, có đoạn sàn kính nhìn xuống mặt sông","Các khung thép tán đinh nguyên bản vẫn được giữ lại"],t:"30–45 phút",n:"Trên cầu rất lộng gió. Đi một đoạn ngắn ra giữa cầu là đủ ngắm toàn cảnh sông băng."},
"d5-sophia":{p:"Nhà thờ Thánh Sophia là biểu tượng nổi tiếng nhất Cáp Nhĩ Tân, mang phong cách Byzantine với mái vòm xanh hình củ hành và tường gạch đỏ.",h:["Nhà thờ gỗ đầu tiên dựng năm 1907 cho quân đội Nga. Toà gạch hiện nay xây từ 1923 đến 1932, cao hơn 50 m","Từng là nhà thờ Chính thống giáo lớn nhất Viễn Đông","Nay là Bảo tàng Nghệ thuật Kiến trúc Cáp Nhĩ Tân, trưng bày ảnh tư liệu về thành phố xưa","Mùa đông, quảng trường trước nhà thờ là nơi rất nhiều người thuê váy chụp ảnh “công chúa”"],t:"30–45 phút",n:"Đẹp nhất lúc chạng vạng khi đèn bật sáng. Vé vào bên trong mua riêng nếu muốn vào."},
"d5-daowai":{p:"Lão Đạo Ngoại là khu phố cổ của người Hoa ở Cáp Nhĩ Tân, nổi tiếng với kiểu kiến trúc “Baroque Trung Hoa” độc nhất vô nhị.",h:["Các toà nhà do thương nhân Trung Hoa xây những năm 1920, bắt chước mặt tiền Baroque châu Âu","Chi tiết trang trí lại rất Trung Hoa: hoa mẫu đơn, con dơi, quả lựu, chữ Hán","Bên trong là các sân trong khép kín, nay có quán ăn, cửa hàng đặc sản"],t:"1 tiếng",n:"Thử bánh bao, sủi cảo, đồ ăn Đông Bắc ở đây. Buổi tối đèn lồng đỏ sáng rất đẹp."},
"d5-lau":{p:"Bữa lẩu tặng kèm của tour trong không gian cung điện băng của khách sạn Shangri-La Cáp Nhĩ Tân. Không gian được dựng lại bằng băng mỗi mùa đông.",h:["Bàn, tường, đèn trang trí đều bằng băng, bên trong vẫn dưới 0°C","Điểm thú vị là ăn nồi lẩu nóng hổi giữa phòng băng"],t:"1–1,5 tiếng",n:"Mặc áo ấm như ngoài trời, đừng cởi áo khoác. Ngồi lên đệm lót, đừng ngồi thẳng lên ghế băng."}
};
function infoBlock(s){const v=INFO[s.id];if(!v)return"";
  return `<details class="vg inf"><summary>Giới thiệu địa điểm<span>${v.t?esc("Nên dành "+v.t):"Tìm hiểu thêm"}</span></summary><div class="vgb"><p class="ip">${esc(v.p)}</p><b class="ih">Điểm nổi bật</b><ul>${v.h.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${v.t?`<p class="vgt"><b>Thời gian nên dành:</b> ${esc(v.t)}</p>`:""}<p class="vgt"><b>Lưu ý:</b> ${esc(v.n)}</p></div></details>`}
const ALL=DAYS.flatMap(d=>d.stops.map(s=>({...s,day:d.n})));
const MAPPED=ALL.filter(s=>s.ll);
const CATS=[["an","Ăn uống","#e2412b"],["qua","Mua sắm, quà","#b9770e"],["ve","Vé, trải nghiệm","#1f6fc4"],["dichuyen","Di chuyển","#4f9a8f"],["tip","Tip HDV, tài xế","#8f5bd1"],["khac","Khác","#7a8a9c"]];
const KNOWN=[["Xe trượt tuyết ngựa kéo · Yabuli",200,"CNY","ve",2],["Mô tô tuyết Đại Đồ Đỉnh Tử",480,"CNY","ve",3],["Tip HDV & tài xế · tối thiểu 10 USD/ngày × 6",1600000,"VND","tip",6],["Phụ thu phòng đơn (nếu ở một mình)",6500000,"VND","khac",0]];
const PACK=[
 {c:"todo",t:"Việc cần làm trước chuyến đi",items:[["Nộp scan hộ chiếu (trang 2–3) và ảnh 4×6 nền trắng cho Vietravel","due20"],["Ký hợp đồng, đặt cọc 50% giá tour"],["Thanh toán đủ tiền tour khi có visa đoàn"],["Cài Alipay hoặc WeChat Pay, liên kết thẻ Visa/Master và thử quét mã"],["Mua eSIM hoặc gói roaming (dùng được Google, Facebook, Instagram)"],["Đổi một ít tiền mặt nhân dân tệ dự phòng"],["Tải bản đồ và gói dịch offline tiếng Trung"],["Xem dự báo thời tiết 3–5 ngày trước khi bay"]]},
 {c:"giayto",t:"Giấy tờ & tiền",items:[["Hộ chiếu còn hạn trên 6 tháng tính từ ngày về"],["Ảnh chụp hộ chiếu, visa lưu trong điện thoại"],["Thẻ ngân hàng quốc tế"],["Tiền mặt nhân dân tệ"],["Số hotline Vietravel và hướng dẫn viên"]]},
 {c:"ao",t:"Quần áo (mặc 3 lớp)",items:[["Bộ giữ nhiệt × 3"],["Áo len hoặc fleece lớp giữa × 2–3"],["Áo phao dài qua gối"],["Quần chống thấm hoặc quần trượt tuyết"],["Quần lót lông dày"],["Tất len dày × 6 đôi"],["Boot tuyết cổ cao, đế chống trượt"],["Găng tay 2 lớp (lót cảm ứng + găng ngoài)"],["Mũ len trùm tai"],["Khăn ống hoặc balaclava"],["Đồ ngủ, dép đi trong nhà"],["Áo khoác ngoài chống gió, chống thấm (nếu áo phao không chống thấm)"],["Quần giữ nhiệt mặc lót bên trong"],["Khăn choàng cổ"]]},
 {c:"phukien",t:"Phụ kiện chống lạnh",items:[["Miếng dán giữ nhiệt (thêm ngoài box quà của tour)"],["Kính râm chống chói tuyết"],["Đinh chống trượt gắn đế giày"],["Bình giữ nhiệt"],["Lót giày giữ nhiệt"],["Tất giữ nhiệt dày (chọn loại len hoặc lông cừu)"]]},
 {c:"vlog",t:"Điện tử & quay vlog",items:[["Điện thoại, cáp sạc, củ sạc"],["Sạc dự phòng (để xách tay, không ký gửi)"],["Pin máy ảnh dự phòng × 2–3, giữ trong túi áo trong"],["Thẻ nhớ dự phòng"],["Tripod mini hoặc gậy selfie"],["Micro cài áo có lông chắn gió"],["Túi zip lớn chống đọng hơi nước cho máy ảnh"],["Ổ cắm đa năng"],["Khăn mềm lau ống kính khi bị đọng sương"]]},
 {c:"suckhoe",t:"Chăm sóc & thuốc",items:[["Son dưỡng môi"],["Kem dưỡng ẩm đậm cho mặt và tay"],["Kem chống nắng (tuyết phản chiếu nắng)"],["Thuốc cảm, hạ sốt, tiêu hoá, thuốc cá nhân"],["Khăn giấy ướt, xịt mũi nước muối"]]},
 {c:"hanhly",t:"Hành lý",items:[["Vali ký gửi ≤ 23kg"],["Balo xách tay ≤ 7kg"],["Túi đựng đồ bẩn, đồ ướt"],["Chừa chỗ trong vali cho quà mang về"]]},
 {c:"final",t:"Kiểm tra lần cuối trước khi ra sân bay",src:"Theo checklist của Vietravel",items:[["Áo giữ nhiệt và áo khoác chống gió"],["Mũ len, khăn choàng, găng tay"],["Boots chống trượt, chống thấm nước"],["Tất giữ nhiệt và miếng dán giữ nhiệt"],["Điện thoại, máy ảnh và pin dự phòng"],["Kem dưỡng ẩm, son dưỡng môi"],["Hộ chiếu, giấy tờ và thông tin chuyến đi"]]}
];
const VPACK=[
 {c:"vgear",t:"Thiết bị quay chụp",items:[["Điện thoại hoặc máy quay chính"],["Dọn trống bộ nhớ trước khi đi (nên còn từ 64GB)"],["Thẻ nhớ dự phòng"],["Pin máy ảnh và sạc dự phòng đã sạc đầy"],["Gimbal hoặc gậy selfie có chống rung"],["Tripod mini cho timelapse lúc đèn bật"],["Micro cài áo có lông chắn gió"],["Găng tay cảm ứng để bấm máy không phải tháo găng"],["Dây đeo chống rơi điện thoại"],["Khăn mềm lau ống kính"],["Túi zip lớn chống đọng sương khi vào phòng ấm"]]},
 {c:"vset",t:"Chuẩn bị trước chuyến đi",items:[["Lên dàn ý vlog: mở đầu, 6 ngày, đoạn kết"],["Quay thử slow-mo 120fps và chế độ chống rung"],["Tập khoá nét, khoá sáng (giữ ngón tay lên màn hình)"],["Tải sẵn nhạc từ YouTube Audio Library"],["Quay cảnh mở đầu ở Hà Nội, mặc áo mỏng cho cú chuyển cảnh 30°C → −25°C"],["Chọn nơi sao lưu: Google Photos, iCloud hoặc ổ cứng"]]},
 {c:"vnight",t:"Việc mỗi tối ở khách sạn",items:[["Sạc đầy điện thoại, pin, sạc dự phòng"],["Sao lưu footage trong ngày"],["Xoá bớt cảnh hỏng để trống bộ nhớ"],["Ghi “Cảm nghĩ cho vlog” ở các điểm vừa đi"]]}
];
const PHR=[["Xin chào","你好","nǐ hǎo"],["Cảm ơn","谢谢","xièxie"],["Bao nhiêu tiền?","多少钱？","duōshao qián?"],["Đắt quá, bớt chút được không?","太贵了，便宜一点吧","tài guì le, piányi yìdiǎn ba"],["Quét mã trả tiền được không?","可以扫码吗？","kěyǐ sǎomǎ ma?"],["Nhà vệ sinh ở đâu?","洗手间在哪里？","xǐshǒujiān zài nǎlǐ?"],["Tôi không ăn cay","我不吃辣","wǒ bù chī là"],["Cho tôi nước nóng","请给我热水","qǐng gěi wǒ rè shuǐ"],["Chụp ảnh được không?","可以拍照吗？","kěyǐ pāizhào ma?"],["Chụp giúp tôi một tấm nhé","请帮我拍一张","qǐng bāng wǒ pāi yì zhāng"],["Tôi là người Việt Nam","我是越南人","wǒ shì Yuènán rén"],["Lạnh quá!","好冷啊！","hǎo lěng a!"]];
const TIPS=[["Máy ảnh ngoài trời lạnh","Hạn chế thay pin hoặc ống kính ngoài trời. Đọng sương thì lau bằng khăn mềm, đừng thổi hơi vào ống kính. (Vietravel)"],["Để máy làm quen nhiệt độ","Ra ngoài trời, đợi vài phút cho máy ảnh thích nghi rồi mới quay chụp, tránh mờ hơi và lỗi cảm biến. (Vietravel)"],["Ưu tiên đôi giày","Boots đế cao su chống trượt, chống thấm nước, có lớp lót giữ nhiệt và đế bám tốt trên băng. Đi cùng tất thật dày. (Vietravel)"],["Mặc 3 lớp","Giữ nhiệt sát người, len hoặc fleece ở giữa, áo phao chắn gió ngoài cùng. Vào nhà nhớ cởi bớt để không đổ mồ hôi, ra ngoài mồ hôi sẽ làm lạnh nhanh."],["Pin tụt rất nhanh","Ở −25°C pin điện thoại có thể sập từ 50%. Giữ máy và pin dự phòng trong túi áo trong, chỉ lấy ra khi chụp."],["Chống đọng hơi nước","Trước khi vào phòng ấm, cho máy ảnh vào túi zip kín, đợi 20–30 phút cho máy ấm dần rồi mới mở."],["Giờ vàng quay vlog","Trời tối khoảng 16:00. Nắng đẹp nhất là 14:30–15:45, còn tượng băng và Làng Tuyết lên đèn từ khoảng 16:30."],["Đừng chạm kim loại tay trần","Lan can, cột sắt có thể dính da. Đừng liếm hay chạm môi vào kim loại ngoài trời."],["Đi như chim cánh cụt","Vỉa hè và đá lát đóng băng rất trơn: bước ngắn, trọng tâm hơi đổ ra trước, tay để ngoài túi."],["Thanh toán","Hầu hết hàng quán dùng Alipay hoặc WeChat Pay. Vẫn nên giữ ít tiền mặt cho quầy nhỏ."],["Mạng & ứng dụng","Google, Facebook, Instagram, YouTube bị chặn ở Trung Quốc. eSIM hoặc roaming của nhà mạng nước ngoài thường vẫn vào được."],["Đồ ăn phải thử","Kem que Madie'er, xúc xích đỏ, bánh mì Nga lớn, lê đông lạnh, kẹo hồ lô, sủi cảo Đông Bắc."]];
const HOTELS=[["Đêm 1, 4, 5 · Cáp Nhĩ Tân","Taiping Lake Hot Spring Hotel (5★ địa phương) hoặc tương đương"],["Đêm 2 · Yabuli","Yabuli Cloud Pine Resort hoặc tương đương"],["Đêm 3 · Làng Tuyết","Xuexiang Linjia Meiyuan Homestay, Love Dogxiongling Inn hoặc tương đương"]];
const FLIGHTS=[[0,"3U3906","Hà Nội → Thành Đô","09:00","12:10"],[0,"3U6805","Thành Đô → Cáp Nhĩ Tân","14:25","18:15"],[5,"3U6810","Cáp Nhĩ Tân → Thành Đô","07:10","11:40"],[5,"3U3905","Thành Đô → Hà Nội","20:40","22:00"]];

/* ---------------- TRẠNG THÁI ---------------- */
const START="2027-01-08";
const S={rate:3900,notes:{},outfits:{},exps:{},checks:{},items:{}};
let db=null,assets=null,localStore=null,canEdit=false,ready=false;
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const WD=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"];
const pd=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const dayDate=i=>{const d=pd(START);d.setDate(d.getDate()+i);return d};
const dd=d=>String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0");
const fmtV=n=>Math.round(n).toLocaleString("vi-VN")+" đ";
const fmtC=n=>"¥"+(Math.round(n*10)/10).toLocaleString("vi-VN");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const blob=id=>localStore?.imageUrl(id)||"";
const safeUrl=u=>/^https:\/\//i.test(u||"")?u:"";
let tt;function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)}
function todayIdx(){const t=new Date();t.setHours(0,0,0,0);return Math.round((t-pd(START))/864e5)}

/* ---------------- HERO / ĐẾM NGƯỢC ---------------- */
function renderHero(){
  const i=todayIdx(),N=$("cdN"),L=$("cdL"),s=dayDate(0),e=dayDate(5);
  const range=`${dd(s)} – ${dd(e)}/${e.getFullYear()}`;
  if(i<0){N.textContent=-i;L.innerHTML=`<b>ngày nữa là lên đường</b>${WD[s.getDay()]} ${range}`}
  else if(i<=5){N.textContent="N"+(i+1);L.innerHTML=`<b>Hôm nay: ${esc(DAYS[i].title)}</b>${range}`}
  else{N.textContent="✓";L.innerHTML=`<b>Chuyến đi đã kết thúc</b>${range} · đến lúc dựng vlog`}
  const dl=new Date(s);dl.setDate(dl.getDate()-20);
  PACK[0].due=`Hạn khoảng ${dd(dl)}/${dl.getFullYear()} (trước 20 ngày)`;
}

/* ---------------- LỊCH TRÌNH ---------------- */
const weatherDates=()=>DAYS.map((_,i)=>{const d=dayDate(i);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`});
const weather=createWeather({onUpdate:patchWeather});
function weatherCard(i){
  const date=weatherDates()[i];
  const rows=WEATHER_DAYS[i].map(place=>{
    const w=weather.status(place,date);
    const text=w.state==="ready"?`<b>${Math.round(w.hi)}° / ${Math.round(w.lo)}°C</b>`:
      `<span>${{loading:"Đang tải…",future:"Chưa có dự báo (tối đa 16 ngày)",past:"Ngày đã qua, không có dự báo",error:"Không tải được dự báo"}[w.state]}</span>`;
    return `<div class="wxrow-day"><span>${esc(WEATHER_PLACES[place].name)}</span>${text}</div>`;
  }).join("");
  const failed=WEATHER_DAYS[i].some(place=>weather.status(place,date).state==="error");
  return `${rows}${failed?'<button type="button" class="wx-retry" data-wx-retry>Thử lại</button>':""}<div class="wx-source"><a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo ↗</a></div>`;
}
function patchWeather(){
  document.querySelectorAll("[data-weather-day]").forEach(el=>el.innerHTML=weatherCard(Number(el.dataset.weatherDay)));
}
function noteBlock(s,ctx){
  const id=`n-${ctx}-${s.id}`;
  return `<details class="note" data-n="${s.id}"><summary>Cảm nghĩ cho vlog</summary>${canEdit?`<textarea id="${id}" data-stop="${s.id}" placeholder="Cảm xúc, cảnh quay đẹp, ý tưởng lồng tiếng…"></textarea><span class="saved" data-sv="${s.id}"></span>`:`<div class="ntxt" data-nt="${s.id}">Chưa có ghi chú.</div>`}</details>`;
}
function stopGallery(s){
  if(!s.g)return"";
  return `<div class="gal">${s.g.map(k=>{
    const c=CR[k],alt=c?.ref||s.n;
    const img=`<img src="img/${k}.jpg" alt="${esc(alt)}" data-lb="img/${k}.jpg" role="button" tabindex="0" data-cr="${k}" loading="lazy">`;
    return c?.ref?`<figure>${img}<figcaption>${esc(c.ref)}</figcaption></figure>`:img;
  }).join("")}</div>`;
}
function renderDays(){
  const ti=todayIdx();
  weather.ensure(weatherDates());
  $("dayNav").innerHTML=DAYS.map((d,i)=>`<button data-go="${i}" class="${i===ti?"today":""}">${WD[dayDate(i).getDay()]} ${dd(dayDate(i))}<b>Ngày ${d.n}</b></button>`).join("");
  $("days").innerHTML=DAYS.map((d,i)=>{
    const dt=dayDate(i),w=d.wx;
    return `<article class="day" id="day-${i}">
    <div class="dhead">
      <div class="dimg">${d.img?`<img src="img/${d.img}.jpg" alt="${esc(d.title)}" loading="lazy" data-lb="img/${d.img}.jpg" role="button" tabindex="0" ${CR[d.img]?`data-cr="${d.img}"`:""}>`:`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a2e"/><stop offset="1" stop-color="#e2412b"/></linearGradient></defs><rect width="400" height="260" fill="url(#sky)"/><path d="M40 190 Q200 40 360 150" stroke="#fff" stroke-width="2" stroke-dasharray="6 8" fill="none" opacity=".7"/><g transform="translate(300,104) rotate(28)" fill="#fff"><path d="M-22 0 L22 0 L28 -3 L22 -6 L-22 -6 Z"/><path d="M-2 -6 L8 -22 L14 -22 L8 -6Z"/><path d="M-2 0 L8 14 L14 14 L8 0Z"/></g><circle cx="40" cy="190" r="6" fill="#fff"/><circle cx="360" cy="150" r="6" fill="#fff"/></svg>`}
        <div class="badge">Ngày ${d.n}<small>${WD[dt.getDay()]} ${dd(dt)}</small></div></div>
      <div class="dinfo">
        <div class="date">${esc(d.route)}</div>
        <h2>${esc(d.title)}</h2>
        <div class="meta"><div><span>Quãng đường</span>${esc(d.dist)}</div><div><span>Phương tiện</span>${esc(d.veh)}</div><div><span>Bữa ăn</span>${esc(d.meals)}</div><div><span>Nghỉ đêm</span>${mapText(d.stay)}</div></div>
        <div class="wx"><b>${w.hi}° / ${w.lo}°</b><p>${esc(w.where)}, trung bình tháng 1${w.where2?` · ${esc(w.where2)} ${w.hi2}° / ${w.lo2}°`:""}</p></div>
        <div class="wx-forecast" data-weather-day="${i}" aria-live="polite">${weatherCard(i)}</div>
      </div>
    </div>
    <div class="dbody">
      <ol class="tl">${d.stops.map(s=>`<li class="stop" data-stop="${s.id}">
        <div class="tm">${esc(s.t)}</div>
        <div><h4>${esc(s.n)}${s.inc?`<span class="tag inc">${esc(s.inc)}</span>`:""}${s.opt?`<span class="tag">${esc(s.opt)}</span>`:""}</h4>
        ${s.d?`<p>${mapText(s.d)}</p>`:""}
        ${MAPQ[s.id]&&s.id!=="d1-tap"?`<p><a class="place-link" href="${esc(gmap(s.id))}" target="_blank" rel="noopener">Địa điểm: ${esc(s.n)} ↗</a></p>`:""}
        ${stopGallery(s)}${s.img?`<div class="ph" data-lb="img/${s.img}.jpg" role="button" tabindex="0" aria-label="Xem ảnh ${esc(s.n)}"><img src="img/${s.img}.jpg" alt="${esc(s.n)}" loading="lazy"></div>`:""}
        ${s.f?`<div class="fact"><b>Có thể bạn chưa biết</b>${mapText(s.f)}</div>`:""}
        ${infoBlock(s)}
        ${vlogBlock(s)}
        <div class="jr"><button class="vis" data-v="${s.id}" ${canEdit?"":"disabled"}>Chưa đến</button>${noteBlock(s,"t")}</div>
        </div></li>`).join("")}</ol>
      <aside class="side">
        <h3>Hôm nay mặc gì</h3>
        <p class="hint">${esc(d.outfit)}</p>
        <div class="ostrip" id="os-${d.n}"></div>
        ${canEdit?`<button class="btn ghost sm" data-addo="${d.n}">+ Thêm outfit cho ngày ${d.n}</button>`:""}
      </aside>
    </div></article>`}).join("");
  patchAllStops();renderStrips();
}
function patchStop(id){
  const n=S.notes[id]||{},v=!!n.visited,txt=n.text||"";
  document.querySelectorAll(`[data-stop="${id}"].stop`).forEach(el=>el.classList.toggle("visited",v));
  if(selStop===id)$("mDetail").classList.toggle("visited",v);
  document.querySelectorAll(`[data-v="${id}"]`).forEach(b=>b.textContent=v?"✓ Đã đến":"Đánh dấu đã đến");
  document.querySelectorAll(`textarea[data-stop="${id}"]`).forEach(t=>{if(document.activeElement!==t&&t.value!==txt)t.value=txt});
  document.querySelectorAll(`[data-nt="${id}"]`).forEach(t=>t.textContent=txt||"Chưa có ghi chú.");
  document.querySelectorAll(`details.note[data-n="${id}"] summary`).forEach(s=>s.textContent=txt?"Cảm nghĩ ✎":"Cảm nghĩ cho vlog");
}
function patchAllStops(){ALL.forEach(s=>patchStop(s.id));renderMapState()}
function renderStrips(){
  DAYS.forEach(d=>{
    const el=$("os-"+d.n);if(!el)return;
    const list=outfitsOf(d.n);
    el.innerHTML=list.length?list.slice(0,6).map(o=>o.asset?`<img src="${blob(o.asset)}" alt="${esc(o.note||"Outfit")}" data-lb="${blob(o.asset)}" role="button" tabindex="0" loading="lazy">`:`<a class="lnk" href="${esc(safeUrl(o.url))}" target="_blank" rel="noopener">Mở link outfit</a>`).join("")+(list.length>6?`<a class="lnk" href="#trang-phuc">+${list.length-6} nữa</a>`:""):`<div class="empty">Chưa có outfit nào cho ngày này.</div>`;
  });
}

/* ---------------- BẢN ĐỒ ---------------- */
let mapMode="r",selStop=null;
const DCOL=["#7a8a9c","#1f6fc4","#e2412b","#b9770e","#4f9a8f","#8f5bd1"];
const LL={"d1-den":[45.6054,126.2292],"d2-yab":[44.7752,128.4542],"d3-hl":[44.4747,128.2337],"d3-datu":[44.5534,128.2434],"d3-lang":[44.3331,128.2028],"d4-pho":[45.7727,126.6128],"d4-stalin":[45.7828,126.6168],"d4-choco":[45.7700,126.6138],"d4-nhahat":[45.8077,126.5815],"d4-bang":[45.7753,126.5564],"d5-volga":[45.6723,126.8976],"d5-cau":[45.7822,126.6202],"d5-sophia":[45.7682,126.6213],"d5-daowai":[45.7800,126.6343],"d5-lau":[45.7628,126.5898]};
MAPPED.forEach(s=>{if(LL[s.id])s.ll=LL[s.id]});
const ML={"d1-den":"Sân bay","d2-yab":"Yabuli","d3-hl":"Ga Á Tuyết","d3-datu":"Đại Đồ Đỉnh Tử","d3-lang":"Làng Tuyết","d5-volga":"Volga Manor","d4-pho":"Phố Trung Ương","d4-stalin":"Tháp lũ lụt","d4-choco":"Socola Nga","d4-nhahat":"Nhà hát lớn","d4-bang":"Thế giới Băng Tuyết","d5-cau":"Cầu đường sắt","d5-sophia":"Nhà thờ Sophia","d5-daowai":"Phố cổ Baroque","d5-lau":"Lẩu Shangri-La"};
const RB=[[43.6,125.0],[46.6,130.0]],CB=[[45.752,126.54],[45.818,126.65]],WB=[[14,72],[54,136]];const HAN=[21.2187,105.8042],CTU=[30.3125,104.4440];
let LM=null,LMK={},LG={r:null,c:null};
function initMap(){
  if(LM)return true;
  if(!window.L){$("lmap").textContent="Không tải được thư viện bản đồ. Kiểm tra kết nối rồi mở lại trang.";return false}
  LM=L.map("lmap",{zoomSnap:0.5});LM.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
  const ZC={},loadZ=z=>ZC[z]||(ZC[z]=fetch("maptiles/z"+z+".json").then(r=>r.ok?r.json():{}).catch(()=>({})));
  const Packed=L.GridLayer.extend({createTile(c,done){const img=document.createElement("img");img.alt="";
    if(c.z<3||c.z>15){setTimeout(()=>done(null,img));return img}
    loadZ(c.z).then(d=>{const s=d[c.x+"/"+c.y];if(s&&/^data:image\/webp;base64,/.test(s)){img.onload=()=>done(null,img);img.onerror=()=>done(null,img);img.src=s}else done(null,img)});return img}});
  new Packed({minZoom:3,maxZoom:15,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',errorTileUrl:"data:image/gif;base64,R0lGODlhAQABAAAAACw="}).addTo(LM);
  LG.r=L.layerGroup();LG.c=L.layerGroup();
  const far=()=>$("lmap").classList.toggle("far",LM.getZoom()<7);LM.on("zoomend",far);
  // route lines: chain stops in itinerary order, coloured by the day of the next stop
  const HRB=[45.7727,126.6128];
  const legs={r:[[1,[LL["d1-den"],HRB]],[2,[HRB,LL["d2-yab"]]],[3,[LL["d2-yab"],LL["d3-hl"],LL["d3-datu"]]],[3,[LL["d3-hl"],LL["d3-lang"]]],[4,[LL["d3-lang"],HRB]],[5,[HRB,LL["d5-volga"]]]],
    c:[[4,["d4-pho","d4-choco","d4-stalin","d4-nhahat","d4-bang"].map(k=>LL[k])],[5,["d5-cau","d5-sophia","d5-daowai","d5-lau"].map(k=>LL[k])]]};
  for(const m of["r","c"])legs[m].forEach(([d,pts])=>L.polyline(pts,{color:DCOL[d],weight:4,opacity:.8,dashArray:"8 8"}).addTo(LG[m]));
  const fly=L.layerGroup();
  L.polyline([HAN,CTU,LL["d1-den"]],{color:"#e2412b",weight:3,opacity:.8,dashArray:"2 8"}).addTo(fly);
  [[HAN,"HAN","Hà Nội · Nội Bài"],[CTU,"CTU","Thành Đô · quá cảnh"]].forEach(([ll,c,t])=>L.marker(ll,{icon:L.divIcon({className:"lpin city",html:`<b>${c}</b><span>${t}</span>`,iconSize:null,iconAnchor:[17,17]})}).addTo(fly));
  fly.addTo(LG.r);
  L.marker(HRB,{icon:L.divIcon({className:"lpin city",html:"<b>HRB</b><span>Cáp Nhĩ Tân · bấm để xem trong thành phố</span>",iconSize:null,iconAnchor:[17,17]})}).on("click",()=>{mapMode="c";renderMap()}).addTo(LG.r);
  MAPPED.forEach((s,i)=>{const k=i+1;
    const mk=L.marker(s.ll,{icon:L.divIcon({className:"lpin",html:`<b>${k}</b><span>${esc(ML[s.id]||short(s.n))}</span>`,iconSize:null,iconAnchor:[15,15]}),keyboard:true,title:s.n}).on("click",()=>selectStop(s.id));
    mk.addTo(LG[s.m]);LMK[s.id]=mk});
  return true;
}
function renderMap(){
  const lay=mapMode==="w"?"r":mapMode;
  $("mtW").classList.toggle("on",mapMode==="w");$("mtR").classList.toggle("on",mapMode==="r");$("mtC").classList.toggle("on",mapMode==="c");
  if(!initMap())return;
  LM.invalidateSize();
  const other=lay==="r"?"c":"r";LM.removeLayer(LG[other]);LG[lay].addTo(LM);
  LM.setMaxBounds(null);
  if(lay==="r"){LM.setMinZoom(3);LM.setMaxZoom(10)}else{LM.setMinZoom(12);LM.setMaxZoom(15)}
  if(mapMode==="w")LM.fitBounds(L.latLngBounds([HAN,CTU,LL["d1-den"],LL["d3-lang"]]).pad(.15));
  else if(mapMode==="r")LM.fitBounds(L.latLngBounds([...MAPPED.filter(s=>s.m==="r").map(s=>s.ll),[45.7727,126.6128]]).pad(.12));
  else LM.fitBounds(L.latLngBounds(MAPPED.filter(s=>s.m==="c").map(s=>s.ll)).pad(.12));
  LM.setMaxBounds(L.latLngBounds(lay==="r"?WB:CB).pad(.05));
  renderMapState();
}
function short(n){return n.replace(/^(Khu nghỉ dưỡng trượt tuyết quốc tế|Trang trại|Quảng trường) /,"").split(" · ")[0].replace(/\s*\(.*\)/,"").slice(0,30)}
function renderMapState(){
  for(const id in LMK){const el=LMK[id].getElement();if(el){el.classList.toggle("done",!!S.notes[id]?.visited);el.classList.toggle("sel",id===selStop)}}
  const done=MAPPED.filter(s=>S.notes[s.id]?.visited).length;
  $("pgN").textContent=`${done}/${MAPPED.length}`;$("pgB").style.width=(done/MAPPED.length*100)+"%";
  $("mList").innerHTML=MAPPED.map((s,i)=>`<li><button data-p="${s.id}" class="${S.notes[s.id]?.visited?"done":""} ${s.id===selStop?"sel":""}"><span class="k">${i+1}</span><span>${esc(s.n)}<small>Ngày ${s.day} · ${esc(dd(dayDate(s.day-1)))}</small></span><small>${S.notes[s.id]?.text?"✎":""}</small></button></li>`).join("");
}
function selectStop(id){
  selStop=id;const s=ALL.find(x=>x.id===id);if(!s)return;
  if(s.m&&s.m!==(mapMode==="w"?"r":mapMode)){mapMode=s.m;renderMap()}
  if(LM&&s.ll&&!$("v-ban-do").hidden)LM.panTo(s.ll);
  const el=$("mDetail");el.hidden=false;
  el.innerHTML=`<h4>${esc(s.n)}</h4><p>Ngày ${s.day} · ${esc(s.t)}</p>${MAPQ[s.id]?`<p><a class="place-link" href="${esc(gmap(s.id))}" target="_blank" rel="noopener">Địa điểm: ${esc(s.n)} ↗</a></p>`:""}${infoBlock(s)}${s.f?`<div class="fact"><b>Có thể bạn chưa biết</b>${esc(s.f)}</div>`:""}<div class="jr"><button class="vis" data-v="${s.id}" ${canEdit?"":"disabled"}></button>${noteBlock(s,"m")}</div>`;
  el.querySelector("details").open=true;
  el.classList.toggle("visited",!!S.notes[id]?.visited);
  patchStop(id);renderMapState();
}

/* ---------------- TRANG PHỤC ---------------- */
let oFilter="all";
const DAYLBL=n=>n===0?"Kho ý tưởng":`Ngày ${n} · ${dd(dayDate(n-1))}`;
function outfitsOf(n){return Object.entries(S.outfits).map(([id,o])=>({...o,id})).filter(o=>o.day===n).sort((a,b)=>(a.at||0)-(b.at||0))}
function renderOutfits(){
  const opts=[["all","Tất cả"],[0,"Kho ý tưởng"],...DAYS.map(d=>[d.n,"Ngày "+d.n])];
  $("oChips").innerHTML=opts.map(([v,l])=>`<button data-of="${v}" class="${String(v)===String(oFilter)?"on":""}">${l}</button>`).join("");
  $("oAddTop").hidden=!canEdit;
  const groups=oFilter==="all"?[0,1,2,3,4,5,6]:[Number(oFilter)];
  $("oGroups").innerHTML=groups.map(n=>{
    const d=DAYS[n-1],list=outfitsOf(n);
    return `<div class="og" data-drop="${n}">
      <div class="oghead"><h3>${n?`Ngày ${n}: ${esc(d.title)}`:"Kho ý tưởng"}</h3><span>${n?`${WD[dayDate(n-1).getDay()]} ${dd(dayDate(n-1))} · TB tháng 1: ${d.wx.hi}° / ${d.wx.lo}°`:"Outfit chưa xếp ngày"}</span>${canEdit?`<button class="btn sm ghost" data-addo="${n}">+ Thêm</button>`:""}</div>
      ${n?`<div class="ohint"><b>Gợi ý:</b> ${esc(d.outfit)}</div>`:`<div class="ohint">Lưu nhanh mọi outfit bạn thích vào đây, sau đó chọn ngày cho từng bộ.</div>`}
      <div class="ogrid">${list.length?list.map(o=>card(o)).join(""):`<div class="oempty">${canEdit?"Kéo thả ảnh vào khung này, hoặc bấm “+ Thêm”.":"Chưa có outfit."}</div>`}</div></div>`}).join("");
}
function card(o){
  const src=safeUrl(o.url);
  return `<div class="oc" data-o="${esc(o.id)}">${o.asset?`<img src="${blob(o.asset)}" alt="${esc(o.note||"Outfit")}" data-lb="${blob(o.asset)}" role="button" tabindex="0" loading="lazy">`:`<a class="lnkph" href="${esc(src)}" target="_blank" rel="noopener">Mở ảnh outfit gốc ↗</a>`}
  <div class="ob">${o.note?`<p>${esc(o.note)}</p>`:""}${o.asset&&src?`<a href="${esc(src)}" target="_blank" rel="noopener">Nguồn ↗</a>`:""}
  ${canEdit?`<div class="oa"><select data-mv="${esc(o.id)}" aria-label="Chuyển sang ngày">${[0,1,2,3,4,5,6].map(n=>`<option value="${n}" ${n===o.day?"selected":""}>${n?"Ngày "+n:"Kho ý tưởng"}</option>`).join("")}</select><button data-ed="${esc(o.id)}">Sửa</button><button data-del="${esc(o.id)}">Xoá</button></div>`:""}</div></div>`;
}

/* modal thêm outfit */
let pend=[],editId=null;
function openModal(day,files){
  editId=null;pend=[];$("omT").textContent="Thêm outfit";$("dz").hidden=false;
  $("oDay").innerHTML=[0,1,2,3,4,5,6].map(n=>`<option value="${n}">${DAYLBL(n)}</option>`).join("");
  $("oDay").value=String(day??0);$("oUrl").value="";$("oNote").value="";
  renderPrev();$("oModal").hidden=false;
  if(files&&files.length)addFiles(files);else $("dz").focus();
}
function openEdit(id){
  const o=S.outfits[id];if(!o)return;openModal(o.day);editId=id;
  $("omT").textContent="Sửa outfit";$("dz").hidden=true;$("oUrl").value=o.url||"";$("oNote").value=o.note||"";
}
function closeModal(){$("oModal").hidden=true;pend.forEach(p=>URL.revokeObjectURL(p.u));pend=[]}
function addFiles(fl){
  [...fl].filter(f=>f.type.startsWith("image/")).forEach(f=>pend.push({f,u:URL.createObjectURL(f)}));
  if(![...fl].some(f=>f.type.startsWith("image/")))toast("Chỉ nhận file ảnh.");
  renderPrev();
}
function renderPrev(){$("oPrev").innerHTML=pend.map((p,i)=>`<div><img src="${p.u}" alt=""><button data-rm="${i}" aria-label="Bỏ ảnh">×</button></div>`).join("")}
async function shrink(f){
  if(f.type==="image/gif")return f;
  try{const bm=await createImageBitmap(f);const s=Math.min(1,1600/Math.max(bm.width,bm.height));const c=document.createElement("canvas");c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    return await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(),"image/jpeg",.86))}catch(e){return f}
}
async function saveOutfits(day,files,note,url){
  if(!db)return toast("Chưa kết nối được dữ liệu, thử lại sau.");
  url=url.trim();if(url&&!safeUrl(url))return toast("Link cần bắt đầu bằng https://");
  if(!files.length&&!url)return toast("Thêm ít nhất một ảnh hoặc một link.");
  if(files.length&&!assets)return toast("Trang này chưa cho phép tải ảnh ở chế độ hiện tại.");
  toast(files.length?`Đang tải ${files.length} ảnh…`:"Đang lưu…");
  let ok=0;
  for(const f of files){
    try{const b=await shrink(f);const id=uid();
      await assets.saveOutfit(b,id,{day,note,url:url||"",at:Date.now()});ok++}
    catch(e){toast("Không tải được một ảnh: "+(e?.message||"lỗi"))}
  }
  if(!files.length&&url){try{await db.doc("outfits/"+uid()).set({day,url,note,at:Date.now()});ok++}catch(e){toast("Không lưu được.")}}
  if(ok)toast(`Đã lưu ${ok} outfit vào ${DAYLBL(day)}`);
}
$("oSave").onclick=async()=>{
  const day=Number($("oDay").value),note=$("oNote").value.trim(),url=$("oUrl").value;
  if(editId){const o=S.outfits[editId];if(url.trim()&&!safeUrl(url.trim()))return toast("Link cần bắt đầu bằng https://");
    try{await db.doc("outfits/"+editId).set({day,note,url:url.trim()});toast("Đã cập nhật")}catch(e){toast("Không lưu được.")}closeModal();return}
  const files=pend.map(p=>p.f);
  if(url.trim()&&!safeUrl(url.trim()))return toast("Link cần bắt đầu bằng https://");
  if(!files.length&&!url.trim())return toast("Thêm ít nhất một ảnh hoặc một link.");
  closeModal();await saveOutfits(day,files,note,url);
};
$("oCancel").onclick=closeModal;
$("oModal").addEventListener("click",e=>{if(e.target.id==="oModal")closeModal();const r=e.target.closest("[data-rm]");if(r){URL.revokeObjectURL(pend[+r.dataset.rm].u);pend.splice(+r.dataset.rm,1);renderPrev()}});
$("dz").onclick=()=>$("oFile").click();
$("dz").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("oFile").click()}};
$("oFile").onchange=e=>{addFiles(e.target.files);e.target.value=""};
["dragenter","dragover"].forEach(t=>$("dz").addEventListener(t,e=>{e.preventDefault();$("dz").classList.add("drag")}));
["dragleave","drop"].forEach(t=>$("dz").addEventListener(t,e=>{e.preventDefault();$("dz").classList.remove("drag")}));
$("dz").addEventListener("drop",e=>addFiles(e.dataTransfer.files));
$("oAddTop").onclick=()=>openModal(oFilter==="all"?0:Number(oFilter));

/* kéo thả trực tiếp vào khung ngày */
const og=$("oGroups");
og.addEventListener("dragover",e=>{const g=e.target.closest("[data-drop]");if(!g||!canEdit)return;e.preventDefault();og.querySelectorAll(".drag").forEach(x=>x!==g&&x.classList.remove("drag"));g.classList.add("drag")});
og.addEventListener("dragleave",e=>{const g=e.target.closest("[data-drop]");if(g&&!g.contains(e.relatedTarget))g.classList.remove("drag")});
og.addEventListener("drop",e=>{const g=e.target.closest("[data-drop]");if(!g||!canEdit)return;e.preventDefault();g.classList.remove("drag");
  const fs=[...e.dataTransfer.files].filter(f=>f.type.startsWith("image/"));
  if(fs.length)openModal(Number(g.dataset.drop),fs);
  else{const u=e.dataTransfer.getData("text/uri-list")||e.dataTransfer.getData("text/plain");if(u){openModal(Number(g.dataset.drop));$("oUrl").value=u.trim()}}});

/* dán ảnh từ clipboard */
document.addEventListener("paste",e=>{
  if(!canEdit)return;
  const fs=[...(e.clipboardData?.items||[])].filter(i=>i.kind==="file"&&i.type.startsWith("image/")).map(i=>i.getAsFile()).filter(Boolean);
  if(!fs.length)return;
  if(!$("oModal").hidden){e.preventDefault();addFiles(fs);return}
  const v=location.hash.slice(1);
  if(v==="trang-phuc"){e.preventDefault();openModal(oFilter==="all"?0:Number(oFilter),fs)}
});

/* ---------------- CHECKLIST ---------------- */
function packItems(SRC=PACK){
  const hidden=id=>S.checks[id]?.hidden;
  return SRC.map((g,gi)=>({...g,list:[...g.items.map((it,ii)=>({id:`${g.c}-${ii}`,t:it[0],due:it[1]==="due20"?g.due:"",def:1})),...Object.entries(S.items).filter(([,v])=>v.cat===g.c).sort((a,b)=>(a[1].at||0)-(b[1].at||0)).map(([id,v])=>({id:"c-"+id,t:v.text,cid:id}))].filter(x=>!hidden(x.id))}));
}
function renderCheck(){
  const gs=packItems();let tot=0,done=0;
  gs.forEach(g=>g.list.forEach(x=>{tot++;if(S.checks[x.id]?.done)done++}));
  const p=tot?Math.round(done/tot*100):0;
  $("ckRing").style.setProperty("--p",p);$("ckPct").textContent=p+"%";
  $("ckTitle").textContent=`Đã chuẩn bị ${done}/${tot} món`;
  const i=todayIdx();$("ckSub").textContent=i<0?`Còn ${-i} ngày trước giờ bay 09:00 ngày ${dd(dayDate(0))}.`:"Chúc bạn chuyến đi vui!";
  $("ckGrid").innerHTML=gs.map(ckCard).join("");
  renderVlogCk();
}
function ckCard(g){{const dn=g.list.filter(x=>S.checks[x.id]?.done).length;
    return `<div class="ckc${g.src?" vt":""}"><h3>${esc(g.t)}<span>${dn}/${g.list.length}</span></h3>${g.src?`<p class="src">${esc(g.src)}</p>`:""}<ul>${g.list.map(x=>{const on=!!S.checks[x.id]?.done;
      return `<li class="${on?"done":""}"><label><input type="checkbox" data-ck="${esc(x.id)}" ${on?"checked":""} ${canEdit?"":"disabled"}><span>${esc(x.t)}${x.due?`<small class="due">${esc(x.due)}</small>`:""}</span></label>${canEdit?`<button class="x" data-ckx="${esc(x.id)}" ${x.cid?`data-cid="${esc(x.cid)}"`:""} aria-label="Bỏ mục">×</button>`:""}</li>`}).join("")}</ul>
    ${canEdit?`<form class="ckadd" data-cat="${g.c}"><input placeholder="Thêm món…" aria-label="Thêm món vào ${esc(g.t)}"><button class="btn sm">Thêm</button></form>`:""}</div>`}}

function vkDays(){
  return DAYS.map(d=>{const list=[{id:`vd-${d.n}-in`,t:"Cảnh mở đầu ngày: nói hôm nay đi đâu",k:"dy"}];
    d.stops.forEach(s=>{if(s.ll||VLOG[s.id]){list.push({id:`vs-${s.id}`,t:`Footage ${s.n}`,k:"loc"});if(VLOG[s.id])list.push({id:`vt-${s.id}`,t:VLOG[s.id].trend,k:"tr"})}});
    list.push({id:`vd-${d.n}-out`,t:"Cảnh kết ngày hoặc cảm nghĩ trước khi ngủ",k:"dy"});
    return {t:`Ngày ${d.n} · ${dd(dayDate(d.n-1))} · ${d.title}`,list}});
}
const TGL={loc:"Địa điểm",tr:"Trend",dy:"Trong ngày"};
function renderVlogCk(){
  const gear=packItems(VPACK),days=vkDays();let tot=0,done=0;
  [...gear,...days].forEach(g=>g.list.forEach(x=>{tot++;if(S.checks[x.id]?.done)done++}));
  const p=tot?Math.round(done/tot*100):0;
  $("vkRing").style.setProperty("--p",p);$("vkPct").textContent=p+"%";
  const sh=days.flatMap(g=>g.list).filter(x=>S.checks[x.id]?.done).length;
  $("vkTitle").textContent=`Đã có ${sh} cảnh · chuẩn bị ${gear.flatMap(g=>g.list).filter(x=>S.checks[x.id]?.done).length} món`;
  $("vkGear").innerHTML=gear.map(ckCard).join("");
  $("vkDays").innerHTML=days.map(g=>{const dn=g.list.filter(x=>S.checks[x.id]?.done).length;
    return `<div class="ckc"><h3>${esc(g.t)}<span>${dn}/${g.list.length}</span></h3><ul>${g.list.map(x=>{const on=!!S.checks[x.id]?.done;
      return `<li class="${on?"done":""}"><label><input type="checkbox" data-ck="${esc(x.id)}" ${on?"checked":""} ${canEdit?"":"disabled"}><span><i class="tg ${x.k}">${TGL[x.k]}</i>${esc(x.t)}</span></label></li>`}).join("")}</ul></div>`}).join("");
}
let ckTab="pack";
document.addEventListener("click",e=>{const b=e.target.closest("[data-ckt]");if(!b)return;ckTab=b.dataset.ckt;
  $("ckPack").hidden=ckTab!=="pack";$("ckVlog").hidden=ckTab!=="vlog";
  document.querySelectorAll("[data-ckt]").forEach(x=>x.classList.toggle("on",x===b));
  try{localStorage.setItem("ckTab",ckTab)}catch(err){}});
try{const t=localStorage.getItem("ckTab");if(t==="vlog")setTimeout(()=>$("tabVlog").click(),0)}catch(err){}

/* ---------------- CHI PHÍ ---------------- */
function toV(e){return e.cur==="VND"?e.amt:e.amt*S.rate}
function renderExp(){
  const list=Object.entries(S.exps).map(([id,e])=>({...e,id}));
  const totV=list.reduce((a,e)=>a+toV(e),0);
  $("exVnd").textContent=fmtV(totV);$("exCny").textContent=fmtC(totV/S.rate);
  const byC=CATS.map(([k,l,c])=>[l,c,list.filter(e=>e.cat===k).reduce((a,e)=>a+toV(e),0)]);
  const mx=Math.max(1,...byC.map(x=>x[2]));
  $("exCats").innerHTML=byC.map(([l,c,v])=>`<div class="cat"><span>${l}</span><div class="b"><i style="width:${v/mx*100}%;background:${c}"></i></div><b>${fmtV(v)}</b></div>`).join("");
  const days=[0,1,2,3,4,5,6];
  const html=days.map(d=>{const its=list.filter(e=>e.day===d).sort((a,b)=>(a.at||0)-(b.at||0));if(!its.length)return"";
    const sum=its.reduce((a,e)=>a+toV(e),0);
    return `<div class="exday"><h4><span>${d?`Ngày ${d} · ${dd(dayDate(d-1))}`:"Trước chuyến đi"}</span><span>${fmtV(sum)}</span></h4>${its.map(e=>{const c=CATS.find(x=>x[0]===e.cat)||CATS[5];
      return `<div class="exrow"><span class="dot" style="background:${c[2]}"></span><span>${esc(e.item)}<small>${c[1]} · ${esc(e.pay||"")}</small></span><span class="amt">${e.cur==="VND"?fmtV(e.amt):fmtC(e.amt)}${e.cur==="CNY"?`<small><br>${fmtV(toV(e))}</small>`:""}</span>${canEdit?`<button data-exd="${esc(e.id)}" aria-label="Xoá khoản chi">×</button>`:"<span></span>"}</div>`}).join("")}</div>`}).join("");
  $("exList").innerHTML=html||`<p class="saved" style="margin-top:18px">Chưa có khoản chi nào. Ghi khoản đầu tiên ở khung bên trái.</p>`;
  if(document.activeElement!==$("rate"))$("rate").value=S.rate;
  $("rate").disabled=!canEdit;
  $("exForm").hidden=!canEdit;$("exRO").hidden=canEdit;
  $("known").innerHTML=KNOWN.map((k,i)=>`<li><span>${esc(k[0])}<br><b>${k[2]==="CNY"?fmtC(k[1])+" · "+fmtV(k[1]*S.rate):fmtV(k[1])}</b></span>${canEdit?`<button data-kn="${i}">Ghi vào sổ</button>`:""}</li>`).join("");
}
function fillExSelects(){
  $("exDay").innerHTML=[0,1,2,3,4,5,6].map(n=>`<option value="${n}">${n?`Ngày ${n} · ${dd(dayDate(n-1))}`:"Trước chuyến đi"}</option>`).join("");
  $("exCat").innerHTML=CATS.map(([k,l])=>`<option value="${k}">${l}</option>`).join("");
  const i=todayIdx();$("exDay").value=String(i>=0&&i<=5?i+1:0);
}
$("exForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!db)return toast("Chưa kết nối được dữ liệu.");
  const amt=parseFloat($("exAmt").value.replace(/\./g,"").replace(",","."));
  if(!(amt>0))return toast("Số tiền chưa đúng.");
  const rec={item:$("exItem").value.trim(),amt,cur:$("exCur").value,day:Number($("exDay").value),cat:$("exCat").value,pay:$("exPay").value,at:Date.now()};
  $("exSubmit").disabled=true;
  try{await db.doc("exps/"+uid()).set(rec);$("exItem").value="";$("exAmt").value="";toast("Đã ghi "+(rec.cur==="VND"?fmtV(amt):fmtC(amt)))}catch(err){toast("Không lưu được.")}
  $("exSubmit").disabled=false;$("exItem").focus();
});
let rateT;$("rate").addEventListener("input",e=>{clearTimeout(rateT);rateT=setTimeout(()=>{const v=parseFloat(e.target.value.replace(/\./g,""));if(v>100&&v!==S.rate){S.rate=v;renderExp();saveSettings({rate:v})}},700)});

/* ---------------- CẨM NANG ---------------- */
function renderGuide(){
  const W=[["Cáp Nhĩ Tân",-13,-24],["Yabuli",-13,-26],["Làng Tuyết",-15,-28],["Thành Đô",10,4],["Hà Nội",20,15]];
  const pos=v=>(v+32)/52*100;
  $("wxList").innerHTML=W.map(([n,h,l])=>`<div class="wxrow" style="grid-template-columns:30% minmax(0,1fr) auto"><span>${mapText(n)}</span><div class="rng"><i class="${l>0?"warm":""}" style="left:${pos(l)}%;width:${pos(h)-pos(l)}%"></i></div><b>${h}° / ${l}°</b></div>`).join("");
  $("flights").innerHTML=FLIGHTS.map(f=>`<div class="fli"><span class="c">${f[1]}</span><span>${mapText(f[2])}<small>Ngày ${f[0]+1} · ${dd(dayDate(f[0]))}</small></span><span class="tt">${f[3]}–${f[4]}</span></div>`).join("");
  $("hotels").innerHTML=HOTELS.map(h=>`<li>${mapText(h[1])}<small>${mapText(h[0])}</small></li>`).join("");
  $("phrases").innerHTML=PHR.map((p,i)=>`<tr><td>${p[0]}</td><td><div class="zh">${p[1]}</div><div class="py">${p[2]}</div></td><td><button data-cp="${i}">Sao chép</button></td></tr>`).join("");
  $("tips").innerHTML=TIPS.map(t=>`<div class="tip"><b>${t[0]}</b><p>${t[1]}</p></div>`).join("");
}

/* ---------------- TRÌNH XEM ẢNH ---------------- */
const LB={items:[],i:0,s:1,x:0,y:0,from:null};
function lbCaption(it,failed=false){
  const c=CR[it.cr];
  if(!c)return `${failed?"Không tải được ảnh. ":""}${it.outfit?"Ảnh outfit":it.cr?"Chưa có thông tin nguồn ảnh":"Ảnh từ tài liệu tour Vietravel"}`;
  const cc=c.l.match(/^CC (BY(?:-SA)?) (\d\.\d)$/);
  const license=c.license||(cc?`https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/`:c.l==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"");
  return `${failed?"Không tải được ảnh. ":""}${c.ref?esc(c.ref)+" · ":""}<a href="${esc(c.p)}" target="_blank" rel="noopener">${esc(c.t)}</a> · ${esc(c.a)} · ${license?`<a href="${esc(license)}" target="_blank" rel="noopener">${esc(c.l)}</a>`:esc(c.l)}${c.d?" · "+esc(c.d):""} · Wikimedia Commons · đã thu nhỏ`;
}
function lbApply(){
  const img=$("lbImg"),st=$("lbStage");
  const mx=Math.max(0,(img.clientWidth*LB.s-st.clientWidth)/2),my=Math.max(0,(img.clientHeight*LB.s-st.clientHeight)/2);
  LB.x=Math.min(mx,Math.max(-mx,LB.x));LB.y=Math.min(my,Math.max(-my,LB.y));
  img.style.transform=`translate(${LB.x}px,${LB.y}px) scale(${LB.s})`;
  st.classList.toggle("zoomed",LB.s>1);
  $("lbZoom").textContent=Math.round(LB.s*100)+"%";
}
function lbZoomAt(ns,px,py){
  ns=Math.min(6,Math.max(1,ns));
  const st=$("lbStage"),r=st.getBoundingClientRect();
  const dx=(px??r.left+r.width/2)-(r.left+r.width/2),dy=(py??r.top+r.height/2)-(r.top+r.height/2);
  const k=ns/LB.s;LB.x=dx-(dx-LB.x)*k;LB.y=dy-(dy-LB.y)*k;LB.s=ns;
  if(ns===1){LB.x=0;LB.y=0}
  lbApply();
}
function lbShow(i){
  const n=LB.items.length;if(!n)return;
  LB.i=(i+n)%n;LB.s=1;LB.x=0;LB.y=0;
  const it=LB.items[LB.i],img=$("lbImg");
  img.classList.add("ld");img.onload=()=>{img.classList.remove("ld");lbApply()};
  img.onerror=()=>{img.classList.remove("ld");$("lbCap").innerHTML=lbCaption(it,true)};
  img.src=it.src;img.alt=it.alt;lbApply();
  $("lbCap").innerHTML=lbCaption(it);
  $("lbCount").textContent=n>1?`${LB.i+1} / ${n}`:"";
  $("lbPrev").hidden=$("lbNext").hidden=n<2;
  $("lbThumbs").hidden=n<2;
  [...$("lbThumbs").children].forEach((b,j)=>{b.classList.toggle("on",j===LB.i);b.setAttribute("aria-pressed",String(j===LB.i));if(j===LB.i)b.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})});
  [1,-1].forEach(d=>{const o=LB.items[(LB.i+d+n)%n];if(o)new Image().src=o.src});
}
function openLb(el){
  const grp=el.closest(".stop,.collage,.ostrip,.ogrid,.day,.vga")||el.parentElement;
  const nodes=[...grp.querySelectorAll("[data-lb]")];if(!nodes.includes(el))nodes.unshift(el);
  LB.items=nodes.map(n=>({src:n.dataset.lb,cr:n.dataset.cr,alt:n.getAttribute("alt")||n.querySelector("img")?.alt||"",outfit:!!n.closest(".ostrip,.ogrid")}));
  const start=Math.max(0,nodes.indexOf(el));
  LB.from=el;
  $("lbThumbs").innerHTML=LB.items.map((it,j)=>`<button type="button" data-lbi="${j}" aria-label="Ảnh ${j+1}"><img src="${esc(it.src)}" alt="" loading="lazy" draggable="false"></button>`).join("");
  $("lb").hidden=false;document.documentElement.classList.add("lbopen");
  lbShow(start);$("lbClose").focus({preventScroll:true});
}
function closeLb(){
  $("lb").hidden=true;document.documentElement.classList.remove("lbopen");$("lbImg").onload=$("lbImg").onerror=null;$("lbImg").removeAttribute("src");
  LB.from?.focus?.({preventScroll:true});LB.from=null;
}
function lbKey(e){
  const k=e.key;
  if(k==="Tab"){
    const controls=[...$("lb").querySelectorAll("button,a[href]")].filter(b=>b.getClientRects().length);
    if(e.shiftKey&&document.activeElement===controls[0]){controls[controls.length-1].focus();e.preventDefault()}
    else if(!e.shiftKey&&document.activeElement===controls[controls.length-1]){controls[0].focus();e.preventDefault()}
    return;
  }
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(k==="Escape"){closeLb();e.preventDefault()}
  else if(k==="ArrowRight"){lbShow(LB.i+1);e.preventDefault()}
  else if(k==="ArrowLeft"){lbShow(LB.i-1);e.preventDefault()}
  else if(k==="Home"){lbShow(0);e.preventDefault()}
  else if(k==="End"){lbShow(LB.items.length-1);e.preventDefault()}
  else if(k==="+"||k==="="){lbZoomAt(LB.s*1.25);e.preventDefault()}
  else if(k==="-"||k==="_"){lbZoomAt(LB.s/1.25);e.preventDefault()}
  else if(k==="0"){lbZoomAt(1);e.preventDefault()}
}
{
  const st=$("lbStage"),pts=new Map();let pan=null,pinch=0,moved=false,background=false;
  $("lbClose").addEventListener("click",closeLb);
  $("lbPrev").addEventListener("click",()=>lbShow(LB.i-1));
  $("lbNext").addEventListener("click",()=>lbShow(LB.i+1));
  $("lbIn").addEventListener("click",()=>lbZoomAt(LB.s*1.25));
  $("lbOut").addEventListener("click",()=>lbZoomAt(LB.s/1.25));
  $("lbZoom").addEventListener("click",()=>lbZoomAt(1));
  $("lbThumbs").addEventListener("click",e=>{const b=e.target.closest("[data-lbi]");if(b)lbShow(+b.dataset.lbi)});
  window.addEventListener("resize",()=>{if(!$("lb").hidden)lbApply()});
  st.addEventListener("wheel",e=>{
    e.preventDefault();
    if(e.ctrlKey)lbZoomAt(LB.s*Math.exp(-e.deltaY*(e.deltaMode===0?.0025:.05)),e.clientX,e.clientY);
    else if(LB.s>1){LB.x-=e.deltaX;LB.y-=e.deltaY;lbApply()}
  },{passive:false});
  st.addEventListener("dblclick",e=>{if(e.target.closest(".lbx-btn,a"))return;LB.s>1?lbZoomAt(1):lbZoomAt(2.5,e.clientX,e.clientY)});
  st.addEventListener("pointerdown",e=>{
    if(e.target.closest(".lbx-btn,a"))return;
    st.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===1){moved=false;background=e.target===st}
    if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);pan=null;st.classList.add("pinch")}
    else if(LB.s>1){pan={x:e.clientX,y:e.clientY,ox:LB.x,oy:LB.y};st.classList.add("drag")}
  });
  st.addEventListener("pointermove",e=>{
    if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2&&pinch){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);lbZoomAt(LB.s*d/pinch,(a.x+b.x)/2,(a.y+b.y)/2);pinch=d;moved=true}
    else if(pan){const dx=e.clientX-pan.x,dy=e.clientY-pan.y;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;LB.x=pan.ox+dx;LB.y=pan.oy+dy;lbApply()}
  });
  const up=e=>{
    pts.delete(e.pointerId);pinch=0;pan=null;st.classList.remove("drag");if(pts.size<2)st.classList.remove("pinch");
    if(e.type==="pointerup"&&!pts.size&&!moved&&background&&LB.s===1)closeLb();
  };
  st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);
}

/* ---------------- SỰ KIỆN CHUNG ---------------- */
document.addEventListener("click",async e=>{
  const t=e.target;
  if(t.closest("[data-wx-retry]")){weather.retry(weatherDates());return}
  const lb=t.closest("[data-lb]");if(lb&&!t.closest("a")){openLb(lb);return}
  const go=t.closest("[data-go]");if(go){$("day-"+go.dataset.go).scrollIntoView({behavior:"smooth"});return}
  const v=t.closest("[data-v]");if(v&&canEdit){const id=v.dataset.v,cur=S.notes[id]||{};await saveNote(id,{visited:!cur.visited});return}
  const ao=t.closest("[data-addo]");if(ao){openModal(Number(ao.dataset.addo));return}
  const of=t.closest("[data-of]");if(of){oFilter=of.dataset.of==="all"?"all":Number(of.dataset.of);renderOutfits();return}
  const ed=t.closest("[data-ed]");if(ed){openEdit(ed.dataset.ed);return}
  const del=t.closest("[data-del]");if(del){
    if(!del.classList.contains("warn")){del.classList.add("warn");del.textContent="Chắc chắn xoá?";setTimeout(()=>{if(del.isConnected){del.classList.remove("warn");del.textContent="Xoá"}},3500);return}
    const id=del.dataset.del,o=S.outfits[id];
    try{await assets.deleteOutfit(id,o?.asset);toast("Đã xoá outfit")}catch(err){toast("Không xoá được.")}return}
  const mp=t.closest("[data-p]");if(mp){selectStop(mp.dataset.p);if(mp.tagName==="BUTTON")$("mDetail").scrollIntoView({behavior:"smooth",block:"nearest"});return}
    if(t.id==="mtR"){mapMode="r";renderMap();return}
  if(t.id==="mtW"){mapMode="w";renderMap();return}
  if(t.id==="mtC"){mapMode="c";renderMap();return}
  const ckx=t.closest("[data-ckx]");if(ckx&&db){const id=ckx.dataset.ckx;
    try{if(ckx.dataset.cid){await db.doc("items/"+ckx.dataset.cid).delete();await db.doc("checks/"+id).delete()}else await db.doc("checks/"+id).set({hidden:true})}catch(err){toast("Không lưu được.")}return}
  const exd=t.closest("[data-exd]");if(exd&&db){try{await db.doc("exps/"+exd.dataset.exd).delete()}catch(err){toast("Không xoá được.")}return}
  const kn=t.closest("[data-kn]");if(kn){const k=KNOWN[+kn.dataset.kn];$("exItem").value=k[0];$("exAmt").value=k[1];$("exCur").value=k[2];$("exCat").value=k[3];$("exDay").value=String(k[4]);$("exItem").focus();toast("Kiểm tra lại rồi bấm Ghi khoản chi");return}
  const cp=t.closest("[data-cp]");if(cp){const p=PHR[+cp.dataset.cp];try{await navigator.clipboard.writeText(p[1]);cp.textContent="Đã chép"}catch(err){toast(p[1])}return}
});
document.addEventListener("change",async e=>{
  const t=e.target;
  if(t.dataset.ck&&canEdit&&db){const id=t.dataset.ck;try{await db.doc("checks/"+id).set({done:t.checked})}catch(err){toast("Không lưu được.");t.checked=!t.checked}}
  if(t.dataset.mv&&db){const id=t.dataset.mv,o=S.outfits[id];if(o)try{await db.doc("outfits/"+id).set({day:Number(t.value)});toast("Đã chuyển sang "+DAYLBL(Number(t.value)))}catch(err){toast("Không lưu được.")}}
});
document.addEventListener("submit",async e=>{
  const f=e.target.closest(".ckadd");if(!f)return;e.preventDefault();
  const inp=f.querySelector("input"),txt=inp.value.trim();if(!txt||!db)return;
  try{await db.doc("items/"+uid()).set({cat:f.dataset.cat,text:txt,at:Date.now()});inp.value=""}catch(err){toast("Không lưu được.")}
});
const nT={};
document.addEventListener("input",e=>{
  const t=e.target;if(t.tagName!=="TEXTAREA"||!t.dataset.stop)return;
  const id=t.dataset.stop;document.querySelectorAll(`[data-sv="${id}"]`).forEach(s=>s.textContent="Đang lưu…");
  document.querySelectorAll(`textarea[data-stop="${id}"]`).forEach(o=>{if(o!==t)o.value=t.value});
  clearTimeout(nT[id]);nT[id]=setTimeout(()=>saveNote(id,{text:t.value}),900);
});
document.addEventListener("keydown",e=>{if(!$("lb").hidden){lbKey(e);return}
  const lb=e.target.closest?.("[data-lb]");if(lb&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openLb(lb);return}
  if(e.key==="Escape"){if(!$("oModal").hidden)closeModal()}
  if((e.key==="Enter"||e.key===" ")&&e.target.closest?.("g[data-p]")){e.preventDefault();selectStop(e.target.closest("g[data-p]").dataset.p)}});

/* ghi dữ liệu: một lần ghi mỗi tài liệu */
async function writeDoc(path,data){
  try{await db.doc(path).set(data);return true}catch(e){toast("Không lưu được, thử lại sau.");return false}
}
async function saveNote(id,data){
  if(!db)return toast("Chưa kết nối được dữ liệu.");
  data={...data,at:Date.now()};
  S.notes[id]={...(S.notes[id]||{}),...data};patchStop(id);renderMapState();
  const saved=await writeDoc("notes/"+id,data);
  document.querySelectorAll(`[data-sv="${id}"]`).forEach(s=>s.textContent=saved?"Đã lưu":"Không lưu được");
}
function saveSettings(data){if(db&&canEdit&&ready)writeDoc("settings/main",data)}
function refreshDates(){renderHero();renderDays();fillExSelects();renderExp();renderGuide();renderOutfits();renderCheck();if(selStop)selectStop(selStop)}

/* ---------------- ĐIỀU HƯỚNG ---------------- */
const VIEWS=["lich-trinh","ban-do","trang-phuc","chuan-bi","chi-phi","cam-nang"];
function route(){
  let v=location.hash.slice(1);if(!VIEWS.includes(v))v="lich-trinh";
  VIEWS.forEach(x=>$("v-"+x).hidden=x!==v);
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+v));
  if(v==="ban-do")renderMap();
  window.scrollTo(0,0);
}
addEventListener("hashchange",route);

/* ---------------- KHỞI ĐỘNG ---------------- */
document.querySelectorAll(".hero .route li").forEach(el=>el.innerHTML=mapText(el.textContent));
refreshDates();route();
setInterval(()=>{weather.ensure(weatherDates());patchWeather()},30*60*1000);
{const i=todayIdx();if(i>=0&&i<=5&&!location.hash)setTimeout(()=>$("day-"+i)?.scrollIntoView(),300)}

(async()=>{
  const sync=$("sync");
  const err=e=>{sync.textContent="Không kết nối được Firestore · chỉ xem";canEdit=false;ready=false;refreshDates();console.error(e)};
  try{await tripStorage.initialize()}catch(e){err(e);return}
  sync.textContent="Đang kết nối Firestore…";
  let pending=7,failed=false;
  const timer=setTimeout(()=>{if(pending>0)sync.textContent="Chưa kết nối được Firestore · chỉ xem"},10000);
  const done=()=>{if(--pending===0&&!failed){clearTimeout(timer);ready=true;canEdit=true;sync.textContent="Đã kết nối Firestore ✓";refreshDates()}};
  const onError=e=>{failed=true;clearTimeout(timer);err(e)};
  localStore=tripStorage.open(onError);db=localStore.db;assets=localStore.assets;
  let firstImages=true;
  localStore.onImages(serverReady=>{renderOutfits();renderStrips();if(firstImages&&serverReady){firstImages=false;done()}});
  const coll=(name,key,after)=>{let first=true;db.collection(name).onSnapshot(sn=>{
      const o={};sn.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});S[key]=o;after();
      if(first&&!sn.metadata.fromCache){first=false;done()}},onError)};
  coll("notes","notes",()=>patchAllStops());
  coll("outfits","outfits",()=>{renderOutfits();renderStrips()});
  coll("exps","exps",renderExp);
  coll("checks","checks",renderCheck);
  coll("items","items",renderCheck);
  let firstS=true;
  db.doc("settings/main").onSnapshot(sn=>{
    if(sn.exists){const d=sn.data();if(d.rate&&d.rate!==S.rate){S.rate=d.rate;refreshDates()}}
    if(firstS&&!sn.metadata.fromCache){firstS=false;done()}},onError);
})();

/* ---------------- NGÀY ĐANG XEM ---------------- */
let focusDay=-1,focusTick=0;
function updateFocusDay(){
  focusTick=0;
  const nav=$("dayNav"),days=[...document.querySelectorAll("#days .day")];
  if(!nav||!days.length||$("v-lich-trinh").hidden)return;
  const line=nav.parentElement.getBoundingClientRect().bottom+24;
  let idx=0;days.forEach((el,i)=>{if(el.getBoundingClientRect().top<=line)idx=i});
  if(idx===focusDay)return;
  focusDay=idx;
  [...nav.children].forEach((b,i)=>{
    const on=i===idx;b.classList.toggle("active",on);
    if(on){b.setAttribute("aria-current","true");const nr=nav.getBoundingClientRect(),br=b.getBoundingClientRect();nav.scrollTo({left:nav.scrollLeft+br.left-nr.left-(nr.width-br.width)/2,behavior:"smooth"})}else b.removeAttribute("aria-current");
  });
}
const queueFocusDay=()=>{if(!focusTick)focusTick=requestAnimationFrame(updateFocusDay)};
addEventListener("scroll",queueFocusDay,{passive:true});
addEventListener("resize",queueFocusDay);
addEventListener("hashchange",()=>{focusDay=-1;queueFocusDay()});
setTimeout(()=>{focusDay=-1;updateFocusDay()},400);
}
