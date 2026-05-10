import { lazy, Suspense } from 'react'
import Loading from '@/components/loading'
export function lazyLoad(importFunc: () => Promise<any>) {
  const LazyComp = lazy(importFunc)
  return (
    // <Loading />
    <Suspense fallback={<Loading />}>
      <LazyComp />
    </Suspense>
  )
}
