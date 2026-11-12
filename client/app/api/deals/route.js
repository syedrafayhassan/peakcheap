import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

const redis = new Redis ({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
})

// GET - fetch today's deals
export async function GET() {
    try {
        const deals = await redis.get("todays_deals");

        if(!deals) {
            return NextResponse.json({
                deals: [],
                lastUpdated: null
            })
        }

        return NextResponse.json(deals)


    } catch(error) {
        console.log("Redis GET error:", error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

// POST - Save deals (admin only!)
export async function POST(request) {
    try {
        // Check admin password!
        const authHeader = request.headers.get('authorization');
        const adminPassword = process.env.ADMIN_PASSWORD

        if(!authHeader || authHeader !== `Bearer ${adminPassword}`){
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const body = await request.json()

        await redis.set("todays_deals", {
            deals: body.deals,
            lastUpdated: new Date().toISOString()
        })

        return NextResponse.json({
            success: true,
            message: "Deals updated!"
        })

    } catch(error) {
        console.log("Redis POST error:", error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

// DELETE - Clear deals (admin only!)
export async function DELETE(request) {
    try {
        const authHeader = request.headers.get('authorization');
        const adminPassword = process.env.ADMIN_PASSWORD;

        if(!authHeader || authHeader !== `Bearer ${adminPassword}`) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        await redis.del("todays_deals")

        return NextResponse.json({
            success: true,
            message: "Deals cleared!"
        })

    } catch(error) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}