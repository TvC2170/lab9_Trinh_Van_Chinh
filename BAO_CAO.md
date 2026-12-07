# Báo cáo Lab 9 — Kubernetes và Microservices

**Họ tên:** Trịnh Văn Chinh  
**Mã sinh viên:** dtc235180026

## 1. Manifest và ứng dụng

- `deployment-nginx.yaml`: Nginx 3 replicas, readiness probe và giới hạn CPU/RAM.
- `service-nginx.yaml`: ClusterIP nội bộ và NodePort `30080`.
- `student-api.yaml`: API 2 replicas, Service NodePort `30000`, liveness/readiness probes và rolling update không gián đoạn (`maxUnavailable: 0`). API trả 3 sinh viên mẫu, health/version endpoints và CORS.
- `student-frontend.yaml`: 2 replicas Nginx, ConfigMap cho API URL và NodePort `30081`; trang trình duyệt gọi API và hiển thị danh sách sinh viên.

## 2. Kết quả Minikube

GitHub Actions khởi động Minikube bằng Docker driver, triển khai Nginx/API/Frontend, kiểm tra pod tự hồi phục sau xóa, kiểm tra Services, scale API 2→5→2, rolling update v1→v2 và rollback về v1. Log và ảnh PNG nằm trong `results/` và `screenshots/`; trạng thái được ghi trong `results/STATUS.txt`.

## 3. Bảng ôn tập 9 bài

| Bài | Chủ đề | Công cụ chính | Kết quả/kỹ năng |
|---:|---|---|---|
| 1 | Tổng quan DevOps | GitHub Actions, Pages | Tự động hóa CI/CD cơ bản |
| 2 | CALMS | Git, Docker, cộng tác | Lean, Automation, Measurement, Sharing |
| 3 | IaC | Terraform, AWS | Provision hạ tầng bằng code |
| 4 | Config Management | Ansible | Quản lý cấu hình server |
| 5 | Version Control | Git, GitHub | Branch, merge, review |
| 6 | Testing | Newman, ZAP, SonarQube | Unit/API, SAST và DAST |
| 7 | CI | Jenkins, Maven, SonarQube, Nexus | Build, test, scan, archive, publish |
| 8 | CD | Docker, Compose, Jenkins | Image, registry, deploy (Docker Hub/Jenkins cần credential/server) |
| 9 | Orchestration | Kubernetes, Minikube | Service discovery, self-healing, scaling, rolling update |

## 4. End-to-end DevOps pipeline

```mermaid
flowchart LR
  P[Plan] --> C[Code + Git]
  C --> B[Build]
  B --> T[Test]
  T --> S[Static analysis]
  S --> A[Package + artifact registry]
  A --> I[Build container image]
  I --> R[Push registry]
  R --> D[Deploy to Kubernetes]
  D --> O[Operate + scale]
  O --> M[Monitor + feedback]
  M --> P
```

## 5. Câu hỏi ôn tập

1. **Terraform và Ansible khác gì?** Terraform chủ yếu cấp phát/vòng đời hạ tầng; Ansible cấu hình hệ điều hành và phần mềm trên các máy. Có thể dùng Terraform tạo máy rồi Ansible cấu hình máy.
2. **CI và CD khác nhau thế nào?** CI tự build/test/kiểm tra thay đổi thường xuyên; CD lấy phiên bản đã qua CI để phát hành/triển khai lặp lại.
3. **SAST và DAST khác nhau?** SAST phân tích source/binary tĩnh; DAST gửi request tới ứng dụng đang chạy để phát hiện hành vi rủi ro.
4. **Tại sao cần Kubernetes khi đã có Docker?** Docker chạy container; Kubernetes điều phối nhiều container trên các node, duy trì trạng thái mong muốn, tự hồi phục, cân bằng tải và cập nhật.
5. **Pipeline DevOps gồm giai đoạn nào?** Plan → Code → Build → Test → Release/Deploy → Operate → Monitor; phản hồi từ vận hành quay lại lập kế hoạch.

## 6. Dọn dẹp

Workflow tự xóa cluster Minikube sau khi lưu artifact. Local: `kubectl delete -f student-frontend.yaml`, `kubectl delete -f student-api.yaml`, `kubectl delete -f service-nginx.yaml`, `kubectl delete -f deployment-nginx.yaml`, rồi `minikube stop`.
