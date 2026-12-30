import { TOPICS_01_02 } from './t01-02';
import { TOPICS_03 } from './t03';
import { TOPICS_04 } from './t04';
import { TOPICS_05_06 } from './t05-06';
import { TOPICS_07_08 } from './t07-08';
import { TOPICS_09_10 } from './t09-10';
import { TOPICS_11_12 } from './t11-12';
import { TOPICS_13_14 } from './t13-14';
import { TOPICS_15_16 } from './t15-16';
import { TOPICS_17_20 } from './t17-20';
import { PracticeTopicGroup } from './types';

export * from './types';

export const PRACTICE_TOPICS: PracticeTopicGroup[] = [
  ...TOPICS_01_02,
  ...TOPICS_03,
  ...TOPICS_04,
  ...TOPICS_05_06,
  ...TOPICS_07_08,
  ...TOPICS_09_10,
  ...TOPICS_11_12,
  ...TOPICS_13_14,
  ...TOPICS_15_16,
  ...TOPICS_17_20,
].map((topic, index) => ({ ...topic, order: index + 1 }));

export const TOTAL_PRACTICE_QUESTIONS = PRACTICE_TOPICS.reduce(
  (sum, topic) => sum + topic.questions.length,
  0,
);
