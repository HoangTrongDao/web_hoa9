// Cấu hình kết nối giữa Frontend (HTML/CSS/JS) và Backend (Java)
window.APP_CONFIG = {
  // Khi chạy Spring Boot hoặc SimpleJavaServer tại cổng 8080:
  API_BASE_URL: (window.location.origin.startsWith("http://localhost:8080") || window.location.origin.startsWith("http://127.0.0.1:8080"))
    ? "/api"
    : "http://localhost:8080/api",
  REQUEST_TIMEOUT_MS: 2200,
  STORAGE_KEY: "khtn_studyhub_state_v1"
};
