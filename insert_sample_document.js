// Script để insert document mẫu vào collection n8n_amz_xanh_test
// Document này có đầy đủ cấu trúc state theo Bước 1

use('ai_memory');

// Document mẫu với state đầy đủ
const sampleDocument = {
  sessionId: "TEST_25065178483145692",
  messages: [
    {
      type: "human",
      data: {
        content: "Em cần thuê xe vf3 ạ",
        additional_kwargs: {},
        response_metadata: {}
      }
    }
  ],
  state: {
    current_step: "step_1_location",
    collected: {
      location: null,
      date_rent: null,
      frequency: null,
      pickup_time: null,
      return_time: null,
      rental_color_car: null,
      promotion: null,
      fullname: null,
      phone: null,
      address: null,
      CCCD: null,
      GPLX: null,
      note: null
    },
    missing: ["location"],
    extra: {},
    updatedAt: new Date()
  }
};

// Insert document
const result = db.n8n_amz_xanh_test.insertOne(sampleDocument);

if (result.insertedId) {
  print('✅ Document mẫu đã được insert thành công!');
  print('✅ SessionId: TEST_25065178483145692');
  print('✅ Collection: n8n_amz_xanh_test');
} else {
  print('❌ Lỗi khi insert document');
}

