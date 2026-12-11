/*
 * XiaoYu Chinese – Exercise Bank schema
 * Kho câu hỏi mở rộng được quản lý tách biệt với vocab.js.
 * Chỉ đưa câu hỏi đã được kiểm tra nội dung/đáp án vào PUBLISHED_ITEMS.
 */
(function () {
  'use strict';

  const PUBLISHED_ITEMS = [
    // Ví dụ cấu trúc (chưa xuất bản câu hỏi):
    // {
    //   id: 'L1-LISTEN-001',
    //   lessonIds: ['L1'],       // có thể gắn nhiều bài
    //   wordIds: ['L1-01'],      // phải khớp ID trong vocab.js
    //   skill: 'listening',      // recognition | listening | writing | usage | translation | speaking
    //   type: 'listen_select',  // dạng câu hỏi
    //   difficulty: 1,          // 1 cơ bản, 2 trung bình, 3 vận dụng
    //   prompt: '...',
    //   options: [],
    //   acceptedAnswers: [],
    //   explanation: '...',
    //   audioUrl: null,
    //   sourceType: 'teacher',  // textbook | teacher | ai_reviewed
    //   status: 'published'     // draft | published
    // }
  ];

  const SKILLS = Object.freeze({
    recognition: 'Nhận diện từ',
    listening: 'Nghe hiểu',
    writing: 'Ghi nhớ và viết chữ',
    usage: 'Sử dụng từ trong ngữ cảnh',
    translation: 'Dịch',
    speaking: 'Phát âm và nói'
  });

  function lessonIndex(id, lessons) {
    return (lessons || []).findIndex(lesson => lesson.id === id);
  }

  function selectItems({ lessons, fromLessonId, toLessonId, skill, type, difficulty } = {}) {
    const from = lessonIndex(fromLessonId, lessons);
    const to = lessonIndex(toLessonId, lessons);
    // ID bài không hợp lệ thì trả về rỗng, tuyệt đối không mở rộng sang toàn khóa.
    if (from < 0 || to < 0) return [];
    const low = Math.min(from, to);
    const high = Math.max(from, to);
    const allowedLessons = new Set((lessons || []).slice(low, high + 1).map(x => x.id));

    return PUBLISHED_ITEMS.filter(item => {
      if (item.status !== 'published') return false;
      if (!(item.lessonIds || []).some(id => allowedLessons.has(id))) return false;
      if (skill && item.skill !== skill) return false;
      if (type && item.type !== type) return false;
      if (difficulty && item.difficulty !== difficulty) return false;
      return true;
    });
  }

  window.XIAOYU_EXERCISES = Object.freeze({
    version: 1,
    skills: SKILLS,
    items: PUBLISHED_ITEMS,
    selectItems
  });
})();
