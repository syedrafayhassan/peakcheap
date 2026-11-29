

const jwt = require("jsonwebtoken")

export const verifyAdminToken = (request) => {
  try {
    const authHeader = request.headers.get('authorization')
    
    // Add debug logs!
    console.log("Auth header:", authHeader)

    if(!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log("No Auth header!")
      return false
    }

    const token = authHeader.split(' ')[1]
    const jwtSecret = process.env.JWT_SECRET


    const decoded = jwt.verify(token, jwtSecret)

     console.log("Decoded:", decoded)

    if(decoded.role !== "admin") {
      console.log("wrong role!")
      return false
    }

    return true

  } catch(error) {
    console.log("Token error:", error.message)
    return false
  }
}