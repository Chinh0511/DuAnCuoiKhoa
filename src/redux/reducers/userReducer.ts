import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { signIn } from '../../services/authService'
import type { SignInPayload, User } from '../../types/models'
import { getErrorMessage } from '../../utils/format'
import { clearSession, getStoredUser, saveSession, saveUser } from '../../utils/storage'

interface UserState {
  userLogin: User | null
}

const initialState: UserState = {
  userLogin: getStoredUser(),
}

export const loginThunk = createAsyncThunk('user/login', async (payload: SignInPayload, { rejectWithValue }) => {
  try {
    const result = await signIn(payload)
    saveSession(result.user, result.token)
    return result.user
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Email hoặc mật khẩu không đúng'))
  }
})

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      clearSession()
      state.userLogin = null
    },
    setUserLogin: (state, action: PayloadAction<User>) => {
      saveUser(action.payload)
      state.userLogin = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginThunk.fulfilled, (state, action) => {
      state.userLogin = action.payload
    })
  },
})

export const { logout, setUserLogin } = userSlice.actions
export const userReducer = userSlice.reducer
