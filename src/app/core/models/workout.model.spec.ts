import { describe, expect, it } from 'vitest';
import { Workout, exerciseCount } from './workout.model';

function workoutWith(exerciseCountValue: number): Workout {
  return {
    ID: 1,
    Name: 'Treino A',
    Image: '',
    Exercises: Array.from({ length: exerciseCountValue }, (_, i) => ({
      ID: i + 1,
      Name: `Exercício ${i + 1}`,
      Weight: 10,
      Reps: 10,
      Sets: 3,
      CreatedAt: '',
      UpdatedAt: '',
    })),
    CreatedAt: '',
    UpdatedAt: '',
  };
}

describe('exerciseCount', () => {
  it('conta os exercícios do treino', () => {
    expect(exerciseCount(workoutWith(3))).toBe(3);
  });

  it('retorna 0 quando o treino não tem exercícios', () => {
    const workout = workoutWith(0);
    workout.Exercises = null;
    expect(exerciseCount(workout)).toBe(0);
  });
});
