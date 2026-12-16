import { Account, AppwriteException, Client, ID, Permission, Query, Role, TablesDB, type Models } from 'appwrite'
import type { Gender } from '@/data/types'
import type { Attempt, SpellRun } from './store'
import type { Plan } from './plan'

/**
 * Appwrite is used for two things:
 *  1. Login. You (the admin) create each child as a user in the Appwrite console. The child signs in with their name and 4-digit PIN.
 *     The app turns that into  email = <name>@brainy11plus.app  and  password = Brainy-<PIN>  (Appwrite needs 8+ characters).
 *     Appwrite itself rate-limits wrong guesses, so a 4-digit PIN cannot be brute forced quickly.
 *  2. Saving progress. Each child has one row in `profiles` and one row per attempt in `attempts`. Rows are readable
 *     only by that child (row-level security), and by you in the console.
 * The endpoint and project ID are public identifiers, not secrets. There is no API key in this app.
 */
const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT ?? 'https://fra.cloud.appwrite.io/v1'
const PROJECT = import.meta.env.VITE_APPWRITE_PROJECT ?? '6b2190ae003ba5a99cc9'
const DATABASE = 'brainy11'
const PROFILES = 'profiles'
const ATTEMPTS = 'attempts'

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT)
const account = new Account(client)
const db = new TablesDB(client)

export interface Prefs { avatar?: string }
export type CloudUser = Models.User<Prefs>

/** The part of a profile that is saved in Appwrite (name and icon live on the Appwrite user itself). */
export interface RemoteProfile { yearGroup?: number; gender?: Gender; countyId?: string | null; onboarded?: boolean; plan?: Plan; words?: string[]; spellMiss?: string[]; spellRuns?: SpellRun[]; vocab?: Record<string, number>; weekGoal?: number }

export const emailFor = (name: string) => `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}@brainy11plus.app`
export const passwordFor = (pin: string) => `Brainy-${pin}`

export type LoginResult = { ok: true; user: CloudUser } | { ok: false; error: string }

export async function signIn(name: string, pin: string): Promise<LoginResult> {
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (!slug) return { ok: false, error: 'Please type your name.' }
  if (!/^\d{4}$/.test(pin)) return { ok: false, error: 'Your PIN is 4 numbers.' }
  try {
    try { await account.deleteSession({ sessionId: 'current' }) } catch { /* no session yet */ }
    await account.createEmailPasswordSession({ email: emailFor(name), password: passwordFor(pin) })
    return { ok: true, user: await account.get<Prefs>() }
  } catch (e) {
    if (e instanceof AppwriteException) {
      if (e.code === 429) return { ok: false, error: 'Too many tries. Please wait a little while and try again.' }
      if (e.code === 401 || e.code === 400) return { ok: false, error: 'That name or PIN is not right. Check with a parent.' }
    }
    return { ok: false, error: 'Could not reach the server. Check your internet and try again.' }
  }
}

/** Is someone already signed in (a saved session)? */
export async function currentUser(): Promise<CloudUser | null> {
  try { return await account.get<Prefs>() } catch { return null }
}

export async function signOut() {
  try { await account.deleteSession({ sessionId: 'current' }) } catch { /* already signed out */ }
}

export async function saveAvatar(avatar: string) {
  const prefs = await account.getPrefs<Prefs>()
  await account.updatePrefs<Prefs>({ prefs: { ...prefs, avatar } })
}

const mine = (userId: string) => [Permission.read(Role.user(userId)), Permission.update(Role.user(userId)), Permission.delete(Role.user(userId))]

export async function loadRemote(userId: string): Promise<{ profile: RemoteProfile | null; attempts: Attempt[] }> {
  let profile: RemoteProfile | null = null
  try {
    const row = await db.getRow<Models.Row & { data: string }>({ databaseId: DATABASE, tableId: PROFILES, rowId: userId })
    profile = JSON.parse(row.data) as RemoteProfile
  } catch (e) {
    if (!(e instanceof AppwriteException && e.code === 404)) throw e
  }
  const attempts: Attempt[] = []
  for (let offset = 0; ; offset += 100) {
    const page = await db.listRows<Models.Row & { data: string }>({ databaseId: DATABASE, tableId: ATTEMPTS, queries: [Query.limit(100), Query.offset(offset), Query.orderAsc('$createdAt')] })
    for (const r of page.rows) { try { attempts.push({ ...(JSON.parse(r.data) as Attempt), profileId: userId }) } catch { /* skip a damaged row */ } }
    if (page.rows.length < 100) break
  }
  return { profile, attempts }
}

/** Save (or create) this child's profile row. */
export async function saveProfile(userId: string, profile: RemoteProfile) {
  const data = JSON.stringify(profile)
  try {
    await db.updateRow({ databaseId: DATABASE, tableId: PROFILES, rowId: userId, data: { data } })
  } catch (e) {
    if (e instanceof AppwriteException && e.code === 404) await db.createRow({ databaseId: DATABASE, tableId: PROFILES, rowId: userId, data: { data }, permissions: mine(userId) })
    else throw e
  }
}

export async function saveAttempt(userId: string, attempt: Attempt) {
  await db.createRow({ databaseId: DATABASE, tableId: ATTEMPTS, rowId: ID.unique(), data: { data: JSON.stringify(attempt) }, permissions: mine(userId) })
}
