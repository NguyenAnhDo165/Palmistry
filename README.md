# Palmistry AI Web

Web app đọc năm đường chỉ tay bằng TensorFlow.js, kết hợp model MobileNetV2 hiện có với bước căn chỉnh bàn tay lấy cảm hứng từ dự án nghiên cứu [yeonsumia/palmistry](https://github.com/yeonsumia/palmistry).

## Tính năng

- Chọn ảnh, kéo thả, dùng ảnh mẫu hoặc chụp trực tiếp từ camera.
- MediaPipe Hand Landmarker xác định cổ tay và các khớp MCP để xoay/căn tỷ lệ lòng bàn tay.
- Model TensorFlow.js phân loại 5 nhóm: trí đạo, sinh đạo, tâm đạo, vận mệnh đạo và thái dương đạo.
- Bộ đo hình ảnh dò nét tối theo từng vùng đường tay, nối các khoảng đứt nhỏ và phân loại chiều dài tương đối thành ngắn, vừa hoặc dài.
- Mỗi đường nhận một bài luận riêng dựa trên chiều dài đã đo; phép đo chạy ngầm và ảnh kết quả được giữ sạch, không vẽ nét tham chiếu.
- Thần số học Pythagoras từ họ tên và ngày sinh với 8 chỉ số: Đường đời, Ngày sinh, Thái độ, Năm cá nhân, Sứ mệnh, Linh hồn, Nhân cách và Trưởng thành.
- Khối Số chủ đạo nổi bật với luận giải đời thường về bản chất, điểm mạnh, điều cần cân bằng và gợi ý thực tế.
- Giữ các số chủ đạo 11/22/33, chuẩn hóa đầy đủ dấu tiếng Việt và kiểm tra ngày sinh hợp lệ.
- Toàn bộ suy luận chạy trong trình duyệt; ảnh không được tải lên máy chủ.
- Giao diện responsive, hỗ trợ bàn phím và chế độ giảm chuyển động.
- Nền sao băng, quầng sáng, hiệu ứng xuất hiện khi cuộn và chuyển động tương tác; tự tắt khi thiết bị bật chế độ giảm chuyển động.
- MediaPipe là lớp tăng cường: nếu không nhận ra mốc bàn tay, ứng dụng vẫn phân tích ảnh gốc.

## Chạy local

Yêu cầu Node.js 20.19+ hoặc 22.12+.

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra terminal (thường là `http://localhost:5173`). Camera chỉ hoạt động trên `localhost` hoặc HTTPS.

## Build production

```bash
npm run build
npm run preview
```

Thư mục `dist/` có thể triển khai lên GitHub Pages, Netlify, Vercel hoặc bất kỳ static host nào. Cấu hình `base: "./"` giúp asset hoạt động cả ở đường dẫn con.

## Cấu trúc

```text
Palmistry/
├── public/
│   ├── mediapipe/        # WASM + hand_landmarker.task
│   ├── model/            # model.json, shards và labels
│   └── samples/          # ảnh mẫu theo giấy phép Apache-2.0
├── src/
│   ├── main.js           # trạng thái ứng dụng, camera, suy luận
│   ├── palm-vision.js    # căn chỉnh và bản đồ tham chiếu
│   ├── readings.js       # nội dung diễn giải tiếng Việt
│   └── styles.css
├── docs/upstream-algorithm.md
├── index.html
└── vite.config.js
```

## Ghi chú model

Model nhận ảnh RGB `224 × 224`, chuẩn hóa về `[-1, 1]`, và trả về 5 tensor softmax theo đúng thứ tự trong `public/model/labels.json`. Các nhãn `cum_*` là cụm học máy, không phải kết luận khoa học. Nội dung đọc tay chỉ nhằm mục đích giải trí.

Model gốc được xuất từ Keras 3 nên cần chuẩn hóa metadata để tương thích `tf.loadLayersModel`. Nếu thay model trong `tfjs_model/`, chạy:

```bash
npm run prepare:model
npm run test:model
npm run test:numerology
npm run test:lines
```

## Ghi nhận nguồn

Phần căn chỉnh bằng mốc bàn tay và cách tổ chức ba đường chính tham khảo từ **Fortune On Your Hand: View-Invariant Machine Palmistry** của yeonsumia, phát hành theo Apache License 2.0. Xem [NOTICE](./NOTICE) và `THIRD_PARTY_LICENSES/`.
