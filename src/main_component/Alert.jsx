import React from 'react'

export default function Alert(params) {
  return ( params.message &&
    <div class={`alert alert-${params.mode}`} role="alert">
        {params.message}
    </div>
  )
}
