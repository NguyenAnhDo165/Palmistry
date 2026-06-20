const MASTER_NUMBERS = new Set([11, 22, 33]);
const LETTER_VALUES = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};
const VOWELS = new Set(["A", "E", "I", "O", "U", "Y"]);

export const METRIC_META = {
  lifePath: { name: "Đường đời", context: "Bài học lớn và nhịp phát triển xuyên suốt hành trình của bạn." },
  birthday: { name: "Ngày sinh", context: "Năng lực tự nhiên bạn thường mang theo ngay từ đầu." },
  attitude: { name: "Thái độ", context: "Ấn tượng đầu tiên và cách bạn phản ứng trước một tình huống mới." },
  personalYear: { name: "Năm cá nhân", context: "Chủ đề năng lượng nổi bật trong năm hiện tại." },
  expression: { name: "Sứ mệnh", context: "Tiềm năng, công cụ và cách bạn tạo giá trị trong thế giới." },
  soulUrge: { name: "Linh hồn", context: "Mong muốn thầm kín và điều thực sự nuôi dưỡng đời sống bên trong." },
  personality: { name: "Nhân cách", context: "Lớp năng lượng người khác thường cảm nhận khi tiếp xúc với bạn." },
  maturity: { name: "Trưởng thành", context: "Phẩm chất có xu hướng rõ nét hơn khi bạn tích lũy trải nghiệm." },
};

export const NUMBER_MEANINGS = {
  1: { title: "Người khởi xướng", keywords: "Độc lập · Tiên phong · Quyết đoán", text: "Năng lượng số 1 thúc đẩy bạn mở đường và tự mình đưa ý tưởng thành hành động. Bài học quan trọng là giữ bản lĩnh mà không khép mình trước sự hỗ trợ hoặc góc nhìn khác." },
  2: { title: "Người kết nối", keywords: "Tinh tế · Hợp tác · Thấu cảm", text: "Số 2 nhạy với sắc thái cảm xúc và có khả năng tạo hòa khí giữa nhiều phía. Khi ranh giới cá nhân đủ vững, sự mềm mại trở thành một dạng sức mạnh rất bền." },
  3: { title: "Người biểu đạt", keywords: "Sáng tạo · Giao tiếp · Lạc quan", text: "Số 3 mang nhu cầu chuyển trải nghiệm thành lời nói, hình ảnh hoặc niềm vui được chia sẻ. Kỷ luật nhẹ nhàng giúp nguồn cảm hứng của bạn không chỉ lóe sáng mà còn tạo thành tác phẩm." },
  4: { title: "Người kiến tạo", keywords: "Thực tế · Kỷ luật · Vững vàng", text: "Số 4 phát triển qua cấu trúc, trách nhiệm và những bước tiến có thể đo đếm. Thử chừa một khoảng cho tính linh hoạt để sự ổn định không vô tình biến thành khuôn cứng." },
  5: { title: "Người khám phá", keywords: "Tự do · Thích nghi · Trải nghiệm", text: "Số 5 học bằng chuyển động, thay đổi và va chạm trực tiếp với cuộc sống. Tự do có ý nghĩa nhất khi bạn chọn được vài cam kết đủ sâu để neo năng lượng phong phú của mình." },
  6: { title: "Người nuôi dưỡng", keywords: "Trách nhiệm · Chăm sóc · Hài hòa", text: "Số 6 hướng về gia đình, cộng đồng và vẻ đẹp của một môi trường được chăm chút. Bài học đi cùng là yêu thương mà không gánh thay, phụng sự mà vẫn dành chỗ cho chính mình." },
  7: { title: "Người chiêm nghiệm", keywords: "Phân tích · Nội tâm · Trực giác", text: "Số 7 cần chiều sâu, khoảng lặng và một lý do đủ thuyết phục trước khi tin tưởng. Khi kiến thức được đưa trở lại đời sống thực tế, sự chiêm nghiệm của bạn có thể soi sáng cho nhiều người." },
  8: { title: "Người điều hành", keywords: "Năng lực · Thành tựu · Quản trị", text: "Số 8 làm việc tốt với nguồn lực, mục tiêu lớn và những quyết định có sức nặng. Thành công bền vững đến khi quyền lực được sử dụng minh bạch và vật chất đi cùng một hệ giá trị rõ ràng." },
  9: { title: "Người nhân văn", keywords: "Bao dung · Lý tưởng · Hoàn tất", text: "Số 9 nhìn thấy câu chuyện rộng hơn bản thân và thường thôi thúc bạn đóng góp cho điều có ý nghĩa. Học cách khép lại đúng lúc giúp lòng trắc ẩn không biến thành sự lưu luyến hoặc hy sinh quá mức." },
  11: { title: "Người truyền cảm hứng", keywords: "Trực giác · Khai sáng · Nhạy cảm", text: "Số chủ đạo 11 khuếch đại trực giác và khả năng chạm tới cảm xúc của người khác. Hệ thần kinh nhạy cần nhịp sống có điểm neo; khi đứng vững, bạn có thể biến cảm nhận tinh tế thành nguồn cảm hứng rõ ràng." },
  22: { title: "Kiến trúc sư lớn", keywords: "Tầm nhìn · Kiến tạo · Ảnh hưởng", text: "Số chủ đạo 22 kết hợp tầm nhìn rộng với năng lực xây một điều hữu hình và lâu dài. Thay vì ôm cả công trình trong một lúc, sức mạnh của bạn mở ra khi chia lý tưởng thành hệ thống và từng bước thực tế." },
  33: { title: "Người phụng sự", keywords: "Chữa lành · Dẫn dắt · Từ bi", text: "Số chủ đạo 33 gắn với trách nhiệm nâng đỡ và khả năng dạy bằng sự hiện diện chân thành. Bài học cốt lõi là nuôi dưỡng bản thân trước, để lòng từ bi được trao đi từ sự đầy đặn thay vì kiệt sức." },
};

export const CORE_NUMBER_READINGS = {
  1: {
    overview: "Bạn thường muốn tự quyết cách mình sống và làm việc. Khi đã tin vào một ý tưởng, bạn có khả năng bắt đầu rất nhanh và kéo người khác ra khỏi trạng thái chần chừ. Điều làm bạn tỏa sáng không phải là hơn người khác, mà là dám đi bước đầu tiên khi chưa có sẵn con đường.",
    strengths: "Chủ động, rõ ràng, có tinh thần tiên phong và biết chịu trách nhiệm cho lựa chọn của mình.",
    balance: "Dễ tự ôm mọi việc, thiếu kiên nhẫn hoặc vô tình khiến người khác cảm thấy ý kiến của họ không được lắng nghe.",
    suggestion: "Mỗi tuần chọn một việc để tự dẫn dắt và một việc chủ động nhờ người khác hỗ trợ. Độc lập không có nghĩa là phải làm mọi thứ một mình.",
  },
  2: {
    overview: "Bạn nhạy với bầu không khí và thường nhận ra điều người khác cần trước khi họ nói thành lời. Bạn kết nối mọi người bằng sự mềm mại, kiên nhẫn và khả năng nhìn được nhiều phía. Giá trị của bạn thường nằm trong những điều tinh tế nhưng có sức giữ một tập thể ở lại với nhau.",
    strengths: "Lắng nghe tốt, biết hợp tác, tinh tế trong giao tiếp và có khả năng làm dịu xung đột.",
    balance: "Dễ chiều lòng người khác quá mức, ngại nói không hoặc để tâm trạng xung quanh ảnh hưởng mạnh đến mình.",
    suggestion: "Trước khi đồng ý một điều, hãy cho mình vài phút để hỏi: “Mình thật sự muốn hay chỉ sợ người khác thất vọng?”",
  },
  3: {
    overview: "Bạn có nhu cầu biến trải nghiệm thành lời nói, hình ảnh, câu chuyện hoặc niềm vui được chia sẻ. Khi được biểu đạt đúng cách, bạn mang lại cảm giác nhẹ nhõm và nhiều màu sắc cho môi trường xung quanh. Sự sáng tạo của bạn phát triển mạnh nhất khi có một nơi an toàn để thử, sai và tiếp tục làm.",
    strengths: "Giao tiếp tự nhiên, nhiều ý tưởng, có duyên truyền cảm hứng và nhìn thấy mặt sáng của vấn đề.",
    balance: "Dễ phân tán, bắt đầu nhiều hơn hoàn thành hoặc che cảm xúc thật bằng sự vui vẻ bên ngoài.",
    suggestion: "Chọn một hình thức biểu đạt và duy trì 20 phút mỗi ngày trong 30 ngày. Đều đặn sẽ đưa cảm hứng thành năng lực thật.",
  },
  4: {
    overview: "Bạn tin vào những điều có nền móng, có kế hoạch và có thể kiểm chứng bằng kết quả. Người khác thường tìm đến bạn khi cần sự ổn định, bởi bạn biết chia một việc lớn thành những bước nhỏ có thể thực hiện. Thành công của bạn thường không ồn ào nhưng bền, vì nó được xây bằng trách nhiệm và sự nhất quán.",
    strengths: "Thực tế, đáng tin, có tổ chức và đủ kiên trì để theo một mục tiêu đến cùng.",
    balance: "Dễ cứng với bản thân, khó thích nghi khi kế hoạch thay đổi hoặc coi nghỉ ngơi là dấu hiệu của sự lười biếng.",
    suggestion: "Trong mỗi kế hoạch, hãy chừa khoảng 20% cho thay đổi và nghỉ ngơi. Một hệ thống tốt cần đủ mềm để đi cùng đời sống thật.",
  },
  5: {
    overview: "Bạn lớn lên qua trải nghiệm, thay đổi và những lần bước khỏi điều quen thuộc. Sự tò mò giúp bạn thích nghi nhanh, kết nối với nhiều kiểu người và nhìn thấy cơ hội ở nơi người khác chỉ thấy bất ổn. Bạn cần cảm giác tự do, nhưng tự do bền nhất đến khi biết mình đang chọn điều gì chứ không chỉ chạy khỏi sự nhàm chán.",
    strengths: "Linh hoạt, giàu trải nghiệm, giao tiếp nhanh và có khả năng xoay xở tốt trong hoàn cảnh mới.",
    balance: "Dễ chán, đổi hướng quá sớm hoặc tìm cảm giác mới để né một việc cần kiên nhẫn giải quyết.",
    suggestion: "Giữ một cam kết quan trọng trong ít nhất 90 ngày, còn những phần khác có thể linh hoạt. Một chiếc neo nhỏ sẽ giúp bạn đi xa hơn.",
  },
  6: {
    overview: "Bạn thường để ý đến chất lượng của mối quan hệ, mái ấm và môi trường mà mọi người cùng chia sẻ. Bạn muốn chăm sóc, sửa chữa và làm cho mọi thứ trở nên hài hòa hơn. Khi không biến mình thành người phải cứu tất cả, sự tận tâm của bạn tạo ra cảm giác an toàn rất hiếm và đáng quý.",
    strengths: "Có trách nhiệm, biết chăm sóc, có gu thẩm mỹ và nghiêm túc với những người mình yêu thương.",
    balance: "Dễ ôm việc, kỳ vọng cao, can thiệp quá sâu hoặc cảm thấy có lỗi khi ưu tiên nhu cầu của chính mình.",
    suggestion: "Mỗi lần muốn giúp, hãy hỏi người kia cần được lắng nghe, góp ý hay hỗ trợ hành động. Đừng tự đoán rồi gánh thay họ.",
  },
  7: {
    overview: "Bạn không dễ hài lòng với câu trả lời bề mặt; bạn muốn hiểu bản chất, động cơ và điều nằm phía sau những gì đang thấy. Khoảng lặng là nơi bạn sắp xếp lại thế giới và nghe được trực giác của mình. Khi chia sẻ điều đã chiêm nghiệm bằng ngôn ngữ gần gũi, chiều sâu của bạn có thể giúp người khác nhìn một vấn đề hoàn toàn khác đi.",
    strengths: "Phân tích sâu, quan sát tinh, học độc lập tốt và có khả năng phát hiện điều người khác bỏ qua.",
    balance: "Dễ thu mình, suy nghĩ quá lâu, hoài nghi hoặc tạo khoảng cách khi chưa cảm thấy thật sự an toàn.",
    suggestion: "Sau mỗi giai đoạn tìm hiểu, hãy biến một điều đã học thành hành động nhỏ hoặc chia sẻ với một người. Kiến thức cần chạm đất để trở thành trí tuệ.",
  },
  8: {
    overview: "Bạn có khả năng nhìn thấy nguồn lực, mục tiêu và cách tổ chức mọi thứ để tạo ra kết quả lớn hơn. Bạn thường học nhiều qua trách nhiệm, tiền bạc, quyền quyết định và những bài toán thực tế. Khi tham vọng đi cùng sự minh bạch và công bằng, bạn không chỉ tạo thành tựu cho mình mà còn xây được cơ hội cho người khác.",
    strengths: "Quyết đoán, có tư duy quản trị, chịu được áp lực và biết biến kế hoạch thành kết quả cụ thể.",
    balance: "Dễ đo giá trị bản thân bằng thành tích, kiểm soát quá nhiều hoặc làm việc đến mức bỏ quên đời sống cảm xúc.",
    suggestion: "Đặt cả mục tiêu thành tựu lẫn mục tiêu chất lượng sống trong cùng một kế hoạch. Thành công không nên đổi bằng việc bạn không còn thời gian để sống.",
  },
  9: {
    overview: "Bạn dễ nhìn một câu chuyện rộng hơn lợi ích cá nhân và thường quan tâm đến điều có ý nghĩa cho nhiều người. Sự bao dung giúp bạn hiểu những hoàn cảnh rất khác mình, đồng thời tạo nhu cầu đóng góp hoặc chữa lành điều chưa trọn vẹn. Bài học lớn của bạn không chỉ là cho đi, mà còn là biết khép lại đúng lúc để năng lượng được đi tiếp.",
    strengths: "Nhân ái, có tầm nhìn rộng, giàu lý tưởng và biết biến trải nghiệm khó thành sự thấu hiểu.",
    balance: "Dễ hy sinh quá mức, ôm chuyện cũ, lý tưởng hóa người khác hoặc thất vọng khi thế giới không giống điều mình mong.",
    suggestion: "Chọn một việc đóng góp có giới hạn rõ về thời gian và sức lực. Cho đi bền vững luôn cần một phần năng lượng được giữ lại để nuôi mình.",
  },
  11: {
    overview: "Số 11 thường đi cùng trực giác mạnh và cảm giác bạn nhận được nhiều tín hiệu hơn mức dễ diễn tả bằng lời. Bạn có thể truyền cảm hứng qua ý tưởng, sự hiện diện hoặc cách nhìn rất riêng về con người. Khi chưa có điểm neo, độ nhạy này dễ biến thành căng thẳng; khi đứng vững, bạn giúp người khác nhìn thấy khả năng mà chính họ chưa nhận ra.",
    strengths: "Nhạy bén, giàu trực giác, có sức truyền cảm hứng và cảm nhận tốt những điều chưa được nói ra.",
    balance: "Dễ quá tải, lo âu, tự nghi ngờ hoặc sống giữa những kỳ vọng rất cao về bản thân.",
    suggestion: "Duy trì một thói quen đưa bạn về hiện tại như đi bộ, viết nhật ký hoặc làm việc bằng tay. Trực giác rõ nhất khi cơ thể cảm thấy an toàn.",
  },
  22: {
    overview: "Số 22 mang cả tầm nhìn lớn lẫn khả năng biến tầm nhìn ấy thành một hệ thống có thể hoạt động trong đời thật. Bạn có thể nhìn thấy công trình trong khi người khác mới chỉ thấy từng viên gạch. Áp lực thường đến từ việc mục tiêu quá lớn; sức mạnh xuất hiện khi bạn thôi cố hoàn thành tất cả một mình và bắt đầu xây đội ngũ, quy trình cùng từng giai đoạn rõ ràng.",
    strengths: "Có tầm nhìn, thực tế, tổ chức tốt và đủ bền để xây một điều có ảnh hưởng lâu dài.",
    balance: "Dễ choáng trước chính mục tiêu của mình, cầu toàn, kiểm soát hoặc trì hoãn vì sợ kết quả chưa đủ lớn.",
    suggestion: "Chia tầm nhìn thành kế hoạch 12 tuần và chỉ chọn ba ưu tiên. Việc lớn trở nên khả thi khi mỗi ngày đều có một viên gạch được đặt đúng chỗ.",
  },
  33: {
    overview: "Số 33 thường gắn với khả năng nâng đỡ, dạy dỗ và giúp người khác cảm thấy được nhìn thấy. Bạn có thể tạo ảnh hưởng sâu không chỉ bằng lời nói mà bằng cách mình hiện diện, chăm sóc và sống đúng điều tin tưởng. Trách nhiệm cảm xúc lớn dễ khiến bạn kiệt sức; sự phụng sự sáng suốt bắt đầu từ việc bạn không bỏ quên chính mình.",
    strengths: "Từ bi, có sức chữa lành, biết dẫn dắt bằng tình thương và truyền đạt điều khó theo cách dễ chạm tới người khác.",
    balance: "Dễ tự hy sinh, thấy mình phải cứu mọi người, nhận trách nhiệm không thuộc về mình hoặc đặt tiêu chuẩn đạo đức quá cao.",
    suggestion: "Trước khi trao đi, hãy kiểm tra ba điều: mình có đủ sức không, người kia có thật sự muốn nhận không và ranh giới của việc này nằm ở đâu.",
  },
};

export function reduceNumber(value, preserveMaster = true) {
  let number = Math.abs(Number(value)) || 0;
  while (number > 9 && !(preserveMaster && MASTER_NUMBERS.has(number))) {
    number = String(number).split("").reduce((sum, digit) => sum + Number(digit), 0);
  }
  return number;
}

export function normalizeVietnameseName(name) {
  return name
    .trim()
    .toUpperCase()
    .replace(/Đ/g, "D")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z]/g, "");
}

function sumLetters(letters, predicate = () => true) {
  return [...letters].reduce((sum, letter) => predicate(letter) ? sum + (LETTER_VALUES[letter] ?? 0) : sum, 0);
}

function isValidDate(day, month, year) {
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function buildNumerologyProfile(fullName, dayValue, monthValue, yearValue, currentYear = new Date().getFullYear()) {
  const day = Number(dayValue);
  const month = Number(monthValue);
  const year = Number(yearValue);
  const cleanName = normalizeVietnameseName(fullName);
  if (cleanName.length < 2) throw new Error("Hãy nhập họ và tên khai sinh đầy đủ hơn.");
  if (!Number.isInteger(year) || year < 1900 || year > new Date().getFullYear()) throw new Error("Năm sinh chưa hợp lệ.");
  if (!isValidDate(day, month, year)) throw new Error("Ngày sinh chưa tồn tại trong lịch. Hãy kiểm tra lại ngày và tháng.");

  const expressionRaw = sumLetters(cleanName);
  const soulRaw = sumLetters(cleanName, (letter) => VOWELS.has(letter));
  const personalityRaw = sumLetters(cleanName, (letter) => !VOWELS.has(letter));
  if (!soulRaw || !personalityRaw) throw new Error("Hãy nhập đầy đủ họ và tên để có cả nguyên âm lẫn phụ âm.");
  const lifePath = reduceNumber(`${day}${month}${year}`.split("").reduce((sum, digit) => sum + Number(digit), 0));
  const expression = reduceNumber(expressionRaw);

  return {
    fullName: fullName.trim().replace(/\s+/g, " "),
    birthDate: { day, month, year },
    currentYear,
    metrics: {
      lifePath,
      birthday: reduceNumber(day),
      attitude: reduceNumber(day + month),
      personalYear: reduceNumber(day + month + currentYear),
      expression,
      soulUrge: reduceNumber(soulRaw),
      personality: reduceNumber(personalityRaw),
      maturity: reduceNumber(lifePath + expression),
    },
  };
}

export function synthesizeProfile(profile) {
  const { lifePath, expression, soulUrge, personalYear } = profile.metrics;
  return `Bạn đi trên hành trình số ${lifePath}, mang bộ công cụ của số ${expression} và được thôi thúc bên trong bởi số ${soulUrge}. Trong năm ${profile.currentYear}, nhịp số ${personalYear} là lời mời tập trung vào “${NUMBER_MEANINGS[personalYear].keywords.toLowerCase()}”.`;
}
