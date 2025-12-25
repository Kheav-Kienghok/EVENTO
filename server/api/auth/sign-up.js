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
    const existingUser = await User.findOne({ email: normalizeEmail })
    if (existingUser) {
      throw createError({
        statusCode: 409,
        statusMessage: 'User already exists'
      })
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create new user
    const user = new User({
      email: normalizeEmail,
      password: hashedPassword
    })

    // Save the user to the database
    await user.save()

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
      message: 'User registered successfully',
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
