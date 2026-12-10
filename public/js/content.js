/* Nội dung sách "Từng Khoảnh Khắc": các truyện, hiện theo đúng thứ tự trong mảng stories.
   Thêm truyện: thêm một đối tượng vào mảng stories (id, title, paras, proverb, task).
   kind: 'real' = chuyện có thật kể lại từ báo (cần source), 'idea' = truyện sáng tác lấy ý từ một bài báo.
   Truyện không có kind là truyện sáng tác.
   Các điều chiêm nghiệm nằm ở file riêng: js/chiem-nghiem.js */
window.BOOK = {
  /* Tăng phiên bản khi cần loại bỏ dữ liệu truyện cũ đã lưu trên máy chủ hoặc thiết bị. */
  "storyVersion": 3,
  "stories": [
    {
      "id": "s01",
      "title": "Người đàn ông luôn hẹn ngày mai",
      "paras": [
        "Bố tôi có một câu cửa miệng mà hồi nhỏ tôi nghe đến phát chán: “Để mai bố làm.” Cái vòi nước trong bếp rỉ suốt ba tháng, bố bảo mai sửa. Chiếc đèn ngoài hiên chập chờn, bố bảo cuối tuần sẽ thay. Mẹ nhờ bố đưa đi khám răng, bố bảo đợi hết đợt hàng này.",
        "Bố không phải người lười. Ngược lại, ông là người làm việc rất chăm chỉ. Ông nhận sửa máy bơm, quạt điện, nồi cơm, đủ thứ đồ gia dụng trong khu phố. Khách gọi lúc nào cũng có mặt, nhiều hôm ăn cơm tối xong còn xách hộp đồ nghề đi tiếp. Tôi từng nghĩ bố chỉ có một khuyết điểm: việc của người khác thì ông làm rất nhanh, còn việc của gia đình thì cứ để ngày mai.",
        "Có lần, tôi nhờ bố sửa chiếc xe đạp để sáng hôm sau đi thi. Bố đã hứa từ chiều, nhưng đến tối vẫn chưa đụng vào. Tôi cáu, tự lấy đồ nghề ra loay hoay. Đến lúc bố về, ông thấy tôi đang ngồi bên chiếc xe, hai bàn tay đen sì dầu mỡ. Ông không mắng. Ông chỉ lặng lẽ ngồi xuống, kiểm tra lại phanh và siết từng con ốc. Sáng hôm sau, xe chạy tốt. Nhưng tôi vẫn giận. Tôi nghĩ nếu bố làm sớm hơn, tôi đã không phải thức đến khuya.",
        "Nhiều năm sau, tôi chuyển lên thành phố làm việc. Tôi ít về nhà hơn. Những cuộc điện thoại với bố thường diễn ra rất nhanh, phần lớn xoay quanh vài câu hỏi quen thuộc: công việc thế nào, ăn uống ra sao, bao giờ về. Bố vẫn sửa đồ cho cả khu phố. Mỗi lần tôi về, ông lại có thêm một món đồ mới trong hộp nghề, một chiếc kính lão dày hơn và vài câu chuyện về những khách hàng mà tôi chẳng biết là ai.",
        "Có lần, tôi nói sẽ về nhà vào cuối tuần để đưa bố đi khám mắt. Ông bảo không cần vội, mắt chỉ hơi mờ khi đọc chữ nhỏ. Tôi đặt lịch khám, gửi địa chỉ phòng khám qua điện thoại, rồi lại bận việc. Đến cuối tuần, tôi không về được. Bố gọi, hỏi tôi có về không. Tôi nói công việc phát sinh, tuần sau sẽ thu xếp. Ông chỉ bảo: “Ừ, cứ làm việc đi.” Tôi nghe giọng bố bình thường, nên cũng chẳng nghĩ gì nhiều.",
        "Tuần sau, tôi lại bận. Rồi thêm một tuần nữa. Mãi đến một buổi chiều, tôi nhận được tin nhắn của mẹ: bố đã tự đi khám mắt. Bác sĩ nói thị lực giảm do tuổi tác, cần theo dõi và thay kính. Mẹ còn gửi kèm tấm ảnh bố ngồi trước cửa tiệm, đeo chiếc kính mới, đang cúi xuống sửa một cái quạt bàn. Tôi gọi về ngay. Bố cười, bảo kính mới nhìn rõ hơn nhiều. Tôi hỏi sao không đợi tôi về đưa đi. Bố nói có gì đâu mà phải đợi. Câu nói ấy làm tôi khó chịu hơn cả khi bố quên sửa chiếc xe đạp ngày trước.",
        "Tôi bắt đầu nhận ra mình đã trở thành một phiên bản khác của bố. Tôi cũng có những việc luôn để sang ngày mai. Chỉ khác là bố trì hoãn việc sửa vòi nước, còn tôi trì hoãn những cuộc gọi, những lần về thăm, những bữa cơm mà tôi luôn nghĩ rằng có thể ăn vào tuần sau.",
        "Một tháng sau, tôi về nhà. Căn nhà vẫn vậy. Chiếc vòi nước trong bếp đã được sửa. Bóng đèn ngoài hiên sáng đều. Chiếc quạt bàn cũ nằm trên kệ, bên cạnh hộp đồ nghề của bố. Tôi hỏi bố đã sửa hết từ bao giờ. Ông bảo có người hàng xóm sang giúp. Tôi nhìn chiếc hộp đồ nghề, thấy bên trong có một chiếc đồng hồ báo thức cũ. Mặt kính đã nứt, kim phút đứng yên ở một vị trí.",
        "Tôi hỏi bố sao không sửa. Bố cầm chiếc đồng hồ lên, xoay nhẹ núm chỉnh giờ rồi đặt lại chỗ cũ. Ông bảo đó là đồng hồ của mẹ tôi, ngày trước bà dùng để thức dậy đi chợ. Nó hỏng đã lâu. Bố từng định sửa nhiều lần, nhưng rồi cứ để đấy. Tôi ngạc nhiên, vì mẹ đã nghỉ bán hàng từ mấy năm trước. Bà đâu còn cần chiếc đồng hồ ấy. Bố không giải thích. Ông chỉ nói chiếc đồng hồ vẫn còn chạy được nếu thay bộ máy, nhưng thay rồi thì không còn là chiếc đồng hồ cũ nữa.",
        "Tối hôm ấy, tôi ngồi ăn cơm với bố mẹ. Bố kể chuyện một khách hàng mang đến chiếc nồi cơm điện đã dùng mười lăm năm, muốn sửa dù mua cái mới còn rẻ hơn. Tôi hỏi sao bố không khuyên người ta mua cái khác cho nhanh. Bố cười, bảo người ta thích cái nồi ấy vì nó là món quà cưới của con gái. Bố sửa được thì cứ sửa.",
        "Tôi nhìn đôi bàn tay bố. Những ngón tay đã chai, móng tay có vài vết đen không rửa sạch. Tôi chợt nhớ những lần mình từng bực bội vì ông làm việc chậm, vì ông dành hàng giờ cho một chiếc quạt cũ trong khi việc nhà vẫn còn đó. Có lẽ bố không phải lúc nào cũng biết sắp xếp thời gian. Có lẽ ông đã nhiều lần dùng công việc để trì hoãn những điều đáng lẽ phải làm. Tôi không muốn biến ông thành một người cha hoàn hảo chỉ vì bây giờ đã lớn hơn và hiểu chuyện hơn.",
        "Nhưng tôi cũng hiểu một điều: có những món đồ người ta giữ lại không phải vì chúng còn hữu ích, mà vì chúng gắn với một phần đời không thể mua lại. Và có những người ta vẫn nghĩ sẽ luôn ở đó, nên cứ hẹn họ đến ngày mai.",
        "Sáng hôm sau, trước khi rời nhà, tôi lấy điện thoại ra đặt lịch tái khám cho bố. Lần này, tôi chọn ngày rồi ghi ngay vào lịch làm việc, không để một lời hứa chung chung. Bố nhìn tôi, hỏi có cần phải làm thế không. Tôi bảo có. Ông cười, rồi quay vào tiệm.",
        "Trên chiếc bàn gỗ, chiếc đồng hồ báo thức cũ vẫn nằm nguyên chỗ cũ. Tôi không biết bố có bao giờ sửa nó nữa không. Nhưng tôi biết mình không muốn tiếp tục sống như thể mọi cuộc hẹn đều có thể dời sang ngày mai."
      ],
      "proverb": {
        "text": "Biết quý thời gian không chỉ là làm đúng hẹn, mà còn là đừng để những điều quan trọng mãi chờ ngày mai.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chọn một cuộc gọi, lời hỏi thăm hoặc cuộc hẹn bạn đã nhiều lần trì hoãn, rồi chủ động dành thời gian thực hiện nếu điều đó vẫn còn có thể."
    },
    {
      "id": "s02",
      "title": "Người khách chỉ mua một chiếc đinh",
      "paras": [
        "Chiều nào cũng vậy, ông Tư lại ghé cửa hàng kim khí ở đầu hẻm. Có hôm ông mua một con ốc vít, hôm khác là miếng giấy nhám, có hôm chỉ là một chiếc đinh nhỏ. Lần nào cũng đúng một món.",
        "Ông chủ cửa hàng bắt đầu để ý. Cửa hàng có đủ thứ, từ búa, kìm đến những hộp đinh đủ kích cỡ. Vậy mà ông khách lớn tuổi cứ thong thả mua từng món lẻ, như thể mỗi ngày đều có một công việc mới phát sinh.",
        "Một hôm, thấy ông Tư cầm đúng một chiếc đinh đặt lên quầy, ông chủ hỏi: “Nhà bác thiếu đúng một chiếc thôi à? Sao bác không ghi hết những thứ cần mua rồi lấy một lần cho tiện?”",
        "Ông Tư cười: “Tôi đang sửa cái ghế gỗ ở nhà. Mỗi ngày làm một chút. Hôm nay đóng thêm chiếc đinh này, mai chà lại cái chân ghế, mốt mới sơn. Làm xong nhanh quá thì lại chẳng biết lấy gì làm.”",
        "Ông chủ bật cười: “Bác nói thế chứ cháu mà làm kiểu đó chắc khách chờ đến Tết.”",
        "Ông Tư cũng cười. Ông cất chiếc đinh vào túi áo rồi chậm rãi đi về. Câu chuyện tưởng chỉ có vậy, nhưng hôm sau ông lại ghé. Lần này ông mua một miếng giấy nhám.",
        "Đến ngày thứ ba, ông chủ chủ động hỏi: “Hôm nay cái ghế cần gì nữa bác?”",
        "Ông Tư ngạc nhiên rồi cười lớn. Hóa ra ông chủ đã nhớ chuyện chiếc ghế. Hai người nói thêm vài câu về đồ gỗ, về cái hẻm ngày trước còn nhiều cây, về những người hàng xóm cũ. Ông Tư ra về, tay không có món hàng nào đáng kể, nhưng vẻ mặt vui hơn lúc bước vào.",
        "Một tuần sau, ông chủ tò mò hỏi chiếc ghế đã sửa xong chưa. Ông Tư lắc đầu: “Gần xong rồi. Nhưng tôi chưa vội. Ở nhà một mình, có việc để làm cũng đỡ thấy ngày dài.”",
        "Ông chủ im lặng một lát. Từ ngày mở cửa hàng, ông vẫn thường than phiền khách hỏi nhiều, mua ít, làm mất thời gian. Ông chưa từng nghĩ một cuộc ghé mua vài nghìn đồng lại có thể là điều ai đó mong chờ trong ngày.",
        "Từ hôm ấy, mỗi lần thấy ông Tư đến, ông chủ không còn hỏi sao bác không mua một lần cho tiện. Ông thường hỏi: “Cái ghế hôm nay tiến triển tới đâu rồi?”",
        "Rồi có hôm ông Tư không ghé. Một ngày, hai ngày, rồi gần cả tuần. Ông chủ thấy thiếu thiếu, bèn hỏi người trong hẻm. Hóa ra ông Tư về quê thăm con gái. Đến chiều thứ bảy, ông lại xuất hiện, mang theo một túi bánh quê.",
        "“Ghế sửa xong rồi bác?” ông chủ hỏi.",
        "“Xong rồi. Để ở phòng khách. Ngồi hơi cứng, nhưng được cái tự tay mình sửa.” Ông Tư đặt túi bánh lên quầy, bảo gửi ông chủ ăn lấy thảo. Ông chủ từ chối mấy lần rồi cũng nhận.",
        "Chiếc đinh hôm ấy có lẽ chẳng đáng giá bao nhiêu. Nhưng nhờ nó, hai người xa lạ có thêm một câu chuyện để chờ đợi mỗi ngày. Ông chủ cũng hiểu rằng đôi khi, điều người ta tìm đến một cửa hàng không chỉ nằm trên kệ hàng."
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
        "Ở đầu con phố có một quán cơm nhỏ. Chủ quán là cô Hạnh, người phụ nữ ngoài năm mươi, nhanh nhẹn và tính tiền rất kỹ. Khách đưa thừa một nghìn, cô trả lại. Khách thiếu một nghìn, cô cũng nhắc.",
        "Có người đùa: “Cô tính kỹ thế này chắc chẳng bao giờ giàu được.” Cô chỉ cười: “Giàu hay không chưa biết, chứ tiền của ai thì phải trả người đó.”",
        "Một buổi trưa, một cậu thanh niên ghé quán ăn cơm. Ăn xong, cậu đưa tờ năm trăm nghìn. Cô Hạnh quay vào lấy tiền thối, rồi đặt lên bàn một xấp tiền lẻ.",
        "Cậu đếm qua, cất vào ví rồi đi. Nhưng vừa ra đến cửa, cô Hạnh gọi giật lại: “Chú em ơi, hình như cô thối dư rồi!”",
        "Cậu quay lại kiểm tra. Quả thật, cô đã đưa dư một tờ một trăm nghìn. Cậu đưa lại, cười: “May cô phát hiện. Không thì cháu cũng chẳng biết.”",
        "Cô Hạnh nhận tiền, nói vui: “Chứ tối về kiểm sổ mà thiếu, chắc cô mất ngủ.” Cả hai cùng cười. Cậu thanh niên ra về, chẳng nghĩ thêm gì.",
        "Vài ngày sau, cậu lại ghé quán. Lần này ăn xong, cậu đứng dậy đi thẳng ra cửa. Cô Hạnh gọi với theo: “Ơ, chưa trả tiền!” Cậu giật mình quay lại, lúng túng: “Chết, cháu quên mất.”",
        "Cậu trả tiền rồi đùa: “Cô nhớ dai thật. Hôm trước cháu trả lại tiền thừa mà hôm nay cô vẫn không cho cháu nợ.”",
        "Cô Hạnh vừa cất tiền vừa đáp: “Cô nhớ chuyện tiền nong thôi, chứ mặt khách thì nhiều khi còn chẳng nhớ.”",
        "Thế nhưng từ những lần sau, cô lại nhớ cậu khá rõ. Cậu thường gọi cơm sườn, không lấy hành, thích thêm chút nước mắm. Có hôm cậu đến muộn, nồi canh gần hết, cô vẫn múc cho cậu một chén rồi dặn: “Hôm nay trời nóng, ăn xong nhớ uống thêm nước.”",
        "Một lần, cậu hỏi cô bán quán bao nhiêu năm rồi. Cô bảo gần hai mươi năm. Cậu hỏi tiếp: “Chắc cô quen nhiều khách lắm?”",
        "Cô Hạnh nghĩ một lúc rồi nói: “Khách thì đông, nhưng người quay lại mới đáng nhớ.”",
        "Cậu thanh niên im lặng. Cậu nhận ra mình đã ăn ở đây nhiều lần, nhưng chưa từng nghĩ tại sao mỗi khi bước vào, cô chủ quán lại luôn có một câu hỏi nhỏ dành cho mình.",
        "Ít lâu sau, cậu chuyển chỗ làm sang quận khác. Cậu không còn ghé quán thường xuyên. Một hôm có việc đi ngang, cậu tạt vào ăn như trước. Cô Hạnh nhận ra ngay: “Lâu quá mới thấy. Vẫn cơm sườn, không hành phải không?”",
        "Cậu ngạc nhiên: “Cô vẫn nhớ ạ?”",
        "Cô đặt đĩa cơm xuống, cười: “Món ăn thì cô nhớ. Còn người, nếu gặp đủ lâu, tự nhiên cũng thành quen.”",
        "Cậu ăn chậm hơn mọi ngày. Trước khi đi, cậu trả tiền, cô Hạnh đếm lại rồi đưa đúng tiền thừa. Lần này cậu không đùa nữa, chỉ nói: “Cảm ơn cô.”",
        "Cô khoát tay: “Có gì đâu. Tiền của cháu thì cô trả thôi.”",
        "Cậu bước ra phố, chợt hiểu vì sao có những quán ăn chẳng cần biển hiệu thật lớn mà khách vẫn muốn quay lại. Người ta có thể quên giá một bữa cơm, nhưng thường nhớ rất lâu cảm giác được đối xử tử tế."
      ],
      "proverb": {
        "text": "Sự tử tế không nằm ở những điều lớn lao; đôi khi, nó bắt đầu từ việc nhỏ nhất và được giữ vững mỗi ngày.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Hãy làm một việc tử tế nhỏ mà không cần ai nhắc nhở hay ghi nhận. Đôi khi, chính những điều bình thường ấy tạo nên sự tin cậy lâu dài."
    }
  ]
};
