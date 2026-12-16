import type { User } from '../types/models'

const TOKEN_KEY = 'airbnb.accessToken'
const USER_KEY = 'airbnb.userLogin'

const isUser = (value: unknown): value is User =>
  typeof value === 'object' && value !== null && typeof (value as User).id === 'number' && typeof (value as User).email === 'string'

export const getToken = () => localStorage.getItem(TOKEN_KEY)

export const getStoredUser = (): User | null => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(USER_KEY) ?? 'null')
    return getToken() && isUser(parsed) ? parsed : null
  } catch {
    return null
  }
}

export const saveSession = (user: User, token: string) => {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const saveUser = (user: User) => localStorage.setItem(USER_KEY, JSON.stringify(user))

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}
