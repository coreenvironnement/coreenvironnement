"use client"

import { useEffect, useState } from "react"

import type { OrderAudience } from "@/components/order/order-audience-toggle"

export type OrderAudienceSessionState = {
  loading: boolean
  audience: OrderAudience | null
  locked: boolean
}

const ANONYMOUS_STATE: OrderAudienceSessionState = {
  loading: false,
  audience: null,
  locked: false,
}

function hasSupabaseAuthCookie(): boolean {
  return /(?:^|;\s*)sb-[^=]*-auth-token/.test(document.cookie)
}

export function useOrderAudienceSession(): OrderAudienceSessionState {
  const [state, setState] = useState<OrderAudienceSessionState>({
    loading: true,
    audience: null,
    locked: false,
  })

  useEffect(() => {
    if (!hasSupabaseAuthCookie()) {
      setState(ANONYMOUS_STATE)
      return
    }

    let cancelled = false
    let unsubscribe: (() => void) | undefined

    void Promise.all([
      import("@/lib/supabase/client"),
      import("@/lib/auth/order-audience-for-user"),
    ]).then(([{ createClient }, { resolveOrderAudienceForUser }]) => {
      if (cancelled) return
      const supabase = createClient()

      const load = () => {
        void supabase.auth.getUser().then(async ({ data: { user } }) => {
          const resolved = await resolveOrderAudienceForUser(supabase, user?.id)
          if (!cancelled) {
            setState({
              loading: false,
              audience: resolved.audience,
              locked: resolved.locked,
            })
          }
        })
      }

      load()
      const { data: sub } = supabase.auth.onAuthStateChange(() => {
        setState((prev) => ({ ...prev, loading: true }))
        load()
      })
      unsubscribe = () => sub.subscription.unsubscribe()
    })

    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [])

  return state
}
