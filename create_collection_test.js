// Script để tạo collection mới n8n_amz_xanh_test
// Chạy bằng: mongosh < file.js hoặc paste vào MongoDB Shell

// Chọn database
use('ai_memory');

// Tạo collection mới (MongoDB tự tạo khi insert document đầu tiên)
// Nhưng ta có thể tạo sẵn với schema validation nếu muốn

// Tạo collection với validator (optional - để đảm bảo cấu trúc)
db.createCollection('n8n_amz_xanh_test', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['sessionId', 'messages'],
      properties: {
        sessionId: {
          bsonType: 'string',
          description: 'Facebook PSID của khách hàng'
        },
        messages: {
          bsonType: 'array',
          description: 'Mảng tin nhắn hội thoại'
        },
        state: {
          bsonType: 'object',
          description: 'Trạng thái cuộc hội thoại (optional)',
          properties: {
            current_step: {
              bsonType: 'string',
              description: 'Bước hiện tại trong quy trình'
            },
            collected: {
              bsonType: 'object',
              description: 'Thông tin đã thu thập từ khách hàng'
            },
            missing: {
              bsonType: 'array',
              description: 'Danh sách thông tin còn thiếu'
            },
            extra: {
              bsonType: 'object',
              description: 'Dữ liệu nhảy bước'
            },
            updatedAt: {
              bsonType: 'date',
              description: 'Thời gian cập nhật cuối'
            }
          }
        }
      }
    }
  }
});

// Tạo index cho sessionId để query nhanh
db.n8n_amz_xanh_test.createIndex({ sessionId: 1 }, { unique: true });

// Tạo index cho state.current_step (nếu cần filter theo step)
db.n8n_amz_xanh_test.createIndex({ 'state.current_step': 1 });

print('✅ Collection n8n_amz_xanh_test đã được tạo thành công!');
print('✅ Indexes đã được tạo: sessionId (unique), state.current_step');

