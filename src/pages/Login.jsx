import React, { useState } from 'react'
import {
  Box, Card, CardContent, Typography, TextField,
  Button, ToggleButton, ToggleButtonGroup, Avatar,
  Divider, Alert
} from '@mui/material'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import PersonIcon from '@mui/icons-material/Person'
import DashboardIcon from '@mui/icons-material/Dashboard'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [role, setRole] = useState('admin')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = () => {
    if (!name.trim()) {
      setError('Please enter your name')
      return
    }
    login(role, name.trim())
    navigate('/dashboard')
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a237e 0%, #283593 40%, #3949ab 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Card
        elevation={24}
        sx={{
          width: '100%',
          maxWidth: 420,
          borderRadius: 3,
          overflow: 'visible',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Avatar
              sx={{
                width: 64, height: 64, mb: 1.5,
                bgcolor: 'primary.main',
                boxShadow: '0 8px 24px rgba(57, 73, 171, 0.4)',
              }}
            >
              <DashboardIcon sx={{ fontSize: 34 }} />
            </Avatar>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Sign in to access your dashboard
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Name field */}
          <TextField
            fullWidth
            label="Your Name"
            variant="outlined"
            value={name}
            onChange={(e) => { setName(e.target.value); setError('') }}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            sx={{ mb: 3 }}
            autoFocus
          />

          {/* Role selector */}
          <Typography variant="body2" fontWeight={600} color="text.secondary" mb={1}>
            SELECT ROLE
          </Typography>
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={(_, v) => v && setRole(v)}
            fullWidth
            sx={{ mb: 3 }}
          >
            <ToggleButton
              value="admin"
              sx={{
                flex: 1, py: 1.5, gap: 1,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': { bgcolor: 'primary.dark' },
                },
              }}
            >
              <AdminPanelSettingsIcon fontSize="small" />
              <Typography variant="body2" fontWeight={600}>Admin</Typography>
            </ToggleButton>
            <ToggleButton
              value="user"
              sx={{
                flex: 1, py: 1.5, gap: 1,
                '&.Mui-selected': {
                  bgcolor: 'secondary.main',
                  color: 'white',
                  '&:hover': { bgcolor: 'secondary.dark' },
                },
              }}
            >
              <PersonIcon fontSize="small" />
              <Typography variant="body2" fontWeight={600}>User</Typography>
            </ToggleButton>
          </ToggleButtonGroup>

          {/* Role description */}
          <Box
            sx={{
              p: 1.5, mb: 2.5, borderRadius: 2,
              bgcolor: role === 'admin' ? 'primary.50' : 'secondary.50',
              border: '1px solid',
              borderColor: role === 'admin' ? 'primary.200' : 'secondary.200',
            }}
          >
            <Typography variant="caption" color="text.secondary">
              {role === 'admin'
                ? '🔑 Full access: KPI metrics, all charts, analytics, user data table, and reports.'
                : '👤 Limited access: Summary KPIs and personal performance chart.'}
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handleLogin}
            sx={{
              py: 1.5,
              fontWeight: 700,
              fontSize: '1rem',
              background: role === 'admin'
                ? 'linear-gradient(90deg, #3949ab, #1a237e)'
                : 'linear-gradient(90deg, #7b1fa2, #4a148c)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              '&:hover': { opacity: 0.92 },
            }}
          >
            Sign In
          </Button>
        </CardContent>
      </Card>
    </Box>
  )
}
