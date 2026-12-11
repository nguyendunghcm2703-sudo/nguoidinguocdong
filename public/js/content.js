/* Nội dung sách "Từng Khoảnh Khắc": các truyện, hiện theo đúng thứ tự trong mảng stories.
   Thêm truyện: thêm một đối tượng vào mảng stories (id, title, paras, proverb, task).
   kind: 'real' = chuyện có thật kể lại từ báo (cần source), 'idea' = truyện sáng tác lấy ý từ một bài báo.
   Truyện không có kind là truyện sáng tác.
   Các điều chiêm nghiệm nằm ở file riêng: js/chiem-nghiem.js */
window.BOOK = {
  /* Tăng phiên bản khi cần loại bỏ dữ liệu truyện cũ đã lưu trên máy chủ hoặc thiết bị. */
  "storyVersion": 4,
  "stories": [
{
      "id": "s01",
      "title": "Người đàn ông luôn hẹn ngày mai",
      "paras": [
        "Bố tôi có một nghề phụ mà cả nhà đều biết: hẹn ngày mai. Vòi nước rỉ, mai sửa. Bóng đèn chập chờn, mai thay. Cánh cửa tủ kêu cót két, để cuối tuần. Chỉ có khách gọi sửa quạt là bố đi ngay, nhanh đến mức mẹ từng bảo nếu cái vòi nước biết gọi điện đặt lịch, chắc nó đã được ưu tiên hơn cả người nhà.",
        "Bố làm nghề sửa đồ điện, không phải người lười. Có hôm vừa ăn xong, khách gọi chiếc nồi cơm không nóng, bố đã xách hộp đồ nghề đi. Nhưng mẹ nhờ thay bóng đèn ngoài hiên, bố ngước nhìn nó một lúc rồi phán: “Vẫn còn sáng. Chưa đến mức phải tổ chức tang lễ.”",
        "Hồi học cấp hai, tôi từng là nạn nhân của cái ngày mai ấy. Trước hôm thi, chiếc xe đạp của tôi tuột xích. Bố hứa tối sẽ sửa, nhưng một khách mang chiếc quạt đến đúng lúc. Bố đi, tôi tự loay hoay với cái xích đen sì, cuối cùng phải dắt xe sang nhà bạn. Sáng hôm sau, bố chỉnh lại phanh, tra dầu rồi hỏi xe chạy êm chưa. Tôi đáp: “Êm rồi. Chỉ có lòng tin của con là hơi kêu.” Bố cười, bảo cái đó chắc phải thay phụ tùng chính hãng.",
        "Tôi lớn lên, rời quê đi làm. Mỗi lần về nhà, tôi vẫn kể chuyện ấy như một bằng chứng cho thấy mình hiểu bố đến chân tơ kẽ tóc. Tôi không nhận ra mình cũng đang học rất nhanh cái nghề phụ của ông.",
        "Mẹ gọi hỏi bao giờ về ăn cơm, tôi nói đợi xong dự án. Bố nhắn cái kính cũ nhìn không rõ, muốn tôi đưa đi kiểm tra, tôi hứa cuối tuần. Cuối tuần ấy tôi bận. Tuần sau tôi lại bận. Lý do nào cũng hợp lý, nghe còn chuyên nghiệp hơn cả bố ngày trước.",
        "Một tối, mẹ gửi tấm ảnh bố ngồi trước cửa tiệm, nheo mắt nhìn một món linh kiện nhỏ. Mẹ viết: “Bố con bảo chắc tại chữ người ta in nhỏ.” Tôi gọi về. Bố vẫn tỉnh bơ, nói kính cũ dùng thêm được, chưa cần làm phiền con. Tôi hứa thứ bảy sẽ về đưa bố đi khám. Mẹ chỉ đáp: “Ừ, nếu thu xếp được thì về.”",
        "Thứ bảy ấy, tôi không về. Một cuộc họp phát sinh, rồi thêm một việc gấp. Đến tối, tôi nhắn xin lỗi và hứa tuần sau. Mẹ không trách, chỉ gửi biểu tượng ngón tay cái. Không hiểu sao cái biểu tượng bé xíu ấy làm tôi thấy mình vừa bị trừ điểm mà không có cơ hội phúc khảo.",
        "Tuần sau, tôi về mà không báo trước. Bố đang sửa chiếc radio cũ cho bà Năm ở cuối xóm. Bà bảo chiếc radio cứ rè rè, nhưng bỏ thì tiếc vì sáng nào bà cũng nghe nó lúc pha trà. Bố tháo nắp, đặt mấy con ốc thành hàng ngay ngắn. Ông cầm một linh kiện lên, nheo mắt nhìn mã số, rồi quay sang hỏi tôi đọc giúp.",
        "Tôi đọc xong, bố lấy đúng món cần thay. Một lát sau, bà Năm ghé lấy radio. Bố dặn bà sáng mai thử lại, nếu còn rè thì mang qua. Bà cười bảo: “Ông sửa kỹ thế này, chắc cái radio còn sống lâu hơn tôi.” Bố đáp: “Bà cứ yên tâm, tôi còn chưa sửa xong cái đồng hồ nhà tôi, chưa đến lượt bà đâu.” Cả ba cùng cười.",
        "Khi bà đi rồi, tôi hỏi sao bố không dùng kính mới. Bố nói: “Đang tính đi.” Tôi nhìn chiếc kính cũ nằm cạnh hộp đồ nghề, một bên gọng quấn băng keo. Bố cầm lên, lau qua vạt áo rồi đeo lại. Ông bảo mấy hôm nay khách đông, để qua đợt này. Tôi định nhắc bố rằng mình đã hứa đưa ông đi, nhưng câu ấy mắc lại. Tôi cũng vừa mới thất hẹn với ông.",
        "Trên kệ có chiếc đồng hồ báo thức cũ đã ngừng chạy. Mẹ nhắc sửa nó suốt mấy năm, bố lần nào cũng bảo để mai. Tôi hỏi sao bố giữ mãi một cái đồng hồ hỏng. Bố xoay nó trong tay: “Hồi trước mẹ con dùng nó gọi con dậy đi học. Cái chuông kêu inh ỏi, con thì trùm chăn giả chết. Bây giờ bỏ đi cũng được, nhưng cứ thấy nó là bố nhớ cái nhà này từng ồn ào thế nào.”",
        "Tôi nhìn chiếc đồng hồ. Hóa ra có những món đồ bố không sửa không phải vì quên, mà vì ông chưa muốn khép lại một điều gì đó. Nhưng chiếc kính của bố thì khác. Nó không phải kỷ niệm; nó đang khiến ông nhìn mọi thứ khó khăn hơn mỗi ngày. Tôi hỏi: “Mai bố có rảnh không?” Bố cười: “Con đang định hẹn bố à? Cẩn thận, nhà này đủ người làm nghề đó rồi.”",
        "Tôi lấy điện thoại, mở lịch và đặt cuộc hẹn ở phòng khám vào sáng thứ bảy kế tiếp. Tôi đọc giờ, địa chỉ cho bố nghe rồi ghi lên tờ giấy, dán ngay cạnh chiếc đồng hồ cũ. Bố nhìn tờ giấy, gật gù: “Có giấy trắng mực đen thế này thì ngày mai hết đường chối.”",
        "Sáng thứ bảy, bố đã đứng chờ ngoài cửa từ sớm, áo sơ mi cài đủ nút, chiếc kính cũ nằm trong túi áo. Tôi hỏi sao bố không đợi tôi gọi. Bố đáp: “Kinh nghiệm trong nhà này là hẹn thì phải trừ hao.” Tôi bật cười. Đến lúc ấy, tôi mới hiểu bố không cần tôi hứa thật hay. Ông chỉ cần biết lời hứa ấy có một ngày cụ thể để mà chờ.",
        "Trên đường về, bố nói chiếc radio của bà Năm đã hết rè. Còn chiếc đồng hồ báo thức, ông vẫn chưa quyết định có sửa hay không. Tôi hỏi: “Thế để mai nhé?” Bố nhìn tôi, cười: “Ừ. Nhưng mai nào thì con ghi vào lịch hộ bố.”",
        "Tôi không biết bố có bỏ được thói quen hẹn ngày mai hay không. Có thể vòi nước lại rỉ, bóng đèn lại cháy, và trong nhà vẫn có vài việc nằm chờ. Nhưng từ hôm ấy, mỗi lần định nói với mẹ rằng con sẽ về khi nào rảnh, tôi thường mở lịch trước. Lạ là lịch làm việc của tôi vẫn kín như cũ, chỉ có một vài ô được dành cho những người trước đây tôi cứ nghĩ lúc nào cũng có thể gặp."
      ],
      "proverb": {
        "text": "Đừng để những người luôn chờ ta phải quen với việc không còn mong đợi.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chọn một cuộc gọi, lời hỏi thăm hoặc cuộc hẹn với người thân mà bạn vẫn để dành cho lúc rảnh. Nếu có thể, hãy chủ động thực hiện trong hôm nay."
    }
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
