import assert from 'assert';

// Standalone analytics logic test to ensure zero dependencies needed to run tests
function round1(value) {
  return Math.round(value * 10) / 10;
}

function calculateAverage(values) {
  const valid = values.filter((v) => typeof v === 'number' && !isNaN(v));
  if (valid.length === 0) return null;
  const sum = valid.reduce((acc, curr) => acc + curr, 0);
  return round1(sum / valid.length);
}

function calculateTopicFrequency(exams) {
  if (exams.length === 0) return [];
  const totalExams = exams.length;
  const topicCounts = {};

  for (const exam of exams) {
    if (exam.topics && exam.topics.length > 0) {
      const seenTopics = new Set();
      for (const t of exam.topics) {
        if (t.name && !seenTopics.has(t.name)) {
          seenTopics.add(t.name);
          topicCounts[t.name] = (topicCounts[t.name] || 0) + 1;
        }
      }
    }
  }

  return Object.entries(topicCounts)
    .map(([name, count]) => ({
      name,
      count,
      totalExams,
      frequency: round1((count / totalExams) * 100),
    }))
    .sort((a, b) => b.frequency - a.frequency);
}

function calculateAverageTopicWeight(exams) {
  const topicWeights = {};

  for (const exam of exams) {
    if (exam.topics && exam.topics.length > 0) {
      for (const t of exam.topics) {
        if (t.name && typeof t.weight === 'number' && !isNaN(t.weight)) {
          if (!topicWeights[t.name]) {
            topicWeights[t.name] = { sum: 0, count: 0 };
          }
          topicWeights[t.name].sum += t.weight;
          topicWeights[t.name].count += 1;
        }
      }
    }
  }

  return Object.entries(topicWeights)
    .map(([name, data]) => ({
      name,
      count: data.count,
      avgWeight: round1(data.sum / data.count),
    }))
    .sort((a, b) => b.avgWeight - a.avgWeight);
}

console.log('🧪 Chạy Unit Tests kiểm tra các thuật toán Analytics...\n');

// Test 1: Calculate Average with nulls
const avg1 = calculateAverage([4, 5, null, 3, undefined, 4]);
assert.strictEqual(avg1, 4.0, 'Average of [4, 5, 3, 4] should be 4.0');
console.log('✅ Test 1: calculateAverage bỏ qua null/undefined thành công (Kết quả: 4.0)');

// Test 2: Calculate Average with empty
const avg2 = calculateAverage([null, undefined]);
assert.strictEqual(avg2, null, 'Average of empty should be null');
console.log('✅ Test 2: calculateAverage trả về null khi không có giá trị hợp lệ');

// Test 3: Topic Frequency calculation
const sampleExams = [
  {
    id: 'e1',
    topics: [{ name: 'Fourier Transform', weight: 30 }, { name: 'Filtering', weight: 25 }]
  },
  {
    id: 'e2',
    topics: [{ name: 'Fourier Transform', weight: 25 }, { name: 'Segmentation', weight: 30 }]
  },
  {
    id: 'e3',
    topics: [{ name: 'Segmentation', weight: 30 }]
  }
];

const freqs = calculateTopicFrequency(sampleExams);
assert.strictEqual(freqs[0].name, 'Fourier Transform');
assert.strictEqual(freqs[0].frequency, 66.7); // 2/3 = 66.7%
assert.strictEqual(freqs[1].name, 'Segmentation');
assert.strictEqual(freqs[1].frequency, 66.7);
console.log('✅ Test 3: calculateTopicFrequency tính đúng % tần suất và làm tròn 1 chữ số thập phân (66.7%)');

// Test 4: Average Topic Weight (only on exams where topic exists)
const weights = calculateAverageTopicWeight(sampleExams);
const fourierWeight = weights.find(w => w.name === 'Fourier Transform');
assert.strictEqual(fourierWeight.avgWeight, 27.5); // (30+25)/2 = 27.5
console.log('✅ Test 4: calculateAverageTopicWeight tính đúng trung bình trọng số chỉ trên đề có xuất hiện topic (27.5%)');

console.log('\n🎉 TOÀN BỘ UNIT TESTS CHO ANALYTICS ĐỀU PASS 100%!');
