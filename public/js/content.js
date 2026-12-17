/* Nội dung sách "Từng Khoảnh Khắc": các truyện, hiện theo đúng thứ tự trong mảng stories.
   Thêm truyện: thêm một đối tượng vào mảng stories (id, title, paras, proverb, task).
   kind: 'real' = chuyện có thật kể lại từ báo (cần source), kind: 'idea' = truyện sáng tác lấy ý từ một bài báo.
   Các điều chiêm nghiệm nằm ở file riêng: js/chiem-nghiem.js */
window.BOOK = {
  "storyVersion": 15,
  "stories": [
    {
      "id": "s01",
      "topic": "Hiểu để thương",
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
      "topic": "Hạnh phúc quanh đây",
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
      "topic": "Hiểu để thương",
      "title": "Quán cơm không chiều khách",
      "paras": [
        "Tôi từng nghĩ cô Hạnh chủ quán cơm đầu hẻm không biết làm kinh doanh.",
        "Quán nhỏ, khách đông, nhưng cô có một nguyên tắc kỳ lạ: không phải khách gọi gì cô cũng bán.",
        "Có lần tôi gọi thêm một phần sườn. Cô nhìn đĩa cơm rồi hỏi:",
        "“Ăn hết nổi không?”",
        "“Tất nhiên!”",
        "Cô gật đầu, nhưng vẫn không ghi món.",
        "“Vậy ăn hết phần này đã. Đừng gọi bằng lòng nhiệt tình, rồi bỏ lại bằng cái bụng no.”",
        "Tôi hơi tự ái. Đi ăn cơm mà cứ như đăng ký vay ngân hàng, phải qua vòng thẩm định.",
        "Quán bên cạnh thì khác. Khách gọi gì cũng có, thêm cơm, thêm canh, thêm món, chủ quán luôn miệng “dạ, được”. Tôi từng nghĩ cô Hạnh nên sang đó học một khóa chăm sóc khách hàng.",
        "Một hôm, tôi dẫn anh đồng nghiệp đến ăn. Anh gọi ba món mặn, hai món canh cho hai người. Cô Hạnh nhìn anh:",
        "“Hai anh ăn hay đang tổ chức hội nghị?”",
        "Anh đồng nghiệp cười, bảo cứ mang ra. Cô vẫn khuyên bớt một món. Anh không nghe. Cuối cùng, hai người ăn không hết gần nửa đĩa thức ăn.",
        "Tôi ngượng đến mức chỉ muốn xin cô một cái túi để mang cả sự tự tin về nhà.",
        "Trên đường về, tôi nói với đồng nghiệp rằng cô chủ quán hơi khó tính. Anh gật gù, bảo lần sau sẽ chọn quán khác.",
        "Nhưng vài ngày sau, tôi bắt đầu để ý những chuyện nhỏ.",
        "Cô Hạnh nhớ bác xe ôm đầu hẻm ăn nhạt. Thấy một chú thợ hồ gọi thêm cơm, cô tự tay xới đầy hơn mà chẳng tính thêm. Hôm trời mưa, cô còn để sẵn vài chiếc ghế khô cho mấy người giao hàng ghé trú.",
        "Có lần một khách quen hỏi sao hôm nay món cá không ngon như mọi hôm. Cô nếm thử, nhăn mặt rồi bảo:",
        "“Chắc hôm nay người nấu bị phân tâm. Chị đổi món khác nhé.”",
        "Người khách ngạc nhiên:",
        "“Thế không tính tiền à?”",
        "“Chị ăn không ngon thì tôi tính tiền làm gì? Để lần sau chị khỏi quay lại luôn à?”",
        "Nói xong, cô quay vào bếp, gọi người nấu ra nếm thử. Người nấu chính là cô.",
        "Tôi bắt đầu thấy quán này có gì đó không giống những nơi khác.",
        "Một buổi trưa, quán rất đông. Một khách gọi món cá kho, nhưng nồi cá đã nấu từ sáng, cô Hạnh nhất quyết không bán.",
        "Khách tỏ vẻ khó chịu:",
        "“Tôi ăn được mà. Có sao đâu!”",
        "Cô đáp:",
        "“Anh ăn được là chuyện của anh. Tôi bán được hay không là chuyện của tôi.”",
        "Khách bỏ đi. Tôi ngồi gần đó, nghĩ bụng: làm ăn mà cứng như cô thì khó giàu thật.",
        "Cô Hạnh nghe nhân viên hỏi sao không bán nốt, chỉ nói:",
        "“Người ta không biết món này đã để từ lúc nào. Mình biết là được rồi. Đừng lấy cái bụng của khách làm chỗ tiết kiệm.”",
        "Tôi im lặng. Câu nói ấy nghe chẳng giống khẩu hiệu kinh doanh, nhưng lại khiến tôi nhớ mãi.",
        "Hôm sau, tôi ghé quán như thường lệ.",
        "Cô Hạnh hỏi:",
        "“Hôm nay ăn gì?”",
        "Tôi đáp:",
        "“Chị chọn giúp em. Miễn là món chị thấy còn ngon.”",
        "Cô nhìn tôi một lúc rồi nói:",
        "“Thế thì dễ. Nhưng món nào dở chị vẫn tính tiền đấy nhé!”",
        "Tôi bật cười.",
        "Hóa ra cô Hạnh không giỏi chiều khách. Cô chỉ muốn khách ăn ở quán mình mà không phải lo những điều họ không nhìn thấy.",
        "Còn tôi, từ ngày ấy, mỗi lần gọi thêm món đều nhìn xuống bụng trước.",
        "Quán cơm này có lẽ không chiều khách thật. Nhưng ít nhất, nó không bắt khách phải trả tiền cho những thứ mà ngay cả người bán cũng không muốn ăn."
      ],
      "proverb": {
        "text": "Giữ lửa trong bếp, giữ lòng trong nghề.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy để ý một người đang làm việc phục vụ mình hôm nay. Trân trọng không chỉ sự niềm nở, mà cả những nguyên tắc tử tế họ âm thầm giữ gìn."
    },
    {
      "id": "s04",
      "topic": "Ngộ",
      "title": "Một ô chưa đánh dấu",
      "paras": [
        "Ở công ty, mọi người thường đùa rằng giao việc cho tôi giống như điền hồ sơ xin cấp phép: thiếu một mục là có thể phải làm lại từ đầu. Tôi không thấy câu đó có gì quá đáng. Công việc vốn cần rõ ràng. Ai phụ trách, hạn chót lúc nào, kết quả phải đạt đến đâu, định dạng ra sao… càng cụ thể càng tốt.",
        "Tôi từng chứng kiến một dự án trễ cả tuần chỉ vì hai người hiểu chữ “hoàn thành” theo hai cách khác nhau. Từ đó, tôi quyết tâm không để chuyện tương tự xảy ra. Một email giao việc của tôi thường dài hơn email báo cáo kết quả. Có lần, tôi yêu cầu đổi tên một tệp ảnh, rồi gửi lại vì đồng nghiệp viết dấu gạch ngang thay vì dấu gạch dưới. Tôi bảo quy ước đã thống nhất thì phải làm đúng. Cậu ấy chỉ đáp: “Dạ, em sẽ nhớ.”",
        "Trong nhóm, mọi người dần quen với việc hỏi tôi trước khi làm. Có người gửi bản nháp chỉ để xác nhận màu nút bấm. Có người hỏi một câu trong email nên dùng dấu chấm hay dấu hai chấm. Tôi thấy yên tâm vì mọi thứ đều nằm trong tầm kiểm soát. Nếu có ai làm sai, ít nhất tôi cũng tìm được chỗ để chỉ ra.",
        "Tuần ấy, khách hàng muốn nhóm tôi cải thiện trang báo cáo. Tôi giao cho Hạnh, người làm giao diện nhanh và có nhiều ý tưởng. Nhưng tôi dặn khá kỹ: không tự ý đổi bố cục, không thêm màu mới, không thay đổi thứ tự thông tin, không chỉnh cỡ chữ nếu chưa hỏi. Hạnh nhìn danh sách rồi hỏi vậy cô còn được tự quyết phần nào. Tôi bảo cứ làm theo yêu cầu, có gì chưa rõ thì hỏi.",
        "Đến trưa, Hạnh gửi tôi một bản đề xuất. Trong đó có ba phương án, mỗi phương án đều ghi ưu điểm, hạn chế, ảnh hưởng đến các màn hình khác và cả lý do chưa chọn hai phương án còn lại. Cuối tài liệu là một danh sách câu hỏi, từ việc có được bo góc nút bấm hay không đến việc khoảng cách giữa hai dòng tiêu đề nên giữ nguyên bao nhiêu.",
        "Tôi đọc khá lâu. Tài liệu rất đầy đủ, không có gì để bắt bẻ. Nhưng nhìn sang Hạnh, tôi thấy cô đang chờ tôi duyệt từng mục trước khi dám làm tiếp. Tôi hỏi sao cô phải ghi cả những chuyện nhỏ như vậy. Hạnh đáp nhẹ tênh rằng cô muốn hỏi một lần cho đủ, đỡ phải sửa đi sửa lại. Cô còn nói đã quen với việc làm xong một phần rồi mới biết có một chi tiết tôi muốn khác.",
        "Tôi định giải thích rằng mình chỉ muốn công việc chỉn chu. Nhưng đúng lúc ấy, Nam mang sang một tờ giấy. Cậu mới vào nhóm được vài tháng, trước đây từng bị tôi yêu cầu làm lại một bản trình bày chỉ vì tiêu đề chưa đúng kích thước. Lần này, trước khi bắt đầu, cậu đã liệt kê sẵn từng điểm cần tôi xác nhận. Có cả câu hỏi liệu tên tệp cuối cùng có cần thêm ngày tháng theo định dạng năm-tháng-ngày hay không.",
        "Tôi nhìn tờ giấy, rồi nhìn tài liệu của Hạnh. Hai người đang cố làm một việc đơn giản theo cách ít có khả năng khiến tôi không hài lòng nhất. Tôi bỗng nhớ ra mình từng than phiền rằng nhóm thiếu chủ động. Hóa ra mỗi lần ai đó tự quyết, tôi lại tìm một chi tiết để yêu cầu làm lại. Sau vài lần như thế, có lẽ hỏi trước là lựa chọn an toàn hơn cả.",
        "Chiều hôm đó, tôi mở lại yêu cầu gửi cho Hạnh. Những dòng dặn dò chi li chiếm gần hết trang, còn điều khách hàng thực sự cần lại chỉ nằm trong một câu: trang báo cáo dễ đọc và dễ sử dụng hơn. Tôi đã mô tả rất kỹ cách mình muốn người khác làm, nhưng chưa chắc đã nói rõ kết quả nào mới là quan trọng.",
        "Tôi xóa bớt những quy định không cần thiết. Tôi giữ lại mục tiêu, những giới hạn thực sự ảnh hưởng đến hệ thống và tiêu chí để cả nhóm cùng đánh giá. Phần còn lại, tôi để Hạnh đề xuất cách làm. Với Nam, tôi chỉ yêu cầu cậu hoàn thiện một màn hình mẫu rồi cùng xem có giải quyết được vấn đề không.",
        "Vài ngày sau, bản thử nghiệm được đưa lên. Hạnh đã đổi vị trí một số thông tin và điều chỉnh khoảng cách giữa các mục. Tôi không chọn đúng phương án mình từng nghĩ đến, nhưng trang báo cáo dễ nhìn hơn thật. Nam cũng chủ động đề xuất một cách trình bày mà trước đây có lẽ cậu sẽ không dám thử.",
        "Trước khi kết thúc buổi họp, tôi mở bảng checklist. Các mục về thiết kế, kiểm tra dữ liệu và chạy thử đều đã được đánh dấu. Ô cuối cùng ghi “Khách hàng xác nhận” vẫn còn trống. Tôi nhìn nó một lúc rồi đóng máy.",
        "Lần này, tôi không cần lấp đầy mọi ô ngay lập tức. Có những việc chỉ cần thống nhất điều cần đạt, rồi để người làm có khoảng trống để tìm ra cách tốt nhất."
      ],
      "proverb": {
        "text": "Rõ ràng để cùng hiểu việc cần làm, không phải để người khác sợ làm sai ý mình.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Khi giao việc, hãy nói rõ mục tiêu và những yêu cầu thật sự cần thiết. Thử để người nhận đề xuất cách thực hiện trước khi quy định từng bước."
    },
    {
      "id": "s05",
      "topic": "Hiểu để thương",
      "title": "Bức ảnh của thời gian",
      "paras": [
        "Tôi là anh cả trong nhà, phía sau là ba cô em gái. Bố từng nói nuôi bốn đứa con giống như xây một công trình không có bản vẽ hoàn chỉnh: vừa làm vừa phát sinh. Tôi là hạng mục khiến ông phải điều chỉnh nhiều nhất.",
        "Ba em gái đều có công việc ổn định, gia đình yên ấm. Còn tôi làm theo hợp đồng ở tỉnh khác, hết dự án này đến dự án khác. Mỗi lần về nhà, bố lại hỏi bao giờ mới ổn định. Tôi thường đáp rằng công việc vẫn tốt. Câu trả lời ấy ngắn gọn, tiết kiệm thời gian cho cả hai, dù chẳng giúp bố yên tâm hơn chút nào.",
        "Bố tôi từng là kỹ sư xây dựng. Ông thích mọi thứ thẳng thớm, chắc chắn. Tôi thay bóng đèn, ông hỏi sao không chọn loại sáng hơn. Tôi sửa vòi nước, ông cúi xuống kiểm tra rồi bảo vẫn còn rỉ. Có lần tôi quét sân sạch sẽ, ông chỉ một chiếc lá mắc cạnh chậu cây. Tôi nhìn chiếc lá, nghĩ thầm nó đã chọn đúng nơi để kết thúc cuộc đời.",
        "Chuyện trong nhà đã vậy, chuyện công việc còn mệt hơn. Tôi kể dự án mới, bố hỏi hợp đồng kéo dài bao lâu. Tôi nói sáu tháng, ông hỏi sau sáu tháng thì sao. Tôi bảo chưa biết, ông lại hỏi thế có kế hoạch gì chưa. Nhiều lúc tôi có cảm giác mình không về ăn cơm mà về dự buổi bảo vệ luận án, chỉ thiếu chiếc máy chiếu.",
        "Tôi biết bố lo, nhưng cách ông hỏi khiến tôi thấy mình lúc nào cũng chưa đủ tốt. Bạn bè cùng tuổi có người đã mua nhà, đổi xe, đưa con đi học trường tốt. Bố thỉnh thoảng nhắc chuyện ấy. Tôi nghe mà khó chịu, nghĩ ông chỉ nhìn thành công của người khác rồi đem về làm thước đo cho con mình.",
        "Thế nên những lần sau, bố hỏi gì tôi cũng trả lời qua loa: công việc bình thường, chỗ ở cũng được, mọi thứ vẫn ổn. Nếu bố hỏi thêm, tôi chuyển sang hỏi giá điện tháng này. Chủ đề ấy ít có nguy cơ bị so sánh với con nhà người ta.",
        "Một chiều mưa, bố kéo thang ra kiểm tra máng xối. Ông vừa xoa đầu gối vừa loay hoay với chiếc thang. Tôi định ra đỡ, nhưng lại nghĩ bố sẽ hướng dẫn tôi cách cầm thang, cách đặt chân, rồi có thể cả cách nhìn trời trước khi mưa. Cuối cùng tôi đứng trong hiên, làm nhiệm vụ giám sát từ xa.",
        "Tối đó, mấy người bạn cũ ghé chơi. Bố vui hẳn lên, kể chuyện công trình ngày trước, nhắc tên đồng nghiệp và cười vang. Tôi hiếm khi thấy ông nói nhiều như vậy. Có người còn khen ngày xưa bố phong độ, đi công trường mà áo sơ mi lúc nào cũng thẳng. Tôi nhìn bố đang rót trà, chiếc áo ở bụng hơi nhăn, tóc bạc lộ rõ dưới ánh đèn. Khó hình dung người đàn ông ấy từng là chàng kỹ sư khiến bạn bè phải trầm trồ.",
        "Khách về, tôi thấy bố ngồi một mình bên chiếc tủ, trên tay là tấm ảnh gia đình cũ. Tôi ngồi xuống cạnh ông. Trong ảnh, bố đứng giữa sân, vai rộng, tóc đen dày, gương mặt sáng và nụ cười rất tự tin. Mẹ đứng bên cạnh, còn tôi và ba em gái bé xíu chen nhau phía trước. Nếu không biết trước, có lẽ tôi sẽ tưởng đó là ảnh quảng cáo cho một gia đình hạnh phúc, chứ không phải nhà mình.",
        "Tôi nhìn lại bố. Tóc ông đã bạc gần hết, da mặt sạm đi, lưng cũng không còn thẳng như trong ảnh. Đôi bàn tay từng cầm bản vẽ giờ nổi gân, khớp ngón tay thô ráp. Tôi chợt nhớ những lần ông đi làm từ sáng sớm, những chuyến công trình xa, những năm tháng lo học phí, tiền nhà và đủ thứ chi tiêu trong gia đình. Người đàn ông trong ảnh đã đi qua từng ấy năm để chúng tôi lớn lên. Còn tôi, nhiều khi chỉ nhớ những lần ông chê mình quét sân chưa sạch.",
        "Bố phủi nhẹ bụi trên khung ảnh rồi kể, dạo gần đây gặp mấy người bạn cũ. Con cái họ có người làm ăn thành đạt, nhà mới, xe mới. Bố nói nghe cũng mừng cho bạn, nhưng đôi lúc về nhà lại nghĩ không biết bao giờ các con mình được thong thả như vậy. Ông không nói thẳng rằng muốn tôi phải có nhà lầu xe hơi. Ông chỉ bảo: “Bố mẹ già rồi, chỉ mong các con đỡ vất vả.”",
        "Tôi im lặng. Có lẽ trước đây tôi đã nghe những câu hỏi của bố như một bản đánh giá thành tích. Nhưng phía sau chúng có thể là nỗi lo của một người đã dành cả đời để con cái có cuộc sống tốt hơn, rồi đến khi nhìn bạn bè cùng tuổi, cũng không tránh khỏi chút chạnh lòng và mong ước.",
        "Tôi vẫn không nghĩ việc so sánh con cái với người khác là đúng. Bố cũng có những lúc làm tôi buồn. Nhưng lần đầu tiên, tôi thử nhìn câu chuyện từ phía ông. Có khi bố không biết hỏi thế nào để tôi không thấy áp lực. Còn tôi thì đã quá quen với việc phòng thủ, đến mức câu hỏi thăm cũng nghe như câu chất vấn.",
        "Sáng hôm sau, tôi pha hai cốc trà. Bố hỏi công việc thế nào, tôi không đáp “bình thường” như mọi lần nữa. Tôi kể dự án vừa thay đổi, chuyện chỗ trọ bị thấm nước và cả việc có hôm về muộn chỉ kịp ăn ổ bánh mì. Bố nghe, thỉnh thoảng hỏi thêm. Lần này, tôi không thấy mình đang báo cáo.",
        "Rồi tôi hỏi bố về những công trình ngày trước. Bố kể một dự án làm đường trên nền đất yếu, chủ yếu là cát. Bản thiết kế ban đầu rất đẹp, nhưng khảo sát kỹ mới biết nếu cứ làm theo thì con đường khó bền. Ông phải tính toán lại, thay đổi phương án, chấp nhận chậm tiến độ. Có những đêm ông nằm nghĩ mãi vì sợ mình bỏ sót điều gì.",
        "Bố kể say sưa, còn lấy tập bản vẽ cũ trong tủ ra cho tôi xem. Những nét bút sửa chằng chịt trên giấy. Tôi hỏi sao bố không giữ bản vẽ sạch hơn. Ông liếc tôi: “Làm thật thì phải có chỗ sửa. Chỉ có người chưa làm mới thích giấy lúc nào cũng đẹp.” Tôi định cãi, nhưng nhìn lại bàn làm việc của mình, nơi có mấy bản kế hoạch bị sửa đỏ, đành rót thêm trà.",
        "Trước khi tôi về, bố đưa chiếc thước thủy cũ. Ông bảo cầm lấy, sau này có việc thì dùng. Tôi ngắm nghía rồi hỏi bố đang bàn giao gia tài nghề nghiệp đấy à. Bố đáp: “Cầm cho cẩn thận. Làm mất thì đừng hỏi bố cái khác.” Tôi cười, cất nó vào túi như vừa nhận một món đồ gia truyền có giá trị cao hơn giá bán ngoài tiệm.",
        "Tôi nói tháng sau sẽ về sửa mái hiên. Bố dặn kiểm tra độ dốc máng xối. Tôi bảo lần này sẽ đo kỹ. Bố nhìn tôi, nhắc đừng nói trước. Có những chuyện trong nhà, dù tôi đã lớn đến đâu, bố vẫn giữ quyền nghiệm thu cuối cùng.",
        "Ra cổng, tôi hỏi đầu gối bố còn đau không. Ông bảo đỡ rồi, rồi hỏi chỗ trọ mới có gần chỗ làm không. Tôi kể kỹ hơn mọi lần. Bố đứng nghe, thỉnh thoảng gật đầu. Tôi chợt nghĩ, có lẽ chúng tôi đã mất khá nhiều năm chỉ vì cả hai đều chờ người kia hiểu mình trước.",
        "Chiếc thước thủy nằm trong túi khi tôi dắt xe ra đường. Tháng sau tôi sẽ về. Có thể bố vẫn chê mái hiên chưa thẳng, còn tôi vẫn sẽ cãi rằng đã đo rất kỹ. Nhưng lần tới, ngoài chuyện sửa nhà, tôi còn muốn hỏi bố thêm vài chuyện. Người đàn ông trong bức ảnh chắc vẫn còn nhiều điều chưa kể."
      ],
      "proverb": {
        "text": "Đôi khi, muốn hiểu cha mẹ hôm nay, ta cần biết người trẻ tuổi mà họ từng là.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy hỏi cha mẹ hoặc một người thân lớn tuổi về một giai đoạn trong cuộc đời họ mà bạn chưa từng nghe kể."
    },
    {
      "id": "s06",
      "topic": "Ngộ",
      "title": "Một lời khen để trong bụng",
      "paras": [
        "Hôm đó, trong lúc ngồi uống cà phê với Quân, cậu ấy hỏi tôi có bí quyết gì để làm việc với mọi người mà không mất lòng ai không.",
        "Tôi bảo có chứ. Ngày trước, bí quyết của tôi rất đơn giản: không khen ai thì không sợ khen nhầm, cũng chẳng lo bị mang tiếng nịnh nọt. Một phương pháp an toàn tuyệt đối, chỉ có điều hơi thiệt cho những người xung quanh.",
        "Hồi mới đi làm, tôi khá tự tin vào khả năng đánh giá công việc. Ai làm tốt, tôi biết. Ai làm chưa tốt, tôi cũng biết. Chỉ có một chuyện tôi không nghĩ là cần thiết: nói ra những điều tốt đẹp ấy.",
        "Một đồng nghiệp gửi tôi bản báo cáo được chuẩn bị rất kỹ. Tôi đọc xong, nhắn lại: “Ổn rồi.” Cậu ấy hỏi có cần chỉnh sửa gì không. Tôi bảo không. Trong đầu tôi, thế là đã khen rõ ràng. Nếu người nhận chưa cảm nhận được thì có lẽ do khả năng giải mã thông điệp của họ còn hạn chế.",
        "Một lần khác, có người ở lại muộn giúp tôi xử lý việc gấp. Sáng hôm sau, tôi chỉ nói cảm ơn rồi bắt tay vào việc mới. Tôi nghĩ đó là chuyện bình thường giữa đồng nghiệp với nhau. Hóa ra trong đầu tôi, lời khen và lời cảm ơn đều thuộc dạng tiết kiệm điện.",
        "Chuyện chỉ thay đổi sau một buổi liên hoan công ty. Hôm ấy, tôi ra ngoài nghe điện thoại. Lúc quay lại, vừa đến gần cửa, tôi nghe mấy đồng nghiệp đang nói chuyện về mình. Họ đã hơi ngà ngà, câu chuyện cứ nhảy từ việc này sang việc khác.",
        "Một người bảo làm việc với tôi khá yên tâm, giao việc gì cũng ít phải nhắc. Người khác kể có lần tôi giúp cậu ấy giải quyết một vấn đề khó mà chẳng hề kể công. Nghe đến đó, tôi cũng vui. Hóa ra mình được đánh giá tốt đến thế. Tôi còn đứng lại thêm một chút, tò mò xem mọi người còn khen gì nữa không.",
        "Rồi một người bật cười: “Hôm trước tôi gửi ông ấy bản kế hoạch, sửa tới sửa lui cả buổi. Ông ấy xem xong bảo ổn rồi. Tôi mừng quá, tưởng được khen. Hôm sau mới biết ông ấy cũng nói y chang với người khác.”",
        "Một người khác góp chuyện: “Ông ấy cảm ơn cũng tiết kiệm lắm. Có lần tôi giúp xử lý việc gấp, hôm sau chỉ được đúng một câu cảm ơn. Chắc phần còn lại để dành cuối năm tổng kết.” Cả nhóm cười ầm lên.",
        "Tôi đứng ngoài cũng bật cười. Công nhận họ nói không sai. Nếu tính theo số chữ tôi dùng để khen người khác, có lẽ ngân sách của tôi còn dư đủ để chuyển sang năm sau.",
        "Rồi một đồng nghiệp kể chuyện lần tôi nhờ cậu ấy hỗ trợ một việc khó. Hôm đó, cậu ấy phải ở lại kiểm tra số liệu và tìm cách xử lý một lỗi cả nhóm đang mắc. Cuối cùng mọi chuyện cũng ổn. Cậu ấy kể lúc về nhà đã vui vẻ nói với gia đình rằng mình vừa giúp được đồng nghiệp một việc quan trọng.",
        "Tôi chợt nhớ ra chuyện ấy. Tôi nhớ mình đã cảm ơn, nhưng không nhớ có nói rằng phần việc cậu ấy làm rất tốt. Câu chuyện bên trong vẫn tiếp tục, mọi người chuyển sang đề tài khác, còn tôi đứng ngoài bỗng thấy lời khen mình giữ trong đầu có vẻ chẳng giúp được ai.",
        "Tôi vốn nghĩ mình là người công bằng. Ai làm tốt, tôi đều ghi nhận. Nhưng người khác đâu thể nhìn thấy những gì nằm trong đầu tôi. Tôi có thể dành cả buổi để chỉ ra một lỗi nhỏ, vậy mà đôi khi lại tiếc một câu nói về điều họ đã làm tốt.",
        "Từ hôm đó, tôi thử thay đổi. Khi một đồng nghiệp làm báo cáo tốt, tôi nói rõ phần phân tích nào dễ hiểu và hữu ích. Khi ai đó hỗ trợ tôi, tôi không chỉ cảm ơn mà còn nói cụ thể điều gì khiến công việc nhẹ đi. Ban đầu hơi ngượng. Có lần viết xong một tin nhắn khen, tôi đọc lại ba lần, như thể đang chuẩn bị gửi công văn cấp trên.",
        "Dần dần, tôi nhận ra khen ngợi không cần hoa mỹ. Chỉ cần quan sát kỹ, nói đúng điều mình thực sự đánh giá cao và đừng đợi đến dịp đặc biệt. Tôi vẫn góp ý khi cần, nhưng không còn xem nỗ lực của người khác là điều hiển nhiên.",
        "Tôi kể đến đó thì Quân hỏi: “Thế ông có nói với mọi người là ông đã nghe được cuộc trò chuyện hôm ấy không?” Tôi bảo chưa. Biết đâu sau này họ lại có thêm một buổi liên hoan, tôi còn được nghe vài nhận xét miễn phí. Chỉ có điều, lần tới nếu ai làm tốt, tôi sẽ không đợi đến lúc họ ngà ngà mới nói cho họ biết."
      ],
      "proverb": {
        "text": "Có những điều tốt đẹp ta nhìn thấy ở người khác; nếu không nói ra, họ có thể sẽ chẳng bao giờ biết.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hôm nay, hãy nói với một người một điều cụ thể mà bạn thật sự ghi nhận ở họ."
    }
  ]
};