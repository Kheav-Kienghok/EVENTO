import bcrypt from 'bcryptjs'
import User from '../../utils/models/user.js'
import { dbConnect } from '../../db.js'
import { SignUpSchema } from '../../utils/schemas/signup-schema.js'

export default defineEventHandler(async (event) => {
  try {
    await dbConnect()

    const body = await readBody(event)
    const { email, password } = body

    // Validate input with Yup schema
    try {
      await SignUpSchema.validate(body, { abortEarly: false })
    } catch (validateError) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Validation Error',
        data: {
          errorsArray: validateError.errors
        }
      })
    }

    // Normalize email
    const normalizeEmail = email.trim().toLowerCase()

    // Check if user already exists
    const user = await User.findOne({ email: normalizeEmail })
    if (!user) {
      throw createError({
        statusCode: 409,
        statusMessage: 'User does not exist'
      })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Invalid email or password'
      })
    }

    // Set a new session
    await setUserSession(event, {
      user: {
        id: user._id.toString(),
        email: user.email
      }
    })

    // Return success response
    return {
      success: true,
      message: 'User login successfully',
      userId: user._id
    }
  } catch (error) {
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Internal Server Error',
      data: error.data || error.message
    })
  }
})
