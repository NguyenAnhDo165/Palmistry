export const LINE_META = {
  tri_dao: { name: "Trí đạo", subtitle: "Tư duy & trực giác", color: "#d8b86d" },
  sinh_dao: { name: "Sinh đạo", subtitle: "Năng lượng & nhịp sống", color: "#d07058" },
  tam_dao: { name: "Tâm đạo", subtitle: "Cảm xúc & kết nối", color: "#bd6680" },
  van_menh: { name: "Vận mệnh đạo", subtitle: "Lựa chọn & hướng đi", color: "#79a19b" },
  thai_duong: { name: "Thái dương đạo", subtitle: "Biểu đạt & dấu ấn", color: "#cb9e45" },
};

const LENGTH_READINGS = {
  tri_dao: {
    short: "Trí đạo hiện khá ngắn trong vùng quan sát. Theo cách luận giải truyền thống, điều này gợi một lối tư duy nhanh, trực diện và thiên về hành động: bạn thường muốn nắm phần cốt lõi rồi thử ngay trong thực tế thay vì chuẩn bị quá lâu. Ưu điểm là khả năng quyết định dứt khoát; điểm cần cân bằng là dành thêm thời gian cho những vấn đề nhiều lớp, nơi câu trả lời đầu tiên chưa chắc đã là câu trả lời đầy đủ.",
    medium: "Trí đạo có độ dài vừa, cho thấy nhịp tư duy cân bằng giữa tập trung và linh hoạt. Bạn có thể đào sâu khi vấn đề đủ quan trọng, nhưng vẫn biết dừng lại để chuyển sang hành động khi đã có lượng thông tin hợp lý. Cách vận hành này phù hợp với những công việc cần vừa phân tích vừa thích nghi; chìa khóa là nhận ra lúc nào nên tiếp tục nghiên cứu và lúc nào một thử nghiệm nhỏ sẽ mang lại nhiều dữ kiện hơn.",
    long: "Trí đạo kéo dài rõ qua lòng bàn tay. Cách luận truyền thống liên hệ nét này với khả năng tập trung lâu, suy xét nhiều góc và theo đuổi một câu hỏi đến tận gốc. Bạn dễ phát huy trong nghiên cứu, chiến lược hoặc công việc cần tư duy hệ thống; tuy nhiên, chiều sâu đôi khi cũng khiến quyết định bị trì hoãn. Đặt một mốc thời gian cho việc phân tích sẽ giúp kiến thức được chuyển thành hành động thay vì tiếp tục xoay vòng trong đầu.",
  },
  sinh_dao: {
    short: "Sinh đạo được đo là ngắn hơn vùng tham chiếu. Trong thuật xem tay, độ dài này không nói về tuổi thọ; nó thường được đọc như xu hướng dùng năng lượng theo từng đợt, thích thay đổi nhịp và cần nhiều khoảng tái tạo. Bạn có thể làm rất tốt khi tập trung vào một chặng rõ ràng rồi nghỉ thực sự. Thay vì cố duy trì cường độ đều như người khác, hãy thiết kế lịch sống theo chu kỳ và bảo vệ những khoảng hồi phục của mình.",
    medium: "Sinh đạo có độ dài vừa, gợi một nguồn năng lượng tương đối ổn định nhưng vẫn nhạy với môi trường và cảm hứng. Bạn thường đủ sức theo đuổi mục tiêu dài hơi nếu hành trình có các cột mốc nhỏ và không trở nên quá đơn điệu. Sự cân bằng đến từ việc xen kẽ thói quen quen thuộc với trải nghiệm mới vừa đủ; khi cơ thể và tinh thần gửi tín hiệu cần chậm lại, lắng nghe sớm sẽ hiệu quả hơn chờ đến lúc hoàn toàn cạn sức.",
    long: "Sinh đạo trải dài qua phần lớn vùng đo, thường được luận như sức bền, khả năng hồi phục và xu hướng gắn bó lâu với điều mình coi trọng. Bạn có thể mang một dự án hoặc mối quan hệ qua nhiều mùa thay đổi mà không dễ bỏ cuộc. Sức bền ấy là lợi thế, nhưng đừng để nó biến thành thói quen chịu đựng mọi thứ chỉ vì đã đầu tư nhiều; định kỳ xem lại hướng đi giúp sự kiên trì phục vụ đúng mục tiêu.",
  },
  tam_dao: {
    short: "Tâm đạo xuất hiện trên một đoạn tương đối ngắn. Cách đọc truyền thống thường gắn nét này với việc giữ cảm xúc cô đọng, thực tế và ít phô bày: bạn có thể quan tâm sâu nhưng thể hiện bằng hành động cụ thể hơn những lời lãng mạn. Người khác đôi khi chưa kịp nhận ra điều bạn đang trao đi, vì vậy một câu nói rõ ràng về nhu cầu và tình cảm sẽ giúp sự chân thành không bị hiểu nhầm thành khoảng cách.",
    medium: "Tâm đạo có độ dài vừa, cho thấy xu hướng cân bằng giữa nhu cầu kết nối và khoảng trời riêng. Bạn có thể mở lòng, chăm sóc mối quan hệ nhưng vẫn muốn mỗi người giữ được bản sắc và nhịp sống của mình. Đây là nền tảng tốt cho sự gắn bó lành mạnh; điều đáng lưu ý là đừng chỉ cố giữ hòa khí. Những cuộc trò chuyện thẳng thắn, kể cả khi hơi khó, thường giúp tình cảm của bạn trở nên thật và bền hơn.",
    long: "Tâm đạo kéo dài rõ qua vùng trên lòng bàn tay, thường được liên hệ với đời sống tình cảm phong phú và khả năng đầu tư sâu vào các mối quan hệ. Bạn dễ nhớ những điều tinh tế, đặt nhiều ý nghĩa vào sự kết nối và muốn đồng hành lâu dài khi đã tin tưởng. Sự rộng mở này là một món quà, miễn là bạn giữ ranh giới đủ rõ để không gánh thay cảm xúc của người khác hoặc quên mất nhu cầu riêng của mình.",
  },
  van_menh: {
    short: "Vận mệnh đạo được nhận diện trên một đoạn ngắn, gợi rằng đường nghề nghiệp hoặc hướng sống của bạn ít bị đóng khung bởi một kế hoạch duy nhất. Bạn có thể thay đổi vai trò, thử nhiều lĩnh vực hoặc chỉ nhìn rõ bước tiếp theo khi đã đi đến gần nó. Đây không phải dấu hiệu thiếu định hướng; lợi thế nằm ở khả năng tự viết lại hành trình. Hãy lưu giữ những kỹ năng có thể chuyển giao để mỗi lần đổi hướng vẫn kế thừa được chương trước.",
    medium: "Vận mệnh đạo có độ dài vừa, thường được đọc như sự kết hợp giữa định hướng cá nhân và ảnh hưởng từ hoàn cảnh. Bạn có vài mục tiêu tương đối rõ nhưng vẫn sẵn sàng điều chỉnh khi cơ hội, con người hoặc ưu tiên sống thay đổi. Con đường phù hợp không cần hoàn toàn cố định; một kế hoạch theo từng giai đoạn từ một đến ba năm sẽ cho bạn đủ cấu trúc để tiến lên mà vẫn giữ không gian cho những bước ngoặt có giá trị.",
    long: "Vận mệnh đạo chạy dài theo trục lòng bàn tay, thường gợi cảm giác sớm có một hướng đi, trách nhiệm hoặc tiếng gọi muốn theo đuổi lâu dài. Khi đã xác định điều có ý nghĩa, bạn có khả năng tổ chức cuộc sống quanh mục tiêu đó và tích lũy thành tựu theo thời gian. Hãy nhớ rằng một đường dài không bắt buộc chỉ có một nghề; điều cốt lõi có thể là một chủ đề xuyên suốt, còn hình thức thể hiện vẫn được phép trưởng thành và thay đổi.",
  },
  thai_duong: {
    short: "Thái dương đạo hiện khá ngắn, thường được luận như một dấu ấn cá nhân kín đáo hoặc nở muộn. Bạn có thể ưu tiên chất lượng của công việc hơn sự chú ý, và cảm thấy không cần quảng bá điều mình làm quá nhiều. Tuy nhiên, giá trị chỉ có cơ hội gặp đúng người khi được nhìn thấy. Một cách chia sẻ nhỏ, đều và phù hợp với tính cách sẽ giúp sự công nhận đến tự nhiên mà không buộc bạn phải biến mình thành người thích sân khấu.",
    medium: "Thái dương đạo có độ dài vừa, gợi khả năng biểu đạt và được ghi nhận phát triển rõ khi bạn tìm đúng môi trường. Bạn không nhất thiết luôn muốn đứng ở trung tâm, nhưng sẵn sàng bước ra khi có điều thật sự đáng nói hoặc một sản phẩm đủ tự hào. Hãy xây nhịp sáng tạo bền thay vì chờ cảm hứng hoàn hảo; sự hiện diện nhất quán sẽ giúp người khác nhận ra phong cách riêng của bạn theo thời gian.",
    long: "Thái dương đạo kéo dài qua phần lớn vùng quan sát, thường được liên hệ với nhu cầu biểu đạt mạnh và khả năng để lại dấu ấn qua sáng tạo, chuyên môn hoặc phong cách cá nhân. Bạn có thể phát triển tốt khi công việc cho phép tên tuổi gắn với thành quả cụ thể. Sự công nhận là động lực chính đáng, nhưng nền móng bền nhất vẫn là niềm vui làm nghề và tiêu chuẩn bên trong—những thứ còn lại khi ánh nhìn bên ngoài thay đổi.",
  },
};

export function getLengthReading(line, category) {
  return LENGTH_READINGS[line]?.[category] ?? "Chưa đủ dữ liệu để luận giải độ dài của đường này.";
}
