import { left, right } from './either'

test('success result', () => {
  const success = right('success')

  expect(success.isRight()).toBe(true)
  expect(success.isLeft()).toBe(false)
})

test('error result', () => {
  const error = left('error')

  expect(error.isRight()).toBe(false)
  expect(error.isLeft()).toBe(true)
})
