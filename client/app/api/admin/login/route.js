import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";


export async function POST(request) {
  try {
    const {password}  = await request.json()
    // console.log(request)
    
    
// console.log("BODY:", JSON.stringify(body, null, 2));
// console.log("PASSWORD:", body.password);
// console.log("PASSWORD TYPE:", typeof body.password);


const jwtSecret = process.env.JWT_SECRET
const passwordHash = process.env.ADMIN_PASSWORD

    // const addonHash ="$2b$12$oh" + passwordHash
    if(!passwordHash || !jwtSecret) {
      return NextResponse.json(
        { error: 'Server config error' },
        { status: 500 }
      )
    }

    // if(passwordHash.length < 60) {
    //   let length = passwordHash.length
    //   return NextResponse.json(
    //     {error: "The length of hash is less", length},
    //     {status: 222}
    //   )
    // }

// console.log("Password type:", typeof password);
// console.log("Hash type:", typeof passwordHash);
// console.log("JWT token",  jwtSecret);
// console.log("JWT type:", typeof jwtSecret);

//     const testHash = bcrypt.hashSync(password, 12);

// console.log(
//   "Test result:",
//   bcrypt.compareSync(password, testHash)
// );


if (!passwordHash || passwordHash.length !== 60) {
  throw new Error(`Invalid PASSWORD_HASH length: ${passwordHash?.length}`);
}



    const isValid = await bcrypt.compare(password, passwordHash)
    if(!isValid) {
      return NextResponse.json(
        { error: 'Wrong password!'},
        { status: 401 }
      )
    }

    const token = jwt.sign(
      { admin: true, role: "admin" },
      jwtSecret,
      { expiresIn: '24h' }
    )

    return NextResponse.json({ token })

  } catch(error) {
    console.log("Login error:", error.message)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}