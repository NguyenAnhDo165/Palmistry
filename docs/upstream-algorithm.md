# Ánh xạ thuật toán từ yeonsumia/palmistry

Repo nguồn là pipeline Python gồm bốn bước: căn chỉnh phối cảnh bằng MediaPipe, phân đoạn đường chỉ tay bằng U-Net, phân loại ba đường chính và đo chiều dài theo các mốc bàn tay.

Phiên bản web này kết hợp các ý tưởng đó với model TensorFlow.js đã có trong workspace:

| Pipeline nghiên cứu | Phiên bản web |
| --- | --- |
| MediaPipe Hands lấy 21 landmarks | MediaPipe Tasks Vision chạy trong trình duyệt |
| Homography từ cổ tay + MCP | Affine rotation/scale từ landmark 0, 5, 9 và 17 |
| U-Net PyTorch phân đoạn đường tay | MobileNetV2 TFJS phân loại 5 cụm đặc trưng |
| Ba đường: heart/head/life | Năm đường: tâm/trí/sinh/vận mệnh/thái dương |
| Xuất ảnh bằng Python/Matplotlib | Canvas overlay và bài đọc tương tác |

## Khác biệt có chủ đích

Checkpoint U-Net của repo nguồn phụ thuộc PyTorch/Python 3.7 và nặng hơn 55 MB, nên không được nhúng trực tiếp vào web app. Các đường màu trên Canvas là **vùng tham chiếu theo lòng bàn tay đã căn chỉnh**, không phải mask phân đoạn từ U-Net. Ứng dụng luôn ghi rõ điều này để không làm người dùng hiểu nhầm.

Thiết kế này giữ luồng chạy tĩnh, riêng tư và dễ triển khai, đồng thời dùng được model TFJS đã huấn luyện của project hiện tại.
