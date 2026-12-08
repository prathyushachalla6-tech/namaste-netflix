const checkValidteData = (email, password,fullName) => {
  const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
  const isPassword = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)
  if (!isEmail) return 'Email ID is not valid'
  if (!isPassword)
    return 'Password should be minimum 8 characters, at least one letter and one number'
  if (fullName !== undefined && (fullName === null || fullName.trim() === '')) return 'Name is required'
}
export default checkValidteData
