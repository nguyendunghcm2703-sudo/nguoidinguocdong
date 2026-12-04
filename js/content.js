/* Nội dung sách "Từng Khoảnh Khắc": các truyện.
   Thêm truyện: thêm một đối tượng vào mảng stories, chọn part là một trong
   dawn / morning / noon / dusk / night. Mỗi phần nên có 4 truyện cho cân đối.
   kind: 'real' = chuyện có thật kể lại từ báo (cần source), 'idea' = truyện sáng tác lấy ý từ một bài báo.
   Truyện không có kind là truyện sáng tác.
   Các điều chiêm nghiệm nằm ở file riêng: js/chiem-nghiem.js */
window.BOOK = {
  "order": [
    "dawn",
    "morning",
    "noon",
    "dusk",
    "night"
  ],
  "parts": {
    "dawn": {
      "name": "Bình minh",
      "time": "5:30",
      "tag": "Bắt đầu",
      "line": "Chưa ai thấy bạn bước đi, và đó là lúc bước đi đẹp nhất."
    },
    "morning": {
      "name": "Buổi sáng",
      "time": "8:00",
      "tag": "Làm",
      "line": "Vụng về cũng được. Việc nào cũng bắt đầu bằng đôi tay chưa quen."
    },
    "noon": {
      "name": "Buổi trưa",
      "time": "12:00",
      "tag": "Kết nối",
      "line": "Đi ngược dòng không có nghĩa là không ai đi cùng, chỉ cần mở lời trước."
    },
    "dusk": {
      "name": "Chiều tà",
      "time": "17:30",
      "tag": "Vững vàng",
      "line": "Cuối ngày là lúc nhìn lại xem mình đã đứng vững thế nào."
    },
    "night": {
      "name": "Đêm",
      "time": "21:00",
      "tag": "Biết ơn",
      "line": "Đêm đến, đặt gánh xuống. Ngày mai là một trang mới."
    }
  },
 {
  "stories": [
    {
      "id": "s01",
      "part": "dawn",
      "title": "Tiệm sửa đồng hồ cuối phố",
      "paras": [
        "Cuối con phố nhỏ có một tiệm sửa đồng hồ đã tồn tại gần bốn mươi năm. Cửa tiệm hẹp, biển hiệu bạc màu, bên trong lúc nào cũng có tiếng tích tắc chồng lên nhau. Ông chủ đã già, đôi mắt phải dùng kính lúp mới nhìn rõ những bánh răng bé xíu. Mỗi ngày, ông mở cửa từ rất sớm, kể cả những hôm chẳng có khách.",
        "Một buổi sáng, chiếc đồng hồ treo tường của tiệm bất ngờ ngừng chạy. Ông tháo nó xuống, đặt lên bàn, kiên nhẫn tìm nguyên nhân. Hóa ra chỉ là một hạt bụi nhỏ mắc giữa hai bánh răng. Ông lau sạch, lên dây cót rồi treo nó trở lại. Tiếng tích tắc quen thuộc tiếp tục vang lên, đều đặn như chưa từng có gián đoạn.",
        "Ngoài cửa, thành phố đang bắt đầu một ngày mới. Những người đi làm vội vã lướt qua, mỗi người mang theo một lịch trình riêng. Trong tiệm, ông chủ vẫn cúi trên chiếc đồng hồ nhỏ. Nắng sớm chạm vào mặt kính, khiến những chiếc kim ánh lên như đang mang theo một chút bình minh."
      ],
      "proverb": {
        "text": "Có những điều quý giá không cần chạy nhanh, chỉ cần không ngừng chuyển động.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy dành vài phút làm một việc đang bị trì hoãn, dù chỉ là một việc rất nhỏ."
    },
    {
      "id": "s02",
      "part": "morning",
      "title": "Những chiếc lon trên ban công",
      "paras": [
        "Ban công căn hộ của bà Mai không có những chậu cây đắt tiền. Bà tận dụng những chiếc lon sữa, hộp bánh và chai nhựa đã cắt đôi để trồng rau thơm. Mỗi chiếc đều được rửa sạch, đục vài lỗ nhỏ dưới đáy rồi xếp ngay ngắn dọc theo lan can. Nhìn từ xa, ban công giống một cửa hàng tạp hóa tí hon vừa được phủ lên màu xanh.",
        "Có những hạt giống nảy mầm rất nhanh, cũng có những hạt nằm im suốt nhiều tuần. Bà không vội thay đất hay trách chúng. Mỗi sáng, bà tưới một ít nước, nhặt lá khô và xoay những chiếc lon để cây nhận được ánh sáng đều hơn. Một hôm, giữa chiếc lon đựng cà phê cũ, hai chiếc lá non bất ngờ nhô lên.",
        "Từ đó, ban công có thêm một sắc xanh mới. Những chiếc lon từng chờ ngày bị bỏ đi giờ đón nắng, giữ đất và nuôi những mầm cây bé nhỏ. Trên con phố đông đúc, một khu vườn vẫn âm thầm lớn lên từ những thứ tưởng như đã hết giá trị."
      ],
      "proverb": {
        "text": "Một mầm xanh nhỏ cũng có thể làm dịu cả một góc trời.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chăm sóc một chậu cây hoặc gieo một hạt giống. Nếu chưa có cây, hãy thử bắt đầu bằng một chiếc cốc nhỏ."
    },
    {
      "id": "s03",
      "part": "morning",
      "title": "Người giữ lại những chiếc bút chì",
      "paras": [
        "Trong một cửa hàng văn phòng phẩm, có người đàn ông chuyên thu gom những chiếc bút chì bị bỏ quên. Chúng thường nằm dưới gầm bàn, trong ngăn kéo cũ hoặc lẫn giữa những món đồ thanh lý. Phần lớn chỉ còn một đoạn ngắn, lớp sơn trầy xước và đầu bút đã cùn.",
        "Ông mang chúng về, gọt lại bằng chiếc gọt bút chì bằng tay. Những đoạn quá ngắn được đặt vào một chiếc hộp riêng, những chiếc còn dùng tốt được xếp theo màu. Công việc ấy chẳng đem lại bao nhiêu tiền. Nhưng mỗi khi nhìn thấy một chiếc bút được viết tiếp sau nhiều tháng nằm im, ông lại thấy vui như vừa tìm được một món đồ thất lạc.",
        "Một ngày nọ, chiếc hộp bút chì cũ được đặt cạnh quầy tính tiền. Một đứa trẻ chọn lấy chiếc màu vàng ngắn nhất. Nó vừa đủ để bàn tay nhỏ nắm chắc. Khi đứa trẻ rời đi, trên mặt bàn còn sót lại một mẩu gỗ li ti và vài nét chì vụn."
      ],
      "proverb": {
        "text": "Giá trị của một điều không chỉ nằm ở vẻ ngoài hay quãng đường nó đã đi qua.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Tìm một món đồ cũ vẫn còn sử dụng được và trao cho nó một công dụng mới."
    },
    {
      "id": "s04",
      "part": "noon",
      "title": "Bữa trưa dưới mái hiên",
      "paras": [
        "Quán cơm nhỏ nằm ở góc đường, chỉ có vài chiếc bàn inox và một mái hiên đủ che nắng. Buổi trưa, nơi ấy đông người đến mức tiếng muỗng đũa hòa vào tiếng xe ngoài phố. Có người tranh thủ ăn thật nhanh để quay lại văn phòng, có người vừa ăn vừa xem điện thoại, cũng có người chỉ lặng lẽ nhìn dòng xe qua lại.",
        "Một hôm trời đổ mưa bất chợt. Nước từ mái hiên chảy thành từng dòng, khiến vài người đi đường phải nép sát vào cửa quán. Bà chủ kéo thêm chiếc ghế nhựa ra ngoài, dời những chậu cây vào trong và để lại một khoảng trống khô ráo dưới mái che. Không ai phải gọi món hay giải thích điều gì.",
        "Mưa kéo dài gần hết buổi trưa. Khi trời tạnh, những người trú mưa lần lượt rời đi. Trên chiếc ghế nhựa còn một vệt nước nhỏ, cạnh đó là chiếc lá bàng vừa rơi xuống. Bữa cơm của bà chủ đã nguội, nhưng nồi canh vẫn còn ấm."
      ],
      "proverb": {
        "text": "Lòng tốt đôi khi chỉ cần một khoảng nhỏ để người khác được bình yên.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy để ý một người xung quanh và làm một việc nhỏ giúp họ thuận tiện hơn hôm nay."
    },
    {
      "id": "s05",
      "part": "afternoon",
      "title": "Con đường có thêm một khúc quanh",
      "paras": [
        "Con đường đến trường của Minh vốn rất thẳng. Từ nhà đến cổng trường chỉ mất mười phút đi bộ, nhưng từ ngày con hẻm bên cạnh được mở rộng, Minh bắt đầu đi vòng qua đó. Con đường mới dài hơn một chút, có hàng cây thấp và một bức tường được phủ đầy những hình vẽ trẻ con.",
        "Ban đầu, Minh chỉ chọn lối ấy vì ít xe cộ. Sau vài tuần, cậu nhận ra buổi chiều ở đây có những điều mà con đường cũ không có: tiếng chổi quét sân từ một căn nhà, mùi bánh nướng thoảng ra từ cửa tiệm, bóng một chú mèo nằm dài trên nắp cống. Có hôm cậu đi chậm đến mức chiếc xe đạp của bạn cùng lớp đã vượt qua từ lâu.",
        "Một ngày cuối học kỳ, bức tường được sơn lại màu trắng. Những hình vẽ biến mất, con hẻm trông rộng và sạch hơn. Minh vẫn đi qua đó. Cậu phát hiện ở góc tường mới có một nhánh cây nhỏ mọc ra từ khe gạch, xanh đến mức khó có thể bỏ qua."
      ],
      "proverb": {
        "text": "Đôi khi, đi chậm hơn một chút lại giúp ta nhìn thấy nhiều hơn.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Thử thay đổi một lộ trình quen thuộc hôm nay và quan sát một điều bạn chưa từng chú ý."
    },
    {
      "id": "s06",
      "part": "dusk",
      "title": "Người thợ vá lưới",
      "paras": [
        "Ở bến sông, có một người thợ già chuyên vá lưới đánh cá. Công việc của ông diễn ra bên chiếc ghế gỗ thấp, giữa những cuộn dây đủ màu và mùi nước sông ngai ngái. Những tấm lưới mang đến thường rách ở nhiều chỗ, có chỗ chỉ một mắt lưới bị đứt, có chỗ cả mảng lớn đã bung ra.",
        "Ông không bao giờ bắt đầu từ chỗ rách lớn nhất. Ông đặt tấm lưới lên đùi, tìm một đầu dây còn chắc rồi lần theo từng mắt lưới. Có khi một đoạn vá xong lại phát hiện thêm một chỗ hỏng khác. Ông cứ thế làm, cho đến khi tấm lưới có thể được cuộn lại gọn gàng.",
        "Chiều xuống, những chiếc thuyền lần lượt rời bến. Một tấm lưới vừa vá xong được đặt lên mạn thuyền, còn đọng vài giọt nước. Người thợ già thu dọn dây, phủi những sợi xơ trên đầu gối rồi nhìn mặt sông đang chuyển màu. Ngày mai, những tấm lưới khác lại được mang đến."
      ],
      "proverb": {
        "text": "Điều được gìn giữ bằng sự kiên nhẫn thường bền hơn điều được làm trong vội vã.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chọn một việc còn dang dở và kiên nhẫn hoàn thành từng phần, không cần vội."
    },
    {
      "id": "s07",
      "part": "afternoon",
      "title": "Bản nhạc từ những ô cửa",
      "paras": [
        "Khu tập thể cũ có một âm thanh rất riêng vào mỗi buổi chiều. Từ tầng hai vọng xuống tiếng máy may, tầng ba có tiếng dao thớt, tầng bốn là tiếng nước chảy qua vòi. Thỉnh thoảng, một chiếc radio phát bản nhạc cũ, rồi nhanh chóng bị tiếng xe ngoài đường lấn át.",
        "Một ngày mất điện, những âm thanh quen thuộc bỗng trở nên rõ ràng hơn. Không còn tiếng quạt máy hay tiếng tivi, người ta nghe thấy tiếng chim trên dây điện, tiếng dép kéo trên cầu thang và tiếng gió lùa qua những ô cửa mở. Một đứa trẻ ngồi bên cửa sổ thổi sáo, âm thanh còn vụng về nhưng vang xa giữa các tầng nhà.",
        "Điện có lại sau gần một giờ. Quạt quay, tivi sáng, những căn phòng tiếp tục nhịp sống thường ngày. Nhưng trong vài ngày sau đó, người ta vẫn thường mở cửa sổ lâu hơn một chút. Bản nhạc từ những ô cửa không còn nguyên vẹn như buổi mất điện, nhưng khu tập thể dường như đã có thêm một điều gì đó."
      ],
      "proverb": {
        "text": "Thế giới quanh ta luôn có âm thanh đẹp đẽ, miễn là ta còn dành chỗ để lắng nghe.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Tắt các thiết bị phát âm thanh trong vài phút và lắng nghe những âm thanh tự nhiên quanh bạn."
    },
    {
      "id": "s08",
      "part": "evening",
      "title": "Chiếc ghế được sơn màu xanh",
      "paras": [
        "Ở công viên gần nhà, có một chiếc ghế gỗ cũ nằm dưới tán cây. Lớp sơn nâu đã bong tróc, vài thanh gỗ xuất hiện những vết nứt nhỏ. Người ta thường ngồi ở đó để nghỉ chân, buộc dây giày hoặc chờ người thân tập thể dục.",
        "Một buổi sáng, chiếc ghế được mang đi sửa. Vài ngày sau, nó trở lại với lớp sơn màu xanh lá. Màu xanh hơi khác với màu của những chiếc ghế còn lại, nổi bật giữa nền gạch xám và những tán cây. Ban đầu, nhiều người đi ngang còn ngập ngừng trước sự thay đổi ấy. Rồi một bà cụ đặt chiếc túi xuống, một người chạy bộ ngồi nghỉ, một cậu bé dùng ngón tay vẽ một vòng tròn trên lớp sơn đã khô.",
        "Từ đó, chiếc ghế xanh trở thành điểm hẹn không chính thức của công viên. Không có bảng tên, cũng chẳng có ai nhận mình là người chọn màu. Mỗi chiều, khi nắng nghiêng qua tán lá, chiếc ghế lại sáng lên giữa những khoảng bóng râm."
      ],
      "proverb": {
        "text": "Một thay đổi nhỏ cũng có thể mở ra một cách nhìn mới về những điều quen thuộc.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Thay đổi một góc nhỏ trong không gian sống của bạn để mang đến cảm giác mới mẻ."
    },
    {
      "id": "s09",
      "part": "night",
      "title": "Ánh đèn trong căn bếp nhỏ",
      "paras": [
        "Mỗi tối, căn bếp của ông Thành luôn sáng đèn lâu hơn những phòng khác trong khu nhà. Ông sống một mình và có thói quen nấu nhiều hơn một phần ăn. Không phải vì ông ăn khỏe, mà vì ông thường chia thức ăn vào những chiếc hộp nhỏ, để sẵn trong tủ lạnh cho những ngày bận rộn.",
        "Ông nấu không cầu kỳ. Một nồi canh rau, đĩa trứng chiên, đôi khi thêm ít cá kho. Khi thức ăn nguội, ông ghi ngày tháng lên từng chiếc hộp rồi xếp chúng ngay ngắn. Có hôm nấu nhiều, ông mang một phần sang cho người hàng xóm mới chuyển đến. Có hôm chẳng có ai nhận, ông lại để dành cho ngày hôm sau.",
        "Đêm xuống, ánh đèn bếp hắt qua ô cửa nhỏ. Trên bàn là chiếc khăn lau đã gấp gọn, bên cạnh một bát trái cây và quyển lịch mở sẵn. Căn phòng không rộng, nhưng mọi thứ đều có chỗ của mình. Ngoài kia, thành phố vẫn sáng bởi hàng nghìn ô cửa khác."
      ],
      "proverb": {
        "text": "Sự ấm áp không nhất thiết phải đến từ những điều lớn lao.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chuẩn bị một điều nhỏ cho ngày mai, để bản thân hoặc một người khác có khởi đầu dễ chịu hơn."
    },
    {
      "id": "s10",
      "part": "dawn",
      "title": "Chuyến xe buýt đầu tiên",
      "paras": [
        "Chuyến xe buýt đầu tiên trong ngày thường có rất ít hành khách. Bác tài quen từng ổ gà, từng khúc cua và cả chiếc đèn giao thông hay chuyển màu chậm ở ngã tư. Trên xe, những người ngồi cách nhau vài hàng ghế, mỗi người mang theo một buổi sáng chưa bắt đầu hẳn.",
        "Có một cô gái thường lên ở trạm thứ ba, mang theo chiếc túi vải và một bình nước nhỏ. Một bác công nhân xuống ở trạm thứ năm, một người bán hoa lên ở trạm thứ bảy với những bó cúc còn đẫm sương. Họ hiếm khi nhìn nhau, nhưng dần trở thành những gương mặt quen thuộc trong cùng một hành trình.",
        "Một hôm, người bán hoa không xuất hiện. Chiếc ghế gần cửa sổ trống suốt chuyến đi. Đến trạm cuối, bác tài nhìn thấy một cánh hoa cúc mắc ở khe ghế. Bác nhặt lên, đặt cạnh bảng điều khiển rồi tắt máy. Sáng hôm sau, chuyến xe lại lăn bánh, những gương mặt quen thuộc lần lượt xuất hiện."
      ],
      "proverb": {
        "text": "Những cuộc gặp gỡ bình dị đôi khi làm nên vẻ đẹp của một hành trình dài.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy để ý một gương mặt quen thuộc quanh bạn và dành cho họ một lời chào chân thành."
    }
  ]
}};
