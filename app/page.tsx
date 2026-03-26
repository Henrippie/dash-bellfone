import { redirect } from 'next/navigation'

export default function Home() {
  // Redirect to login - will check auth in Phase 1.3
  redirect('/login')
}
