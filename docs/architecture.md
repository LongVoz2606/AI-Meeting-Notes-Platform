# Architecture Draft

## Recommended Microservice Split

### 1. identity-service

Gom nhóm toàn bộ chức năng định danh và đăng nhập vào một service.

- Google login
- GitHub login
- Session / token handling
- User profile and basic account data

### 2. workspace-service

Gom các chức năng cộng tác theo workspace vào một service.

- Tạo workspace
- Quản lý thành viên workspace
- Vai trò và quyền hạn trong workspace
- Workspace settings

### 3. media-service

Gom mọi thứ liên quan đến upload và quản lý file đầu vào.

- Upload audio/video
- Lưu metadata file
- Trạng thái xử lý file
- Chuẩn bị file cho bước AI xử lý tiếp theo

### 4. meeting-intelligence-service

Gom toàn bộ AI xử lý nội dung cuộc họp vào một service.

- AI transcribe
- AI tóm tắt cuộc họp
- Sinh action items từ transcript / summary
- Trả kết quả xử lý theo từng meeting

### 5. task-service

Gom các chức năng biến action items thành task và theo dõi tiến độ.

- Phân công task
- Cập nhật trạng thái task
- Nhắc việc / theo dõi task
- Tổng hợp task theo workspace / meeting

### 6. analytics-service

Gom phần thống kê và dashboard vào một service riêng.

- Dashboard thống kê
- Số lượng meeting, file, task, action items
- Xu hướng sử dụng theo workspace
- KPI phục vụ quản trị

## Frontend Portal Shell

Frontend chỉ cần một portal shell duy nhất.

- Login / auth area
- Workspace management area
- Meeting upload and AI results area
- Task management area
- Dashboard area

## Portal To Service Mapping

- Portal auth area -> identity-service
- Portal workspace area -> workspace-service
- Portal meeting area -> media-service + meeting-intelligence-service
- Portal task area -> task-service
- Portal dashboard area -> analytics-service

## Backend Package Convention

Each backend service should start with the same package layers:

- `bootstrap`: application startup, config, constants, shared bootstrap utilities
- `controller`: REST/API entry points
- `domain`: domain model and business objects
- `repository`: persistence and external data access
- `service`: business logic and orchestration

## Repo Layout

```text
backend/
  services/
    identity-service/
    workspace-service/
    media-service/
    meeting-intelligence-service/
    task-service/
    analytics-service/

frontend/
  src/
    App.tsx
    main.tsx
```

## Ownership Split

- Backend developer owns service boundaries, API contracts, data ownership, messaging, and integration between services.
- Frontend developer owns the single portal shell, shared component strategy, data fetching, routing, and state handling.

## Suggested Communication Flow

- Portals call backend services through an API gateway or BFF layer.
- Services publish domain events when data changes, especially for uploads, processing completion, task changes, and analytics updates.
- The meeting-portal usually orchestrates media-service and meeting-intelligence-service during upload and processing.
