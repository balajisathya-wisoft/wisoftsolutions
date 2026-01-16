'use client' 
 
import { NotFoundPage } from '@/components/NotFoundPage/NotFoundPage'
import { ERROR_REPORTING_API_BASE } from '@/lib/config'
import { useEffect } from 'react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {

  useEffect(() => {
  if (!window) return;
  
  fetch(`${ERROR_REPORTING_API_BASE}/wisoftsolutions.com/error_api.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": "yTT3voo9FsmRnuWZfd2neCCsjHmYNX3I"
    },
    body: JSON.stringify({
      site: "wisoftsolutions.com",        // identify website
      url: window.location.href,
      message: error.message,
      digest: error.digest,
      stack: error.stack
    })
  });
}, [error]);

 
 return <NotFoundPage />;
}