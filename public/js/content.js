/* Nội dung sách "Từng Khoảnh Khắc": các truyện, hiện theo đúng thứ tự trong mảng stories.
   Thêm truyện: thêm một đối tượng vào mảng stories (id, title, paras, proverb, task).
   kind: 'real' = chuyện có thật kể lại từ báo (cần source), kind: 'idea' = truyện sáng tác lấy ý từ một bài báo.
   Các điều chiêm nghiệm nằm ở file riêng: js/chiem-nghiem.js */
window.BOOK = {
  "storyVersion": 10,
  "stories": [
    {
      "id": "s01",
      "title": "Hẹn ngày mai",
      "paras": [
        "Bố tôi có một nghề phụ: hẹn ngày mai. Vòi nước rỉ, mai sửa. Bóng đèn chập chờn, cuối tuần thay. Cánh cửa kêu cót két, để hôm nào rảnh bố tra dầu. Nhưng nếu khách gọi sửa chiếc quạt, ông có thể bỏ dở bữa cơm để đi ngay.",
        "Mẹ từng đùa rằng nếu cái vòi nước biết gọi điện, chắc nó đã được bố ưu tiên hơn người nhà.",
        "Tôi không thấy chuyện ấy buồn cười.",
        "Hồi tôi học cấp hai, chiếc xe đạp tuột xích trước ngày thi. Bố hứa tối sửa, nhưng một khách mang quạt đến. Tôi đành tự loay hoay lắp lại sợi xích, tay chân lấm lem dầu mỡ mà vẫn không xong. Sáng hôm sau, bố mới tra dầu, chỉnh phanh rồi hỏi xe chạy êm chưa.",
        "Tôi bảo xe êm, chỉ có lòng tin của con hơi kêu.",
        "Bố cười, nói cái đó chắc phải thay phụ tùng chính hãng.",
        "Ông vẫn cười được. Còn tôi thì nhớ chuyện ấy khá lâu.",
        "Trong nhà, chuyện gì cũng có thể đợi. Mẹ nhờ sửa chiếc đồng hồ báo thức, bố bảo để mai. Bóng đèn hành lang hỏng, ông bảo cuối tuần. Có lần mẹ đau lưng, nhờ bố đưa đi khám, ông cũng xin khất vì đang có khách chờ lấy đồ.",
        "Tôi từng nghĩ bố thương người ngoài hơn người nhà. Người ta trả tiền công, còn gia đình thì cứ phải thông cảm.",
        "Lớn lên, tôi đi làm xa. Mỗi lần về nhà, tôi lại thấy đâu đó một món đồ vẫn chưa được sửa. Cảm giác khó chịu ấy khiến tôi càng ít muốn về. Bố gọi hỏi khi nào về ăn cơm, tôi thường bảo đang bận. Mẹ hỏi cuối tuần có về không, tôi nói để xem lịch.",
        "Tôi nghĩ mình khác bố. Ít nhất, tôi không để người khác phải chờ nếu đã nhận lời.",
        "Một chiều, tôi về quê mà không báo trước. Bố đang sửa radio cho bà Năm. Ông đưa linh kiện sát mắt, nheo lại rồi tháo kính xuống lau. Một bên gọng kính quấn băng keo. Loay hoay mãi, ông mới quay sang nhờ tôi đọc hộ mấy ký hiệu nhỏ xíu.",
        "Tôi nhìn chiếc kính, nhắc bố đã hứa đi khám mắt từ lâu. Ông cười, bảo tuần tới sẽ đi.",
        "Lại tuần tới.",
        "Mẹ lấy trong ngăn tủ ra một cuốn sổ cũ, nhờ tôi tìm giúp số điện thoại của phòng khám. Tôi mở ra, định lật vài trang rồi đóng lại. Nhưng giữa những dòng ghi chép về đồ đạc trong nhà, tôi nhìn thấy những ngày tháng quen thuộc.",
        "Chữ bố, nét nào cũng to và hơi lệch.",
        "Ngày tôi bảo sẽ về ăn cơm. Ngày tôi hứa đưa bố đi khám mắt. Ngày tôi nói sẽ về dịp cuối tuần.",
        "Ngày nào tôi không về, bên cạnh có thêm một gạch nhỏ.",
        "Tôi lật thêm vài trang. Những lời hẹn của tôi nằm rải rác trong cuốn sổ, ngay cạnh những việc bố chưa kịp làm. Có ngày bố còn ghi cả món ăn mẹ định nấu khi tôi về.",
        "Tôi bỗng không biết nên trách ai nữa.",
        "Hóa ra tôi vẫn nhớ rất rõ những lần bố thất hứa với mình, nhưng lại chẳng nhớ nổi đã bao nhiêu lần mình khiến bố mẹ chờ.",
        "Bố vẫn có lỗi. Nhưng tôi cũng đâu còn là cậu bé loay hoay bên chiếc xe đạp năm nào. Tôi đã lớn, đã có lịch riêng, có những lời hứa của riêng mình, và đã lỡ không ít lời.",
        "Tối đó, tôi mở điện thoại, tìm lịch khám mắt rồi đặt một cuộc hẹn. Tôi ghi ngày giờ vào tờ giấy, dán cạnh chiếc đồng hồ báo thức cũ.",
        "Đến ngày hẹn, bố mặc chiếc sơ mi xanh mẹ mới là. Mẹ vừa nhắc mang thẻ bảo hiểm vừa vuốt lại cổ áo ông. Bố đứng ngoài cửa từ sớm, còn tôi phải nhắc ông rằng phòng khám chưa mở cửa đâu.",
        "Trên đường về, bố kể chiếc radio của bà Năm đã hết rè. Tôi hỏi chiếc đồng hồ ở nhà bao giờ sửa.",
        "Ông nhìn ra cửa kính, đáp: “Để mai.”",
        "Tôi không cằn nhằn nữa. Chỉ bảo bố chọn một ngày cụ thể, rồi hai bố con cùng ghi vào lịch.",
        "Từ hôm ấy, lịch của tôi có thêm vài cuộc hẹn không dành cho công việc.",
        "Còn chiếc đồng hồ cũ vẫn nằm trên kệ, chờ đến ngày đã ghi."
      ],
      "proverb": {
        "text": "Đừng để những người luôn chờ ta phải quen với việc không còn mong đợi.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chọn một cuộc gọi, lời hỏi thăm hoặc cuộc hẹn với người thân mà bạn vẫn để dành cho lúc rảnh. Nếu có thể, hãy chủ động thực hiện trong hôm nay."
    },
    {
      "id": "s02",
      "title": "Người khách chỉ mua một chiếc đinh",
      "paras": [
        "Chiều nào ông Tư cũng ghé cửa hàng kim khí ở đầu hẻm. Hôm thì một chiếc đinh, hôm thì miếng giấy nhám, có hôm chỉ mua một con ốc vít. Cửa hàng bán đủ thứ, nhưng ông khách lớn tuổi luôn ra về với đúng một món.",
        "Ông chủ ban đầu tưởng ông Tư khó tính. Sau vài hôm, ông mới hỏi vì sao không ghi hết những thứ cần mua để lấy một lần cho tiện. Ông Tư chỉ cười, bảo đang sửa chiếc ghế gỗ ở nhà. Mỗi ngày làm một chút, vì sửa xong nhanh quá thì căn nhà lại chẳng còn việc gì để chờ.",
        "Ông chủ nghe vậy bật cười. Từ hôm sau, ông bắt đầu nhớ chiếc ghế. Thấy ông Tư bước vào, ông không cần hỏi món hàng nữa mà nhìn đôi tay khách, đoán hôm nay đến lượt chà nhám hay đóng đinh. Hai người dần nói chuyện nhiều hơn, từ cái ghế sang khu phố cũ, rồi những người hàng xóm đã lâu không gặp.",
        "Một tuần, ông Tư bỗng không ghé. Ông chủ thấy cửa hàng thiếu một vị khách mua ít đến mức trước đây mình từng xem là phiền. Hỏi thăm mới biết ông Tư về quê thăm con gái.",
        "Chiều thứ bảy, ông Tư trở lại, đặt lên quầy một túi bánh quê. Chiếc ghế đã sửa xong, ông bảo. Nó hơi cứng, nhưng ngồi được. Ông chủ nhìn đôi bàn tay có vài vết bụi gỗ còn bám, chợt hiểu chiếc ghế có lẽ không phải lý do duy nhất khiến ông Tư đi từng chuyến.",
        "Từ đó, mỗi lần ông Tư ghé, cửa hàng lại có thêm một câu chuyện. Có hôm ông chỉ mua một chiếc đinh, đứng thêm vài phút rồi mới về. Ông chủ không còn nhìn món hàng nhỏ ấy như một giao dịch không đáng kể.",
        "Cuối tháng, ông Tư mang chiếc ghế đến cửa hàng nhờ giữ hộ trong lúc sửa lại căn nhà. Ông chủ kê nó cạnh cửa sổ. Khách đến mua hàng thường ngồi thử, rồi hỏi chiếc ghế đẹp ở đâu ra. Ông chủ lần nào cũng kể về người khách chỉ mua mỗi ngày một món.",
        "Chiếc đinh đầu tiên chắc chẳng giữ được bao nhiêu gỗ. Nhưng nó đã giữ chân hai người xa lạ ở lại với nhau lâu hơn một cuộc mua bán."
      ],
      "proverb": {
        "text": "Một chút quan tâm đúng lúc đôi khi quý hơn món quà lớn; bởi điều người ta cần có khi chỉ là cảm giác mình được nhớ đến.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hôm nay, hãy chủ động hỏi thăm một người bạn lâu ngày chưa trò chuyện. Đừng đợi đến khi có việc quan trọng mới tìm đến nhau."
    },
    {
      "id": "s03",
      "title": "Người luôn trả lại tiền thừa",
      "paras": [
        "Cô Hạnh bán cơm ở đầu phố và có một nguyên tắc hơi lạ: tiền thừa dù chỉ một nghìn cũng phải trả đủ. Khách đưa thiếu, cô nhắc. Khách đưa dư, cô gọi lại. Có người bảo cô tính kỹ quá, cô chỉ cười rằng tiền của ai thì trả người đó.",
        "Một trưa nọ, cậu thanh niên ghé quán, ăn xong đưa tờ năm trăm nghìn. Cô Hạnh thối tiền, nhưng lỡ tay đưa dư một tờ. Cậu vừa ra đến cửa đã được gọi lại. Cậu trả tiền, còn đùa rằng may cô phát hiện, chứ cậu cũng không biết mình được lời.",
        "Vài hôm sau, cậu quay lại. Lần này ăn xong, cậu mải xem điện thoại nên quên trả tiền. Cô Hạnh gọi với theo. Cậu cười, bảo cô nhớ chuyện tiền nong dai thật. Cô đáp rằng mặt khách đông quá, có khi không nhớ, chứ tiền thì không thể nhầm.",
        "Thế mà chẳng bao lâu, cô nhớ cả món cậu thường gọi: cơm sườn, không hành, thêm chút nước mắm. Hôm cậu đến muộn, nồi canh gần hết, cô vẫn múc riêng một chén. Cậu bắt đầu nhận ra mình không còn là một người khách vô danh.",
        "Rồi cậu chuyển chỗ làm sang quận khác. Quán cơm không còn nằm trên đường đi hằng ngày, những bữa trưa cũng đổi theo. Gần hai tháng sau, có việc đi ngang, cậu ghé lại. Cô Hạnh đang xếp chén, vừa thấy cậu đã lấy đĩa cơm sườn và dặn bếp đừng cho hành.",
        "Cậu ngạc nhiên. Cô chỉ nói món ăn thì dễ nhớ, người gặp đủ lâu cũng thành quen. Câu nói nhẹ tênh, như thể đó là chuyện bình thường nhất trong ngày.",
        "Cậu ăn chậm hơn mọi khi. Lúc tính tiền, cô vẫn đếm lại từng tờ rồi trả đúng tiền thừa. Cậu nhìn mấy đồng tiền nằm ngay ngắn trên khay, chợt nhớ lần đầu mình đến đây, cô đã gọi cậu quay lại chỉ vì một tờ tiền.",
        "Ra khỏi quán, cậu nhận ra mình nhớ nơi này không phải vì món cơm đặc biệt. Có những chỗ khiến người ta muốn quay lại đơn giản vì ở đó, sự có mặt của mình không bị xem là chuyện tình cờ."
      ],
      "proverb": {
        "text": "Sự tử tế không nằm ở những điều lớn lao; đôi khi, nó bắt đầu từ việc nhỏ nhất và được giữ vững mỗi ngày.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy làm một việc tử tế nhỏ mà không cần ai nhắc nhở hay ghi nhận. Đôi khi, chính những điều bình thường ấy tạo nên sự tin cậy lâu dài."
    },
    {
      "id": "s04",
      "title": "Một ô chưa đánh dấu",
      "paras": [
        "Ở công ty, mọi người thường đùa rằng trước khi giao việc cho tôi, nên chuẩn bị sẵn câu trả lời cho ít nhất ba câu hỏi. Tôi thích mọi thứ rõ ràng: thời hạn, người phụ trách, tiêu chí hoàn thành. Một câu “chắc được rồi” không bao giờ khiến tôi yên tâm.",
        "Tôi từng thấy một dự án rối tung chỉ vì mỗi người hiểu chữ “xong” theo một cách. Từ đó, tôi ghi mọi thứ thành văn bản. Tôi tin rằng nếu yêu cầu đủ rõ, sẽ không ai phải đoán.",
        "Tuần ấy, khách hàng muốn nhóm tôi làm trang báo cáo dễ nhìn và thuận tiện hơn. Tôi chuyển yêu cầu cho Hạnh, đồng nghiệp nhanh nhẹn nhưng thường khiến tôi phát bực vì hay nói “chắc được”. Hạnh đọc email rồi hỏi nên bắt đầu từ đâu. Tôi bảo cứ tối ưu trải nghiệm người dùng.",
        "Cô nhìn tôi một lúc, hỏi trải nghiệm nào cần tối ưu. Tôi chỉ vào tài liệu, nơi chính tôi vừa viết câu ấy. Hạnh hỏi tiếp: sửa tìm kiếm, đổi vị trí nút bấm, tăng cỡ chữ hay giảm số bước thao tác? Tôi định trả lời, nhưng nhận ra mình chưa quyết định điều gì.",
        "Buổi sáng, tôi đã bắt Nam, nhân viên mới, làm lại giao diện vì cậu hiểu “gọn hơn” theo cách khác tôi nghĩ. Cậu thu các nhóm thông tin vào một khối, thu nhỏ chữ và chuyển nút xuống cuối trang. Tôi chỉ từng dòng trong tài liệu, yêu cầu cậu sửa đúng như đã ghi.",
        "Đến chiều, Hạnh đặt trước mặt tôi bản yêu cầu tuần tới. Một dòng in đậm ghi: “Tối ưu trải nghiệm người dùng, bảo đảm thao tác thuận tiện và trực quan hơn.” Cô hỏi nếu làm xong, tôi sẽ dựa vào đâu để xác nhận đạt. Tôi đọc lại câu ấy. Nó nghe rất chuyên nghiệp, nhưng chẳng giúp ai biết phải làm gì.",
        "Tôi mở tài liệu mới. Lần này, tôi ghi từng thay đổi cụ thể: giữ nguyên nhóm thông tin, tăng cỡ chữ tiêu đề, đưa bộ lọc lên đầu trang, thử giảm số bước tìm kiếm. Tôi thêm tiêu chí kiểm tra và người xác nhận.",
        "Nam đọc xong, chỉ vào một dòng: tăng cỡ chữ lên bao nhiêu? Tôi nhìn lại. Tôi vẫn còn quên một chi tiết. Tôi bổ sung con số, rồi bảo cậu làm thử một màn hình trước.",
        "Cuối giờ, bản thử gửi đến. Có hai chỗ cần sửa, một chỗ đã đúng. Tôi đánh dấu từng mục, không còn viết chung chung rằng cần làm tốt hơn.",
        "Trước khi về, tôi mở bảng checklist. Ô cuối cùng ghi “Khách hàng xác nhận”. Con trỏ chuột dừng ngay trên ô vuông. Tôi không đánh dấu. Lần này, tôi biết rõ mình đang chờ điều gì."
      ],
      "proverb": {
        "text": "Rõ ràng không chỉ là đòi hỏi người khác; đôi khi, nó bắt đầu từ cách mình giao một việc.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Trước khi giao việc tiếp theo, hãy thử viết rõ kết quả cần đạt và cách kiểm tra. Sau đó hỏi người nhận xem họ đã hiểu giống mình chưa."
    },
    {
      "id": "s05",
      "title": "Con đường trên cát",
      "paras": [
        "Tôi là anh cả trong nhà, phía sau là ba cô em gái. Tôi được giao nhiệm vụ làm người khiến bố lo lắng nhất.",
        "Ba em gái đều có công việc ổn định. Tôi làm theo hợp đồng ở tỉnh khác, hết dự án này đến dự án khác.",
        "Bố tôi từng là kỹ sư xây dựng, thích mọi thứ chắc chắn, ngay ngắn. Mỗi lần tôi về, dường như có một cuộc kiểm tra không báo trước.",
        "Tôi thay bóng đèn, bố chê chọn sai loại. Sửa vòi nước, bố bảo vẫn rỉ. Quét sân, ông lại chỉ mấy chiếc lá sát chân tường. Chắc bụi cũng muốn chuyển sang nhà hàng xóm.",
        "Tôi không hiểu sao làm gì mình cũng không vừa ý bố. Kể chuyện công việc, tôi lại bị hỏi hợp đồng còn bao lâu, thu nhập có đều không, bao giờ ổn định. Tôi muốn giải thích, nhưng sợ bố nghĩ mình đang dát vàng lên một chiếc xe đạp cũ.",
        "Những lần sau, bố hỏi gì tôi cũng đáp ngắn gọn: công việc bình thường, chỗ ở cũng được, mọi thứ vẫn ổn. Tôi đã lớn, đâu cần báo cáo mọi chuyện nữa.",
        "Một chiều mưa, bố kiểm tra máng xối, vừa xoa đầu gối vừa kéo thang lại gần. Tôi định giúp nhưng lại thôi. Làm không đúng ý, tôi sẽ được hướng dẫn kỹ thuật miễn phí.",
        "Trong bữa cơm, bố hỏi các em gái chuyện công việc, gia đình. Đến lượt tôi, ông lại hỏi hợp đồng còn bao lâu. Tôi đáp chưa biết. Bố im lặng. Tôi càng tin giữa hai bố con chẳng còn gì để nói.",
        "Một hôm, mấy người bạn cũ đến chơi. Bố vui khác hẳn ngày thường, kể chuyện công trình, nhắc đồng nghiệp và cười lớn đến mức tôi đang ở trong phòng cũng phải ngó ra.",
        "Khách về, tôi thấy bố ngồi một mình, cầm tấm ảnh gia đình cũ. Trong ảnh có bố, mẹ, ba đứa em gái và tôi lúc nhỏ, đứng phía trước đặt tay lên vai cô em út. Bố nhìn ảnh rồi lau nhẹ lớp bụi trên kính.",
        "Tôi nhớ hồi nhỏ, mỗi lần bố đi làm về, tôi thường chạy ra đón, đòi ông cõng quanh sân.",
        "Tôi trách bố không lắng nghe, nhưng mỗi lần ông hỏi chuyện công việc, tôi lại trả lời qua loa. Tôi trách bố không hiểu cuộc sống của mình, nhưng chưa từng kể những ngày khó khăn. Tôi muốn bố ghi nhận nỗ lực của mình, nhưng chẳng mấy khi hỏi ông đã trải qua những gì. Tôi quen nhìn bố khó tính đến mức quên mất ông cũng từng trẻ.",
        "Sáng hôm sau, tôi pha hai cốc trà, kể với bố về hợp đồng vừa thay đổi, chỗ trọ mới và những buổi tối trở về phòng chỉ ăn qua loa rồi ngủ.",
        "Bố vẫn nhắc tôi phải tính đường dài. Lần này, tôi không phản bác mà hỏi ngày trước ông có từng gặp công trình nào không biết giải quyết thế nào không.",
        "Bố kể về một dự án làm đường. Bản thiết kế rất đẹp, nhưng khảo sát kỹ mới phát hiện nền đất yếu, chủ yếu là cát. Nếu làm theo bản vẽ cũ, con đường khó bảo đảm chất lượng. Bố phải sửa phương án, tính toán lại nhiều đoạn. Tiến độ chậm, ông mất ngủ vì lo kỹ thuật và trách nhiệm. Ông lấy tập bản vẽ cũ trong tủ, chỉ những nét bút sửa trên đó.",
        "Bố kể say sưa đến mức trà nguội. Tôi ngồi nghe, thỉnh thoảng hỏi thêm. Làm con bố gần bốn mươi năm, vậy mà hồ sơ về đời ông trong tôi vẫn còn để trống.",
        "Trước khi tôi về, bố đưa chiếc thước thủy cũ. “Cầm lấy, sau này có việc thì dùng.” Tôi ngắm nghía: “Bố đang tin tưởng giao lại gia tài nghề nghiệp đấy à?” Bố đáp: “Cầm cho cẩn thận. Làm mất thì đừng hỏi bố cái khác.” Tôi bật cười.",
        "Tôi nói tháng sau sẽ về sửa mái hiên. Bố dặn kiểm tra độ dốc máng xối. Tôi bảo sẽ làm đúng tiêu chuẩn nghiệm thu. Bố nhìn tôi: “Đừng có nói trước.”",
        "Ra cổng, tôi hỏi đầu gối bố còn đau không. Bố bảo đỡ rồi, rồi hỏi chỗ trọ mới có gần chỗ làm không. Tôi kể kỹ hơn mọi lần. Bố đứng nghe, thỉnh thoảng gật đầu.",
        "Tôi dắt xe ra đường, chiếc thước thủy nằm trong túi. Tháng sau tôi sẽ về, có lẽ bố vẫn chê mái hiên chưa thẳng. Tôi sẽ cãi rằng lần này đã đo kỹ. Tôi còn nhiều chuyện muốn hỏi. Và hình như ông vẫn còn một cuộn bản vẽ chưa mở hết."
      ],
      "proverb": {
        "text": "Muốn được thấu hiểu, đôi khi ta phải bắt đầu bằng việc thật lòng lắng nghe.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hôm nay, hãy hỏi một người thân về điều họ từng trải qua mà bạn chưa bao giờ tò mò tìm hiểu."
    },
    {
      "id": "s06",
      "title": "Lời khen",
      "paras": [
        "Ở công ty, Phong nổi tiếng là người làm việc rất có trách nhiệm. Việc khó cứ giao cho Phong, việc gấp cũng có thể yên tâm nhờ cậu. Tài liệu gửi đến thường được trả lại khá nhanh, kèm theo những góp ý chi tiết đến mức đôi khi người nhận chỉ biết tự hỏi không hiểu cậu lấy đâu ra thời gian để soi kỹ đến vậy.",
        "Tôi từng làm việc với Phong và phải công nhận cậu là người có năng lực. Cậu thẳng thắn, công tâm, không vì thân quen mà dễ dãi, cũng chẳng vì không hợp tính mà đánh giá thấp công sức của ai.",
        "Phong cũng tự hào về điều đó. Cậu cho rằng khen ngợi đôi khi chỉ khiến người ta vui nhất thời, còn góp ý mới giúp họ tiến bộ lâu dài.",
        "Một hôm, công ty tổ chức một hoạt động khá thú vị. Mỗi người được viết vài dòng góp ý cho đồng nghiệp, không cần ghi tên. Những lời nhắn ấy được gửi riêng đến từng người, nên chẳng ai biết ai đã viết cho mình.",
        "Phong khá háo hức chờ xem mọi người viết gì về mình. Cậu đoán chắc cũng có vài lời khen về sự nhiệt tình, trách nhiệm và tính cẩn thận vốn đã thành thương hiệu của mình. Chỉ nghĩ đến đó thôi, Phong đã thấy hoạt động này khá đáng mong đợi.",
        "Khi mở những lời nhắn gửi đến mình, Phong đọc dòng đầu tiên rồi hơi khựng lại:",
        "“Làm tốt thì chẳng bao giờ được nghe khen. Làm sai một dấu phẩy thì nhận được nguyên một bài văn nghị luận.”",
        "Người khác nhắn: “Mỗi lần gửi tài liệu cho anh Phong, tôi có cảm giác đang nộp bài thi đại học.”",
        "Một lời góp ý còn nhận xét rất công bằng: “Anh Phong không thiên vị ai cả. Ai cũng có cơ hội được anh góp ý như nhau.”",
        "Phong đọc xong, vừa ngạc nhiên vừa có chút tự ái. Cậu muốn giải thích rằng mình chỉ muốn mọi người làm tốt hơn. Nhưng rồi, cậu nhớ đến những lần đồng nghiệp thức muộn hoàn thành công việc, còn mình chỉ đáp: “Được rồi.” Cậu có thể dành cả trang giấy để chỉ ra một lỗi nhỏ, nhưng lại chẳng mấy khi nói một câu ghi nhận.",
        "Phong chợt nhận ra có lẽ mình đã quá quen với việc nhìn thấy những gì người khác làm chưa tốt, đến mức quên mất những điều họ đã làm rất tốt.",
        "Từ hôm đó, cậu thử thay đổi. Một đồng nghiệp xử lý tình huống khó rất khéo, Phong chủ động khen cách giải quyết. Một người tiến bộ rõ rệt, cậu cũng nói ra điều mình nhận thấy.",
        "Ban đầu, Phong hơi vụng về. Có lần vừa được cậu khen, một đồng nghiệp còn hỏi lại: “Anh có cần em kiểm tra lại file không?”",
        "Phong bật cười. Xem ra, để mọi người tin lời khen của mình, cậu còn phải cố gắng thêm một chút.",
        "Dần dần, Phong hiểu rằng lời khen không phải là tâng bốc. Đó chỉ là cách nói ra điều tốt đẹp mình thực sự nhìn thấy, đúng lúc người khác xứng đáng được nghe.",
        "Cậu vẫn thẳng thắn góp ý khi cần, nhưng không còn xem nỗ lực của người khác là điều hiển nhiên.",
        "Hóa ra, đôi khi người giúp một tập thể tiến bộ không chỉ là người giỏi chỉ ra lỗi sai, mà còn là người biết nói một lời khen chân thành đúng lúc."
      ],
      "proverb": {
        "text": "Một lời khen chân thành không làm công việc nhẹ đi, nhưng có thể khiến người làm việc thấy mình được trân trọng.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hôm nay, hãy nói với một người một điều cụ thể mà bạn thật sự ghi nhận ở họ. Đừng chỉ nghĩ trong đầu; đôi khi người khác cần được nghe điều ấy."
    }
  ]
};
