/* XiaoYu Chinese — ngân hàng câu hỏi HSK3 Bài 1–6.
 * 42 mục khởi tạo (7 dạng × 6 bài), liên kết ID vocab.js.
 * Các câu đều ở trạng thái draft để giáo viên duyệt trước khi phát hành.
 */
(function () {
  'use strict';
  const ITEMS = [
  {
    "id": "L1-01-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "以为",
    "acceptedAnswers": [
      "以为"
    ],
    "explanation": "Từ mục tiêu: 以为 (yǐwéi) — cho rằng, tưởng rằng.",
    "audioText": "以为",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-01-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我以为今天是星期一。",
    "referenceAnswer": "Tôi cứ tưởng hôm nay là thứ Hai",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-01-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Tôi cứ tưởng hôm nay là thứ Hai。",
    "referenceAnswer": "我以为今天是星期一。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-01-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我＿＿＿今天是星期一。",
    "targetText": "以为",
    "acceptedAnswers": [
      "以为"
    ],
    "explanation": "Từ cần điền: 以为 (yǐwéi) — cho rằng, tưởng rằng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-01-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我以为今天是星期一。",
    "referenceAnswer": "我以为今天是星期一。",
    "acceptedAnswers": [
      "我以为今天是星期一。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-01-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “以为”.",
    "targetText": "以为",
    "referenceAnswer": "我以为今天是星期一。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-01-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-01"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我以为今天是星期一。",
    "audioText": "我以为今天是星期一。",
    "referenceAnswer": "我以为今天是星期一。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "像",
    "acceptedAnswers": [
      "像"
    ],
    "explanation": "Từ mục tiêu: 像 (xiàng) — giống, giống như.",
    "audioText": "像",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这件衣服像新的一样。",
    "referenceAnswer": "Bộ quần áo này trông như mới vậy",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Bộ quần áo này trông như mới vậy。",
    "referenceAnswer": "这件衣服像新的一样。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这件衣服＿＿＿新的一样。",
    "targetText": "像",
    "acceptedAnswers": [
      "像"
    ],
    "explanation": "Từ cần điền: 像 (xiàng) — giống, giống như.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这件衣服像新的一样。",
    "referenceAnswer": "这件衣服像新的一样。",
    "acceptedAnswers": [
      "这件衣服像新的一样。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “像”.",
    "targetText": "像",
    "referenceAnswer": "这件衣服像新的一样。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-02-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-02"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这件衣服像新的一样。",
    "audioText": "这件衣服像新的一样。",
    "referenceAnswer": "这件衣服像新的一样。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "长",
    "acceptedAnswers": [
      "长"
    ],
    "explanation": "Từ mục tiêu: 长 (zhǎng) — mọc, lớn (trông).",
    "audioText": "长",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "他长得很高。",
    "referenceAnswer": "Anh ấy trông rất cao",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Anh ấy trông rất cao。",
    "referenceAnswer": "他长得很高。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "他＿＿＿得很高。",
    "targetText": "长",
    "acceptedAnswers": [
      "长"
    ],
    "explanation": "Từ cần điền: 长 (zhǎng) — mọc, lớn (trông).",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "他长得很高。",
    "referenceAnswer": "他长得很高。",
    "acceptedAnswers": [
      "他长得很高。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “长”.",
    "targetText": "长",
    "referenceAnswer": "他长得很高。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-03-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-03"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "他长得很高。",
    "audioText": "他长得很高。",
    "referenceAnswer": "他长得很高。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "身高",
    "acceptedAnswers": [
      "身高"
    ],
    "explanation": "Từ mục tiêu: 身高 (shēngāo) — chiều cao.",
    "audioText": "身高",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "他的身高是一米八。",
    "referenceAnswer": "Chiều cao của anh ấy là 1 mét 8",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Chiều cao của anh ấy là 1 mét 8。",
    "referenceAnswer": "他的身高是一米八。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "他的＿＿＿是一米八。",
    "targetText": "身高",
    "acceptedAnswers": [
      "身高"
    ],
    "explanation": "Từ cần điền: 身高 (shēngāo) — chiều cao.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "他的身高是一米八。",
    "referenceAnswer": "他的身高是一米八。",
    "acceptedAnswers": [
      "他的身高是一米八。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “身高”.",
    "targetText": "身高",
    "referenceAnswer": "他的身高是一米八。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-04-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-04"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "他的身高是一米八。",
    "audioText": "他的身高是一米八。",
    "referenceAnswer": "他的身高是一米八。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "米",
    "acceptedAnswers": [
      "米"
    ],
    "explanation": "Từ mục tiêu: 米 (mǐ) — mét.",
    "audioText": "米",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这张桌子有一米长。",
    "referenceAnswer": "Cái bàn này dài một mét",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Cái bàn này dài một mét。",
    "referenceAnswer": "这张桌子有一米长。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这张桌子有一＿＿＿长。",
    "targetText": "米",
    "acceptedAnswers": [
      "米"
    ],
    "explanation": "Từ cần điền: 米 (mǐ) — mét.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这张桌子有一米长。",
    "referenceAnswer": "这张桌子有一米长。",
    "acceptedAnswers": [
      "这张桌子有一米长。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “米”.",
    "targetText": "米",
    "referenceAnswer": "这张桌子有一米长。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-05-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-05"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这张桌子有一米长。",
    "audioText": "这张桌子有一米长。",
    "referenceAnswer": "这张桌子有一米长。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "瘦",
    "acceptedAnswers": [
      "瘦"
    ],
    "explanation": "Từ mục tiêu: 瘦 (shòu) — gầy, ốm.",
    "audioText": "瘦",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "她最近瘦了一点儿。",
    "referenceAnswer": "Gần đây cô ấy gầy đi một chút",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Gần đây cô ấy gầy đi một chút。",
    "referenceAnswer": "她最近瘦了一点儿。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "她最近＿＿＿了一点儿。",
    "targetText": "瘦",
    "acceptedAnswers": [
      "瘦"
    ],
    "explanation": "Từ cần điền: 瘦 (shòu) — gầy, ốm.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "她最近瘦了一点儿。",
    "referenceAnswer": "她最近瘦了一点儿。",
    "acceptedAnswers": [
      "她最近瘦了一点儿。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “瘦”.",
    "targetText": "瘦",
    "referenceAnswer": "她最近瘦了一点儿。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-06-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-06"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "她最近瘦了一点儿。",
    "audioText": "她最近瘦了一点儿。",
    "referenceAnswer": "她最近瘦了一点儿。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-DICT",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "接",
    "acceptedAnswers": [
      "接"
    ],
    "explanation": "Từ mục tiêu: 接 (jiē) — đón.",
    "audioText": "接",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-ZHVI",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我下午去车站接朋友。",
    "referenceAnswer": "Chiều nay tôi đến nhà ga đón bạn",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-VIZH",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Chiều nay tôi đến nhà ga đón bạn。",
    "referenceAnswer": "我下午去车站接朋友。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-CLOZE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我下午去车站＿＿＿朋友。",
    "targetText": "接",
    "acceptedAnswers": [
      "接"
    ],
    "explanation": "Từ cần điền: 接 (jiē) — đón.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-ORDER",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我下午去车站接朋友。",
    "referenceAnswer": "我下午去车站接朋友。",
    "acceptedAnswers": [
      "我下午去车站接朋友。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-COMPOSE",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “接”.",
    "targetText": "接",
    "referenceAnswer": "我下午去车站接朋友。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L1-07-READ",
    "lessonIds": [
      "L1"
    ],
    "wordIds": [
      "L1-07"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我下午去车站接朋友。",
    "audioText": "我下午去车站接朋友。",
    "referenceAnswer": "我下午去车站接朋友。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "菜单",
    "acceptedAnswers": [
      "菜单"
    ],
    "explanation": "Từ mục tiêu: 菜单 (càidān) — thực đơn.",
    "audioText": "菜单",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "请给我看一下菜单。",
    "referenceAnswer": "Làm ơn cho tôi xem thực đơn",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Làm ơn cho tôi xem thực đơn。",
    "referenceAnswer": "请给我看一下菜单。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "请给我看一下＿＿＿。",
    "targetText": "菜单",
    "acceptedAnswers": [
      "菜单"
    ],
    "explanation": "Từ cần điền: 菜单 (càidān) — thực đơn.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "请给我看一下菜单。",
    "referenceAnswer": "请给我看一下菜单。",
    "acceptedAnswers": [
      "请给我看一下菜单。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “菜单”.",
    "targetText": "菜单",
    "referenceAnswer": "请给我看一下菜单。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-01-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-01"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "请给我看一下菜单。",
    "audioText": "请给我看一下菜单。",
    "referenceAnswer": "请给我看一下菜单。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "又",
    "acceptedAnswers": [
      "又"
    ],
    "explanation": "Từ mục tiêu: 又 (yòu) — lại, vừa.",
    "audioText": "又",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "他今天又迟到了。",
    "referenceAnswer": "Hôm nay anh ấy lại đến muộn",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Hôm nay anh ấy lại đến muộn。",
    "referenceAnswer": "他今天又迟到了。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "他今天＿＿＿迟到了。",
    "targetText": "又",
    "acceptedAnswers": [
      "又"
    ],
    "explanation": "Từ cần điền: 又 (yòu) — lại, vừa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "他今天又迟到了。",
    "referenceAnswer": "他今天又迟到了。",
    "acceptedAnswers": [
      "他今天又迟到了。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “又”.",
    "targetText": "又",
    "referenceAnswer": "他今天又迟到了。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-02-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-02"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "他今天又迟到了。",
    "audioText": "他今天又迟到了。",
    "referenceAnswer": "他今天又迟到了。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "饿",
    "acceptedAnswers": [
      "饿"
    ],
    "explanation": "Từ mục tiêu: 饿 (è) — đói.",
    "audioText": "饿",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我现在有点儿饿。",
    "referenceAnswer": "Bây giờ tôi hơi đói",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Bây giờ tôi hơi đói。",
    "referenceAnswer": "我现在有点儿饿。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我现在有点儿＿＿＿。",
    "targetText": "饿",
    "acceptedAnswers": [
      "饿"
    ],
    "explanation": "Từ cần điền: 饿 (è) — đói.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我现在有点儿饿。",
    "referenceAnswer": "我现在有点儿饿。",
    "acceptedAnswers": [
      "我现在有点儿饿。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “饿”.",
    "targetText": "饿",
    "referenceAnswer": "我现在有点儿饿。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-03-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-03"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我现在有点儿饿。",
    "audioText": "我现在有点儿饿。",
    "referenceAnswer": "我现在有点儿饿。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "渴",
    "acceptedAnswers": [
      "渴"
    ],
    "explanation": "Từ mục tiêu: 渴 (kě) — khát.",
    "audioText": "渴",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "运动以后，我很渴。",
    "referenceAnswer": "Sau khi vận động, tôi rất khát",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Sau khi vận động, tôi rất khát。",
    "referenceAnswer": "运动以后，我很渴。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "运动以后，我很＿＿＿。",
    "targetText": "渴",
    "acceptedAnswers": [
      "渴"
    ],
    "explanation": "Từ cần điền: 渴 (kě) — khát.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "运动以后，我很渴。",
    "referenceAnswer": "运动以后，我很渴。",
    "acceptedAnswers": [
      "运动以后，我很渴。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “渴”.",
    "targetText": "渴",
    "referenceAnswer": "运动以后，我很渴。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-04-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-04"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "运动以后，我很渴。",
    "audioText": "运动以后，我很渴。",
    "referenceAnswer": "运动以后，我很渴。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "客气",
    "acceptedAnswers": [
      "客气"
    ],
    "explanation": "Từ mục tiêu: 客气 (kèqi) — khách sáo.",
    "audioText": "客气",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "不用客气，我们是朋友。",
    "referenceAnswer": "Đừng khách sáo, chúng ta là bạn",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Đừng khách sáo, chúng ta là bạn。",
    "referenceAnswer": "不用客气，我们是朋友。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "不用＿＿＿，我们是朋友。",
    "targetText": "客气",
    "acceptedAnswers": [
      "客气"
    ],
    "explanation": "Từ cần điền: 客气 (kèqi) — khách sáo.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "不用客气，我们是朋友。",
    "referenceAnswer": "不用客气，我们是朋友。",
    "acceptedAnswers": [
      "不用客气，我们是朋友。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “客气”.",
    "targetText": "客气",
    "referenceAnswer": "不用客气，我们是朋友。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-05-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-05"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "不用客气，我们是朋友。",
    "audioText": "不用客气，我们是朋友。",
    "referenceAnswer": "不用客气，我们是朋友。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "饮料",
    "acceptedAnswers": [
      "饮料"
    ],
    "explanation": "Từ mục tiêu: 饮料 (yǐnliào) — đồ uống.",
    "audioText": "饮料",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "你想喝什么饮料？",
    "referenceAnswer": "Bạn muốn uống đồ uống gì",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Bạn muốn uống đồ uống gì？",
    "referenceAnswer": "你想喝什么饮料？",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "你想喝什么＿＿＿？",
    "targetText": "饮料",
    "acceptedAnswers": [
      "饮料"
    ],
    "explanation": "Từ cần điền: 饮料 (yǐnliào) — đồ uống.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "你想喝什么饮料？",
    "referenceAnswer": "你想喝什么饮料？",
    "acceptedAnswers": [
      "你想喝什么饮料？"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “饮料”.",
    "targetText": "饮料",
    "referenceAnswer": "你想喝什么饮料？",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-06-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-06"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "你想喝什么饮料？",
    "audioText": "你想喝什么饮料？",
    "referenceAnswer": "你想喝什么饮料？",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-DICT",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "好久",
    "acceptedAnswers": [
      "好久"
    ],
    "explanation": "Từ mục tiêu: 好久 (hǎojiǔ) — lâu, rất lâu.",
    "audioText": "好久",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-ZHVI",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我们好久没见面了。",
    "referenceAnswer": "Chúng ta lâu rồi không gặp",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-VIZH",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Chúng ta lâu rồi không gặp。",
    "referenceAnswer": "我们好久没见面了。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-CLOZE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我们＿＿＿没见面了。",
    "targetText": "好久",
    "acceptedAnswers": [
      "好久"
    ],
    "explanation": "Từ cần điền: 好久 (hǎojiǔ) — lâu, rất lâu.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-ORDER",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我们好久没见面了。",
    "referenceAnswer": "我们好久没见面了。",
    "acceptedAnswers": [
      "我们好久没见面了。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-COMPOSE",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “好久”.",
    "targetText": "好久",
    "referenceAnswer": "我们好久没见面了。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L2-07-READ",
    "lessonIds": [
      "L2"
    ],
    "wordIds": [
      "L2-07"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我们好久没见面了。",
    "audioText": "我们好久没见面了。",
    "referenceAnswer": "我们好久没见面了。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "初中",
    "acceptedAnswers": [
      "初中"
    ],
    "explanation": "Từ mục tiêu: 初中 (chūzhōng) — trung học cơ sở.",
    "audioText": "初中",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我妹妹在初中学习。",
    "referenceAnswer": "Em gái tôi đang học trung học cơ sở",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Em gái tôi đang học trung học cơ sở。",
    "referenceAnswer": "我妹妹在初中学习。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我妹妹在＿＿＿学习。",
    "targetText": "初中",
    "acceptedAnswers": [
      "初中"
    ],
    "explanation": "Từ cần điền: 初中 (chūzhōng) — trung học cơ sở.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我妹妹在初中学习。",
    "referenceAnswer": "我妹妹在初中学习。",
    "acceptedAnswers": [
      "我妹妹在初中学习。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “初中”.",
    "targetText": "初中",
    "referenceAnswer": "我妹妹在初中学习。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-01-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-01"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我妹妹在初中学习。",
    "audioText": "我妹妹在初中学习。",
    "referenceAnswer": "我妹妹在初中学习。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "咱们",
    "acceptedAnswers": [
      "咱们"
    ],
    "explanation": "Từ mục tiêu: 咱们 (zánmen) — chúng ta.",
    "audioText": "咱们",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "咱们一起去超市吧。",
    "referenceAnswer": "Chúng ta cùng đi siêu thị nhé",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Chúng ta cùng đi siêu thị nhé。",
    "referenceAnswer": "咱们一起去超市吧。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "＿＿＿一起去超市吧。",
    "targetText": "咱们",
    "acceptedAnswers": [
      "咱们"
    ],
    "explanation": "Từ cần điền: 咱们 (zánmen) — chúng ta.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "咱们一起去超市吧。",
    "referenceAnswer": "咱们一起去超市吧。",
    "acceptedAnswers": [
      "咱们一起去超市吧。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “咱们”.",
    "targetText": "咱们",
    "referenceAnswer": "咱们一起去超市吧。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-02-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-02"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "咱们一起去超市吧。",
    "audioText": "咱们一起去超市吧。",
    "referenceAnswer": "咱们一起去超市吧。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "换",
    "acceptedAnswers": [
      "换"
    ],
    "explanation": "Từ mục tiêu: 换 (huàn) — thay, đổi.",
    "audioText": "换",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我想换一个房间。",
    "referenceAnswer": "Tôi muốn đổi một căn phòng",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Tôi muốn đổi một căn phòng。",
    "referenceAnswer": "我想换一个房间。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我想＿＿＿一个房间。",
    "targetText": "换",
    "acceptedAnswers": [
      "换"
    ],
    "explanation": "Từ cần điền: 换 (huàn) — thay, đổi.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我想换一个房间。",
    "referenceAnswer": "我想换一个房间。",
    "acceptedAnswers": [
      "我想换一个房间。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “换”.",
    "targetText": "换",
    "referenceAnswer": "我想换一个房间。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-03-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-03"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我想换一个房间。",
    "audioText": "我想换一个房间。",
    "referenceAnswer": "我想换一个房间。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "房子",
    "acceptedAnswers": [
      "房子"
    ],
    "explanation": "Từ mục tiêu: 房子 (fángzi) — nhà, căn nhà.",
    "audioText": "房子",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这个房子有三个房间。",
    "referenceAnswer": "Căn nhà này có ba phòng",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Căn nhà này có ba phòng。",
    "referenceAnswer": "这个房子有三个房间。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这个＿＿＿有三个房间。",
    "targetText": "房子",
    "acceptedAnswers": [
      "房子"
    ],
    "explanation": "Từ cần điền: 房子 (fángzi) — nhà, căn nhà.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这个房子有三个房间。",
    "referenceAnswer": "这个房子有三个房间。",
    "acceptedAnswers": [
      "这个房子有三个房间。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “房子”.",
    "targetText": "房子",
    "referenceAnswer": "这个房子有三个房间。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-04-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-04"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这个房子有三个房间。",
    "audioText": "这个房子有三个房间。",
    "referenceAnswer": "这个房子有三个房间。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "小区",
    "acceptedAnswers": [
      "小区"
    ],
    "explanation": "Từ mục tiêu: 小区 (xiǎoqū) — khu dân cư.",
    "audioText": "小区",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我家在一个安静的小区。",
    "referenceAnswer": "Nhà tôi ở trong một khu dân cư yên tĩnh",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Nhà tôi ở trong một khu dân cư yên tĩnh。",
    "referenceAnswer": "我家在一个安静的小区。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我家在一个安静的＿＿＿。",
    "targetText": "小区",
    "acceptedAnswers": [
      "小区"
    ],
    "explanation": "Từ cần điền: 小区 (xiǎoqū) — khu dân cư.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我家在一个安静的小区。",
    "referenceAnswer": "我家在一个安静的小区。",
    "acceptedAnswers": [
      "我家在一个安静的小区。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “小区”.",
    "targetText": "小区",
    "referenceAnswer": "我家在一个安静的小区。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-05-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-05"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我家在一个安静的小区。",
    "audioText": "我家在一个安静的小区。",
    "referenceAnswer": "我家在一个安静的小区。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "环境",
    "acceptedAnswers": [
      "环境"
    ],
    "explanation": "Từ mục tiêu: 环境 (huánjìng) — môi trường.",
    "audioText": "环境",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这里的环境很好。",
    "referenceAnswer": "Môi trường ở đây rất tốt",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Môi trường ở đây rất tốt。",
    "referenceAnswer": "这里的环境很好。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这里的＿＿＿很好。",
    "targetText": "环境",
    "acceptedAnswers": [
      "环境"
    ],
    "explanation": "Từ cần điền: 环境 (huánjìng) — môi trường.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这里的环境很好。",
    "referenceAnswer": "这里的环境很好。",
    "acceptedAnswers": [
      "这里的环境很好。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “环境”.",
    "targetText": "环境",
    "referenceAnswer": "这里的环境很好。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-06-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-06"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这里的环境很好。",
    "audioText": "这里的环境很好。",
    "referenceAnswer": "这里的环境很好。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-DICT",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "挺",
    "acceptedAnswers": [
      "挺"
    ],
    "explanation": "Từ mục tiêu: 挺 (tǐng) — khá, rất.",
    "audioText": "挺",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-ZHVI",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这个地方挺方便的。",
    "referenceAnswer": "Nơi này khá thuận tiện",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-VIZH",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Nơi này khá thuận tiện。",
    "referenceAnswer": "这个地方挺方便的。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-CLOZE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这个地方＿＿＿方便的。",
    "targetText": "挺",
    "acceptedAnswers": [
      "挺"
    ],
    "explanation": "Từ cần điền: 挺 (tǐng) — khá, rất.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-ORDER",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这个地方挺方便的。",
    "referenceAnswer": "这个地方挺方便的。",
    "acceptedAnswers": [
      "这个地方挺方便的。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-COMPOSE",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “挺”.",
    "targetText": "挺",
    "referenceAnswer": "这个地方挺方便的。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L3-07-READ",
    "lessonIds": [
      "L3"
    ],
    "wordIds": [
      "L3-07"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这个地方挺方便的。",
    "audioText": "这个地方挺方便的。",
    "referenceAnswer": "这个地方挺方便的。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "假期",
    "acceptedAnswers": [
      "假期"
    ],
    "explanation": "Từ mục tiêu: 假期 (jiàqī) — kỳ nghỉ.",
    "audioText": "假期",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "假期我想去旅行。",
    "referenceAnswer": "Trong kỳ nghỉ tôi muốn đi du lịch",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Trong kỳ nghỉ tôi muốn đi du lịch。",
    "referenceAnswer": "假期我想去旅行。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "＿＿＿我想去旅行。",
    "targetText": "假期",
    "acceptedAnswers": [
      "假期"
    ],
    "explanation": "Từ cần điền: 假期 (jiàqī) — kỳ nghỉ.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "假期我想去旅行。",
    "referenceAnswer": "假期我想去旅行。",
    "acceptedAnswers": [
      "假期我想去旅行。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “假期”.",
    "targetText": "假期",
    "referenceAnswer": "假期我想去旅行。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-01-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-01"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "假期我想去旅行。",
    "audioText": "假期我想去旅行。",
    "referenceAnswer": "假期我想去旅行。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "海",
    "acceptedAnswers": [
      "海"
    ],
    "explanation": "Từ mục tiêu: 海 (hǎi) — biển.",
    "audioText": "海",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "夏天我们常常去海边。",
    "referenceAnswer": "Mùa hè chúng tôi thường đi biển",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Mùa hè chúng tôi thường đi biển。",
    "referenceAnswer": "夏天我们常常去海边。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "夏天我们常常去＿＿＿边。",
    "targetText": "海",
    "acceptedAnswers": [
      "海"
    ],
    "explanation": "Từ cần điền: 海 (hǎi) — biển.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "夏天我们常常去海边。",
    "referenceAnswer": "夏天我们常常去海边。",
    "acceptedAnswers": [
      "夏天我们常常去海边。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “海”.",
    "targetText": "海",
    "referenceAnswer": "夏天我们常常去海边。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-02-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-02"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "夏天我们常常去海边。",
    "audioText": "夏天我们常常去海边。",
    "referenceAnswer": "夏天我们常常去海边。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "草原",
    "acceptedAnswers": [
      "草原"
    ],
    "explanation": "Từ mục tiêu: 草原 (cǎoyuán) — thảo nguyên.",
    "audioText": "草原",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "草原上有很多羊。",
    "referenceAnswer": "Trên thảo nguyên có rất nhiều cừu",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Trên thảo nguyên có rất nhiều cừu。",
    "referenceAnswer": "草原上有很多羊。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "＿＿＿上有很多羊。",
    "targetText": "草原",
    "acceptedAnswers": [
      "草原"
    ],
    "explanation": "Từ cần điền: 草原 (cǎoyuán) — thảo nguyên.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "草原上有很多羊。",
    "referenceAnswer": "草原上有很多羊。",
    "acceptedAnswers": [
      "草原上有很多羊。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “草原”.",
    "targetText": "草原",
    "referenceAnswer": "草原上有很多羊。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-03-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-03"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "草原上有很多羊。",
    "audioText": "草原上有很多羊。",
    "referenceAnswer": "草原上有很多羊。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "主意",
    "acceptedAnswers": [
      "主意"
    ],
    "explanation": "Từ mục tiêu: 主意 (zhǔyi) — ý tưởng, chủ ý.",
    "audioText": "主意",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这是一个好主意。",
    "referenceAnswer": "Đây là một ý kiến hay",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Đây là một ý kiến hay。",
    "referenceAnswer": "这是一个好主意。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这是一个好＿＿＿。",
    "targetText": "主意",
    "acceptedAnswers": [
      "主意"
    ],
    "explanation": "Từ cần điền: 主意 (zhǔyi) — ý tưởng, chủ ý.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这是一个好主意。",
    "referenceAnswer": "这是一个好主意。",
    "acceptedAnswers": [
      "这是一个好主意。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “主意”.",
    "targetText": "主意",
    "referenceAnswer": "这是一个好主意。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-04-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-04"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这是一个好主意。",
    "audioText": "这是一个好主意。",
    "referenceAnswer": "这是一个好主意。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "骑",
    "acceptedAnswers": [
      "骑"
    ],
    "explanation": "Từ mục tiêu: 骑 (qí) — cưỡi.",
    "audioText": "骑",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我每天骑自行车上学。",
    "referenceAnswer": "Mỗi ngày tôi đi xe đạp đến trường",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Mỗi ngày tôi đi xe đạp đến trường。",
    "referenceAnswer": "我每天骑自行车上学。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我每天＿＿＿自行车上学。",
    "targetText": "骑",
    "acceptedAnswers": [
      "骑"
    ],
    "explanation": "Từ cần điền: 骑 (qí) — cưỡi.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我每天骑自行车上学。",
    "referenceAnswer": "我每天骑自行车上学。",
    "acceptedAnswers": [
      "我每天骑自行车上学。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “骑”.",
    "targetText": "骑",
    "referenceAnswer": "我每天骑自行车上学。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-05-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-05"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我每天骑自行车上学。",
    "audioText": "我每天骑自行车上学。",
    "referenceAnswer": "我每天骑自行车上学。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "马",
    "acceptedAnswers": [
      "马"
    ],
    "explanation": "Từ mục tiêu: 马 (mǎ) — ngựa.",
    "audioText": "马",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "孩子很喜欢马。",
    "referenceAnswer": "Đứa trẻ rất thích ngựa",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Đứa trẻ rất thích ngựa。",
    "referenceAnswer": "孩子很喜欢马。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "孩子很喜欢＿＿＿。",
    "targetText": "马",
    "acceptedAnswers": [
      "马"
    ],
    "explanation": "Từ cần điền: 马 (mǎ) — ngựa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "孩子很喜欢马。",
    "referenceAnswer": "孩子很喜欢马。",
    "acceptedAnswers": [
      "孩子很喜欢马。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “马”.",
    "targetText": "马",
    "referenceAnswer": "孩子很喜欢马。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-06-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-06"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "孩子很喜欢马。",
    "audioText": "孩子很喜欢马。",
    "referenceAnswer": "孩子很喜欢马。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-DICT",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "羊",
    "acceptedAnswers": [
      "羊"
    ],
    "explanation": "Từ mục tiêu: 羊 (yáng) — cừu, dê.",
    "audioText": "羊",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-ZHVI",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "山上有几只羊。",
    "referenceAnswer": "Trên núi có mấy con dê",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-VIZH",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Trên núi có mấy con dê。",
    "referenceAnswer": "山上有几只羊。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-CLOZE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "山上有几只＿＿＿。",
    "targetText": "羊",
    "acceptedAnswers": [
      "羊"
    ],
    "explanation": "Từ cần điền: 羊 (yáng) — cừu, dê.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-ORDER",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "山上有几只羊。",
    "referenceAnswer": "山上有几只羊。",
    "acceptedAnswers": [
      "山上有几只羊。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-COMPOSE",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “羊”.",
    "targetText": "羊",
    "referenceAnswer": "山上有几只羊。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L4-07-READ",
    "lessonIds": [
      "L4"
    ],
    "wordIds": [
      "L4-07"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "山上有几只羊。",
    "audioText": "山上有几只羊。",
    "referenceAnswer": "山上有几只羊。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "总是",
    "acceptedAnswers": [
      "总是"
    ],
    "explanation": "Từ mục tiêu: 总是 (zǒngshì) — luôn luôn.",
    "audioText": "总是",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "他总是坐公交车上班。",
    "referenceAnswer": "Anh ấy luôn đi xe buýt đi làm",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Anh ấy luôn đi xe buýt đi làm。",
    "referenceAnswer": "他总是坐公交车上班。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "他＿＿＿坐公交车上班。",
    "targetText": "总是",
    "acceptedAnswers": [
      "总是"
    ],
    "explanation": "Từ cần điền: 总是 (zǒngshì) — luôn luôn.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "他总是坐公交车上班。",
    "referenceAnswer": "他总是坐公交车上班。",
    "acceptedAnswers": [
      "他总是坐公交车上班。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “总是”.",
    "targetText": "总是",
    "referenceAnswer": "他总是坐公交车上班。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-01-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-01"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "他总是坐公交车上班。",
    "audioText": "他总是坐公交车上班。",
    "referenceAnswer": "他总是坐公交车上班。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "终于",
    "acceptedAnswers": [
      "终于"
    ],
    "explanation": "Từ mục tiêu: 终于 (zhōngyú) — cuối cùng.",
    "audioText": "终于",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我终于找到钥匙了。",
    "referenceAnswer": "Cuối cùng tôi cũng tìm thấy chìa khóa",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Cuối cùng tôi cũng tìm thấy chìa khóa。",
    "referenceAnswer": "我终于找到钥匙了。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我＿＿＿找到钥匙了。",
    "targetText": "终于",
    "acceptedAnswers": [
      "终于"
    ],
    "explanation": "Từ cần điền: 终于 (zhōngyú) — cuối cùng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我终于找到钥匙了。",
    "referenceAnswer": "我终于找到钥匙了。",
    "acceptedAnswers": [
      "我终于找到钥匙了。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “终于”.",
    "targetText": "终于",
    "referenceAnswer": "我终于找到钥匙了。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-02-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-02"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我终于找到钥匙了。",
    "audioText": "我终于找到钥匙了。",
    "referenceAnswer": "我终于找到钥匙了。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "爬",
    "acceptedAnswers": [
      "爬"
    ],
    "explanation": "Từ mục tiêu: 爬 (pá) — leo, leo trèo.",
    "audioText": "爬",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "周末我们去爬山。",
    "referenceAnswer": "Cuối tuần chúng tôi đi leo núi",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Cuối tuần chúng tôi đi leo núi。",
    "referenceAnswer": "周末我们去爬山。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "周末我们去＿＿＿山。",
    "targetText": "爬",
    "acceptedAnswers": [
      "爬"
    ],
    "explanation": "Từ cần điền: 爬 (pá) — leo, leo trèo.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "周末我们去爬山。",
    "referenceAnswer": "周末我们去爬山。",
    "acceptedAnswers": [
      "周末我们去爬山。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “爬”.",
    "targetText": "爬",
    "referenceAnswer": "周末我们去爬山。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-03-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-03"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "周末我们去爬山。",
    "audioText": "周末我们去爬山。",
    "referenceAnswer": "周末我们去爬山。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "山",
    "acceptedAnswers": [
      "山"
    ],
    "explanation": "Từ mục tiêu: 山 (shān) — núi, đồi.",
    "audioText": "山",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "那座山不太高。",
    "referenceAnswer": "Ngọn núi kia không cao lắm",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Ngọn núi kia không cao lắm。",
    "referenceAnswer": "那座山不太高。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "那座＿＿＿不太高。",
    "targetText": "山",
    "acceptedAnswers": [
      "山"
    ],
    "explanation": "Từ cần điền: 山 (shān) — núi, đồi.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "那座山不太高。",
    "referenceAnswer": "那座山不太高。",
    "acceptedAnswers": [
      "那座山不太高。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “山”.",
    "targetText": "山",
    "referenceAnswer": "那座山不太高。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-04-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-04"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "那座山不太高。",
    "audioText": "那座山不太高。",
    "referenceAnswer": "那座山不太高。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "锻炼",
    "acceptedAnswers": [
      "锻炼"
    ],
    "explanation": "Từ mục tiêu: 锻炼 (duànliàn) — tập luyện.",
    "audioText": "锻炼",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我每天早上锻炼身体。",
    "referenceAnswer": "Sáng nào tôi cũng tập thể dục",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Sáng nào tôi cũng tập thể dục。",
    "referenceAnswer": "我每天早上锻炼身体。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我每天早上＿＿＿身体。",
    "targetText": "锻炼",
    "acceptedAnswers": [
      "锻炼"
    ],
    "explanation": "Từ cần điền: 锻炼 (duànliàn) — tập luyện.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我每天早上锻炼身体。",
    "referenceAnswer": "我每天早上锻炼身体。",
    "acceptedAnswers": [
      "我每天早上锻炼身体。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “锻炼”.",
    "targetText": "锻炼",
    "referenceAnswer": "我每天早上锻炼身体。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-05-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-05"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我每天早上锻炼身体。",
    "audioText": "我每天早上锻炼身体。",
    "referenceAnswer": "我每天早上锻炼身体。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "照",
    "acceptedAnswers": [
      "照"
    ],
    "explanation": "Từ mục tiêu: 照 (zhào) — chụp (ảnh).",
    "audioText": "照",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "请帮我们照一张照片。",
    "referenceAnswer": "Làm ơn chụp giúp chúng tôi một tấm ảnh",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Làm ơn chụp giúp chúng tôi một tấm ảnh。",
    "referenceAnswer": "请帮我们照一张照片。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "请帮我们＿＿＿一张照片。",
    "targetText": "照",
    "acceptedAnswers": [
      "照"
    ],
    "explanation": "Từ cần điền: 照 (zhào) — chụp (ảnh).",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "请帮我们照一张照片。",
    "referenceAnswer": "请帮我们照一张照片。",
    "acceptedAnswers": [
      "请帮我们照一张照片。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “照”.",
    "targetText": "照",
    "referenceAnswer": "请帮我们照一张照片。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-06-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-06"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "请帮我们照一张照片。",
    "audioText": "请帮我们照一张照片。",
    "referenceAnswer": "请帮我们照一张照片。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-DICT",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "鞋",
    "acceptedAnswers": [
      "鞋"
    ],
    "explanation": "Từ mục tiêu: 鞋 (xié) — giày.",
    "audioText": "鞋",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-ZHVI",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这双鞋很舒服。",
    "referenceAnswer": "Đôi giày này rất thoải mái",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-VIZH",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Đôi giày này rất thoải mái。",
    "referenceAnswer": "这双鞋很舒服。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-CLOZE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这双＿＿＿很舒服。",
    "targetText": "鞋",
    "acceptedAnswers": [
      "鞋"
    ],
    "explanation": "Từ cần điền: 鞋 (xié) — giày.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-ORDER",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这双鞋很舒服。",
    "referenceAnswer": "这双鞋很舒服。",
    "acceptedAnswers": [
      "这双鞋很舒服。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-COMPOSE",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “鞋”.",
    "targetText": "鞋",
    "referenceAnswer": "这双鞋很舒服。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L5-07-READ",
    "lessonIds": [
      "L5"
    ],
    "wordIds": [
      "L5-07"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这双鞋很舒服。",
    "audioText": "这双鞋很舒服。",
    "referenceAnswer": "这双鞋很舒服。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "该",
    "acceptedAnswers": [
      "该"
    ],
    "explanation": "Từ mục tiêu: 该 (gāi) — nên.",
    "audioText": "该",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "时间不早了，我们该回家了。",
    "referenceAnswer": "Không còn sớm nữa, chúng ta nên về nhà rồi",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Không còn sớm nữa, chúng ta nên về nhà rồi。",
    "referenceAnswer": "时间不早了，我们该回家了。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "时间不早了，我们＿＿＿回家了。",
    "targetText": "该",
    "acceptedAnswers": [
      "该"
    ],
    "explanation": "Từ cần điền: 该 (gāi) — nên.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "时间不早了，我们该回家了。",
    "referenceAnswer": "时间不早了，我们该回家了。",
    "acceptedAnswers": [
      "时间不早了，我们该回家了。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “该”.",
    "targetText": "该",
    "referenceAnswer": "时间不早了，我们该回家了。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-01-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-01"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "时间不早了，我们该回家了。",
    "audioText": "时间不早了，我们该回家了。",
    "referenceAnswer": "时间不早了，我们该回家了。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "打算",
    "acceptedAnswers": [
      "打算"
    ],
    "explanation": "Từ mục tiêu: 打算 (dǎsuàn) — dự định.",
    "audioText": "打算",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "你周末打算做什么？",
    "referenceAnswer": "Cuối tuần bạn dự định làm gì",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Cuối tuần bạn dự định làm gì？",
    "referenceAnswer": "你周末打算做什么？",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "你周末＿＿＿做什么？",
    "targetText": "打算",
    "acceptedAnswers": [
      "打算"
    ],
    "explanation": "Từ cần điền: 打算 (dǎsuàn) — dự định.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "你周末打算做什么？",
    "referenceAnswer": "你周末打算做什么？",
    "acceptedAnswers": [
      "你周末打算做什么？"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “打算”.",
    "targetText": "打算",
    "referenceAnswer": "你周末打算做什么？",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-02-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-02"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "你周末打算做什么？",
    "audioText": "你周末打算做什么？",
    "referenceAnswer": "你周末打算做什么？",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "高铁",
    "acceptedAnswers": [
      "高铁"
    ],
    "explanation": "Từ mục tiêu: 高铁 (gāotiě) — tàu cao tốc.",
    "audioText": "高铁",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "我们坐高铁去北京。",
    "referenceAnswer": "Chúng tôi đi tàu cao tốc đến Bắc Kinh",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Chúng tôi đi tàu cao tốc đến Bắc Kinh。",
    "referenceAnswer": "我们坐高铁去北京。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "我们坐＿＿＿去北京。",
    "targetText": "高铁",
    "acceptedAnswers": [
      "高铁"
    ],
    "explanation": "Từ cần điền: 高铁 (gāotiě) — tàu cao tốc.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "我们坐高铁去北京。",
    "referenceAnswer": "我们坐高铁去北京。",
    "acceptedAnswers": [
      "我们坐高铁去北京。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “高铁”.",
    "targetText": "高铁",
    "referenceAnswer": "我们坐高铁去北京。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-03-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-03"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "我们坐高铁去北京。",
    "audioText": "我们坐高铁去北京。",
    "referenceAnswer": "我们坐高铁去北京。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "行",
    "acceptedAnswers": [
      "行"
    ],
    "explanation": "Từ mục tiêu: 行 (xíng) — được, có thể.",
    "audioText": "行",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "这个办法很好，行！",
    "referenceAnswer": "Cách này rất hay, được đấy",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Cách này rất hay, được đấy!",
    "referenceAnswer": "这个办法很好，行！",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "这个办法很好，＿＿＿！",
    "targetText": "行",
    "acceptedAnswers": [
      "行"
    ],
    "explanation": "Từ cần điền: 行 (xíng) — được, có thể.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "这个办法很好，行！",
    "referenceAnswer": "这个办法很好，行！",
    "acceptedAnswers": [
      "这个办法很好，行！"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “行”.",
    "targetText": "行",
    "referenceAnswer": "这个办法很好，行！",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-04-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-04"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "这个办法很好，行！",
    "audioText": "这个办法很好，行！",
    "referenceAnswer": "这个办法很好，行！",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "路口",
    "acceptedAnswers": [
      "路口"
    ],
    "explanation": "Từ mục tiêu: 路口 (lùkǒu) — giao lộ, lối rẽ.",
    "audioText": "路口",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "请在前面的路口左转。",
    "referenceAnswer": "Xin rẽ trái ở giao lộ phía trước",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Xin rẽ trái ở giao lộ phía trước。",
    "referenceAnswer": "请在前面的路口左转。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "请在前面的＿＿＿左转。",
    "targetText": "路口",
    "acceptedAnswers": [
      "路口"
    ],
    "explanation": "Từ cần điền: 路口 (lùkǒu) — giao lộ, lối rẽ.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "请在前面的路口左转。",
    "referenceAnswer": "请在前面的路口左转。",
    "acceptedAnswers": [
      "请在前面的路口左转。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “路口”.",
    "targetText": "路口",
    "referenceAnswer": "请在前面的路口左转。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-05-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-05"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "请在前面的路口左转。",
    "audioText": "请在前面的路口左转。",
    "referenceAnswer": "请在前面的路口左转。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "小心",
    "acceptedAnswers": [
      "小心"
    ],
    "explanation": "Từ mục tiêu: 小心 (xiǎoxīn) — cẩn thận.",
    "audioText": "小心",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "地上有水，走路要小心。",
    "referenceAnswer": "Dưới đất có nước, đi đứng phải cẩn thận",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Dưới đất có nước, đi đứng phải cẩn thận。",
    "referenceAnswer": "地上有水，走路要小心。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "地上有水，走路要＿＿＿。",
    "targetText": "小心",
    "acceptedAnswers": [
      "小心"
    ],
    "explanation": "Từ cần điền: 小心 (xiǎoxīn) — cẩn thận.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "地上有水，走路要小心。",
    "referenceAnswer": "地上有水，走路要小心。",
    "acceptedAnswers": [
      "地上有水，走路要小心。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “小心”.",
    "targetText": "小心",
    "referenceAnswer": "地上有水，走路要小心。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-06-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-06"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "地上有水，走路要小心。",
    "audioText": "地上有水，走路要小心。",
    "referenceAnswer": "地上有水，走路要小心。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-DICT",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "listening",
    "type": "dictation",
    "difficulty": 1,
    "prompt": "Nghe từ được phát và viết lại bằng chữ Hán.",
    "targetText": "迟到",
    "acceptedAnswers": [
      "迟到"
    ],
    "explanation": "Từ mục tiêu: 迟到 (chídào) — đến muộn.",
    "audioText": "迟到",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-ZHVI",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "translation",
    "type": "translate_zh_vi",
    "difficulty": 2,
    "prompt": "快一点儿，别迟到了。",
    "referenceAnswer": "Nhanh lên một chút, đừng đến muộn",
    "acceptedAnswers": [],
    "explanation": "Đây là bản dịch tham khảo; chấp nhận cách dịch tiếng Việt khác nếu đúng nghĩa.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-VIZH",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "translation",
    "type": "translate_vi_zh",
    "difficulty": 2,
    "prompt": "Nhanh lên một chút, đừng đến muộn。",
    "referenceAnswer": "快一点儿，别迟到了。",
    "acceptedAnswers": [],
    "explanation": "Đây là câu tiếng Trung tham khảo; cần đánh giá ngữ nghĩa và ngữ pháp, không so khớp máy cứng.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-CLOZE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "usage",
    "type": "cloze",
    "difficulty": 2,
    "prompt": "快一点儿，别＿＿＿了。",
    "targetText": "迟到",
    "acceptedAnswers": [
      "迟到"
    ],
    "explanation": "Từ cần điền: 迟到 (chídào) — đến muộn.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-ORDER",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "writing",
    "type": "sentence_order",
    "difficulty": 2,
    "prompt": "Sắp xếp các cụm từ thành câu hoàn chỉnh.",
    "sentence": "快一点儿，别迟到了。",
    "referenceAnswer": "快一点儿，别迟到了。",
    "acceptedAnswers": [
      "快一点儿，别迟到了。"
    ],
    "explanation": "Chú ý trật tự từ và vị trí trạng ngữ trong câu tiếng Trung.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-COMPOSE",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "usage",
    "type": "compose_sentence",
    "difficulty": 3,
    "prompt": "Đặt một câu tiếng Trung mới có sử dụng từ “迟到”.",
    "targetText": "迟到",
    "referenceAnswer": "快一点儿，别迟到了。",
    "acceptedAnswers": [],
    "explanation": "Câu tham khảo chỉ gợi ý cách dùng; câu tự viết cần giáo viên xem xét ngữ cảnh.",
    "sourceType": "ai_draft",
    "status": "draft"
  },
  {
    "id": "L6-07-READ",
    "lessonIds": [
      "L6"
    ],
    "wordIds": [
      "L6-07"
    ],
    "skill": "speaking",
    "type": "read_aloud",
    "difficulty": 2,
    "prompt": "Nghe mẫu, ghi âm và đọc lại câu sau.",
    "targetText": "快一点儿，别迟到了。",
    "audioText": "快一点儿，别迟到了。",
    "referenceAnswer": "快一点儿，别迟到了。",
    "acceptedAnswers": [],
    "explanation": "Tự đánh giá độ rõ, thanh điệu và nhịp câu; chưa có chấm phát âm tự động.",
    "sourceType": "ai_draft",
    "status": "draft"
  }
];
  const SKILLS = Object.freeze({recognition:'Nhận diện từ',listening:'Nghe hiểu',writing:'Ghi nhớ và viết chữ',usage:'Sử dụng từ trong ngữ cảnh',translation:'Dịch',speaking:'Phát âm và nói'});
  function selectItems({lessons,fromLessonId,toLessonId,skill,type,difficulty,status='published'}={}) {
    const list=Array.isArray(lessons)?lessons:[];
    const a=list.findIndex(x=>x.id===fromLessonId), b=list.findIndex(x=>x.id===toLessonId);
    if(a<0||b<0)return [];
    const lo=Math.min(a,b),hi=Math.max(a,b),allowed=new Set(list.slice(lo,hi+1).map(x=>x.id));
    return ITEMS.filter(q=>q.status===status&&(q.lessonIds||[]).some(id=>allowed.has(id))&&(!skill||q.skill===skill)&&(!type||q.type===type)&&(!difficulty||q.difficulty===difficulty));
  }
  window.XIAOYU_EXERCISES=Object.freeze({version:2,skills:SKILLS,items:ITEMS,selectItems});
})();
