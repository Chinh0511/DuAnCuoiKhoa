import type { SignInPayload, SignInResult, User, UserPayload } from '../types/models'
import { api, unwrap } from './api'

export const signIn = (payload: SignInPayload) => api.post('/auth/signin', payload).then(unwrap<SignInResult>)

export const signUp = (payload: UserPayload) => api.post('/auth/signup', payload).then(unwrap<User>)
