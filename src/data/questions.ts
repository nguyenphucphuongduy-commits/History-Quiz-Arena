import {
  EssayClozeQuestion,
  McqQuestion,
  TrueFalseQuestion,
} from '../types/quiz';

/**
 * Toàn bộ 50 câu Trắc nghiệm nhiều lựa chọn trích xuất nguyên văn
 * từ Đề cương KTHKI - Lịch sử 11 (NH 2026-2027), Phần I (trang 1–7).
 */
export const MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 1,
    question:
      'Nguyên nhân nào đã thúc đẩy chủ nghĩa tư bản phát triển mạnh mẽ vào cuối thế kỉ XIX đầu thế kỉ XX?',
    options: [
      'Thành tựu của cuộc cách mạng khoa học - kĩ thuật.',
      'Đã lập ra các tổ chức liên kết kinh tế, chính trị.',
      'Chủ nghĩa tư bản chuyển sang giai đoạn độc quyền.',
      'Các nước tư bản đã biết liên kết chặt chẽ với nhau.',
    ],
    correctIndex: 0,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 2,
    question:
      'Đâu là nguyên nhân quan trọng nhất dẫn tới sự xuất hiện các tổ chức độc quyền ở các nước tư bản từ thế kỉ XIX?',
    options: [
      'Quá trình tập trung sản xuất và tập trung tư bản.',
      'Do sự xâm lược và mở rộng hệ thống thuộc địa.',
      'Ra đời chủ nghĩa đế quốc và chiến tranh thế giới.',
      'Chủ nghĩa tư bản hiện đại ra đời và tự thích nghi.',
    ],
    correctIndex: 0,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 3,
    question:
      'Đâu là nguyên nhân quan trọng dẫn đến phong trào “Chiếm lấy phố Uôn” ở Mỹ?',
    options: [
      'Sự bất bình của quần chúng nhân dân.',
      'Được sự kích động, giúp đỡ bên ngoài.',
      'Chống chế độ phân biệt chủng tộc ở Mỹ.',
      'Cuộc khủng bố mới nhằm vào nước Mỹ.',
    ],
    correctIndex: 0,
    topic: 'Chủ nghĩa tư bản hiện đại',
  },
  {
    id: 4,
    question:
      'Một trong những đóng góp tích cực của chủ nghĩa tư bản hiện đại đối với nền văn minh nhân loại là',
    options: [
      'chế tạo thành công bom nguyên tử.',
      'tạo ra lượng của cải vật chất khổng lồ.',
      'gây ra hiện tượng hiệu ứng nhà kính.',
      'khắc phục tình trạng nước biển dâng.',
    ],
    correctIndex: 1,
    topic: 'Chủ nghĩa tư bản hiện đại',
  },
  {
    id: 5,
    question: 'Một trong những đặc điểm của chủ nghĩa tư bản hiện đại là',
    options: [
      'xuất hiện các tổ chức độc quyền.',
      'Chủ nghĩa tư bản độc quyền nhà nước.',
      'tiến hành cách mạng công nghiệp.',
      'sản xuất hàng hoá theo dây chuyền.',
    ],
    correctIndex: 1,
    topic: 'Chủ nghĩa tư bản hiện đại',
  },
  {
    id: 6,
    question:
      'Nửa sau thế kỉ XIX, chủ nghĩa tư bản được xác lập ở quốc gia nào sau đây?',
    options: ['Anh.', 'Pháp.', 'I-ta-li-a.', 'Hà Lan.'],
    correctIndex: 2,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 7,
    question: 'Chủ nghĩa tư bản mở rộng phạm vi ra ngoài châu Âu từ',
    options: [
      'cuối thế kỉ XVIII.',
      'cuối thế kỉ XVII.',
      'đầu thế kỉ XIX.',
      'đầu thế kỉ XVIII.',
    ],
    correctIndex: 0,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 8,
    question:
      'Đâu là tác động của các cuộc cách mạng công nghiệp thời cận đại đối với chủ nghĩa tư bản?',
    options: [
      'Giải quyết được các mâu thuẫn, tranh chấp trong xã hội.',
      'Thay đổi bộ mặt chủ nghĩa tư bản theo hướng tích cực.',
      'Thu hẹp khoảng cách phân biệt giàu nghèo trong xã hội.',
      'Xoá bỏ được tình trạng phân biệt chủng tộc ở các nước.',
    ],
    correctIndex: 1,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 9,
    question:
      'Từ sự phát triển kinh tế của các nước tư bản Âu - Mỹ cuối thế kỉ XIX đầu thế kỉ XX, hiện nay để tăng năng suất lao động, Việt Nam cần phải',
    options: [
      'nghiên cứu, cải tiến, áp dụng khoa học - kĩ thuật vào sản xuất.',
      'tăng cường thành lập các tổ chức độc quyền để tăng cạnh tranh.',
      'Tham gia các liên minh kinh tế với các nước tư bản hùng mạnh.',
      'nhà nước tăng cường mua các phát minh khoa học trên thế giới.',
    ],
    correctIndex: 0,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 10,
    question: 'Đến năm 1914, hệ thống thuộc địa của Anh rộng tới',
    options: [
      '23 triệu km² với 300 triệu người.',
      '33 triệu km² với 400 triệu người.',
      '43 triệu km² với 500 triệu người.',
      '13 triệu km² với 200 triệu người.',
    ],
    correctIndex: 1,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 11,
    question:
      'Hình thức tổ chức độc quyền tiêu biểu ở Mỹ cuối thế kỉ XIX - đầu thế kỉ XX là',
    options: ['các-ten.', 'xanh-đi-ca.', 'công-xoóc-xi-om.', 'tơ-rớt.'],
    correctIndex: 3,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 12,
    question:
      'Sự kiện nào sau đây đã đưa Nhật Bản từ một nước phong kiến trở thành nước tư bản chủ nghĩa?',
    options: [
      'Cách mạng Tân Hợi (1911).',
      'Cuộc Duy tân Minh Trị (1868).',
      'Phong trào Duy tân Mậu Tuất (1898).',
      'Chiến tranh Nga - Nhật (1904 - 1905).',
    ],
    correctIndex: 1,
    topic: 'Chủ nghĩa tư bản',
  },
  {
    id: 13,
    question:
      'Chủ nghĩa xã hội phát triển như thế nào sau Chiến tranh thế giới thứ hai?',
    options: [
      'Trở thành hệ thống thế giới, mở rộng sang Đông Âu, châu Á và khu vực Mỹ La-tinh.',
      'Giảm thiểu ảnh hưởng của Liên Xô trong khu vực.',
      'Hoàn toàn bị lãng quên và không còn tồn tại.',
      'Làm suy yếu mạnh mẽ đến nền kinh tế phương Tây.',
    ],
    correctIndex: 0,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 14,
    question:
      'Một trong những nước cộng hoà đầu tiên gia nhập Liên bang Cộng hoà xã hội chủ nghĩa Xô viết vào năm 1922 là',
    options: ['U-crai-na.', 'Trung Quốc.', 'Ai Cập.', 'Ấn Độ.'],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 15,
    question:
      'Hình ảnh nào sau đây xuất hiện trên Quốc huy đầu tiên của Liên Xô (1923)?',
    options: ['Lúa mì.', 'Mặt trăng.', 'Lúa nước.', 'Cành ô liu.'],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 16,
    question: 'Năm 1924, Hiến pháp đầu tiên của Liên Xô đã',
    options: [
      'hoàn thành quá trình thành lập nhà nước.',
      'kết thúc cuộc đấu tranh bảo vệ tổ quốc.',
      'thực hiện quyền bình đẳng, tự quyết của các dân tộc.',
      'giải quyết vấn đề hoà bình cho nhân dân ruộng đất cho nông dân.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 17,
    question: 'Sự ra đời của Liên bang Cộng hoà xã hội chủ nghĩa Xô viết đã',
    options: [
      'giải phóng các dân tộc trên toàn thế giới.',
      'lãnh đạo phong trào công nhân ở các nước tư bản.',
      'tạo nên sức mạnh tổng hợp để xây dựng CNXH và bảo vệ đất nước.',
      'đập tan âm mưu xâm lược của các nước đế quốc.',
    ],
    correctIndex: 2,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 18,
    question:
      'Đại hội lần thứ nhất các Xô viết toàn Liên bang diễn ra cuối tháng 12 năm 1922 đã tuyên bố thành lập',
    options: [
      'Liên bang Cộng hoà xã hội chủ nghĩa Xô viết (gọi tắt là Liên Xô).',
      'Cộng hoà Xô viết đầu tiên là Nga, U-crai-na, Bê-lô-rút-xi-a và Ngoại Cáp-ca-dơ.',
      'Cộng đồng các quốc gia độc lập (SNG).',
      'nước Nga Xô viết Xã hội chủ nghĩa.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 19,
    question: 'Liên Xô là tên gọi tắt của',
    options: [
      'Liên bang Cộng hoà xã hội chủ nghĩa Xô viết.',
      'Liên minh các đảng ở nước Nga.',
      'Liên hiệp các nước xã hội chủ nghĩa Xô viết.',
      'Phong trào liên kết toàn Xô viết.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 20,
    question: 'Lãnh đạo Cách mạng tháng Mười Nga năm 1917 là',
    options: ['Mác.', 'Ăng-ghen.', 'Xta-lin.', 'Lê-nin.'],
    correctIndex: 3,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 21,
    question:
      'Ngày 25/10/1917 (theo lịch Nga) ở nước Nga diễn ra sự kiện nào?',
    options: [
      'Cách mạng tháng Mười Nga thắng lợi.',
      'Nga chính thức tham gia vào cuộc chiến tranh thế giới thứ nhất.',
      'Luận cương Tháng Tư được thông qua.',
      'Nga rút khỏi chiến tranh thế giới thứ nhất.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 22,
    question:
      'Liên bang Cộng hoà xã hội chủ nghĩa Xô viết được thành lập trong bối cảnh nào?',
    options: [
      'Nhiệm vụ khôi phục kinh tế, xây dựng chủ nghĩa xã hội và bảo vệ đất nước đòi hỏi sự liên minh chặt chẽ giữa các nước Cộng hoà Xô viết.',
      'Mâu thuẫn giữa các dân tộc Nga với chế độ Nga hoàng gay gắt.',
      'Các nước cộng hoà Xô viết có sự thống nhất về chính sách phát triển.',
      'Mâu thuẫn giữa nước Nga với các nước cộng hoà Xô viết gay gắt.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 23,
    question:
      'Quốc gia nào sau đây là nhà nước chuyên chính vô sản đầu tiên trên thế giới?',
    options: ['Anh.', 'Pháp.', 'Liên Xô.', 'Mỹ.'],
    correctIndex: 2,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 24,
    question:
      'Khi mới thành lập, Liên Xô gồm 4 nước Cộng hoà Xô viết đầu tiên là:',
    options: [
      'Nga, U-crai-na, Ngoại Cáp-ca-dơ và Lat-vi-a.',
      'Nga, Bê-lô-rút-xi-a, Ngoại Cáp-ca-dơ và Lat-vi-a.',
      'Nga, Bê-lô-rút-xi-a, U-crai-na và Ngoại Cáp-ca-dơ.',
      'Nga, Bê-lô-rút-xi-a, U-crai-na, Ka-dắc-xtăn.',
    ],
    correctIndex: 2,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 25,
    question:
      'Tháng 12-1922, Đại hội lần thứ nhất của Xô viết toàn Liên bang quyết định',
    options: [
      'thành lập Liên bang Cộng hoà xã hội chủ nghĩa Xô viết.',
      'nước Nga Xô viết rút khỏi chiến tranh thế giới.',
      'lật đổ hoàn toàn chế độ Nga hoàng Ni-cô-lai II.',
      'thành lập chế độ quân chủ chuyên chế ở Nga.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 26,
    question:
      'Một trong những ý nghĩa của việc thành lập Liên bang Cộng hoà xã hội chủ nghĩa Xô viết là',
    options: [
      'thúc đẩy phong trào cách mạng tại châu Âu.',
      'kiềm chế sự phát triển của chủ nghĩa tư bản.',
      'xây dựng được liên minh quân sự chống Đức Quốc xã.',
      'mở ra con đường giải quyết đúng đắn vấn đề dân tộc trên cơ sở bình đẳng và giúp đỡ nhau.',
    ],
    correctIndex: 3,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 27,
    question:
      'Theo Hiến pháp Liên Xô biện pháp giải quyết vấn đề dân tộc là dựa trên nguyên tắc',
    options: [
      'bình đẳng và tình hữu nghị giữa các dân tộc.',
      'cạnh tranh và hợp tác kinh tế giữa các dân tộc.',
      'tôn trọng chủ quyền lãnh thổ giữa các dân tộc.',
      'không can thiệp vào công việc nội bộ của nhau.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 28,
    question:
      'Đến năm 1940, Liên bang Cộng hoà xã hội chủ nghĩa Xô viết gồm bao nhiêu nước cộng hoà?',
    options: ['4.', '11.', '15.', '16.'],
    correctIndex: 2,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 29,
    question:
      'Tư tưởng chỉ đạo của Lê-nin trong việc thành lập Liên bang Cộng hoà xã hội chủ nghĩa Xô viết là',
    options: [
      'bình đẳng về mọi mặt, quyền dân tộc tự quyết và xây dựng một cộng đồng anh em giữa các dân tộc.',
      'đề cao vai trò lãnh đạo của dân tộc Nga đối với các dân tộc khác trong Liên bang.',
      'sáp nhập các nước cộng hoà vào nước Nga để tăng cường sức mạnh quốc gia.',
      'liên minh quân sự giữa các nước cộng hoà để chống thù trong, giặc ngoài.',
    ],
    correctIndex: 0,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 30,
    question:
      'Sau khi V. I. Lê-nin qua đời (1 - 1924), người tiếp tục lãnh đạo công cuộc xây dựng và bảo vệ đất nước Liên Xô là',
    options: ['Khơ-rút-xốp.', 'Xta-lin.', 'Brê-giơ-nép.', 'Goóc-ba-chốp.'],
    correctIndex: 1,
    topic: 'Liên bang Xô viết',
  },
  {
    id: 31,
    question:
      'Đảng và Nhà nước Trung Quốc xác định trọng tâm của đường lối cải cách - mở cửa từ năm 1978 là gì?',
    options: [
      'Lấy cải cách kinh tế làm trung tâm.',
      'Lấy đổi mới chính trị làm trung tâm.',
      'Đổi mới chính trị là nền tảng để đẩy mạnh đổi mới kinh tế.',
      'Đổi mới kinh tế và đổi mới chính trị được tiến hành đồng thời.',
    ],
    correctIndex: 0,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 32,
    question:
      'Từ khi thực hiện công cuộc cải cách - mở cửa (1978), Trung Quốc đạt được thành tựu nào sau đây về kinh tế?',
    options: [
      'Năm 2003, phóng thành công tàu vũ trụ có người lái (Thần Châu 5).',
      'Là một trong những “con rồng” kinh tế ở châu Á.',
      'Trở thành trung tâm kinh tế - tài chính duy nhất của thế giới.',
      'Quy mô GDP vươn lên đứng thứ hai thế giới (từ năm 2010).',
    ],
    correctIndex: 3,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 33,
    question:
      'Sự ra đời của quốc gia nào sau đây đã mở rộng không gian địa lí của chủ nghĩa xã hội sang khu vực Mỹ La-tinh?',
    options: ['Thái Lan.', 'Cu-ba.', 'Ấn Độ.', 'I-ran.'],
    correctIndex: 1,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 34,
    question:
      'Sự ra đời của quốc gia nào sau đây đã mở rộng không gian địa lí của chủ nghĩa xã hội sang khu vực châu Á?',
    options: ['Mê-hi-cô.', 'Trung Quốc.', 'Ấn Độ.', 'Bra-xin.'],
    correctIndex: 1,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 35,
    question:
      'Trong công cuộc cải cách mở cửa (1978), Trung Quốc đạt được thành tựu nào về khoa học - công nghệ?',
    options: [
      'Kinh tế đứng thứ hai thế giới.',
      'Xoá đói giảm nghèo.',
      'Đã cải cách giáo dục toàn diện.',
      'Phóng thành công tàu vũ trụ.',
    ],
    correctIndex: 3,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 36,
    question:
      'Hiện nay, quốc gia nào kiên trì theo con đường xã hội chủ nghĩa ở khu vực Mỹ La-tinh?',
    options: ['I-ran.', 'I-rắc.', 'Thổ Nhĩ Kì.', 'Cu-ba.'],
    correctIndex: 3,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 37,
    question:
      'Từ năm 1991 đến nay, nhân dân một số nước ở khu vực nào sau đây tiến hành cải cách, đổi mới, kiên định con đường xã hội chủ nghĩa?',
    options: ['Châu Á.', 'Bắc Phi.', 'Tây Âu.', 'Nam Phi.'],
    correctIndex: 0,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 38,
    question:
      'Tháng 12-1978, quốc gia nào sau đây thực hiện công cuộc cải cách và mở cửa, đạt được thành tựu to lớn về kinh tế xã hội?',
    options: ['Liên Xô.', 'Cu-ba.', 'Ấn Độ.', 'Trung Quốc.'],
    correctIndex: 3,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 39,
    question:
      'Quốc gia nào sau đây không phát triển đất nước theo con đường XHCN?',
    options: ['Việt Nam.', 'Lào.', 'Cam-pu-chia.', 'Cu-ba.'],
    correctIndex: 2,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 40,
    question:
      'Đâu không phải là thành tựu về khoa học - kĩ thuật của Trung Quốc từ sau công cuộc cải cách - mở cửa (1978)?',
    options: [
      'Phóng thành công các con tàu “Thần Châu” vào không gian vũ trụ.',
      'Là nước đầu tiên phóng thành công vệ tinh nhân tạo của Trái Đất.',
      'Thực hiện chương trình thám hiểm không gian từ năm 1992',
      'Là quốc gia thứ ba (sau Nga, Mỹ) có tàu cùng con người bay vào vũ trụ.',
    ],
    correctIndex: 1,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 41,
    question:
      'Sự kiện nào sau đây đã đánh dấu chủ nghĩa xã hội mở rộng sang khu vực Mỹ La-tinh?',
    options: [
      'Thắng lợi của cách mạng Việt Nam (1945).',
      'Nước Cộng hoà Ấn Độ thành lập (1950).',
      'Hiệp định Giơ-ne-vơ về Đông Dương (1954).',
      'Thắng lợi của cách mạng Cu-ba (1959).',
    ],
    correctIndex: 3,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 42,
    question:
      'Từ năm 1976 đến nay, nhân dân Việt Nam thực hiện nhiệm vụ chiến lược nào?',
    options: [
      'Xây dựng chủ nghĩa xã hội.',
      'Kháng chiến chống Pháp.',
      'Kháng chiến chống Mỹ.',
      'Giải phóng dân tộc.',
    ],
    correctIndex: 0,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 43,
    question:
      'Một trong những nguyên nhân chung dẫn đến thắng lợi của công cuộc cải cách mở cửa của Trung Quốc và công cuộc đổi mới ở Việt Nam là',
    options: [
      'sự lãnh đạo đúng đắn của Đảng Cộng sản.',
      'tận dụng các yếu tố bên ngoài để phát triển.',
      'sự giúp đỡ của Liên Xô và các nước Đông Âu.',
      'lãnh thổ rộng lớn, tài nguyên phong phú, nhân lực dồi dào.',
    ],
    correctIndex: 0,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 44,
    question:
      'Trung Quốc duy trì được tốc độ tăng trưởng kinh tế cao trong nhiều năm nhờ nhân tố khách quan nào sau đây?',
    options: [
      'Quyết tâm cải cách thể chế kinh tế của Đảng, Chính phủ, nhân dân Trung Quốc.',
      'Đường lối cải cách, mở cửa đúng đắn của Đảng Cộng sản Trung Quốc.',
      'Tận dụng cơ hội từ xu thế toàn cầu hoá kinh tế mang lại.',
      'Nguồn nhân lực dồi dào, lãnh thổ rộng lớn, tài nguyên phong phú.',
    ],
    correctIndex: 2,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 45,
    question: 'Điểm chung của Việt Nam và Trung Quốc từ năm 1991 đến nay là',
    options: [
      'từng bước tiến hành cải cách, mở cửa, đổi mới.',
      'trở thành các quốc gia có tốc độ tăng trưởng cao.',
      'tham gia vào tổ chức ASEAN.',
      'thực hiện nền kinh tế kế hoạch hoá tập trung.',
    ],
    correctIndex: 0,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 46,
    question:
      'Nội dung nào sau đây là một trong những ý nghĩa của công cuộc cải cách mở cửa của Trung Quốc?',
    options: [
      'Giúp Trung Quốc trở thành cường quốc tư bản chủ nghĩa.',
      'Tạo điều kiện cho sự hội nhập quốc tế trên các lĩnh vực.',
      'Đưa Trung Quốc trở thành một trong các con rồng châu Á.',
      'Đưa cơ chế tập trung, quan liêu bao cấp thành xu thế chủ đạo.',
    ],
    correctIndex: 1,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 47,
    question:
      'Điểm giống nhau trong công cuộc cải tổ ở Liên Xô và cuộc cải cách mở cửa ở Trung Quốc là',
    options: [
      'thực hiện đa nguyên đa đảng để cùng lãnh đạo đất nước.',
      'duy trì cơ chế quản lí tập trung.',
      'chú trọng đổi mới chính trị và xã hội.',
      'tiến hành khi đất nước khủng hoảng.',
    ],
    correctIndex: 3,
    topic: 'Cải cách & Đổi mới',
  },
  {
    id: 48,
    question:
      'Nước Cộng hoà Dân chủ Nhân dân Lào chính thức được thành lập vào thời gian nào?',
    options: [
      'Tháng 9 - 1945.',
      'Tháng 7 - 1954.',
      'Tháng 4 - 1975.',
      'Tháng 12 - 1975.',
    ],
    correctIndex: 3,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 49,
    question:
      'Từ năm 1945 đến năm 1949, các nước Đông Âu đã thực hiện nhiệm vụ nào sau đây?',
    options: [
      'Thực hiện công nghiệp hoá, điện khí hoá toàn quốc.',
      'Tiến hành cải tổ, thực hiện chế độ đa nguyên, đa đảng.',
      'Hoàn thành nhiệm vụ cách mạng dân chủ nhân dân (cải cách ruộng đất, quốc hữu hoá xí nghiệp của tư bản,...).',
      'Gia nhập Liên minh châu Âu (EU) để phát triển kinh tế.',
    ],
    correctIndex: 2,
    topic: 'Chủ nghĩa xã hội',
  },
  {
    id: 50,
    question:
      'Năm 1990, việc thống nhất nước Đức được thực hiện với sự kiện',
    options: [
      'Cộng hoà Liên bang Đức sáp nhập vào Cộng hoà Dân chủ Đức.',
      'Cộng hoà Dân chủ Đức sáp nhập vào Cộng hoà Liên bang Đức.',
      'Liên Xô và Mỹ kí hiệp ước chia đôi nước Đức.',
      'quân Đồng minh hoàn toàn rút khỏi lãnh thổ nước Đức.',
    ],
    correctIndex: 1,
    topic: 'Chủ nghĩa xã hội',
  },
];

/**
 * Toàn bộ 4 câu Trắc nghiệm Đúng - Sai trích xuất nguyên văn
 * từ Đề cương KTHKI - Lịch sử 11 (NH 2026-2027), Phần II (trang 7–9).
 */
export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 1,
    sourceText:
      '“Các công ti độc quyền tư nhân đã phát triển lên một trình độ cao hơn, quy mô lớn hơn, vươn tầm ảnh hưởng ra toàn cầu, có thế lực rất lớn về kinh tế, giàu có hơn so với thời kì cận đại, tiếp tục thao túng nền kinh tế các nước tư bản, song được che đậy tinh vi hơn... Nhờ ưu thế về khoa học công nghệ, về vốn, có kinh nghiệm quản lí,... lại cấu kết với sức mạnh chính trị của Nhà nước tư bản nên sức mạnh tăng lên nhiều lần”.',
    sourceRef:
      'Trần Thị Vinh (Chủ biên), Lịch sử 11 – Sách giáo viên, NXB Giáo dục Việt Nam, 2023, tr.51',
    topic: 'Chủ nghĩa tư bản hiện đại',
    statements: [
      {
        label: 'a',
        text: 'Trong thời kì hiện đại, các công ti độc quyền tư nhân phát triển với quy mô lớn hơn và vươn tầm ảnh hưởng ra toàn cầu.',
        isTrue: true,
      },
      {
        label: 'b',
        text: 'Sức mạnh của chủ nghĩa tư bản hiện đại tăng lên nhờ sự cấu kết giữa các công ti độc quyền với sức mạnh chính trị của Nhà nước tư bản.',
        isTrue: true,
      },
      {
        label: 'c',
        text: 'Trong thời kì hiện đại, các công ti độc quyền không còn thao túng nền kinh tế các nước tư bản.',
        isTrue: false,
      },
      {
        label: 'd',
        text: 'Chủ nghĩa tư bản hiện đại phát triển chủ yếu nhờ xâm lược và bóc lột hệ thống thuộc địa.',
        isTrue: false,
      },
    ],
  },
  {
    id: 2,
    sourceText:
      '“Sự ra đời của Liên bang Xô viết là một sự kiện quan trọng. Sức mạnh của Nhà nước Xô viết được củng cố và tăng cường. Đồng thời, đó là thắng lợi của chính sách dân tộc theo chủ nghĩa Lê-nin, của tình hữu nghị anh em giữa các dân tộc trong quốc gia công nông đầu tiên trên thế giới. Lần đầu tiên trong lịch sử, loài người tiến bộ đã được thấy một con đường giải phóng đúng đắn vấn đề dân tộc, đó là thủ tiêu mọi bất bình đẳng dân tộc và xây dựng một cộng đồng anh em giữa các dân tộc”.',
    sourceRef:
      'Nguyễn Anh Thái chủ biên, Lịch sử thế giới hiện đại, NXB Giáo dục, Hà Nội, 2006, tr. 46 – 47',
    topic: 'Liên bang Xô viết',
    statements: [
      {
        label: 'a',
        text: 'Sự ra đời của Liên bang Xô viết đã chứng minh học thuyết Mác - Lê-nin là đúng đắn, khoa học.',
        isTrue: true,
      },
      {
        label: 'b',
        text: 'Sự ra đời của Liên bang Xô viết là thắng lợi của chính sách dân tộc theo chủ nghĩa Lê-nin.',
        isTrue: true,
      },
      {
        label: 'c',
        text: 'Liên bang Xô viết ra đời đã xác lập mô hình nhà nước kiểu mới đối lập với mô hình nhà nước tư bản chủ nghĩa.',
        isTrue: true,
      },
      {
        label: 'd',
        text: 'Liên bang Xô viết được thành lập dựa trên cơ sở hợp tác xây dựng thành công chủ nghĩa xã hội.',
        isTrue: false,
      },
    ],
  },
  {
    id: 3,
    sourceText:
      'Ngày 1-1-1959, cách mạng Cu-ba thành công, nhân dân và các chiến sĩ cách mạng yêu nước Cu-ba, dưới sự lãnh đạo của lãnh tụ Phi-đen Ca-xtơ-rô, đã lật đổ chế độ độc tài Ba-ti-xta, thiết lập Nhà nước công nông đầu tiên ở Tây bán cầu, đưa “hòn đảo tự do” bước vào kỉ nguyên mới, độc lập, tự do và tiến lên chủ nghĩa xã hội. Sự ra đời và tồn tại của Nhà nước Cu-ba xã hội chủ nghĩa đã cổ vũ, khích lệ các dân tộc bị áp bức trên thế giới đẩy mạnh cuộc đấu tranh giải phóng dân tộc.',
    sourceRef: 'Trích báo Nhân Dân, số ra ngày 18 tháng 4 năm 2021',
    topic: 'Chủ nghĩa xã hội',
    statements: [
      {
        label: 'a',
        text: 'Sau khi lật đổ chế độ độc tài thân Mỹ Ba-ti-xta, cách mạng Cu-ba thành công, nước Cộng hoà Cu-ba ra đời.',
        isTrue: true,
      },
      {
        label: 'b',
        text: 'Sự ra đời và tồn tại của Nhà nước Cu-ba xã hội chủ nghĩa đã tạo tiền đề cho các nước trong khu vực Mỹ La-tinh đi lên xây dựng Chủ nghĩa xã hội.',
        isTrue: false,
      },
      {
        label: 'c',
        text: 'Sự ra đời và tồn tại của Nhà nước Cu-ba xã hội chủ nghĩa đã cổ vũ, khích lệ các dân tộc bị áp bức trên thế giới đẩy mạnh cuộc đấu tranh giải phóng dân tộc.',
        isTrue: true,
      },
      {
        label: 'd',
        text: 'Chính sách nhượng bộ của chế độ độc tài thân Mỹ tạo điều kiện cho sự ra đời nước cộng hoà Cu-ba.',
        isTrue: false,
      },
    ],
  },
  {
    id: 4,
    sourceText:
      'Vào một đêm lạnh giá cuối năm 1991, Liên bang Cộng hoà Xã hội chủ nghĩa Xô viết (Liên Xô) chấm dứt sự tồn tại. Các thế lực tư bản và phản động hý hửng vội vàng có thể kết liễu chủ nghĩa xã hội bằng “chiến thắng không cần chiến tranh”(1) để chủ nghĩa tư bản trở thành “điểm đến cuối cùng của lịch sử”(2)... Sự thật thì hoàn toàn khác hẳn!',
    sourceRef:
      'Trích bài viết: “Chủ nghĩa xã hội: Một tất yếu của lịch sử thế giới - Báo điện tử Đảng Cộng sản Việt Nam, ngày 31-12-2021',
    topic: 'Chủ nghĩa xã hội',
    statements: [
      {
        label: 'a',
        text: 'Cuối năm 1991, Liên bang Cộng hoà Xã hội chủ nghĩa Xô viết (Liên Xô) tan rã.',
        isTrue: true,
      },
      {
        label: 'b',
        text: 'Sự tan rã của chủ nghĩa xã hội ở Liên Xô là sự sụp đổ của một lí tưởng xã hội chủ nghĩa.',
        isTrue: false,
      },
      {
        label: 'c',
        text: 'Chủ nghĩa tư bản hiện nay trở thành một cực duy nhất trong quan hệ quốc tế.',
        isTrue: false,
      },
      {
        label: 'd',
        text: 'Những thành tựu trong công cuộc đổi mới, cải cách hiện nay của các nước ở châu Á, khu vực Mỹ La-tinh là cơ sở vững chắc chứng minh CNXH có sức sống, triển vọng thực sự trên thế giới.',
        isTrue: true,
      },
    ],
  },
];

export const ESSAY_CLOZE_QUESTIONS: EssayClozeQuestion[] = [
  {
    id: 1,
    title: 'Câu 1: Chủ nghĩa tư bản hiện đại & bài học cho Việt Nam',
    topic: 'Chủ nghĩa tư bản hiện đại',
    prompt:
      'Trong Tuyên ngôn của Đảng Cộng sản, C. Mác và Ph. Ăng-ghen nhận định: “Giai cấp tư sản trong quá trình thống trị giai cấp chưa đầy một thế kỉ đã tạo những lực lượng sản xuất nhiều hơn và đồ sộ hơn lực lượng sản xuất của tất cả các thế hệ trước cộng lại”. Từ nhận định trên và hiểu biết về chủ nghĩa tư bản hiện đại, em hãy hoàn thành các ý chính sau:',
    blanks: [
      {
        id: 'c1_b1',
        answer: 'khoa học - công nghệ',
        acceptedAnswers: ['khoa học - công nghệ', 'khoa học công nghệ', 'kh-cn'],
        hint: 'Gồm 2 vế nối bằng dấu gạch ngang: khoa học ...',
      },
      {
        id: 'c1_b2',
        answer: 'tư',
        acceptedAnswers: ['tư', '4', 'bốn', 'iv'],
        hint: 'Cuộc cách mạng công nghiệp 4.0 (viết chữ: t...)',
      },
      {
        id: 'c1_b3',
        answer: 'độc quyền tư nhân',
        acceptedAnswers: ['độc quyền tư nhân', 'các công ti độc quyền tư nhân'],
        hint: '3–4 chữ, bắt đầu bằng: độc quyền ...',
      },
      {
        id: 'c1_b4',
        answer: 'G7',
        acceptedAnswers: ['g7', 'G7'],
        hint: 'Nhóm 7 nước công nghiệp phát triển (chữ + số)',
      },
      {
        id: 'c1_b5',
        answer: 'Chiếm lấy phố Uôn',
        acceptedAnswers: ['chiếm lấy phố uôn', 'Chiếm lấy phố Uôn', 'occupy wall street'],
        hint: 'Phong trào nổi tiếng tại Mỹ năm 2011',
      },
      {
        id: 'c1_b6',
        answer: 'kinh tế thị trường',
        acceptedAnswers: ['kinh tế thị trường'],
        hint: 'Mô hình phát triển kinh tế (4 chữ: kinh tế ...)',
      },
      {
        id: 'c1_b7',
        answer: 'tiến bộ và công bằng xã hội',
        acceptedAnswers: ['tiến bộ và công bằng xã hội', 'công bằng và tiến bộ xã hội'],
        hint: 'Gồm 2 yếu tố: tiến bộ và ... xã hội',
      },
    ],
    sections: [
      {
        heading: 'a) Tiềm năng giúp chủ nghĩa tư bản tồn tại, phát triển',
        segments: [
          {
            type: 'text',
            value: 'Sức sản xuất phát triển cao trên cơ sở thành tựu cách mạng ',
          },
          { type: 'blank', blankId: 'c1_b1' },
          { type: 'text', value: ', Cách mạng công nghiệp lần thứ ' },
          { type: 'blank', blankId: 'c1_b2' },
          {
            type: 'text',
            value: '; kết hợp sức mạnh kinh tế của các tổ chức ',
          },
          { type: 'blank', blankId: 'c1_b3' },
          {
            type: 'text',
            value:
              ' với sức mạnh chính trị của nhà nước tư sản; có kinh nghiệm quản lí, khả năng tự điều chỉnh; các nước tư bản phát triển (',
          },
          { type: 'blank', blankId: 'c1_b4' },
          {
            type: 'text',
            value: ') là trung tâm kinh tế, tài chính, khoa học - công nghệ của thế giới.',
          },
        ],
      },
      {
        heading: 'Thách thức không thể giải quyết triệt để',
        segments: [
          {
            type: 'text',
            value:
              'Khủng hoảng kinh tế, tài chính, năng lượng mang tính toàn cầu; những vấn đề chính trị, xã hội nan giải; chênh lệch giàu nghèo ngày càng gia tăng (phong trào “',
          },
          { type: 'blank', blankId: 'c1_b5' },
          {
            type: 'text',
            value:
              '”, 2011). Chủ nghĩa tư bản có điều chỉnh nhưng bản chất không thay đổi.',
          },
        ],
      },
      {
        heading: 'b) Việt Nam có thể học hỏi và cần cảnh giác',
        segments: [
          {
            type: 'text',
            value:
              'Học hỏi: Ứng dụng khoa học - công nghệ, học hỏi kinh nghiệm quản lí, phát triển ',
          },
          { type: 'blank', blankId: 'c1_b6' },
          {
            type: 'text',
            value:
              '. Cảnh giác: Phân hoá giàu nghèo, ô nhiễm môi trường, chạy theo lợi nhuận; cần đảm bảo ',
          },
          { type: 'blank', blankId: 'c1_b7' },
          {
            type: 'text',
            value: ' trong phát triển kinh tế thị trường định hướng xã hội chủ nghĩa.',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Câu 2: Tư tưởng chỉ đạo của Lê-nin & thành lập Liên Xô',
    topic: 'Liên bang Xô viết',
    prompt:
      'Tư tưởng chỉ đạo của Lê-nin trong việc thành lập Liên bang Cộng hoà xã hội chủ nghĩa Xô viết là gì? Tư tưởng đó được thể hiện như thế nào trong quá trình thành lập Liên Xô? Từ đó, em rút ra bài học gì cho việc giải quyết vấn đề dân tộc ở Việt Nam – một quốc gia có 54 dân tộc?',
    blanks: [
      {
        id: 'c2_b1',
        answer: 'Bình đẳng',
        acceptedAnswers: ['bình đẳng'],
        hint: '2 chữ, đối lập với bất bình đẳng',
      },
      {
        id: 'c2_b2',
        answer: 'tự quyết',
        acceptedAnswers: ['tự quyết'],
        hint: 'Quyền dân tộc tự ... (2 chữ)',
      },
      {
        id: 'c2_b3',
        answer: '30 - 12 - 1922',
        acceptedAnswers: ['30-12-1922', '30/12/1922', '30 - 12 - 1922'],
        hint: 'Ngày cuối tháng 12 năm 1922 (DD-MM-YYYY)',
      },
      {
        id: 'c2_b4',
        answer: 'U-crai-na',
        acceptedAnswers: ['u-crai-na', 'ucraina', 'ukraine'],
        hint: '1 trong 4 nước Cộng hoà đầu tiên, bắt đầu bằng chữ U',
      },
      {
        id: 'c2_b5',
        answer: '1 - 1924',
        acceptedAnswers: ['1-1924', '01-1924', '1/1924', '01/1924', '1 - 1924'],
        hint: 'Tháng đầu tiên của năm 1924 (MM-YYYY)',
      },
      {
        id: 'c2_b6',
        answer: 'đoàn kết',
        acceptedAnswers: ['đoàn kết'],
        hint: 'Bài học dân tộc: bình đẳng, ..., tôn trọng',
      },
      {
        id: 'c2_b7',
        answer: 'bản sắc văn hoá',
        acceptedAnswers: ['bản sắc văn hoá', 'bản sắc văn hóa'],
        hint: 'Giữ gìn ... của các dân tộc (4 chữ)',
      },
    ],
    sections: [
      {
        heading: 'Tư tưởng chỉ đạo',
        segments: [
          { type: 'blank', blankId: 'c2_b1' },
          { type: 'text', value: ' về mọi mặt, quyền dân tộc ' },
          { type: 'blank', blankId: 'c2_b2' },
          {
            type: 'text',
            value: ' và xây dựng một cộng đồng anh em giữa các dân tộc.',
          },
        ],
      },
      {
        heading: 'Thể hiện trong quá trình thành lập Liên Xô',
        segments: [
          { type: 'text', value: 'Ngày ' },
          { type: 'blank', blankId: 'c2_b3' },
          {
            type: 'text',
            value:
              ', các nước Cộng hoà Xô viết tự nguyện liên minh, Đại hội lần thứ nhất các Xô viết toàn Liên bang thông qua Tuyên ngôn thành lập Liên Xô và Hiệp ước Liên bang (gồm 4 nước: Nga, ',
          },
          { type: 'blank', blankId: 'c2_b4' },
          {
            type: 'text',
            value: ', Bê-lô-rút-xi-a, Ngoại Cáp-ca-dơ). Tháng ',
          },
          { type: 'blank', blankId: 'c2_b5' },
          {
            type: 'text',
            value:
              ', Hiến pháp ghi nhận việc hợp tác trên cơ sở tự nguyện, phân định quyền của Liên bang và các nước Cộng hoà, giải quyết vấn đề dân tộc trên nguyên tắc bình đẳng và tình hữu nghị giữa các dân tộc.',
          },
        ],
      },
      {
        heading: 'Bài học cho Việt Nam',
        segments: [
          { type: 'text', value: 'Thực hiện bình đẳng, ' },
          { type: 'blank', blankId: 'c2_b6' },
          {
            type: 'text',
            value:
              ', tôn trọng, giúp nhau cùng phát triển giữa các dân tộc; chăm lo phát triển kinh tế - xã hội vùng đồng bào dân tộc thiểu số; giữ gìn ',
          },
          { type: 'blank', blankId: 'c2_b7' },
          {
            type: 'text',
            value:
              ' các dân tộc; cảnh giác với âm mưu lợi dụng vấn đề dân tộc để chia rẽ khối đại đoàn kết dân tộc.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Câu 3: So sánh cải tổ Liên Xô với cải cách Trung Quốc & Việt Nam',
    topic: 'Cải cách & Đổi mới',
    prompt:
      'Cùng tiến hành cải cách khi đất nước gặp khó khăn, nhưng công cuộc cải tổ ở Liên Xô thất bại (12 - 1991), trong khi Trung Quốc (từ 12 - 1978) và Việt Nam (từ 1986) đạt nhiều thành tựu to lớn. Hãy điền các từ khoá chính để giải thích nguyên nhân và yếu tố quyết định:',
    blanks: [
      {
        id: 'c3_b1',
        answer: 'bao cấp',
        acceptedAnswers: ['bao cấp', 'quan liêu bao cấp', 'quan liêu, bao cấp'],
        hint: 'Mô hình tập trung, quan liêu, ... (2 chữ)',
      },
      {
        id: 'c3_b2',
        answer: 'Đảng Cộng sản',
        acceptedAnswers: ['đảng cộng sản'],
        hint: 'Xoá bỏ vai trò lãnh đạo của ... (nguyên nhân trực tiếp)',
      },
      {
        id: 'c3_b3',
        answer: 'kinh tế',
        acceptedAnswers: ['kinh tế'],
        hint: 'Lấy phát triển ... làm trọng tâm (2 chữ)',
      },
      {
        id: 'c3_b4',
        answer: 'định hướng xã hội chủ nghĩa',
        acceptedAnswers: ['định hướng xã hội chủ nghĩa', 'định hướng xhcn'],
        hint: 'Kinh tế thị trường ... (6 chữ)',
      },
      {
        id: 'c3_b5',
        answer: 'hai',
        acceptedAnswers: ['hai', '2', 'thứ 2', 'thứ hai'],
        hint: 'Thứ hạng GDP Trung Quốc trên thế giới từ 2010',
      },
      {
        id: 'c3_b6',
        answer: '2010',
        acceptedAnswers: ['2010'],
        hint: 'Năm GDP Trung Quốc vươn lên đứng thứ hai thế giới',
      },
      {
        id: 'c3_b7',
        answer: 'trung bình',
        acceptedAnswers: ['trung bình'],
        hint: 'Việt Nam trở thành nước đang phát triển có thu nhập ...',
      },
    ],
    sections: [
      {
        heading: 'Liên Xô, Đông Âu thất bại do',
        segments: [
          {
            type: 'text',
            value:
              'Đường lối chủ quan, duy ý chí, duy trì lâu mô hình tập trung, quan liêu, ',
          },
          { type: 'blank', blankId: 'c3_b1' },
          {
            type: 'text',
            value:
              '; chậm áp dụng thành tựu khoa học - công nghệ dẫn đến trì trệ, khủng hoảng lòng tin; cải tổ phạm sai lầm nghiêm trọng về đường lối, cách thức tiến hành, xoá bỏ vai trò lãnh đạo của ',
          },
          { type: 'blank', blankId: 'c3_b2' },
          {
            type: 'text',
            value: ' (nguyên nhân trực tiếp); sự chống phá của các thế lực thù địch.',
          },
        ],
      },
      {
        heading: 'Trung Quốc, Việt Nam thành công do',
        segments: [
          {
            type: 'text',
            value:
              'Giữ vững sự lãnh đạo của Đảng Cộng sản, kiên định con đường xã hội chủ nghĩa; lấy phát triển ',
          },
          { type: 'blank', blankId: 'c3_b3' },
          {
            type: 'text',
            value:
              ' làm trọng tâm, chuyển sang kinh tế thị trường (Trung Quốc: kinh tế thị trường xã hội chủ nghĩa; Việt Nam: kinh tế thị trường ',
          },
          { type: 'blank', blankId: 'c3_b4' },
          {
            type: 'text',
            value:
              '); coi trọng khoa học - công nghệ, giáo dục. Kết quả: GDP Trung Quốc đứng thứ ',
          },
          { type: 'blank', blankId: 'c3_b5' },
          { type: 'text', value: ' thế giới (từ năm ' },
          { type: 'blank', blankId: 'c3_b6' },
          {
            type: 'text',
            value:
              '); Việt Nam ra khỏi khủng hoảng, trở thành nước đang phát triển có thu nhập ',
          },
          { type: 'blank', blankId: 'c3_b7' },
          { type: 'text', value: '.' },
        ],
      },
    ],
  },
];

export const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
