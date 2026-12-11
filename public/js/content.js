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
      "title": "Hẹn ngày mai",
      "paras": [
              "Bố tôi có một nghề phụ mà cả nhà đều biết: hẹn ngày mai. Vòi nước rỉ, mai sửa. Bóng đèn chập chờn, mai thay. Cánh cửa tủ kêu cót két, để cuối tuần. Chỉ có khách gọi sửa quạt là bố đi ngay, nhanh đến mức mẹ từng bảo nếu cái vòi nước biết gọi điện đặt lịch, chắc nó đã được ưu tiên hơn cả người nhà.",
              "Bố làm nghề sửa đồ điện, không phải người lười. Có hôm vừa ăn xong, khách gọi chiếc nồi cơm không nóng, bố đã xách hộp đồ nghề đi. Nhưng mẹ nhờ thay bóng đèn ngoài hiên, bố ngước nhìn nó một lúc rồi phán: “Vẫn còn sáng, thay làm gì.”",
              "Hồi học cấp hai, tôi từng là nạn nhân của cái ngày mai ấy. Trước hôm thi, chiếc xe đạp của tôi tuột xích. Bố hứa tối sẽ sửa, nhưng một khách mang chiếc quạt đến đúng lúc. Bố đi, tôi tự loay hoay với cái xích đen sì, cuối cùng phải dắt xe sang nhà bạn. Sáng hôm sau, bố chỉnh lại phanh, tra dầu rồi hỏi xe chạy êm chưa. Tôi đáp: “Êm rồi. Chỉ có lòng tin của con là hơi kêu.” Bố cười, bảo cái đó chắc phải thay phụ tùng chính hãng.",
              "Tôi lớn lên, rời quê đi làm. Mỗi lần về nhà, tôi vẫn kể chuyện ấy như một bằng chứng cho thấy mình hiểu bố đến chân tơ kẽ tóc. Chẳng ngờ cái nghề phụ của ông lại dễ học đến thế.",
              "Mẹ gọi hỏi bao giờ về ăn cơm, tôi nói đợi xong dự án. Bố nhắn cái kính cũ nhìn không rõ, muốn tôi đưa đi kiểm tra. Tôi bảo sẽ thu xếp.",
              "Chiều thứ sáu, mẹ gọi. Phía sau giọng bà là tiếng chổi quét sân sàn sạt.",
              "“Mai con về mấy giờ? Bố con hỏi từ sáng.”",
              "Tôi nhìn màn hình điện thoại. Một tin nhắn công việc vừa hiện lên, báo sáng thứ bảy có cuộc họp đột xuất. Tôi đứng nép dưới mái hiên, nhìn dòng xe nối nhau ngoài đường.",
              "“Chắc con không về được mẹ ạ. Để tuần sau nhé. Con đưa bố đi khám.”",
              "Mẹ im một lúc.",
              "“Ừ. Mẹ biết rồi.”",
              "Tôi nghe tiếng bà đặt điện thoại xuống, rồi tiếng chổi lại sàn sạt. Cuộc gọi kết thúc. Tôi quay vào công ty, tự nhủ tuần sau nhất định phải thu xếp.",
              "Tối hôm ấy, mẹ gửi một tấm ảnh. Bố ngồi trước cửa tiệm, trên tay cầm một linh kiện nhỏ, mắt nheo lại. Bên cạnh là hộp đồ nghề mở nắp. Mẹ nhắn: “Bố con bảo chắc tại chữ người ta in nhỏ.”",
              "Tôi gọi về. Bố vẫn tỉnh bơ, bảo kính cũ dùng thêm được, chưa cần làm phiền con. Tôi nói thứ bảy tuần sau sẽ về. Mẹ không nói gì nhiều, chỉ gửi lại một biểu tượng ngón tay cái.",
              "Thứ bảy tuần sau đó, tôi lại không về. Cuộc họp kéo dài, rồi một việc gấp khác xuất hiện. Đến tối, tôi nhắn xin lỗi và hứa tuần sau. Mẹ trả lời bằng một chữ “Ừ”, không có biểu tượng nào nữa.",
              "Tuần kế tiếp, tôi về mà không báo trước.",
              "Bố đang sửa chiếc radio cũ cho bà Năm ở cuối xóm. Tiệm nhỏ nằm sát con đường đất, cửa cuốn kéo lên quá nửa. Mùi nhựa nóng và dầu máy lẫn trong mùi trà nguội trên chiếc bàn gỗ. Bà Năm ngồi chờ trên chiếc ghế thấp, thỉnh thoảng lại nghiêng đầu nghe thử tiếng radio.",
              "Bố tháo nắp máy, đặt mấy con ốc thành một hàng ngay ngắn. Ông cầm một linh kiện lên, đưa sát mắt. Một lúc sau, ông đặt nó xuống, lấy chiếc kính cũ trong túi áo ra lau. Ông đeo vào, nhìn thêm lần nữa rồi tháo xuống.",
              "Tôi bước lại gần.",
              "“Bố cần con xem gì không?”",
              "Bố hơi khựng tay. Ông xoay linh kiện, đưa cho tôi nhưng vẫn giữ một đầu bằng hai ngón tay.",
              "“Con đọc hộ bố mấy chữ này. Chắc… chữ in nhỏ quá.”",
              "Tôi đọc mã số trên thân linh kiện. Bố gật đầu, lấy cuốn sổ cũ ghi lại, rồi lục trong ngăn kéo tìm món thay thế. Ông không nhìn tôi, chỉ hỏi:",
              "“Dạo này công việc ổn không con?”",
              "“Cũng bình thường bố ạ.”",
              "“Ừ. Thế là tốt.”",
              "Bà Năm ghé lấy radio khi trời vừa ngả chiều. Bố dặn bà sáng mai thử lại, nếu còn rè thì mang qua. Bà cười bảo:",
              "“Ông sửa kỹ thế này, chắc cái radio còn sống lâu hơn tôi.”",
              "Bố cười theo:",
              "“Bà cứ yên tâm. Tôi còn cái đồng hồ ở nhà chưa sửa xong.”",
              "Bà Năm đi rồi, bố thu dọn đồ nghề. Chiếc kính cũ nằm cạnh hộp dụng cụ, một bên gọng quấn băng keo. Ông cầm lên, lấy vạt áo lau qua rồi lại đeo. Tôi nhìn thấy một vệt xước dài trên tròng kính.",
              "“Bố chưa thay kính à?”",
              "“Đang tính. Mấy hôm nay khách đông quá.”",
              "Bố cúi xuống xếp đồ. Một chiếc tua vít rơi khỏi hộp, ông cúi nhặt, đưa lên nhìn một lúc mới đặt đúng chỗ.",
              "Trên kệ phía sau có chiếc đồng hồ báo thức cũ đã ngừng chạy. Mẹ nhắc sửa nó suốt mấy năm, bố lần nào cũng bảo để mai.",
              "Tôi cầm lên hỏi:",
              "“Sao bố giữ mãi cái đồng hồ hỏng này?”",
              "Bố xoay nó trong tay. Mặt kính đã mờ, kim đồng hồ đứng yên ở một giờ nào đó.",
              "“Hồi trước mẹ con dùng nó gọi con dậy đi học. Chuông kêu inh ỏi, con thì trùm chăn giả chết.” Bố cười khẽ. “Bây giờ bỏ đi cũng được. Nhưng cứ thấy nó, bố lại nhớ cái nhà này hồi trước.”",
              "Ngoài sân, mẹ đang nhặt mấy chiếc áo vừa khô trên dây. Bà nghe thấy, nói vọng vào:",
              "“Ông nhớ thì nhớ, chứ đừng lấy cớ đó để khỏi dọn cái kệ.”",
              "Bố đặt đồng hồ về chỗ cũ, không đáp.",
              "Tôi nhìn chiếc kính nằm trên bàn, rồi nhìn chiếc đồng hồ đã ngừng chạy.",
              "Tối hôm ấy, tôi ngồi ở bàn ăn, mở điện thoại xem lịch tuần tới. Những ô vuông nối nhau kín đặc. Tôi chợt nhớ lần gần nhất mẹ gọi, tôi đã trả lời bà trong lúc mắt vẫn dán vào màn hình. Nhớ cả tin nhắn chỉ có một chữ “Ừ”. Tôi đặt điện thoại xuống, nghe tiếng bố ho khẽ ngoài hiên. Ông đang loay hoay tìm chiếc kính để đọc tờ báo.",
              "Tôi mở lịch lần nữa.",
              "“Thứ bảy tuần sau bố có rảnh không?”",
              "Bố nhìn tôi. Bàn tay đang cầm chiếc kính khựng lại một chút. Ông đặt kính xuống bàn, nhìn tôi thêm một lúc rồi mới hỏi:",
              "“Con lại định hẹn bố à?”",
              "“Dạ. Đưa bố đi khám mắt.”",
              "Bố cười:",
              "“Nhà này đủ người làm nghề đó rồi.”",
              "Tôi chọn giờ khám, đặt lịch, đọc địa chỉ cho bố nghe. Sau đó tôi ghi giờ hẹn lên một tờ giấy, dán cạnh chiếc đồng hồ cũ trên kệ. Bố đứng nhìn một lúc, đưa tay miết lại góc giấy vừa dán.",
              "“Có giấy trắng mực đen thế này thì ngày mai hết đường chối.”",
              "Sáng thứ bảy, bố đã đứng chờ ngoài cửa từ sớm. Ông mặc chiếc sơ mi xanh mẹ mới là, cài đủ nút, chiếc kính cũ nằm trong túi áo. Thấy tôi đến, bố hỏi:",
              "“Mấy giờ rồi con?”",
              "“Còn sớm bố ạ.”",
              "Bố gật đầu:",
              "“Ừ, bố xuống hơi sớm.”",
              "Mẹ từ trong bếp đi ra, tay còn dính chút bột. Bà nhìn bố, nhìn tôi, rồi quay vào lấy chiếc khăn lau tay. Đến gần cửa, bà đưa tay vuốt lại cổ áo bố, chỗ nếp gấp bị lệch.",
              "“Đi thì đi sớm. Khám xong còn ghé chợ, tôi dặn mua ít cá.”",
              "Bố gật đầu. Mẹ quay vào nhà, nhưng trước khi khuất sau cánh cửa, bà còn nhắc với theo:",
              "“Nhớ mang theo thẻ bảo hiểm.”",
              "Bố vỗ nhẹ túi áo, nơi chiếc kính đang nằm, rồi quay đi trước.",
              "Trên đường về, bố kể chiếc radio của bà Năm đã hết rè. Còn chiếc đồng hồ báo thức, ông vẫn chưa quyết định có sửa hay không.",
              "Tôi hỏi:",
              "“Thế để mai nhé?”",
              "Bố nhìn ra cửa xe, một lúc sau mới đáp:",
              "“Ừ. Nhưng mai nào thì con ghi vào lịch hộ bố.”",
              "Tôi không biết bố có bỏ được thói quen hẹn ngày mai hay không. Có thể vòi nước lại rỉ, bóng đèn lại cháy, và trong nhà vẫn có vài việc nằm chờ. Chiếc đồng hồ cũ có lẽ còn nằm trên kệ thêm nhiều năm nữa.",
              "Còn tôi, từ hôm ấy, mỗi lần định nói với mẹ rằng con sẽ về khi nào rảnh, tôi thường mở lịch trước. Lịch làm việc vẫn kín như cũ, chỉ có một vài ô được dành cho những người trước đây tôi cứ nghĩ lúc nào cũng có thể gặp."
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
