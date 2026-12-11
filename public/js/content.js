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
                  "Trong nhà tôi, “ngày mai” là một ngày rất bận rộn. Nó phải sửa vòi nước trong bếp, thay bóng đèn ngoài hiên, đóng lại cánh cửa tủ bị xệ và đưa mẹ tôi đi khám răng. Những việc ấy được bố phân công cho ngày mai từ năm này sang năm khác, đến mức tôi từng nghi ngờ ngày mai nhà mình có dài hơn hai mươi bốn tiếng hay không.",
                  "Bố tôi không phải người lười. Ông làm nghề sửa đồ điện gia dụng, sáng mở cửa tiệm, tối có khi vẫn chạy sang nhà khách sửa cái quạt hay chiếc nồi cơm. Khách vừa gọi, bố đã xách hộp đồ nghề đi ngay. Còn mẹ nhắc cái vòi nước rỉ, bố thường cúi xuống nghe thử rồi kết luận rất chuyên môn: “Nó mới rỉ thôi, chưa đến mức phải cấp cứu.”",
                  "Mẹ bảo bố sửa vòi nước, bố nói phải mua đúng cái ron. Mẹ hỏi bao giờ mua, bố đáp: “Mai.” Mẹ nhờ thay bóng đèn, bố bảo để cuối tuần làm một thể. Đến cuối tuần, bố lại có khách. Mẹ thở dài, còn tôi thì được dịp chọc: “Bố mà mở dịch vụ sửa ngày mai chắc đông khách lắm.” Bố cười tỉnh bơ: “Nghề đó không có đối thủ.”",
                  "Hồi nhỏ, tôi từng là nạn nhân của cái ngày mai ấy. Trước hôm thi, chiếc xe đạp của tôi bị tuột xích. Bố bảo ăn cơm xong sẽ xem. Nhưng một khách mang chiếc quạt bàn đến, rồi một người khác gọi nhờ sửa máy bơm. Đến lúc bố về, tôi đã tự loay hoay bên chiếc xe, tay dính đầy dầu. Bố ngồi xuống chỉnh lại xích, kiểm tra phanh rồi dặn sáng mai đi chậm một chút. Tôi giận, nghĩ bụng nếu bố làm đúng lời hứa thì mình đâu phải biến thành thợ sửa xe bất đắc dĩ.",
                  "Lớn lên, tôi rời quê lên thành phố làm việc. Tôi vẫn thường kể với bạn bè rằng bố có một tật xấu rất dễ nhận ra: việc của thiên hạ thì ông làm ngay, việc nhà thì để mai. Tôi kể câu ấy bằng vẻ tự hào của người đã nhìn thấu một vấn đề, dù lúc đó tôi chưa nhận ra mình cũng đang tập làm giống hệt ông.",
                  "Mẹ thỉnh thoảng gọi hỏi bao giờ tôi về. Tôi thường trả lời bằng những câu nghe rất có kế hoạch: cuối tháng, khi xong dự án, sau đợt bận này. Có lần mẹ nhắn bố đọc chữ trên điện thoại ngày càng khó, muốn tôi thu xếp đưa ông đi khám mắt. Tôi gọi về, hứa cuối tuần sẽ về. Rồi công việc kéo dài, cuộc họp nối cuộc họp, cuối tuần ấy trôi qua lúc nào không hay.",
                  "Bố không trách. Ông chỉ nhắn một câu: “Bố tự đi được, con cứ làm việc.” Tôi đọc tin nhắn trong lúc đang chờ thang máy, nghĩ bụng tuần sau nhất định phải về. Nhưng tuần sau, tôi lại có một lý do nghe cũng rất chính đáng.",
                  "Đến khi mẹ gửi ảnh bố đeo cặp kính mới ngồi trước cửa tiệm, tôi mới gọi về. Bố vui vẻ khoe nhìn rõ hơn hẳn, còn đọc được cả những dòng chữ nhỏ trên hộp linh kiện. Tôi hỏi sao bố không chờ tôi. Bố đáp: “Chờ con thì cái kính này chắc phải đợi thêm một mùa báo cáo nữa.” Ông nói nhẹ tênh, còn tôi chẳng biết nên cười hay nên xin lỗi.",
                  "Cuối tuần kế tiếp, tôi về nhà. Cái vòi nước trong bếp đã hết rỉ, bóng đèn ngoài hiên cũng sáng trưng. Tôi hỏi ai sửa, mẹ bảo bố làm từ hôm trước. Tôi quay sang nhìn ông, định trêu rằng cuối cùng ngày mai cũng đã đến. Bố chỉ cười: “Tại nó rỉ đến mức không thể giả vờ không nghe thấy nữa.”",
                  "Trong bữa cơm, bố kể chuyện một khách đem chiếc nồi cơm điện cũ đến sửa. Mua cái mới có khi còn rẻ hơn, nhưng đó là món quà cưới của con gái người ta. Bố nói cái nồi ấy đáng sửa, vì mỗi lần nhìn thấy nó, người ta lại nhớ một chuyện. Mẹ nghe vậy liền chỉ chiếc đồng hồ báo thức cũ trên kệ, bảo bố cũng giữ khư khư cái đồng hồ hỏng của bà, bao năm rồi chẳng chịu bỏ.",
                  "Bố cầm chiếc đồng hồ lên, vặn thử núm chỉnh giờ. Ông bảo vẫn định thay bộ máy, nhưng cứ lần lữa. Mẹ cười: “Ông mà sửa xong, chắc tôi lại phải dậy sớm đi chợ như hồi trước.” Bố đặt đồng hồ xuống, nói: “Thì bà cứ ngủ. Tôi giữ lại để nhớ hồi đó bà dậy sớm hơn cả gà.” Mẹ lườm ông, nhưng khóe miệng cũng cười. Câu chuyện nhỏ ấy làm tôi nhận ra bố không chỉ trì hoãn vì bận. Có những thứ ông giữ lại, có những việc ông chần chừ, bởi ông không muốn một phần quen thuộc của cuộc sống biến mất quá nhanh.",
                  "Tôi từng nghĩ mình hiểu bố chỉ qua những lần ông không làm điều đã hứa. Nhưng có lẽ tôi đã nhìn ông quá đơn giản. Bố có thể vụng về trong cách sắp xếp thời gian, có thể khiến mẹ phải nhắc đi nhắc lại, nhưng ông cũng là người nhớ rất rõ chiếc nồi nào là quà cưới, cái quạt nào của bà cụ sống một mình cuối hẻm. Ông dành thời gian cho những món đồ vì hiểu chúng có câu chuyện phía sau. Chỉ có điều, đôi khi ông quên rằng người thân trong nhà cũng cần được dành thời gian như thế.",
                  "Chiều hôm ấy, trước khi lên xe trở lại thành phố, tôi mở lịch điện thoại, đặt ngày đưa bố đi tái khám. Tôi gọi cho mẹ, đọc lại ngày giờ để bà cùng nhớ. Bố đứng cạnh nghe, hỏi: “Lần này có chắc không, hay lại để ngày mai?” Tôi đáp: “Con đã ghi vào lịch rồi. Ngày mai không được quyền nhận việc này nữa.” Bố bật cười, bảo thế thì ngày mai nhà mình được nghỉ một hôm.",
                  "Trên đường đi, tôi nghĩ đến câu cửa miệng của bố. Hồi nhỏ, tôi tưởng “để mai” chỉ là cách ông né một việc khó chịu. Bây giờ tôi hiểu đôi khi đó còn là cách người ta tự trấn an rằng mình vẫn còn nhiều thời gian. Tôi không biết từ nay bố có hết hẹn ngày mai hay không. Có lẽ cái vòi nước rồi sẽ lại rỉ, bóng đèn rồi sẽ lại cháy. Nhưng tôi muốn những cuộc gọi về nhà, những lần ngồi ăn cơm cùng bố mẹ, đừng cứ phải xếp hàng chờ đến một ngày thuận tiện nào đó."
            ],
            "proverb": {
                  "text": "Có những việc có thể để ngày mai, nhưng đừng mặc định những người thân yêu sẽ luôn ở đó để chờ ta.",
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
