(() => {
  "use strict";

  const STORAGE_HISTORY = "logistics_v2_quiz_history_v1";
  const STORAGE_SESSION_PREFIX = "logistics_v2_quiz_session_v1_";

  const DEFAULT_QUIZ_DATA = {"metadata": {"title": "ÔN THI TRẮC NGHIỆM LOGISTICS", "subtitle": "Tổng hợp 71 câu hỏi từ Trắc nghiệm Log.pdf (Trang 72–84): 44 câu trắc nghiệm đầy đủ và 27 câu ôn tập 1 đáp án", "source_file": "Trắc nghiệm Log.pdf", "actual_question_count": 71, "counts_by_category": {"full_mcq": 44, "review_key": 27}}, "questions": [{"id": 1, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 1 (Trang 72)", "question": "Đối tượng nào sau đây KHÔNG là đối tượng quản lý của Logistics?", "options": {"A": "Dòng hàng hóa, dịch vụ", "B": "Dòng lao động", "C": "Dòng thông tin", "D": "Dòng vật tư thu hồi"}, "answer": "B", "explanation": ""}, {"id": 2, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 2 (Trang 72)", "question": "“………. là hoạt động thương mại, theo đó thương nhân tổ chức thực hiện một hoặc nhiều công việc bao gồm nhận hàng, vận chuyển, lưu kho, lưu bãi, làm thủ tục hải quan, các thủ tục giấy tờ khác, tư vấn khách hàng, đóng gói bao bì, ghi ký mã hiệu, giao hàng hoặc các dịch vụ khác có liên quan đến hàng hoá theo thoả thuận với khách hàng để hưởng thù lao”.", "options": {"A": "Logistics", "B": "Dịch vụ vận tải", "C": "Dịch vụ logistics", "D": "Xuất nhập khẩu"}, "answer": "C", "explanation": ""}, {"id": 3, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 3 (Trang 73)", "question": "Khái niệm logistics đồng nghĩa với khái niệm:", "options": {"A": "Dịch vụ giao nhận (theo quy tắc mẫu của FIATA)", "B": "Dịch vụ logistics (theo quy định tại Luật thương mại 2005)", "C": "Dịch vụ vận tải và kho bãi", "D": "Không đáp án nào đúng"}, "answer": "D", "explanation": ""}, {"id": 4, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 4 (Trang 73)", "question": "Mặc dù có một số khái niệm khác nhau về logistics, nhưng các khái niệm này đều có điểm chung là đề cập tới (hoặc hàm chứa) thuật ngữ then chốt sau:", "options": {"A": "Quản lý (lập kế hoạch, tổ chức thực hiện và kiểm soát)", "B": "Dòng dịch chuyển và lưu trữ vật tư", "C": "Tối ưu (7R)", "D": "Cả 3 đáp án trên đều đúng"}, "answer": "D", "explanation": ""}, {"id": 5, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 5 (Trang 73)", "question": "Các yêu cầu đối với logistics bao gồm:", "options": {"A": "Đúng sản phẩm, đúng số lượng, đúng chất lượng/điều kiện, đúng địa điểm, đúng khách hàng, đúng chi phí và nhanh nhất có thể", "B": "Đúng sản phẩm, đúng số lượng, đúng chất lượng/điều kiện, đúng địa điểm, đúng thời gian, đúng khách hàng, đúng chi phí", "C": "Đúng sản phẩm, đúng chất lượng/điều kiện, đúng thời gian, đúng khách hàng, đúng chi phí", "D": "Không đáp án nào đúng"}, "answer": "B", "explanation": ""}, {"id": 6, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 6 (Trang 73)", "question": "Các yêu cầu đối với logistics bao gồm: “Đúng sản phẩm, đúng số lượng, đúng chất lượng/điều kiện, đúng địa điểm, ……., đúng khách hàng, đúng chi phí”.", "options": {"A": "Đúng nhà cung cấp", "B": "Đúng thị trường", "C": "Đúng thời gian", "D": "Không đáp án nào đúng"}, "answer": "C", "explanation": ""}, {"id": 7, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 7 (Trang 73)", "question": "Các giai đoạn phát triển của logistics lần lượt theo thứ tự là:", "options": {"A": "Phân phối vật chất, hệ thống logistics, quản trị chuỗi cung ứng", "B": "Hệ thống logistics, phân phối vật chất, quản trị chuỗi cung ứng", "C": "Quản trị chuỗi cung ứng, phân phối vật chất, hệ thống logistics", "D": "Quản trị chuỗi cung ứng, hệ thống logistics, phân phối vật chất"}, "answer": "A", "explanation": ""}, {"id": 8, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 8 (Trang 74)", "question": "Phát biểu nào sau đây KHÔNG đúng về vai trò của Logistics?", "options": {"A": "Logistics chỉ tác động tới chi phí của doanh nghiệp và không ảnh hưởng tới khả năng thỏa mãn nhu cầu khách hàng", "B": "Logistics là một trong những khoản chi tiêu chính cho hoạt động sản xuất kinh doanh nên Logistics ảnh hưởng và chịu ảnh hưởng bởi các hoạt động kinh tế khác", "C": "Logistics tạo giá trị gia tăng cho hàng hóa, dịch vụ nhờ việc tạo ra tính hữu dụng về thời gian và địa điểm (time utility & place utility)", "D": "Logistics tác động tới cả lợi nhuận của doanh nghiệp và khả năng đáp ứng nhu cầu khách hàng"}, "answer": "A", "explanation": ""}, {"id": 9, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 9 (Trang 74)", "question": "Công ty logistics ABC có thể cung cấp dịch vụ môi giới hải quan, thuê tàu, thu xếp việc vận chuyển nội địa cho hàng hóa xuất nhập khẩu. Vậy công ty đang cung cấp dịch vụ:", "options": {"A": "1PL", "B": "2PL", "C": "3PL", "D": "4PL"}, "answer": "B", "explanation": ""}, {"id": 10, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 10 (Trang 74)", "question": "Việc quản lý dòng dịch chuyển và lưu trữ vật tư trong nội bộ phân xưởng SX là nhiệm vụ của:", "options": {"A": "Logistics đầu vào", "B": "Logistics sản xuất", "C": "Logistics đầu ra", "D": "Logistics thu hồi"}, "answer": "B", "explanation": ""}, {"id": 11, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 11 (Trang 74)", "question": "Công ty ABC tư vấn giải pháp logistics, đồng thời cung cấp chuỗi dịch vụ vận chuyển và kho bãi phục vụ phân phối sản phẩm cho các doanh nghiệp. Vậy công ty ABC đang cung cấp dịch vụ:", "options": {"A": "1PL", "B": "2PL", "C": "3PL", "D": "4PL"}, "answer": "C", "explanation": ""}, {"id": 12, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 12 (Trang 74)", "question": "FMCG là tên viết tắt của ngành hàng:", "options": {"A": "Ô tô", "B": "Tiêu dùng nhanh", "C": "Điện tử", "D": "Hóa chất"}, "answer": "B", "explanation": ""}, {"id": 13, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 13 (Trang 75)", "question": "Hoạt động nào sau đây KHÔNG thuộc phạm vi các hoạt động Logistics?", "options": {"A": "Xây dựng chiến lược 4P (Product - Price - Place - Promotion)", "B": "Kho bãi", "C": "Quản lý dự trữ", "D": "Vận tải"}, "answer": "A", "explanation": ""}, {"id": 14, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 14 (Trang 75)", "question": "Hoạt động nào sau đây KHÔNG thuộc phạm vi các hoạt động Logistics?", "options": {"A": "Thu mua vật tư đầu vào phục vụ sản xuất", "B": "Sản xuất chế biến để chuyển nguyên vật liệu thô thành sản phẩm hoàn thành", "C": "Quản lý dự trữ", "D": "Bảo quản và lưu trữ nguyên vật liệu, bán thành phẩm, và sản phẩm hoàn thành"}, "answer": "B", "explanation": ""}, {"id": 15, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 15 (Trang 75)", "question": "Các yếu tố nào sau đây KHÔNG phải nguyên nhân dẫn tới xuất hiện dòng Logistics thu hồi?", "options": {"A": "Sản phẩm bị lỗi", "B": "Công ty muốn xây dựng hình ảnh đẹp", "C": "Hàng không bán được", "D": "Khách hàng thay đổi nhu cầu"}, "answer": "B", "explanation": ""}, {"id": 16, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 16 (Trang 75)", "question": "Điều nào sau đây KHÔNG đúng về logistics thu hồi?", "options": {"A": "Bản chất và tầm quan trọng của logistics thu hồi có sự khác nhau ở mỗi ngành và ở các vị trí trong kênh phân phối", "B": "Quản lý tốt hoạt động logistics thu hồi sẽ giúp giảm chi phí, tăng doanh thu và nâng cao dịch vụ khách hàng", "C": "Logistics thu hồi chỉ có thể thực hiện ở các quốc gia có dịch vụ logistics phát triển mạnh mẽ vì bản thân nó tốn nhiều chi phí", "D": "Logistics thu hồi đang trở thành một phần quan trọng trong chiến lược chuỗi cung ứng hiện tại và tương lai"}, "answer": "C", "explanation": ""}, {"id": 17, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 17 (Trang 76)", "question": "Logistics là:", "options": {"A": "Hệ thống lập kế hoạch của doanh nghiệp", "B": "Quản lý sự dịch chuyển dòng và lưu trữ hàng hóa", "C": "Hệ thống hỗ trợ ra quyết định của doanh nghiệp", "D": "Quản lý rủi ro của doanh nghiệp"}, "answer": "B", "explanation": ""}, {"id": 18, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 18 (Trang 76)", "question": "Logistics trong thương mại điện tử là các hoạt động.....:", "options": {"A": "Hỗ trợ khách hàng đặt hàng và thanh toán trên các sàn giao dịch thương mại điện tử", "B": "Hỗ trợ việc chuyển hàng hóa từ nơi cung ứng đến nơi tiêu thụ thông qua giao dịch mua bán điện tử", "C": "Hỗ trợ nhà bán lẻ đặt hàng nhà sản xuất thông qua giao dịch mua bán điện tử", "D": "Hỗ trợ người mua khiếu nại người bán thông qua giao dịch thương mại điện tử"}, "answer": "B", "explanation": ""}, {"id": 19, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 19 (Trang 76)", "question": "Logistics tự làm (In-house logistics) là hoạt động logistics:", "options": {"A": "Được thực hiện hoàn toàn nhờ các công ty dịch vụ logistics", "B": "Được thực hiện bằng các cơ sở vật chất kỹ thuật và nhân lực tự có", "C": "Được thực hiện bằng nhân lực tự có với cơ sở vật chất kỹ thuật thuê ngoài", "D": "Được thực hiện bằng các cơ sở vật chất tự có nhưng thuê nhân công từ các công ty dịch vụ logistics"}, "answer": "B", "explanation": ""}, {"id": 20, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 20 (Trang 76)", "question": "Hoạt động nào dưới đây được xếp vào hoạt động liên quan \"dòng vật tư\" trong logistics?", "options": {"A": "Gửi email cho bộ phận thu mua về nhu cầu vật tư", "B": "Vận chuyển nguyên vật liệu từ nhà cung cấp", "C": "Quản lý chất lượng nguyên vật liệu", "D": "Nhập dữ liệu vào phần mềm quản lý hàng tồn kho"}, "answer": "B", "explanation": ""}, {"id": 21, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 21 (Trang 76)", "question": "Doanh nghiệp A bán nguyên liệu cho Doanh nghiệp B để B gia công thành sản phẩm tiêu dùng. Trong trường hợp này hoạt động logistics có đặc điểm:", "options": {"A": "Không thay đổi quyền sở hữu và không tăng giá trị sử dụng vật tư", "B": "Không thay đổi quyền sở hữu nhưng tăng giá trị sử dụng vật tư", "C": "Thay đổi quyền sở hữu nhưng không tăng giá trị sử dụng của vật tư", "D": "Thay đổi quyền sở hữu và tăng giá trị sử dụng của vật tư"}, "answer": "D", "explanation": ""}, {"id": 22, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 22 (Trang 77)", "question": "Hoạt động nào dưới đây \"KHÔNG\" là hoạt động logistics:", "options": {"A": "Thu mua", "B": "Sản xuất", "C": "Thu hồi hàng lỗi", "D": "Vận chuyển hàng đến cho khách"}, "answer": "B", "explanation": ""}, {"id": 23, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 23 (Trang 77)", "question": "Hệ thống logistics vĩ mô bao gồm:", "options": {"A": "Các tổ chức, doanh nghiệp công nghiệp và trung gian, thương mại và vận tải khác nhau phân bố trên các địa điểm khác nhau", "B": "Các phòng ban chức năng trong cùng một tổ chức, doanh nghiệp phân bố tại cùng một địa điểm", "C": "Các phòng ban chức năng trong cùng một tổ chức, doanh nghiệp phân bố trên các địa điểm khác nhau", "D": "Các tỉnh, vùng kinh tế khác nhau phân bố trên các vị trí địa lý khác nhau"}, "answer": "A", "explanation": ""}, {"id": 24, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 24 (Trang 77)", "question": "Phát biểu nào là SAI sau đây: \"Cơ sở hạ tầng logistics bao gồm...\":", "options": {"A": "Mạng lưới đường sắt, tuyến đường thủy, cảng biển, trung tâm logistics, các đường cáp quang truyền dẫn thông tin, các quy định về vận tải & hải quan", "B": "Mạng lưới đường bộ, tuyến hàng hải, cảng biển, cảng hàng không, trung tâm logistics, các tiêu chuẩn về vận tải & kho bãi", "C": "Mạng lưới đường (bộ, sắt), cảng biển, cảng hàng không, trung tâm logistics, các ICD, các đường mạng Internet", "D": "Mạng lưới đường (bộ, sắt), cảng biển, cảng hàng không, trung tâm logistics, các nhà máy công nghiệp, các đường mạng Internet"}, "answer": "D", "explanation": ""}, {"id": 25, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 25 (Trang 77)", "question": "Bất động sản logistics bao gồm:", "options": {"A": "DC", "B": "Warehouse", "C": "Logistics service center", "D": "Tất cả các đáp án trên"}, "answer": "D", "explanation": ""}, {"id": 26, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 26 (Trang 78)", "question": "Hiệu quả logistics bao gồm:", "options": {"A": "Tăng tốc độ dịch chuyển dòng vật tư; Giảm thời gian vòng quay sản phẩm; Giảm lượng tồn kho; Giảm chi phí quản lý; Giảm sử dụng tài nguyên và phát thải", "B": "Giảm thời gian dịch chuyển dòng vật tư; Giảm thời gian vòng quay sản phẩm; Giảm lượng tồn kho; Giảm chi phí quản lý; Đảm bảo điều kiện sống và sức khỏe người dân", "C": "Giảm thời gian dịch chuyển dòng vật tư; Tăng số vòng quay sản phẩm; Giảm chi phí tồn kho; Giảm chi phí quản lý; Đổi mới công nghệ cho doanh nghiệp", "D": "Tất cả các ý trên đều đúng"}, "answer": "D", "explanation": ""}, {"id": 27, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 27 (Trang 78)", "question": "Mục tiêu chính của Logistics là:", "options": {"A": "Giảm chi phí", "B": "Cung cấp hàng hóa cho khách hàng", "C": "Xử lý các đơn hàng", "D": "Xử lý hàng không bán được"}, "answer": "A", "explanation": ""}, {"id": 28, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 29 (Trang 78)", "question": "Công ty logistics ABC có thể cung cấp dịch vụ tư vấn logistics, quản lý chuỗi cung ứng, quản lý chuỗi hoạt động logistics, dịch vụ vận chuyển, kho bãi, hải quan cho hàng hóa xuất nhập khẩu. Vậy công ty đang cung cấp dịch vụ logistics:", "options": {"A": "1PL", "B": "2PL", "C": "3PL", "D": "4PL"}, "answer": "D", "explanation": ""}, {"id": 29, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 30 (Trang 78)", "question": "Logistics kinh doanh (Business logistics) - Logistics quân sự (Military logistics) - Logistics sự kiện (Event logistics) - Logistics dịch vụ (Service logistics) là:", "options": {"A": "Các chức năng của người giao nhận vận tải (Freight Forwarder)", "B": "CIF", "C": "Bốn (04) phân ngành của logistics hiện đại", "D": "Các lĩnh vực của logistics"}, "answer": "C", "explanation": ""}, {"id": 30, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 31 (Trang 79)", "question": "Logistics thu mua là quá trình hoạch định, thực hiện và kiểm soát dòng dịch chuyển và dự trữ hàng hóa, dịch vụ cùng các thông tin liên quan một cách hiệu quả...", "options": {"A": "từ doanh nghiệp tới khách hàng tiêu dùng cuối cùng", "B": "từ nhà cung cấp tới doanh nghiệp", "C": "trong nội bộ doanh nghiệp", "D": "từ nhà cung cấp tới khách hàng tiêu dùng cuối cùng"}, "answer": "B", "explanation": ""}, {"id": 31, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 32 (Trang 79)", "question": "Doanh nghiệp sẽ quyết định tự sản xuất thay vì thuê ngoài vì:", "options": {"A": "Vượt quá năng lực của dây chuyền sản xuất", "B": "Tính ưu việt của cung ứng chuyên nghiệp", "C": "Yêu cầu về chất lượng hàng quá đặc biệt ngoài khả năng của các nhà cung cấp bên ngoài", "D": "Rất khó có thể xác định được chi phí lâu dài cho việc tự sản xuất"}, "answer": "C", "explanation": ""}, {"id": 32, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 33 (Trang 79)", "question": "Chức năng của thu mua (procurement) bao gồm:", "options": {"A": "Các hoạt động của chức năng mua hàng (purchasing)", "B": "Tham gia vào việc phát triển nhu cầu nguyên vật liệu", "C": "Quản lý chất lượng của nhà cung cấp", "D": "Tất cả các phương án trên"}, "answer": "D", "explanation": ""}, {"id": 33, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 34 (Trang 79)", "question": "Kiểm soát các hoạt động thu mua theo Kế hoạch thu mua để xác minh việc tuân thủ các mục tiêu dự án là nhiệm vụ của quy trình nào?", "options": {"A": "Kết thúc dự án (Closing)", "B": "Giám sát và kiểm soát (Monitoring & Controlling)", "C": "Thực thi (Executing)", "D": "Lập kế hoạch (Planning)"}, "answer": "B", "explanation": ""}, {"id": 34, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 35 (Trang 79)", "question": "Ai chịu trách nhiệm cung cấp một thông báo chính thức rằng một hợp đồng đã được hoàn thành?", "options": {"A": "Quản lý dự án (Project manager)", "B": "Các bên liên quan (Stakeholders)", "C": "Người mua (The buyer)", "D": "Người bán (The seller)"}, "answer": "C", "explanation": ""}, {"id": 35, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 36 (Trang 79)", "question": "Điều nào dưới đây mô tả đúng hơn cả về các cuộc đàm phán trong thu mua:", "options": {"A": "Người bán gửi cho người mua thông báo chính thức rằng hợp đồng đã hoàn thành", "B": "Người mua kiểm tra hợp đồng với hóa đơn để xác minh rằng hóa đơn chính xác", "C": "Người bán xem xét tất cả các chi phí lần cuối để đảm bảo rằng đã được thanh toán đầy đủ", "D": "Mục tiêu chính là giải quyết công bằng tất cả các vấn đề, khiếu nại và tranh chấp còn tồn tại giữa 2 bên"}, "answer": "D", "explanation": ""}, {"id": 36, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 37 (Trang 80)", "question": "Doanh nghiệp sẽ quyết định đi thuê ngoài mà không tự sản xuất vì:", "options": {"A": "Công ty còn non trẻ, thiếu kinh nghiệm, ít vốn, không đủ năng lực tự làm", "B": "Thuê ngoài không mang lại lợi ích cao hơn tự làm", "C": "Rất khó tìm được nhà cung cấp vì loại hàng hóa công ty yêu cầu rất hiếm trên thị trường", "D": "Công ty không muốn phụ thuộc vào một nguồn cung duy nhất trên thị trường"}, "answer": "A", "explanation": ""}, {"id": 37, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 38 (Trang 80)", "question": "Các bước lựa chọn nhà cung cấp gồm:", "options": {"A": "Xác định nhà cung cấp tiềm năng; Đánh giá và lựa chọn nhà cung cấp; Đàm phán, ký kết hợp đồng và quản lý quan hệ nhà cung cấp", "B": "Chỉ định thầu; Ký hợp đồng; Quản lý quan hệ với nhà cung cấp", "C": "Phân tích thị trường; Làm việc với nhà cung cấp tiềm năng; Đàm phán ký kết hợp đồng", "D": "Tìm kiếm nhà cung cấp trên danh bạ; Gọi điện đàm phán và ký kết hợp đồng; Củng cố quan hệ với nhà cung cấp"}, "answer": "A", "explanation": ""}, {"id": 38, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 39 (Trang 80)", "question": "Các tiêu chuẩn đánh giá nhà cung cấp tiềm năng gồm:", "options": {"A": "Năng lực sản xuất; Tiềm lực tài chính; Chất lượng sản phẩm; Giao hàng 7 đúng", "B": "Năng lực SX; Số lượng sản phẩm luôn đáp ứng; Chất lượng sản phẩm tốt; Độ tin cậy cao", "C": "Tiềm lực tài chính tốt; Uy tín cao trên thị trường; Chất lượng sản phẩm tốt; Luôn giao hàng đúng hạn", "D": "Tất cả các ý trên đều đúng"}, "answer": "D", "explanation": ""}, {"id": 39, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 40 (Trang 81)", "question": "Sản phẩm M bán giá 174$/1 SP. Để sản xuất M cần 90$ NVL tại A (15 phút) và xử lý tại B trong 30 phút. Hoàn thành M khi lắp ráp thêm bộ phận C (thời gian lắp ráp không đáng kể). Bộ phận C nếu tự làm cần xử lý tại B trong 12 phút và 2$ NVL. B là điểm nghẽn duy nhất với năng lực 2400 phút/tuần; chi phí lao động là 20$/giờ. Có thể mua ngoài bộ phận C với giá 29$/đơn vị. Giả thiết tiêu thụ hết sản phẩm sản xuất ra, nên tự làm hay mua ngoài?", "options": {"A": "Tự sản xuất bộ phận C", "B": "Mua ngoài bộ phận C", "C": "Cả 2 phương án đều như nhau (tương đương về lợi ích)"}, "answer": "A", "explanation": "Đáp án theo tài liệu gốc là A (Tự sản xuất bộ phận C)."}, {"id": 40, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 41 (Trang 81)", "question": "Hoạt động, trong đó hàng hóa vận chuyển đến nguyên xe (FCL) từ nhà cung cấp (hoặc nhà sản xuất) lô lớn, sau đó được xử lý tách lẻ, gom đa chủng loại thành các lô hàng lẻ cung cấp cho các nhà phân phối địa phương một cách rất nhanh chóng được gọi là?", "options": {"A": "Hoạt động chéo (Cross-docking)", "B": "Lưu kho bảo quản dài hạn", "C": "Đóng gói bao bì công nghiệp", "D": "Kiểm kê hàng tồn kho định kỳ"}, "answer": "A", "explanation": "Đáp án gốc: Hoạt động chéo. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 41, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 42 (Trang 81)", "question": "Hoạt động, trong đó hàng hóa trong kho được chọn nhặt từ khu lưu trữ và ghép thành lô hàng để chuyển theo đơn vị của khách hàng được gọi là?", "options": {"A": "Nhặt hàng", "B": "Nhập kho lưu trữ", "C": "Hoạt động chéo (Cross-docking)", "D": "Vận tải chặng chính"}, "answer": "A", "explanation": "Đáp án gốc: Nhặt hàng. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 42, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 43 (Trang 81)", "question": "Thông tin nào Không phải là thông tin đầu vào cần thiết cho hệ thống MRP I?", "options": {"A": "Thời gian phát hành đơn đặt hàng hoặc lệnh SX, Kế hoạch nguyên vật liệu và tiến độ làm việc", "B": "Lịch trình sản xuất chính (MPS)", "C": "Bảng định mức nguyên vật liệu (BOM)", "D": "Hồ sơ tình trạng tồn kho (Inventory Records)"}, "answer": "A", "explanation": "Đáp án gốc: Thời gian phát hành đơn đặt hàng hoặc lệnh SX, Kế hoạch nguyên vật liệu và tiến độ làm việc (đây là thông tin đầu ra của MRP I). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 43, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 44 (Trang 81)", "question": "Hạng mục nào sau đây Không được tính vào chi phí dự trữ (inventory carrying cost)?", "options": {"A": "Chi phí cơ hội của việc sử dụng vốn cho dự trữ", "B": "Chi phí bảo hiểm và thuế đối với hàng tồn kho", "C": "Chi phí lưu kho và bảo quản hàng hóa", "D": "Chi phí rủi ro do hư hỏng, hao hụt, lỗi thời hàng tồn kho"}, "answer": "A", "explanation": "Đáp án gốc: Chi phí cơ hội của việc sử dụng vốn cho dự trữ. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 44, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 45 (Trang 81)", "question": "Hệ thống thông tin Logistics (LIS) được bắt nguồn từ:", "options": {"A": "Yêu cầu cung cấp thông tin của người quản lí hoạt động logistics trong doanh nghiệp", "B": "Yêu cầu bắt buộc của cơ quan hải quan", "C": "Nhu cầu quảng bá thương hiệu tới người tiêu dùng", "D": "Quy định báo cáo thuế của cơ quan tài chính"}, "answer": "A", "explanation": "Đáp án gốc: Yêu cầu cung cấp thông tin của người quản lí hoạt động logistics trong doanh nghiệp. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 45, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 46 (Trang 81)", "question": "Phát biểu nào sau đây Không đúng?", "options": {"A": "Dịch vụ khách hàng giúp tăng khả năng cạnh tranh của doanh nghiệp", "B": "Dịch vụ khách hàng là đầu ra của hệ thống logistics", "C": "Mức dịch vụ khách hàng càng cao thì chi phí logistics càng lớn", "D": "Mức dịch vụ khách hàng càng cao thì lợi nhuận của doanh nghiệp càng lớn"}, "answer": "D", "explanation": ""}, {"id": 46, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 48 (Trang 82)", "question": "Khẳng định nào sau đây là đúng?", "options": {"A": "Vận tải và logistics giống nhau", "B": "Logistics là 1 phần của chuỗi cung ứng", "C": "Chuỗi cung ứng là 1 phần của logistics", "D": "Logistics là quản trị chuỗi cung ứng"}, "answer": "B", "explanation": ""}, {"id": 47, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 49 (Trang 82)", "question": "Phát biểu nào sau đây Không đúng về vai trò của logistics?", "options": {"A": "Logistics là 1 trong những khoản chi tiêu chính cho hoạt động sản xuất kinh doanh nên logistics ảnh hưởng và chịu ảnh hưởng bởi các hoạt động kinh tế khác", "B": "Logistics tạo giá trị gia tăng cho hàng hóa, dịch vụ nhờ việc tạo ra tính hữu dụng về thời gian và địa điểm", "C": "Logistics chỉ tác dụng tới chi phí của doanh nghiệp và không ảnh hưởng tới khả năng thỏa mãn nhu cầu khách hàng", "D": "Logistics tác động tới cả lợi nhuận của doanh nghiệp và khả năng đáp ứng nhu cầu khách hàng"}, "answer": "C", "explanation": ""}, {"id": 48, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 50 (Trang 82)", "question": "Các giai đoạn phát triển của logistics là:", "options": {"A": "Phân phối vật chất, hệ thống logistics, quản trị chuỗi cung ứng", "B": "Hệ thống logistics, phân phối vật chất, quản trị chuỗi cung ứng", "C": "Quản trị chuỗi cung ứng, phân phối vật chất, hệ thống logistics", "D": "Quản trị chuỗi cung ứng, hệ thống logistics, phân phối vật chất"}, "answer": "A", "explanation": "Đáp án gốc: Phân phối vật chất, hệ thống logistics, quản trị chuỗi cung ứng (trùng nội dung Câu 7). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 49, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 51 (Trang 82)", "question": "Khi doanh nghiệp giảm số lượng kho (ví dụ từ 5 kho còn 3 kho) thì:", "options": {"A": "Chi phí dự trữ tăng lên", "B": "Chi phí vận tải giao hàng luôn giảm mạnh", "C": "Thời gian giao hàng đến mọi khách hàng đều rút ngắn", "D": "Không làm thay đổi bất kỳ khoản chi phí logistics nào"}, "answer": "A", "explanation": "Đáp án gạch chân theo tài liệu gốc: Chi phí dự trữ tăng lên (lưu ý đối chiếu với Câu 66 trang 83). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 50, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 54 (Trang 82)", "question": "Nội dung nào sau đây Không là chức năng của kho bãi?", "options": {"A": "Nhập và xuất hàng hóa", "B": "Lưu trữ hàng hóa", "C": "Cung cấp và trao đổi thông tin", "D": "Vận chuyển vật tư phục vụ sản xuất"}, "answer": "C", "explanation": "Đáp án gạch chân theo tài liệu gốc là C."}, {"id": 51, "section": "Trắc nghiệm đầy đủ", "category": "full_mcq", "source_ref": "Câu 55 (Trang 82)", "question": "Phát biểu nào sau đây Không đúng khi nói về sản xuất tinh gọn (Lean production)?", "options": {"A": "Giúp giảm thời gian chu kì sản xuất", "B": "Nhằm mục tiêu giảm lãng phí trong sản xuất", "C": "Mức dự trữ lớn nhằm sẵn sàng đáp ứng nhu cầu sản xuất và tiêu thụ", "D": "Giúp giảm thiểu dự trữ ở mọi công đoạn"}, "answer": "C", "explanation": ""}, {"id": 52, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 56 (Trang 82)", "question": "MRP I là hệ thống:", "options": {"A": "Hoạch định nhu cầu vật tư", "B": "Hoạch định nguồn lực doanh nghiệp (ERP)", "C": "Quản lý kho bãi (WMS)", "D": "Quản lý vận tải (TMS)"}, "answer": "A", "explanation": "Đáp án gốc: Hoạch định Nhu cầu vật tư. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 53, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 57 (Trang 83)", "question": "Phương thức vận tải nào là phù hợp nhất để vận chuyển Bắc - Nam loại hàng cồng kềnh, khối lượng lớn, giá trị thấp, lâu hỏng (như vật liệu xây dựng...)?", "options": {"A": "Đường thủy nội địa", "B": "Đường hàng không", "C": "Đường ống", "D": "Chuyển phát nhanh bằng xe tải nhỏ"}, "answer": "A", "explanation": "Đáp án gốc: Đường thủy nội địa. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 54, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 58 (Trang 83)", "question": "Gom hàng lẻ (Consolidation) là:", "options": {"A": "Kết hợp các lô hàng nhỏ (LCL) thành 1 lô hàng lớn nguyên container (FCL) để tận dụng tính kinh tế về tải", "B": "Chia tách một lô hàng nguyên container (FCL) thành các kiện lẻ để lưu kho dài hạn", "C": "Vận chuyển hàng hóa trực tiếp từ nhà máy không qua điểm tập kết", "D": "Đóng gói lại hàng hóa lỗi để thu hồi về nhà sản xuất"}, "answer": "A", "explanation": "Đáp án gốc: Kết hợp các lô hàng nhỏ (LCL) thành 1 lô hàng lớn nguyên container (FCL) để tận dụng tính kinh tế về tải. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 55, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 59 (Trang 83)", "question": "Hệ thống kho phân tán sẽ phù hợp với loại hàng nào?", "options": {"A": "Lượng mua ít", "B": "Hàng có giá trị rất cao, nhu cầu tiêu thụ tập trung tại một điểm", "C": "Hàng đặt sản xuất riêng biệt theo đơn (MTO)", "D": "Hàng công nghiệp nặng chỉ giao cho một nhà máy duy nhất"}, "answer": "A", "explanation": "Đáp án gốc: Lượng mua ít. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 56, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 60 (Trang 83)", "question": "Phương thức vận tải nào phù hợp để chuyển Nho từ Ninh Thuận ra miền Bắc?", "options": {"A": "Đường ô tô", "B": "Đường thủy nội địa", "C": "Đường ống", "D": "Vận tải viễn dương"}, "answer": "A", "explanation": "Đáp án gốc: Đường Ô tô. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 57, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 61 (Trang 83)", "question": "E-Logistics trong thương mại điện tử là các hoạt động?", "options": {"A": "Hỗ trợ KH đặt hàng và thanh toán trên các sàn GD TMĐT", "B": "Hỗ trợ nhà bán lẻ đặt hàng nhà sản xuất thông qua giao dịch mua bán điện tử", "C": "Hỗ trợ người mua khiếu nại người bán thông qua giao dịch thương mại điện tử", "D": "Chỉ thực hiện sản xuất hàng hóa tại nhà máy"}, "answer": "A", "explanation": "Đáp án gạch chân theo tài liệu gốc: Hỗ trợ KH đặt hàng và thanh toán trên các sàn GD TMĐT (lưu ý khác với Câu 18 trang 76). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 58, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 62 (Trang 83)", "question": "Việc quản lý dòng dịch chuyển và lưu trữ vật tư trong nội bộ doanh nghiệp là nhiệm vụ của?", "options": {"A": "Logistics sản xuất", "B": "Logistics đầu vào", "C": "Logistics đầu ra", "D": "Logistics thu hồi"}, "answer": "A", "explanation": "Đáp án gốc: Logistics sản xuất. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 59, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 63 (Trang 83)", "question": "Nội dung nào không đúng về dự trữ bảo hiểm?", "options": {"A": "Để đáp ứng nhu cầu trong điều kiện bình thường đã được dự báo trước", "B": "Để phòng ngừa sự biến động bất thường của nhu cầu thị trường", "C": "Để dự phòng rủi ro chậm trễ thời gian giao hàng từ nhà cung cấp", "D": "Giúp hạn chế tình trạng thiếu hụt hàng hóa đột xuất"}, "answer": "A", "explanation": "Đáp án gốc: Để đáp ứng nhu cầu trong điều kiện bình thường đã được báo trước. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 60, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 64 (Trang 83)", "question": "Phát biểu nào sau đây không đúng?", "options": {"A": "Mức dịch vụ KH càng cao thì chi phí logistics càng lớn", "B": "Dịch vụ khách hàng giúp tăng khả năng cạnh tranh của doanh nghiệp", "C": "Dịch vụ khách hàng là đầu ra của hệ thống logistics", "D": "Dịch vụ khách hàng góp phần duy trì lòng trung thành của khách hàng"}, "answer": "A", "explanation": "Đáp án gạch chân theo tài liệu gốc: Mức dịch vụ KH càng cao thì chi phí log càng lớn (lưu ý đối chiếu với Câu 46 trang 81–82). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 61, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 65 (Trang 83)", "question": "Khi xây dựng dịch vụ khách hàng cần căn cứ vào?", "options": {"A": "Nhu cầu và mong đợi của khách hàng", "B": "Mức độ dịch vụ của đối thủ cạnh tranh", "C": "Năng lực nguồn lực và chi phí của doanh nghiệp", "D": "Tất cả các ý trên"}, "answer": "D", "explanation": "Đáp án gốc: Tất cả các ý trên. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 62, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 66 (Trang 83)", "question": "Khi doanh nghiệp giảm số lượng kho từ 5 xuống 3 thì:", "options": {"A": "Chi phí khai thác kho giảm xuống", "B": "Chi phí đầu tư và quản lý kho tăng mạnh", "C": "Mạng lưới kho trở nên phân tán hơn", "D": "Khoảng cách vận chuyển đến khách hàng luôn ngắn hơn"}, "answer": "A", "explanation": "Đáp án gốc: Chi phí khai thác kho giảm xuống. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 63, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 67 (Trang 83)", "question": "Chức năng của kho bảo thuế:", "options": {"A": "Vật tư nhập khẩu đã được thông quan nhưng chưa nộp thuế để sản xuất hàng hóa xuất khẩu của chủ kho bảo thuế", "B": "Lưu giữ hàng hóa tiêu thụ nội địa đã nộp đầy đủ các loại thuế", "C": "Phân phối bán lẻ trực tiếp hàng tiêu dùng nhanh tới tay người tiêu dùng", "D": "Bảo quản tạm thời hàng hóa sản xuất trong nước không liên quan xuất nhập khẩu"}, "answer": "A", "explanation": "Đáp án gốc: Vật tư nhập khẩu đã được thông quan nhưng chưa nộp thuế để sản xuất hàng hóa xuất khẩu của chủ kho bảo thuế. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 64, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 68 (Trang 83)", "question": "Hệ thống kho phân tán phù hợp với loại hàng nào?", "options": {"A": "Lượng mua ít", "B": "Hàng có giá trị cao, ít điểm tiêu thụ", "C": "Hàng đặt sản xuất theo đơn đặc biệt", "D": "Hàng công nghiệp nặng chỉ giao tại một nhà máy"}, "answer": "A", "explanation": "Đáp án gốc: Lượng mua ít (trùng nội dung Câu 59). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 65, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 69 (Trang 83)", "question": "Hàng hóa được chọn nhặt từ khu lưu trữ và ghép thành lô để chuyển đơn hàng đến KH:", "options": {"A": "Kho trung chuyển", "B": "Kho bảo thuế", "C": "Kho ngoại quan", "D": "Kho nguyên vật liệu thô"}, "answer": "A", "explanation": "Đáp án gốc (trang 84): Kho trung chuyển. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 66, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 70 (Trang 84)", "question": "Không đúng về sản xuất tinh gọn (Lean production):", "options": {"A": "Mức dự trữ lớn sẵn sàng đáp ứng nhu cầu sản xuất và tiêu thụ", "B": "Giúp giảm thời gian chu kì sản xuất", "C": "Nhằm mục tiêu giảm lãng phí trong sản xuất", "D": "Giúp giảm thiểu dự trữ ở mọi công đoạn"}, "answer": "A", "explanation": "Đáp án gốc: A. Mức dự trữ lớn sẵn sàng đáp ứng nhu cầu sản xuất và tiêu thụ (trùng nội dung Câu 55). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 67, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 71 (Trang 84)", "question": "Kho bãi có vai trò:", "options": {"A": "Giúp giảm chi phí vận tải; giúp giảm chi phí logistics và chi phí sản xuất", "B": "Chỉ làm phát sinh thêm chi phí mà không hỗ trợ quá trình sản xuất", "C": "Thay thế hoàn toàn hoạt động vận tải và thu mua vật tư", "D": "Loại bỏ hoàn toàn nhu cầu quản lý tồn kho của doanh nghiệp"}, "answer": "A", "explanation": "Đáp án gốc: Giúp giảm chi phí vận tải; Giúp giảm chi phí logistics và chi phí sản xuất. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 68, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 72 (Trang 84)", "question": "Giả sử nhà cung cấp có chiết khấu giá bán theo lượng đặt hàng và cước vận chuyển cũng sẽ được giảm nếu vận chuyển với số lượng lớn. Trong trường hợp này, lượng đặt hàng tối ưu là lượng đặt hàng thỏa mãn?", "options": {"A": "Tổng chi phí dự trữ, chi phí đặt hàng, chi phí mua hàng và chi phí vận tải nhỏ nhất", "B": "Chỉ có chi phí đặt hàng là nhỏ nhất", "C": "Chỉ có chi phí mua hàng là nhỏ nhất", "D": "Chỉ có chi phí dự trữ là nhỏ nhất"}, "answer": "A", "explanation": "Đáp án gốc: Tổng chi phí dự trữ, chi phí đặt hàng, chi phí mua hàng và chi phí vận tải nhỏ nhất. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 69, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 73 (Trang 84)", "question": "Đúng sản phẩm - đúng thời gian - đúng số lượng - đúng chất lượng - đúng chi phí - đúng địa điểm là mục tiêu của:", "options": {"A": "Quản trị chuỗi cung ứng", "B": "Quản trị nhân sự", "C": "Kế toán tài chính", "D": "Quản trị truyền thông"}, "answer": "A", "explanation": "Đáp án gốc: Quản trị chuỗi cung ứng. Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 70, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 74 (Trang 84)", "question": "Mặc dù có một số khái niệm khác nhau về logistics, nhưng các khái niệm này đều có điểm chung là đề cập tới (hoặc hàm chứa) thuật ngữ then chốt sau?", "options": {"A": "Quản lý (lập kế hoạch, tổ chức thực hiện và kiểm soát)", "B": "Dòng dịch chuyển và lưu trữ vật tư", "C": "Tối ưu (7R)", "D": "Cả 3 đáp án đúng"}, "answer": "D", "explanation": "Đáp án gốc: Cả 3 đáp án đúng (trùng nội dung Câu 4). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}, {"id": 71, "section": "Ôn tập 1 đáp án", "category": "review_key", "source_ref": "Câu 75 (Trang 84)", "question": "Hạng mục nào sau đây Không được tính vào chi phí dự trữ (inventory carrying cost)?", "options": {"A": "Chi phí cơ hội của việc sử dụng vốn cho dự trữ", "B": "Chi phí bảo hiểm và thuế đối với hàng tồn kho", "C": "Chi phí lưu kho và bảo quản hàng hóa", "D": "Chi phí rủi ro do hư hỏng, hao hụt, lỗi thời hàng tồn kho"}, "answer": "A", "explanation": "Đáp án gốc: Chi phí cơ hội của việc sử dụng vốn cho dự trữ (trùng nội dung Câu 44). Tài liệu gốc chỉ ghi đáp án đúng; 3 phương án nhiễu được bổ sung để luyện tập trắc nghiệm."}]};

  const FILTER_DEFS = [
    { id: "all", label: "Tất cả", match: () => true },
    { id: "full_mcq", label: "Trắc nghiệm đầy đủ", match: (q) => q.category === "full_mcq" },
    { id: "review_key", label: "Ôn tập 1 đáp án", match: (q) => q.category === "review_key" }
  ];

  const LETTER_REF_RE = /\b[A-F]\b|\([a-f]\)/;
  const PIN_LAST_OPT_RE = /(tất cả|cả \d|câu trên|nói trên|đều đúng|đều sai|không câu nào|không có câu nào|không trường hợp nào|không có phương án nào)/i;

  let quizData = DEFAULT_QUIZ_DATA;
  let activeFilter = "all";
  let session = null;
  let lastResult = null;
  let gridOpen = false;

  const el = {
    title: document.getElementById("quiz-title"),
    tabQuiz: document.getElementById("tab-quiz"),
    tabHistory: document.getElementById("tab-history"),
    historyCount: document.getElementById("history-count"),
    jsonInput: document.getElementById("json-input"),

    viewQuiz: document.getElementById("view-quiz"),
    viewHistory: document.getElementById("view-history"),

    filterBar: document.getElementById("filter-bar"),
    progressText: document.getElementById("progress-text"),
    scoreLive: document.getElementById("score-live"),
    progressFill: document.getElementById("progress-fill"),

    questionCard: document.getElementById("question-card"),
    questionCounter: document.getElementById("question-counter"),
    questionGrid: document.getElementById("question-grid"),
    questionText: document.getElementById("question-text"),
    optionsList: document.getElementById("options-list"),
    explanationBox: document.getElementById("explanation-box"),

    btnGridToggle: document.getElementById("btn-grid-toggle"),
    btnShuffle: document.getElementById("btn-shuffle"),
    btnReset: document.getElementById("btn-reset"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnFinish: document.getElementById("btn-finish"),

    resultCard: document.getElementById("result-card"),
    resultSummary: document.getElementById("result-summary"),
    resultMeta: document.getElementById("result-meta"),
    btnReviewWrong: document.getElementById("btn-review-wrong"),
    btnReviewAll: document.getElementById("btn-review-all"),
    btnRestart: document.getElementById("btn-restart"),
    resultReview: document.getElementById("result-review"),

    btnClearHistory: document.getElementById("btn-clear-history"),
    historyList: document.getElementById("history-list"),
    historyDetail: document.getElementById("history-detail")
  };

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getHistory() {
    const list = safeReadStorage(STORAGE_HISTORY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveHistory(list) {
    safeWriteStorage(STORAGE_HISTORY, list);
    el.historyCount.textContent = String(list.length);
  }

  function hasCategories() {
    return quizData.questions.some((q) => Boolean(q.category));
  }

  function getFilteredQuestions(filterId = activeFilter) {
    if (!hasCategories() || filterId === "all") {
      return quizData.questions;
    }
    const def = FILTER_DEFS.find((d) => d.id === filterId);
    if (!def) return quizData.questions;
    const matched = quizData.questions.filter(def.match);
    return matched.length > 0 ? matched : quizData.questions;
  }

  function getFilterLabel(filterId = activeFilter) {
    const def = FILTER_DEFS.find((d) => d.id === filterId);
    return def ? def.label : "Tất cả";
  }

  function getQuestionById(id) {
    return quizData.questions.find((q) => q.id === id);
  }

  function buildOptionOrderForQuestion(q) {
    const keys = Object.keys(q.options);
    if (keys.length <= 2) return keys;
    const vals = keys.map((k) => String(q.options[k] || ""));
    if (vals.some((v) => LETTER_REF_RE.test(v))) {
      return keys;
    }
    const pinned = [];
    const movable = [];
    keys.forEach((k) => {
      const text = String(q.options[k] || "");
      if (PIN_LAST_OPT_RE.test(text)) {
        pinned.push(k);
      } else {
        movable.push(k);
      }
    });
    if (movable.length <= 1) return keys;
    return [...shuffleArray(movable), ...pinned];
  }

  function buildOptionMapForQuestion(q) {
    const origKeys = Object.keys(q.options);
    const shuffledOrigKeys = buildOptionOrderForQuestion(q);
    const displayToOrig = {};
    origKeys.forEach((dispKey, idx) => {
      displayToOrig[dispKey] = shuffledOrigKeys[idx];
    });
    return displayToOrig;
  }

  function buildOptionMaps(pool) {
    const maps = {};
    pool.forEach((q) => {
      maps[q.id] = buildOptionMapForQuestion(q);
    });
    return maps;
  }

  function getDisplayOptionPairs(q) {
    const origKeys = Object.keys(q.options);
    const map = session && session.optionMaps && session.optionMaps[q.id];
    if (map) {
      const mappedOrigKeys = origKeys.map((dispKey) => map[dispKey]).filter(Boolean);
      if (mappedOrigKeys.length === origKeys.length) {
        return origKeys.map((dispKey) => ({
          dispKey,
          origKey: map[dispKey],
          text: q.options[map[dispKey]]
        }));
      }
    }
    return origKeys.map((origKey) => ({
      dispKey: origKey,
      origKey,
      text: q.options[origKey]
    }));
  }

  function getDisplayedKeyForOrig(q, origKey) {
    if (!origKey) return null;
    const pairs = getDisplayOptionPairs(q);
    const found = pairs.find((p) => p.origKey === origKey);
    return found ? found.dispKey : origKey;
  }

  function sessionStorageKey() {
    return `${STORAGE_SESSION_PREFIX}${activeFilter}`;
  }

  function createSession(shuffleQuestions = false) {
    const pool = getFilteredQuestions();
    const baseOrder = pool.map((q) => q.id);
    let order = baseOrder;
    if (shuffleQuestions && baseOrder.length > 1) {
      order = shuffleArray(baseOrder);
      if (order.every((id, idx) => id === baseOrder[idx])) {
        [order[0], order[order.length - 1]] = [order[order.length - 1], order[0]];
      }
    }
    return {
      order,
      index: 0,
      answers: {},
      optionMaps: buildOptionMaps(pool),
      startedAt: Date.now()
    };
  }

  function persistSession() {
    safeWriteStorage(sessionStorageKey(), session);
  }

  function loadOrCreateSession() {
    const pool = getFilteredQuestions();
    const validIds = new Set(pool.map((q) => q.id));
    const saved = safeReadStorage(sessionStorageKey(), null);
    if (
      saved &&
      Array.isArray(saved.order) &&
      saved.order.length === pool.length &&
      saved.order.every((id) => validIds.has(id))
    ) {
      const answers = saved.answers && typeof saved.answers === "object" ? saved.answers : {};
      const optionMaps = saved.optionMaps && typeof saved.optionMaps === "object" ? saved.optionMaps : {};
      let updatedMaps = false;
      pool.forEach((q) => {
        if (!optionMaps[q.id] && !answers[q.id]) {
          optionMaps[q.id] = buildOptionMapForQuestion(q);
          updatedMaps = true;
        }
      });
      session = {
        order: saved.order,
        index: Math.min(Math.max(0, Number(saved.index) || 0), saved.order.length - 1),
        answers,
        optionMaps,
        startedAt: Number(saved.startedAt) || Date.now()
      };
      if (updatedMaps) persistSession();
    } else {
      session = createSession(false);
      persistSession();
    }
  }

  function computeStats() {
    const total = session.order.length;
    let answered = 0;
    let correct = 0;
    for (const qid of session.order) {
      const chosen = session.answers[qid];
      if (chosen) {
        answered++;
        const q = getQuestionById(qid);
        if (q && chosen === q.answer) correct++;
      }
    }
    return { total, answered, correct, wrong: answered - correct };
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m > 0 ? `${m}p ${String(r).padStart(2, "0")}s` : `${r}s`;
  }

  function formatDate(ts) {
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderFilterBar() {
    if (!hasCategories()) {
      el.filterBar.classList.add("hidden");
      el.filterBar.textContent = "";
      return;
    }
    el.filterBar.classList.remove("hidden");
    el.filterBar.textContent = "";

    FILTER_DEFS.forEach((def) => {
      const count = quizData.questions.filter(def.match).length;
      if (count === 0) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${def.id === activeFilter ? " active" : ""}`;
      btn.textContent = `${def.label} (${count})`;
      btn.addEventListener("click", () => {
        if (activeFilter === def.id) return;
        activeFilter = def.id;
        el.resultCard.classList.add("hidden");
        el.questionCard.classList.remove("hidden");
        loadOrCreateSession();
        renderFilterBar();
        renderQuestion();
      });
      el.filterBar.appendChild(btn);
    });
  }

  function renderProgress() {
    const { total, answered, correct, wrong } = computeStats();
    const pct = total ? Math.round((answered / total) * 100) : 0;
    el.progressText.textContent = `Đã làm: ${answered} / ${total} (${pct}%)`;
    el.scoreLive.textContent = `Đúng: ${correct} · Sai: ${wrong}`;
    el.progressFill.style.width = `${pct}%`;
  }

  function renderGrid() {
    el.questionGrid.classList.toggle("hidden", !gridOpen);
    if (!gridOpen) return;
    el.questionGrid.textContent = "";
    session.order.forEach((qid, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-item";
      btn.textContent = String(idx + 1);
      if (idx === session.index) btn.classList.add("current");
      const chosen = session.answers[qid];
      if (chosen) {
        const q = getQuestionById(qid);
        btn.classList.add(q && chosen === q.answer ? "correct" : "wrong");
      }
      btn.addEventListener("click", () => {
        session.index = idx;
        persistSession();
        renderQuestion();
      });
      el.questionGrid.appendChild(btn);
    });
  }

  function renderQuestion() {
    const total = session.order.length;
    const qid = session.order[session.index];
    const q = getQuestionById(qid);
    if (!q) return;

    const refTag = q.source_ref ? ` · ${q.source_ref}` : "";
    const sectionTag = q.section ? ` · ${q.section}` : "";
    el.questionCounter.textContent = `Câu ${session.index + 1} / ${total} (Mã #${q.id}${refTag}${sectionTag})`;
    el.questionText.textContent = q.question;

    const chosenOrig = session.answers[qid];
    const pairs = getDisplayOptionPairs(q);
    el.optionsList.textContent = "";

    pairs.forEach(({ dispKey, origKey, text }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = `${dispKey}.`;

      const textSpan = document.createElement("span");
      textSpan.textContent = text;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      if (chosenOrig) {
        btn.disabled = true;
        if (origKey === q.answer) {
          btn.classList.add("correct");
        } else if (origKey === chosenOrig) {
          btn.classList.add("wrong");
        }
      } else {
        btn.addEventListener("click", () => selectAnswer(qid, origKey));
      }

      el.optionsList.appendChild(btn);
    });

    if (chosenOrig) {
      const shownAnswerKey = getDisplayedKeyForOrig(q, q.answer);
      el.explanationBox.textContent = q.explanation
        ? `Đáp án đúng: ${shownAnswerKey}. ${q.explanation}`
        : `Đáp án đúng: ${shownAnswerKey}.`;
      el.explanationBox.classList.remove("hidden");
    } else {
      el.explanationBox.textContent = "";
      el.explanationBox.classList.add("hidden");
    }

    el.btnPrev.disabled = session.index === 0;
    el.btnNext.disabled = session.index === total - 1;

    renderProgress();
    renderGrid();
  }

  function selectAnswer(qid, origKey) {
    if (session.answers[qid]) return;
    session.answers[qid] = origKey;
    persistSession();
    renderQuestion();
  }

  function finishAttempt() {
    const stats = computeStats();
    if (stats.answered === 0) {
      alert("Bạn chưa chọn đáp án nào.");
      return;
    }
    if (stats.answered < stats.total) {
      const ok = confirm(`Bạn mới làm ${stats.answered}/${stats.total} câu. Vẫn nộp bài và lưu kết quả?`);
      if (!ok) return;
    }

    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const percent = Math.round((stats.correct / stats.total) * 100);

    const items = session.order.map((qid) => {
      const q = getQuestionById(qid);
      const chosenOrig = session.answers[qid] || null;
      const chosenDisp = getDisplayedKeyForOrig(q, chosenOrig);
      const answerDisp = getDisplayedKeyForOrig(q, q.answer);
      return {
        id: q.id,
        question: q.question,
        chosen: chosenDisp,
        chosenText: chosenOrig ? q.options[chosenOrig] : "Chưa trả lời",
        answer: answerDisp,
        answerText: q.options[q.answer],
        explanation: q.explanation || "",
        isCorrect: chosenOrig === q.answer
      };
    });

    const baseTitle = (quizData.metadata && quizData.metadata.title) || "Bài kiểm tra";
    const filterSuffix = hasCategories() ? ` (${getFilterLabel()})` : "";

    const record = {
      id: Date.now(),
      finishedAt: Date.now(),
      title: `${baseTitle}${filterSuffix}`,
      filterLabel: hasCategories() ? getFilterLabel() : "",
      score: stats.correct,
      answered: stats.answered,
      total: stats.total,
      percent,
      durationSec,
      items
    };

    const history = getHistory();
    history.unshift(record);
    saveHistory(history);

    lastResult = record;
    showResult(record);
  }

  function showResult(record) {
    el.questionCard.classList.add("hidden");
    el.resultCard.classList.remove("hidden");
    el.resultSummary.textContent = `${record.score} / ${record.total} câu đúng (${record.percent}%)`;
    const partInfo = record.filterLabel ? `Phần: ${record.filterLabel} · ` : "";
    el.resultMeta.textContent = `${partInfo}Đã trả lời: ${record.answered}/${record.total} · Thời gian: ${formatDuration(record.durationSec)} · ${formatDate(record.finishedAt)}`;
    el.resultReview.classList.add("hidden");
    el.resultReview.textContent = "";
  }

  function renderReviewList(container, items, onlyWrong) {
    const filtered = onlyWrong ? items.filter((it) => !it.isCorrect) : items;
    container.textContent = "";
    container.classList.remove("hidden");

    if (filtered.length === 0) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = onlyWrong ? "Không có câu sai." : "Không có dữ liệu.";
      container.appendChild(p);
      return;
    }

    filtered.forEach((it) => {
      const box = document.createElement("div");
      box.className = `review-item ${it.isCorrect ? "correct" : "wrong"}`;

      const qEl = document.createElement("p");
      qEl.className = "review-q";
      qEl.textContent = `Câu #${it.id}: ${it.question}`;

      const ansEl = document.createElement("p");
      ansEl.className = "review-meta";
      ansEl.textContent = `Bạn chọn: ${it.chosen ? `${it.chosen}. ${it.chosenText}` : "Chưa trả lời"}`;

      const rightEl = document.createElement("p");
      rightEl.className = "review-meta";
      rightEl.textContent = `Đáp án đúng: ${it.answer}. ${it.answerText}`;

      box.appendChild(qEl);
      box.appendChild(ansEl);
      box.appendChild(rightEl);

      if (it.explanation) {
        const expEl = document.createElement("p");
        expEl.className = "review-meta";
        expEl.textContent = `Giải thích: ${it.explanation}`;
        box.appendChild(expEl);
      }

      container.appendChild(box);
    });
  }

  function renderHistory() {
    const history = getHistory();
    el.historyCount.textContent = String(history.length);
    el.historyList.textContent = "";
    el.historyDetail.classList.add("hidden");
    el.historyDetail.textContent = "";

    if (history.length === 0) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = "Chưa có lần làm bài nào được lưu.";
      el.historyList.appendChild(p);
      return;
    }

    const table = document.createElement("table");
    table.className = "history-table";
    table.innerHTML =
      "<thead><tr><th>Lần</th><th>Thời gian</th><th>Phần</th><th>Kết quả</th><th>Thời lượng</th><th></th></tr></thead>";
    const tbody = document.createElement("tbody");

    history.forEach((rec, idx) => {
      const tr = document.createElement("tr");

      const tdNo = document.createElement("td");
      tdNo.textContent = String(history.length - idx);

      const tdDate = document.createElement("td");
      tdDate.textContent = formatDate(rec.finishedAt);

      const tdPart = document.createElement("td");
      tdPart.textContent = rec.filterLabel || "Tất cả";

      const tdScore = document.createElement("td");
      tdScore.textContent = `${rec.score}/${rec.total} (${rec.percent}%)`;

      const tdDur = document.createElement("td");
      tdDur.textContent = formatDuration(rec.durationSec);

      const tdAct = document.createElement("td");
      const btnWrong = document.createElement("button");
      btnWrong.type = "button";
      btnWrong.className = "text-btn";
      btnWrong.textContent = "Xem câu sai";
      btnWrong.addEventListener("click", () => {
        renderReviewList(el.historyDetail, rec.items || [], true);
      });

      const sep = document.createTextNode(" · ");

      const btnAll = document.createElement("button");
      btnAll.type = "button";
      btnAll.className = "text-btn";
      btnAll.textContent = "Tất cả";
      btnAll.addEventListener("click", () => {
        renderReviewList(el.historyDetail, rec.items || [], false);
      });

      tdAct.appendChild(btnWrong);
      tdAct.appendChild(sep);
      tdAct.appendChild(btnAll);

      tr.append(tdNo, tdDate, tdPart, tdScore, tdDur, tdAct);
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    el.historyList.appendChild(table);
  }

  function switchTab(name) {
    const isQuiz = name === "quiz";
    el.tabQuiz.classList.toggle("active", isQuiz);
    el.tabHistory.classList.toggle("active", !isQuiz);
    el.viewQuiz.classList.toggle("hidden", !isQuiz);
    el.viewHistory.classList.toggle("hidden", isQuiz);
    if (!isQuiz) renderHistory();
  }

  function startNewRun(shuffleQuestions = false) {
    session = createSession(shuffleQuestions);
    persistSession();
    el.resultCard.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    renderQuestion();
  }

  function normalizeLoadedJson(parsed) {
    const rawList = Array.isArray(parsed) ? parsed : parsed && parsed.questions;
    if (!Array.isArray(rawList) || rawList.length === 0) {
      throw new Error("File JSON không có mảng questions hợp lệ.");
    }
    const questions = rawList.map((q, idx) => {
      if (!q || !q.question || !q.options || !q.answer) {
        throw new Error(`Câu thứ ${idx + 1} thiếu dữ liệu bắt buộc.`);
      }
      return {
        id: q.id !== undefined ? q.id : idx + 1,
        section: q.section ? String(q.section) : "",
        source_ref: q.source_ref ? String(q.source_ref) : "",
        category: q.category ? String(q.category) : "",
        question: String(q.question),
        options: q.options,
        answer: String(q.answer),
        explanation: q.explanation ? String(q.explanation) : ""
      };
    });
    return {
      metadata: parsed.metadata || { title: "Bộ câu hỏi tùy chỉnh" },
      questions
    };
  }

  // Event bindings
  el.tabQuiz.addEventListener("click", () => switchTab("quiz"));
  el.tabHistory.addEventListener("click", () => switchTab("history"));

  el.btnGridToggle.addEventListener("click", () => {
    gridOpen = !gridOpen;
    renderGrid();
  });

  el.btnShuffle.addEventListener("click", () => {
    const stats = computeStats();
    if (stats.answered > 0 && !confirm("Trộn lại đề sẽ bắt đầu lượt mới. Tiếp tục?")) return;
    startNewRun(true);
  });

  el.btnReset.addEventListener("click", () => {
    const stats = computeStats();
    if (stats.answered > 0 && !confirm("Làm lại từ đầu sẽ xóa các đáp án đang chọn?")) return;
    startNewRun(false);
  });

  el.btnPrev.addEventListener("click", () => {
    if (session.index > 0) {
      session.index--;
      persistSession();
      renderQuestion();
    }
  });

  el.btnNext.addEventListener("click", () => {
    if (session.index < session.order.length - 1) {
      session.index++;
      persistSession();
      renderQuestion();
    }
  });

  el.btnFinish.addEventListener("click", finishAttempt);
  el.btnRestart.addEventListener("click", () => startNewRun(false));
  el.btnReviewWrong.addEventListener("click", () => {
    if (lastResult) renderReviewList(el.resultReview, lastResult.items, true);
  });
  el.btnReviewAll.addEventListener("click", () => {
    if (lastResult) renderReviewList(el.resultReview, lastResult.items, false);
  });

  el.btnClearHistory.addEventListener("click", () => {
    if (getHistory().length === 0) return;
    if (!confirm("Xóa toàn bộ lịch sử làm bài?")) return;
    saveHistory([]);
    renderHistory();
  });

  el.jsonInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        quizData = normalizeLoadedJson(parsed);
        activeFilter = "all";
        el.title.textContent = (quizData.metadata && quizData.metadata.title) || file.name;
        renderFilterBar();
        startNewRun(false);
        switchTab("quiz");
      } catch (err) {
        alert(`Không đọc được file JSON: ${err.message}`);
      } finally {
        el.jsonInput.value = "";
      }
    };
    reader.readAsText(file, "utf-8");
  });

  document.addEventListener("keydown", (e) => {
    if (el.viewQuiz.classList.contains("hidden") || el.questionCard.classList.contains("hidden")) {
      return;
    }
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (e.key === "ArrowLeft") {
      el.btnPrev.click();
    } else if (e.key === "ArrowRight") {
      el.btnNext.click();
    } else {
      const map = {
        "1": "A", "2": "B", "3": "C", "4": "D", "5": "E", "6": "F",
        a: "A", b: "B", c: "C", d: "D", e: "E", f: "F"
      };
      const chosenDispKey = map[e.key.toLowerCase()];
      if (chosenDispKey) {
        const qid = session.order[session.index];
        const q = getQuestionById(qid);
        if (q) {
          const pair = getDisplayOptionPairs(q).find((p) => p.dispKey === chosenDispKey);
          if (pair) selectAnswer(qid, pair.origKey);
        }
      }
    }
  });

  // Init
  el.historyCount.textContent = String(getHistory().length);
  renderFilterBar();
  loadOrCreateSession();
  renderQuestion();
})();
