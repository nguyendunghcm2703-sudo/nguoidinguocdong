/* Nội dung sách "Từng Khoảnh Khắc": các truyện, hiện theo đúng thứ tự trong mảng stories.
   Thêm truyện: thêm một đối tượng vào mảng stories (id, title, paras, proverb, task).
   kind: 'real' = chuyện có thật kể lại từ báo (cần source), 'idea' = truyện sáng tác lấy ý từ một bài báo.
   Truyện không có kind là truyện sáng tác.
   Các điều chiêm nghiệm nằm ở file riêng: js/chiem-nghiem.js */
window.BOOK = {
  /* Tăng phiên bản khi cần loại bỏ dữ liệu truyện cũ đã lưu trên máy chủ hoặc thiết bị. */
  "storyVersion": 2,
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
    }
  ]
};
