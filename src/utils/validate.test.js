import checkValidteData from './validate'

describe('checkValidteData', () => {
  test('accepts passwords containing special characters', () => {
    expect(checkValidteData('user@example.com', 'Passw0rd!')).toBeUndefined()
  })

  test('rejects passwords that are too short or lack a letter or number', () => {
    expect(checkValidteData('user@example.com', 'Pass1!')).toBe(
      'Password should be minimum 8 characters, at least one letter and one number'
    )
    expect(checkValidteData('user@example.com', 'Password!')).toBe(
      'Password should be minimum 8 characters, at least one letter and one number'
    )
    expect(checkValidteData('user@example.com', '12345678')).toBe(
      'Password should be minimum 8 characters, at least one letter and one number'
    )
  })
})
