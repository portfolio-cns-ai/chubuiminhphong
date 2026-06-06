const portfolio = {
  student: {
    name: "Chu Bùi Minh Phong",
    id: "25090918",
    school: "Trường Khoa học liên ngành và Nghệ thuật",
    course: "[VNU1001_E252031] Nhập môn Công nghệ số và AI",
    className: "25GT4",
    major: "Quản lí giải trí và sự kiện"
  },
  acts: [
    {
      code: "01",
      title: "Quản lý tệp và thư mục",
      focus: "Backstage file system",
      pdf: "files/act-01.pdf",
      sourceFile: "Báo cáo bài 1 - CNS.pdf",
      featured: false,
      tags: ["Mục tiêu", "Quá trình", "Kết quả", "Bài học", "Ứng dụng"],
      excerpt:
        "Thực hành các thao tác quản lý tệp trên Windows để xây dựng nền tảng lưu trữ tài liệu học tập và minh chứng sự kiện.",
      sections: {
        "Mục tiêu":
          "Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục trên hệ điều hành Windows một cách thành thạo.",
        "Tóm tắt quá trình":
          "Sinh viên thực hành mở File Explorer, truy cập ổ đĩa, tạo thư mục ThucHanh_ChuBuiMinhPhong, tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt, tạo thư mục con TaiLieu, sao chép, di chuyển và xóa tệp theo yêu cầu.",
        "Kết quả":
          "Hoàn thành các thao tác quản lý tệp cơ bản trên Windows, biết cách tổ chức thư mục học tập rõ ràng và lưu trữ tài liệu có hệ thống.",
        "Bài học":
          "Quản lý tệp là kỹ năng nền tảng của học tập số. Khi dữ liệu được sắp xếp đúng, người học giảm thất lạc tài liệu, dễ tìm file và dễ làm việc với nhiều loại minh chứng khác nhau.",
        "Ứng dụng thực tế":
          "Trong tổ chức sự kiện, dữ liệu thường gồm proposal, kịch bản, hình ảnh, video, danh sách khách mời, timeline và tài liệu truyền thông. Kỹ năng quản lý thư mục giúp quy trình sản xuất sự kiện gọn gàng và ít sai sót hơn."
      }
    },
    {
      code: "02",
      title: "Tìm kiếm và đánh giá thông tin học thuật",
      focus: "Smart event research",
      pdf: "files/act-02.pdf",
      sourceFile: "Bài báo cáo 2 - CNS.pdf",
      featured: false,
      tags: ["Tìm kiếm", "Nguồn học thuật", "Smart Events", "Đánh giá"],
      excerpt:
        "Tổng hợp và đánh giá nguồn về ứng dụng công nghệ số trong quản lý sự kiện giải trí hiện đại.",
      sections: {
        "Mục tiêu":
          "Tìm kiếm và đánh giá thông tin học thuật về chủ đề “Ứng dụng công nghệ số trong quản lý sự kiện giải trí hiện đại”.",
        "Tóm tắt quá trình":
          "Sinh viên thu thập thông tin từ Google Scholar, tạp chí khoa học chuyên ngành, sách chuyên khảo và nguồn mở uy tín. Báo cáo tổng hợp 12 tài liệu tham khảo, trong đó có 7 bài báo khoa học, liên quan đến AI, Big Data, VR/AR, event apps và smart events.",
        "Kết quả":
          "Sinh viên xây dựng được bảng tổng hợp nguồn, đánh giá độ tin cậy của các tài liệu như Getz, Goldblatt, Buhalis & Amaranggana, EventMB, Statista và các nguồn ngành sự kiện. Nội dung cho thấy công nghệ số giúp tự động hóa đăng ký, quản lý dữ liệu khách tham dự, cá nhân hóa trải nghiệm và mở rộng quy mô sự kiện trực tuyến.",
        "Bài học":
          "Nguồn học thuật và nguồn ngành có vai trò khác nhau. Sách và bài báo khoa học tạo nền tảng lý thuyết, trong khi báo cáo ngành và dữ liệu thị trường giúp cập nhật xu hướng thực tiễn. Cần biết kết hợp và đánh giá độ tin cậy từng nguồn.",
        "Ứng dụng thực tế":
          "Kỹ năng tìm kiếm thông tin giúp sinh viên phân tích xu hướng sự kiện thông minh, thiết kế trải nghiệm khán giả, nghiên cứu công nghệ mới và xây dựng lập luận cho các đề án tổ chức sự kiện."
      }
    },
    {
      code: "03",
      title: "Viết prompt hiệu quả",
      focus: "Prompt for production ideas",
      pdf: "files/act-03.pdf",
      sourceFile: "Bài báo cáo 3 - CNS.pdf",
      featured: false,
      tags: ["Prompt", "Gemini", "Tóm tắt", "Ôn tập"],
      excerpt:
        "Thử nghiệm prompt ở nhiều cấp độ để khai thác AI trong tóm tắt tài liệu, giải thích khái niệm và tạo câu hỏi.",
      sections: {
        "Mục tiêu":
          "Phát triển kỹ năng viết prompt để khai thác AI trong các tác vụ học tập như tóm tắt tài liệu học thuật, giải thích khái niệm phức tạp và tạo câu hỏi ôn tập.",
        "Tóm tắt quá trình":
          "Sinh viên thử nghiệm các cấp độ prompt trên Gemini. Tác vụ gồm tóm tắt một bài đọc nghiên cứu về đề tài hiếp dâm, giải thích khái niệm “Frông” trong địa lý và tạo bộ câu hỏi ôn tập. Mỗi tác vụ được so sánh qua prompt cơ bản, cải tiến và nâng cao.",
        "Kết quả":
          "Sinh viên nhận thấy prompt nâng cao có vai trò giả lập, đối tượng rõ, phạm vi cụ thể và yêu cầu đầu ra chặt chẽ sẽ giúp AI tạo kết quả có chiều sâu hơn. Với tác vụ tóm tắt, prompt nâng cao giúp chuyển từ liệt kê ý chính sang phân tích học thuật có góc nhìn chuyên môn.",
        "Bài học":
          "Prompt không chỉ là câu hỏi mà là cách thiết kế nhiệm vụ cho AI. Nếu yêu cầu mơ hồ, AI dễ trả lời chung chung hoặc bỏ sót chi tiết quan trọng. Nếu có ngữ cảnh, vai trò và tiêu chí rõ, đầu ra sẽ hữu ích hơn cho học tập.",
        "Ứng dụng thực tế":
          "Prompt hiệu quả có thể hỗ trợ lập dàn ý sự kiện, viết proposal, phân tích insight khán giả, xây dựng kịch bản truyền thông, thiết kế câu hỏi khảo sát và tạo nội dung cho các hoạt động giải trí."
      }
    },
    {
      code: "04",
      title: "Hợp tác trực tuyến trong quản trị dự án nhóm",
      focus: "Digital production workspace",
      pdf: "files/act-04.pdf",
      sourceFile: "Bài báo cáo 4 - CNS.pdf",
      featured: false,
      tags: ["Google Sheets", "Drive", "Meet", "Timeline"],
      excerpt:
        "Tổ chức không gian làm việc số cho nhóm nghiên cứu về công nghiệp điện ảnh - truyền hình ở Việt Nam.",
      sections: {
        "Mục tiêu":
          "Ứng dụng công cụ cộng tác trực tuyến để quản trị dự án nhóm về “Tiềm năng, thách thức, các vấn đề đặt ra của ngành công nghiệp điện ảnh - truyền hình ở Việt Nam”.",
        "Tóm tắt quá trình":
          "Sinh viên sử dụng Google Sheets để phân chia công việc và quản lý tiến độ, Google Docs để soạn thảo và phản biện nội dung, Google Meet để họp nhóm, Google Drive để lưu trữ tài liệu và Messenger để giao tiếp. Google Sheets được cấu trúc thành các trường STT, hạng mục công việc, người phụ trách, deadline, tiến độ và ghi chú.",
        "Kết quả":
          "Nhóm tạo được digital workspace rõ ràng, có dropdown trạng thái, định dạng màu theo tiến độ, biểu đồ tròn theo dõi tình hình, hệ thống thư mục Drive phân cấp và quy tắc đặt tên file thống nhất. Việc này giúp giảm trôi thông tin và tăng khả năng theo dõi tiến độ.",
        "Bài học":
          "Cộng tác trực tuyến hiệu quả cần thiết kế quy trình, không chỉ dùng công cụ. Khi có bảng tiến độ, phân quyền, quy tắc đặt tên file và kênh trao đổi rõ ràng, nhóm làm việc có hệ thống hơn.",
        "Ứng dụng thực tế":
          "Trong dự án sự kiện, quy trình tương tự có thể dùng để quản lý timeline, nhân sự, nhà cung cấp, ngân sách, tài nguyên truyền thông và tiến độ sản xuất. Đây là kỹ năng rất sát với vận hành sự kiện thực tế."
      }
    },
    {
      code: "05",
      title: "Sáng tạo nội dung số với AI",
      focus: "AI audience experience",
      pdf: "files/act-05.pdf",
      sourceFile: "Bài báo cáo 5 - CNS.pdf",
      featured: true,
      tags: ["ChatGPT", "Gemini", "DALL-E 3", "Festival Concept"],
      excerpt:
        "Ứng dụng AI tạo sinh để xây dựng khung ý tưởng, phát triển nội dung và trực quan hóa trải nghiệm khán giả tại sự kiện giải trí.",
      sections: {
        "Mục tiêu":
          "Ứng dụng hệ sinh thái AI tạo sinh để nghiên cứu, phát triển nội dung và trực quan hóa bài báo cáo chuyên ngành sự kiện.",
        "Tóm tắt quá trình":
          "Sinh viên sử dụng ChatGPT để xây dựng khung tư duy cho đề tài “Ứng dụng AI và công nghệ số trong nâng tầm trải nghiệm khán giả tại các sự kiện giải trí và lễ hội âm nhạc ở Việt Nam”. Sau đó dùng Google Gemini để phát triển nội dung chi tiết, bổ sung ví dụ như Monsoon Music Festival, Ravolution, ví điện tử và check-in sinh trắc học. DALL-E 3 được dùng để tạo hình ảnh minh họa về công nghệ check-in không chạm tại concert.",
        "Kết quả":
          "Bài làm thể hiện quy trình sáng tạo ba giai đoạn: xây dựng cấu trúc, phát triển nội dung và trực quan hóa khái niệm. Sinh viên giữ lại phần khung logic và thuật ngữ công nghệ từ AI, đồng thời tự chỉnh sửa bối cảnh Việt Nam, giọng văn và bố cục thị giác cuối cùng.",
        "Bài học":
          "AI hữu ích trong việc tạo khung tư duy, nghiên cứu và minh họa, nhưng không thể thay thế nhận định chuyên ngành. Với lĩnh vực sự kiện, trải nghiệm khán giả, văn hóa địa phương và cảm xúc đám đông cần được con người đánh giá và tinh chỉnh.",
        "Ứng dụng thực tế":
          "Quy trình này có thể áp dụng vào xây dựng proposal sự kiện, moodboard, concept festival, kịch bản trải nghiệm khách tham dự, hình ảnh truyền thông và bài thuyết trình cho dự án giải trí."
      }
    },
    {
      code: "06",
      title: "AI có trách nhiệm trong học tập và nghiên cứu",
      focus: "Responsible AI policy",
      pdf: "files/act-06.pdf",
      sourceFile: "Bài báo cáo 6 - CNS.pdf",
      featured: false,
      tags: ["Minh bạch", "Kiểm chứng", "Đạo đức", "Bản quyền"],
      excerpt:
        "Phân tích chính sách sử dụng AI, thực hành kiểm chứng đầu ra và rút ra nguyên tắc sử dụng AI có trách nhiệm.",
      sections: {
        "Mục tiêu":
          "Phát triển nhận thức về sử dụng AI có trách nhiệm và đạo đức trong học tập, nghiên cứu, đặc biệt trong bối cảnh chính sách của Đại học Quốc gia Hà Nội.",
        "Tóm tắt quá trình":
          "Sinh viên phân tích chính sách của VNU về việc sử dụng AI, so sánh với một số trường đại học lớn, sau đó thực hiện nhiệm vụ học tập về nhận xét nhân vật lịch sử Vua Bảo Đại. AI được dùng để gợi ý kết luận phản biện, sau đó người học kiểm chứng sự kiện, chỉnh sửa và bổ sung chứng cứ từ giáo trình.",
        "Kết quả":
          "Sinh viên hiểu rằng AI có thể hỗ trợ brainstorming, sửa lỗi và tạo khung lập luận, nhưng không được thay thế tư duy độc lập. Báo cáo cũng nêu các vấn đề như đạo văn, ảo giác AI, quyền sở hữu trí tuệ và nguy cơ lười tư duy.",
        "Bài học":
          "Sử dụng AI có trách nhiệm cần minh bạch, kiểm chứng nguồn và tự chịu trách nhiệm với sản phẩm cuối cùng. Người học không nên sao chép nguyên văn mà cần phân tích, chỉnh sửa và trích dẫn việc sử dụng AI khi cần.",
        "Ứng dụng thực tế":
          "Trong ngành sự kiện và giải trí, AI có thể hỗ trợ lên ý tưởng, viết nội dung, tạo hình ảnh và phân tích dữ liệu khán giả. Tuy nhiên, người làm sự kiện cần kiểm soát bản quyền, tính xác thực, đạo đức truyền thông và tính phù hợp văn hóa của sản phẩm."
      }
    }
  ],
  reflections: [
    {
      title: "Đã học được",
      text:
        "Qua 6 bài tập, sinh viên học được cách quản lý tài liệu số, tìm kiếm và đánh giá thông tin học thuật, viết prompt, cộng tác trực tuyến, sáng tạo nội dung số bằng AI và sử dụng AI có trách nhiệm."
    },
    {
      title: "Kỹ năng cải thiện",
      text:
        "Các kỹ năng được cải thiện gồm tổ chức dữ liệu, nghiên cứu xu hướng ngành, phân tích nguồn tin, quản trị dự án nhóm, thiết kế prompt, phát triển nội dung sự kiện và kiểm soát chất lượng đầu ra của AI."
    },
    {
      title: "Khó khăn",
      text:
        "Khó khăn chính là chọn lọc nguồn học thuật đáng tin cậy, viết prompt đủ cụ thể, chuyển đầu ra AI thành nội dung phù hợp bối cảnh Việt Nam, quản lý dữ liệu nhóm và đảm bảo tính minh bạch khi sử dụng AI."
    },
    {
      title: "Cách khắc phục",
      text:
        "Sinh viên khắc phục bằng cách chia nhỏ nhiệm vụ, dùng bảng quản lý tiến độ, đối chiếu nhiều nguồn, tự chỉnh sửa nội dung AI, bổ sung ví dụ thực tế trong ngành sự kiện và lưu trữ tài liệu có hệ thống."
    },
    {
      title: "Định hướng tương lai",
      text:
        "Các kỹ năng này có thể áp dụng vào tổ chức sự kiện, xây dựng proposal, quản lý nhóm sản xuất, nghiên cứu trải nghiệm khán giả, thiết kế nội dung truyền thông và khai thác AI trong ngành giải trí một cách có trách nhiệm."
    },
    {
      title: "Liên hệ ngành sự kiện",
      text:
        "Portfolio cho thấy công nghệ số và AI không chỉ hỗ trợ học tập mà còn có giá trị thực tiễn trong ngành sự kiện. Từ quản lý dữ liệu, điều phối nhóm đến nâng cao trải nghiệm khán giả, công nghệ có thể giúp người làm sự kiện vận hành chuyên nghiệp hơn nếu được sử dụng đúng cách."
    }
  ]
};
