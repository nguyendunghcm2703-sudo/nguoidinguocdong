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
        "Bố tôi có một tài năng mà cả nhà đều công nhận: biến mọi việc hôm nay thành việc ngày mai. Vòi nước rỉ? Mai sửa. Bóng đèn chập chờn? Mai thay. Cánh cửa tủ kêu cót két? Để cuối tuần. Chỉ có khách gọi sửa quạt là bố đi ngay, nhanh đến mức mẹ từng bảo nếu cái vòi nước biết gọi điện đặt lịch, chắc nó đã được ưu tiên hơn cả người nhà.",
        "Bố làm nghề sửa đồ điện. Ông không lười, thậm chí là người chịu khó nhất xóm. Có hôm vừa ăn xong, khách gọi chiếc nồi cơm không nóng, bố đã xách hộp đồ nghề đi. Nhưng mẹ nhờ thay bóng đèn ngoài hiên, bố lại ngước nhìn nó một lúc rồi phán: “Vẫn còn sáng. Chưa đến mức phải tổ chức tang lễ.”",
        "Tôi thường đứng về phía mẹ. Hồi học cấp hai, có lần chiếc xe đạp tuột xích ngay trước ngày thi. Bố hứa tối sẽ sửa, nhưng một khách mang chiếc quạt đến đúng lúc ấy. Bố đi, tôi tự loay hoay với cái xích đen sì, cuối cùng phải dắt xe sang nhà bạn. Sáng hôm sau bố chỉnh lại phanh, tra dầu cẩn thận rồi hỏi xe chạy êm chưa. Tôi đáp: “Êm rồi. Chỉ có lòng tin của con là hơi kêu.” Bố cười, bảo cái đó chắc phải thay phụ tùng chính hãng.",
        "Tôi lớn lên, rời quê đi làm. Mỗi lần về nhà, tôi vẫn có chuyện để chọc bố. Ông vẫn vậy: sửa đồ cho cả xóm, còn trong nhà thì mọi thứ có một tương lai rất rộng mở mang tên ngày mai. Tôi từng nghĩ mình đã hiểu tính bố đến chân tơ kẽ tóc.",
        "Rồi đến lượt tôi học được cách hẹn ngày mai. Mẹ gọi hỏi bao giờ về ăn cơm, tôi nói đợi xong dự án. Bố nhắn cái kính cũ nhìn không rõ, muốn tôi đưa đi kiểm tra, tôi hứa cuối tuần. Cuối tuần ấy tôi bận. Tuần sau tôi lại bận. Tôi luôn có lý do hợp lý, nghe còn chuyên nghiệp hơn cả bố ngày trước.",
        "Một tối, mẹ gửi cho tôi tấm ảnh bố đang ngồi trước cửa tiệm, nheo mắt đọc số trên một chiếc linh kiện. Mẹ chỉ viết: “Bố con bảo chắc tại chữ người ta in nhỏ.” Tôi gọi về ngay. Bố vẫn giọng tỉnh bơ, nói kính cũ dùng thêm được, chưa cần làm phiền con. Tôi hứa cuối tuần sẽ về đưa bố đi khám mắt. Lần này, mẹ không nhắc lại lời hứa, chỉ đáp: “Ừ, nếu thu xếp được thì về.”",
        "Tôi nghe câu ấy mà thấy hơi chột dạ. Nhưng rồi cuộc họp kéo dài, một việc gấp xuất hiện, và cuối tuần lại trôi qua. Tôi tự an ủi rằng bố đã tự đi thay kính được thì chắc cũng chẳng có gì nghiêm trọng. Cách tự an ủi ấy rất tiện: nó giúp người ta ngủ ngon mà không cần làm gì cả.",
        "Vài hôm sau, tôi bất ngờ về nhà. Bố đang lúi húi trong tiệm, trước mặt là chiếc radio cũ của một bà khách trong xóm. Bà muốn sửa vì mỗi sáng vẫn nghe chương trình quen thuộc lúc pha trà. Bố tháo từng con ốc nhỏ, chăm chú đến mức phải đưa sát mắt mới nhìn rõ. Tôi hỏi sao bố không để người khác làm. Bố nói: “Bà ấy quen nghe cái radio này rồi. Đổi cái mới thì dễ, nhưng đâu phải cái gì cũ cũng cần thay.”",
        "Tôi nhìn đôi kính cũ đặt cạnh hộp đồ nghề. Tròng kính xước mờ, một bên gọng đã được quấn băng keo. Tôi hỏi sao bố chưa đi khám. Bố đáp: “Định đi. Nhưng mấy hôm nay khách đông.” Rồi ông ngẩng lên, nhìn tôi qua cặp kính ấy: “Con cũng định về mà, phải không?”",
        "Câu nói không có vẻ trách móc. Bố nói như thể đang hỏi hôm nay trời có mưa không. Chính vì thế tôi không tìm được câu nào để chống chế. Tôi chợt nhận ra bố đã dùng đúng thứ ngôn ngữ mà tôi vẫn dùng với mẹ: một lời hẹn nghe rất thật, nhưng chẳng có ngày giờ nào cả.",
        "Trong lúc chờ bố đóng nốt chiếc radio, tôi để ý chiếc đồng hồ báo thức cũ trên kệ. Nó đã ngừng chạy từ lâu. Mẹ bảo bố giữ mãi, lần nào nhắc sửa ông cũng nói để mai. Tôi cầm lên, định hỏi thêm, nhưng bố đã nói trước: “Cái đó hỏng lâu rồi. Hôm nào rảnh bố thay máy.” Mẹ từ trong nhà vọng ra: “Ông mà sửa được thì chắc nó cũng mừng vì cuối cùng đã đến lượt mình.” Bố cười, còn tôi cũng bật cười theo.",
        "Tối ấy, tôi không nói thêm lời hứa nào. Tôi mở lịch, gọi đến phòng khám đặt một cuộc hẹn cho bố vào sáng thứ bảy. Tôi đọc rõ giờ, địa chỉ, rồi gửi mẹ xem lại. Bố nhìn tôi làm, hỏi: “Lần này ngày mai có thật không?” Tôi đáp: “Không. Lần này là thứ bảy, có giờ cụ thể. Ngày mai được nghỉ phép.”",
        "Sáng thứ bảy, bố vẫn dậy sớm hơn cả nhà. Ông mặc chiếc áo sơ mi là phẳng, đeo cặp kính cũ và đứng chờ ngoài cửa. Tôi hỏi sao bố không đợi tôi gọi. Bố bảo: “Kinh nghiệm trong nhà này là hẹn thì phải trừ hao.” Tôi bật cười. Hóa ra bố cũng biết đùa về cái tật của mình, chỉ là trước đây chẳng ai nghĩ nó sẽ có ngày áp dụng ngược lại cho con trai.",
        "Trên đường đưa bố đi, chúng tôi ghé mua cà phê cho mẹ. Bố cầm hai ly, nhắc tôi chạy chậm. Ông nói chiếc radio của bà khách đã sửa xong, còn cái đồng hồ báo thức thì chắc để hôm khác. Tôi hỏi hôm khác là hôm nào. Bố nhìn tôi, cười: “Để con chọn. Bố đang tập bỏ nghề hẹn ngày mai.”",
        "Tôi không biết bố có bỏ được thói quen ấy không. Có thể vài hôm nữa vòi nước lại rỉ, bóng đèn lại chập chờn, và câu “để mai” vẫn sẽ vang lên trong nhà. Nhưng từ hôm đó, tôi hiểu mình không có quyền trách bố nếu chính mình cũng cứ để những cuộc gọi, bữa cơm và những lần về thăm nhà nằm mãi trong danh sách việc cần làm. Có những việc sửa chậm một chút cũng chẳng sao. Chỉ mong đừng để người mình thương phải chờ lâu đến mức họ thôi không nhắc nữa."
      ],
      "proverb": {
        "text": "Có những việc có thể để ngày mai, nhưng đừng để người thân phải chờ mãi một ngày ta chưa chắc đã dành ra.",
        "by": "Từng Khoảnh Khắc"
      },
      "task": "Chọn một cuộc gọi, lời hỏi thăm hoặc cuộc hẹn với người thân mà bạn vẫn để dành cho lúc rảnh. Nếu có thể, hãy chủ động thực hiện trong hôm nay."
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
