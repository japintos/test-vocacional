import { create } from 'zustand'
import type { Question, Screen, TestResults } from '../types'
import { buildQuestionOrder, calculateResults, getOrderedQuestions } from '../utils/scoring'

interface TestState {
  screen: Screen
  questionOrder: number[]
  orderedQuestions: Question[]
  currentQuestionIndex: number
  answers: Record<number, number | string>
  results: TestResults | null
  startTest: () => void
  setAnswer: (questionId: number, value: number | string) => void
  nextQuestion: () => void
  prevQuestion: () => void
  finishTest: () => void
  resetTest: () => void
}

export const useTestStore = create<TestState>((set, get) => ({
  screen: 'intro',
  questionOrder: [],
  orderedQuestions: [],
  currentQuestionIndex: 0,
  answers: {},
  results: null,

  startTest: () => {
    const questionOrder = buildQuestionOrder()
    set({
      screen: 'test',
      questionOrder,
      orderedQuestions: getOrderedQuestions(questionOrder),
      currentQuestionIndex: 0,
      answers: {},
      results: null,
    })
  },

  setAnswer: (questionId, value) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: value },
    })),

  nextQuestion: () => {
    const { currentQuestionIndex, orderedQuestions } = get()
    if (currentQuestionIndex < orderedQuestions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 })
    } else {
      get().finishTest()
    }
  },

  prevQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1),
    })),

  finishTest: () => {
    const { answers } = get()
    const results = calculateResults(answers)
    set({ screen: 'results', results })
  },

  resetTest: () =>
    set({
      screen: 'intro',
      questionOrder: [],
      orderedQuestions: [],
      currentQuestionIndex: 0,
      answers: {},
      results: null,
    }),
}))
