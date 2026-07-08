import React, { useEffect, useState } from 'react'
import api from '../utils/api'

export default function Dashboard(){
  const [stats,setStats]=useState(null)

  useEffect(()=>{
    api.get('/dashboard/').then(r=> setStats(r.data.data)).catch(()=>{})
  },[])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 glass-card rounded">Total Projects<br/>{stats?.total_projects ?? '—'}</div>
        <div className="p-4 glass-card rounded">Total Services<br/>{stats?.total_services ?? '—'}</div>
        <div className="p-4 glass-card rounded">Total Blog Posts<br/>{stats?.total_blog_posts ?? '—'}</div>
      </div>
    </div>
  )
}
