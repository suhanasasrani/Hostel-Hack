'use client'

import { useEffect, type DependencyList } from 'react'

/**
 * Runs an async effect with cleanup so aborted requests (e.g. layout
 * remounts when toggling DevTools device mode) don't surface as errors.
 */
export function useSafeAsyncEffect(
  effect: (isActive: () => boolean) => Promise<void>,
  deps: DependencyList
) {
  useEffect(() => {
    let active = true
    const isActive = () => active

    effect(isActive).catch(() => {
      // Swallow abort/network errors from cancelled in-flight requests
    })

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
