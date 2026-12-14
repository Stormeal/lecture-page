import { CourseItem } from '../../../course.model';
import { EXERCISE_01 } from './exercise-01';
import { EXERCISE_02 } from './exercise-02';
import { EXERCISE_03 } from './exercise-03';
import { EXERCISE_04 } from './exercise-04';
import { EXERCISE_05 } from './exercise-05';
import { EXERCISE_06 } from './exercise-06';
import { EXERCISE_07 } from './exercise-07';
import { EXERCISE_08 } from './exercise-08';

// Keep DSB-specific content in the source, but leave it out of the published course.
const DSB_ONLY_ITEM_IDS = new Set([
  'ex1-2-exercise',
  'ex1-2-solution',
  'ex2-2-exercise',
  'ex2-2-solution',
  'ex3-2-exercise',
  'ex3-2-solution',
  'ex4-2-exercise',
  'ex4-2-solution',
  'ex5-2-exercise',
  'ex5-2-solution',
]);

export const PLAYWRIGHT_EXERCISES: CourseItem[] = [
  EXERCISE_01,
  EXERCISE_02,
  EXERCISE_03,
  EXERCISE_04,
  EXERCISE_05,
  EXERCISE_06,
  EXERCISE_07,
  EXERCISE_08,
].map((exercise) => ({
  ...exercise,
  children: exercise.children.filter((item) => !DSB_ONLY_ITEM_IDS.has(item.id)),
}));
