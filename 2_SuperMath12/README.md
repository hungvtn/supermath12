# SuperMath 12 — Hệ sinh thái Học & Luyện thi Toán 12 (GDPT 2018)

Ứng dụng học Toán 12 chuẩn Chương trình GDPT 2018 & cấu trúc đề thi 3 phần Bộ GD&ĐT:
- **6 Chương / 19 Bài học trọng tâm** kèm Bảng Công thức Toán 12 cốt lõi
- **Phòng Lab Oxyz 3D & Studio Đồ thị Giải tích** liên hệ trực tiếp bài học SGK
- **105 Đề thi 3 Phần (22 câu — 10,0 điểm)** chia 5 kỳ (GK1, CK1, GK2, CK2, Ôn TN THPT) + **Bảng Dự đoán điểm**
- **Gia sư AI (`ai-tutor/`)** bảo mật khóa API qua `.env` / Streamlit Secrets
- **Duolingo Streak (`🔥`, Băng bảo vệ `❄️`, Daily XP Goal)**, 10 Giao diện, Responsive Desktop/Mobile

## Chạy trên máy (Local)
- **1-Click (Windows):** Nhấn đúp `Chay-SuperMath.bat` hoặc chạy `python server.py` → mở `http://127.0.0.1:8765`.
- **Streamlit:** Chạy `streamlit run app.py` → mở `http://localhost:8501`.

## Deploy GitHub & Streamlit Community Cloud
1. Tải dự án lên GitHub (đã tối ưu `< 100` tệp tin, không commit `.env` nhờ `.gitignore`).
2. Trên [Streamlit Cloud](https://share.streamlit.io), chọn file khởi chạy **`app.py`**.
3. Trong **Settings → Secrets**, dán cấu hình:
```toml
SUPABASE_URL = "https://ma-project.supabase.co"
SUPABASE_ANON_KEY = "anon_key_cua_ban"
GEMINI_API_KEY = "gemini_api_key_cua_ban"
GEMINI_MODEL = "gemini-2.5-flash"
```
4. **Cài đặt 1 Supabase Project Free dùng chung cho cả 3 ứng dụng (> 1.000 tài khoản, không giới hạn email):**
   - Trong Supabase Dashboard → **SQL Editor**, dán và chạy toàn bộ tệp `supabase-schema.sql` (kích hoạt `pgcrypto` + RPC đăng ký không cần xác nhận email, session trượt 180 ngày, phân tách dữ liệu theo `app_id`).
   - Dùng cùng 1 cặp `SUPABASE_URL` & `SUPABASE_ANON_KEY` cho cả `SuperMath 9`, `SuperMath 12` và `SmartChem 12`.
   - *(Khuyên dùng chống tự ngủ sau 7 ngày)* Thêm `SUPABASE_URL` và `SUPABASE_ANON_KEY` vào **GitHub Repo → Settings → Secrets and variables → Actions** để workflow `.github/workflows/supabase-keepalive.yml` tự ping 3 ngày/lần (hoặc gọi định kỳ `/api/keepalive`).
