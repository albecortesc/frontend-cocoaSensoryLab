import { useCallback, useEffect, useState } from 'react'
import { getUsers } from '../api/client'

export const useDashboardData = ({ enabled = true } = {}) => {
  const [users, setUsers] = useState([])
  const [isLoadingUsers, setIsLoadingUsers] = useState(false)
  const [usersError, setUsersError] = useState('')

  const loadUsers = useCallback(async () => {
    setIsLoadingUsers(true)
    setUsersError('')

    try {
      const data = await getUsers()
      setUsers(data)
    } catch (error) {
      setUsersError(error.message)
    } finally {
      setIsLoadingUsers(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      setUsers([])
      setUsersError('')
      setIsLoadingUsers(false)
      return
    }

    loadUsers()
  }, [enabled, loadUsers])

  return {
    users,
    isLoadingUsers,
    usersError,
    reloadUsers: loadUsers,
  }
}
