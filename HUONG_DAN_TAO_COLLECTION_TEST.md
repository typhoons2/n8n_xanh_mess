# Hướng dẫn tạo Collection Test: `n8n_amz_xanh_test`

## Mục tiêu
Tạo collection mới để test hệ thống Intent + State Router trước khi triển khai chính thức.

## Cấu trúc Collection

**Tên:** `n8n_amz_xanh_test`  
**Database:** `ai_memory`  
**Server:** `103.216.117.27:27017`

## Schema Document

```json
{
  "_id": ObjectId("..."),
  "sessionId": "Facebook PSID",
  "messages": [
    {
      "type": "human|ai",
      "data": {
        "content": "...",
        "additional_kwargs": {},
        "response_metadata": {}
      }
    }
  ],
  "state": {
    "current_step": "step_1_location",
    "collected": {
      "location": null,
      "date_rent": null,
      "frequency": null,
      "pickup_time": null,
      "return_time": null,
      "rental_color_car": null,
      "promotion": null,
      "fullname": null,
      "phone": null,
      "address": null,
      "CCCD": null,
      "GPLX": null,
      "note": null
    },
    "missing": ["location"],
    "extra": {},
    "updatedAt": ISODate("...")
  }
}
```

## Cách tạo Collection

### Cách 1: Dùng MongoDB Compass (GUI)

1. **Mở MongoDB Compass**
2. **Kết nối** đến `103.216.117.27:27017`
3. **Chọn database** `ai_memory`
4. **Tạo collection mới:**
   - Click `+ CREATE` hoặc `Collections` → `Create Collection`
   - Tên: `n8n_amz_xanh_test`
   - Click `Create Collection`
5. **Tạo indexes** (optional):
   - Click vào collection → `Indexes` tab
   - Click `Create Index`
   - Field: `sessionId`, Options: `Unique: true`

### Cách 2: Dùng MongoDB Shell

1. **Mở terminal/cmd**
2. **Kết nối MongoDB:**
   ```bash
   mongosh "mongodb://103.216.117.27:27017/ai_memory"
   ```
3. **Chạy script tạo collection:**
   ```bash
   mongosh "mongodb://103.216.117.27:27017/ai_memory" < create_collection_test.js
   ```
   Hoặc paste nội dung file `create_collection_test.js` vào MongoDB Shell

### Cách 3: Tự động tạo khi insert (Simplest)

MongoDB tự động tạo collection khi bạn insert document đầu tiên. Chỉ cần:

1. **Insert document mẫu:**
   ```bash
   mongosh "mongodb://103.216.117.27:27017/ai_memory" < insert_sample_document.js
   ```
2. **Collection sẽ tự động được tạo** với document mẫu

## Test Collection

### Kiểm tra collection đã tạo

```javascript
use('ai_memory');
db.n8n_amz_xanh_test.find().pretty();
```

### Insert document test

```javascript
use('ai_memory');

db.n8n_amz_xanh_test.insertOne({
  sessionId: "TEST_123456789",
  messages: [],
  state: {
    current_step: "step_1_location",
    collected: {},
    missing: ["location"],
    extra: {},
    updatedAt: new Date()
  }
});
```

### Query document

```javascript
// Tìm theo sessionId
db.n8n_amz_xanh_test.findOne({ sessionId: "TEST_123456789" });

// Tìm theo step
db.n8n_amz_xanh_test.find({ "state.current_step": "step_1_location" });
```

## Bước tiếp theo

1. ✅ Collection đã tạo
2. ⏭️ Cập nhật workflow n8n để dùng collection mới
3. ⏭️ Test với data thật
4. ⏭️ Nếu ổn → Chuyển sang collection chính

## Lưu ý

- Collection test này **độc lập** với `n8n_amz_xanh_histories`
- Có thể xóa/rebuild bất cứ lúc nào để test
- Khi ổn định, chỉ cần **đổi tên collection** trong n8n workflow là xong

