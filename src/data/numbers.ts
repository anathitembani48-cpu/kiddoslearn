export interface NumberEntry {
  numeral: number
  word: string
  emoji: string
  color: string
}

const numbers: NumberEntry[] = [
  { numeral: 1, word: 'One', emoji: '⭐', color: 'from-red-400 to-orange-400' },
  { numeral: 2, word: 'Two', emoji: '🌙', color: 'from-orange-400 to-yellow-400' },
  { numeral: 3, word: 'Three', emoji: '🌈', color: 'from-yellow-400 to-green-400' },
  { numeral: 4, word: 'Four', emoji: '🌸', color: 'from-green-400 to-teal-400' },
  { numeral: 5, word: 'Five', emoji: '🦋', color: 'from-teal-400 to-blue-400' },
  { numeral: 6, word: 'Six', emoji: '🍎', color: 'from-blue-400 to-indigo-400' },
  { numeral: 7, word: 'Seven', emoji: '🌟', color: 'from-indigo-400 to-violet-400' },
  { numeral: 8, word: 'Eight', emoji: '🎈', color: 'from-violet-400 to-purple-400' },
  { numeral: 9, word: 'Nine', emoji: '🐣', color: 'from-purple-400 to-pink-400' },
  { numeral: 10, word: 'Ten', emoji: '🎉', color: 'from-pink-400 to-rose-400' },
  { numeral: 11, word: 'Eleven', emoji: '🌻', color: 'from-rose-400 to-red-400' },
  { numeral: 12, word: 'Twelve', emoji: '🦄', color: 'from-amber-400 to-yellow-300' },
  { numeral: 13, word: 'Thirteen', emoji: '🍓', color: 'from-lime-400 to-green-400' },
  { numeral: 14, word: 'Fourteen', emoji: '🐬', color: 'from-cyan-400 to-sky-400' },
  { numeral: 15, word: 'Fifteen', emoji: '🌺', color: 'from-sky-400 to-blue-500' },
  { numeral: 16, word: 'Sixteen', emoji: '🦊', color: 'from-orange-300 to-amber-400' },
  { numeral: 17, word: 'Seventeen', emoji: '🐙', color: 'from-violet-400 to-purple-500' },
  { numeral: 18, word: 'Eighteen', emoji: '🌍', color: 'from-emerald-400 to-green-500' },
  { numeral: 19, word: 'Nineteen', emoji: '🦁', color: 'from-yellow-400 to-orange-400' },
  { numeral: 20, word: 'Twenty', emoji: '🎊', color: 'from-pink-400 to-purple-500' },
]

export default numbers
