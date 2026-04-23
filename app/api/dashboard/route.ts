import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import type { DashboardData } from '@/lib/types/dashboard'

interface DashboardDbShape {
  dashboard: DashboardData
}

export async function GET() {
  try {
    const dbFilePath = path.join(process.cwd(), 'db.json')
    const dbFileContent = await readFile(dbFilePath, 'utf-8')
    const dbData = JSON.parse(dbFileContent) as DashboardDbShape

    return NextResponse.json(dbData.dashboard)
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to load dashboard data', error: String(error) },
      { status: 500 }
    )
  }
}
