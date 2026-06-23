import React, { useState } from 'react'
import {
  Box, Drawer, AppBar, Toolbar, Typography, IconButton,
  List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Avatar, Divider, Tooltip, Chip, useTheme, useMediaQuery
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardIcon from '@mui/icons-material/Dashboard'
import BarChartIcon from '@mui/icons-material/BarChart'
import LogoutIcon from '@mui/icons-material/Logout'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import PersonIcon from '@mui/icons-material/Person'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const DRAWER_WIDTH = 240

const adminNavItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { label: 'Reports', icon: <BarChartIcon />, path: '/reports' },
]

const userNavItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
]

export default function Layout({ children }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = user?.role === 'admin' ? adminNavItems : userNavItems

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Brand */}
      <Box
        sx={{
          p: 2.5, pb: 2,
          background: 'linear-gradient(135deg, #1a237e 0%, #3949ab 100%)',
          display: 'flex', alignItems: 'center', gap: 1.5,
        }}
      >
        <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 38, height: 38 }}>
          <DashboardIcon sx={{ color: 'white', fontSize: 20 }} />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight={700} color="white" lineHeight={1.2}>
            AppDash
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Analytics Platform
          </Typography>
        </Box>
      </Box>

      {/* User info */}
      <Box sx={{ p: 2, bgcolor: 'grey.50', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            sx={{
              width: 36, height: 36,
              bgcolor: user?.role === 'admin' ? 'primary.main' : 'secondary.main',
              fontSize: 14, fontWeight: 700,
            }}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            <Typography variant="body2" fontWeight={600} noWrap>{user?.name}</Typography>
            <Chip
              size="small"
              label={user?.role === 'admin' ? 'Admin' : 'User'}
              icon={user?.role === 'admin'
                ? <AdminPanelSettingsIcon style={{ fontSize: 12 }} />
                : <PersonIcon style={{ fontSize: 12 }} />}
              color={user?.role === 'admin' ? 'primary' : 'secondary'}
              sx={{ height: 20, fontSize: 10, mt: 0.25 }}
            />
          </Box>
        </Box>
      </Box>

      {/* Nav */}
      <Box sx={{ flex: 1, p: 1.5, overflowY: 'auto' }}>
        <Typography variant="overline" sx={{ px: 1.5, color: 'text.disabled', fontSize: 10 }}>
          Navigation
        </Typography>
        <List disablePadding>
          {navItems.map((item) => {
            const active = location.pathname === item.path
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => { navigate(item.path); isMobile && setMobileOpen(false) }}
                  sx={{
                    borderRadius: 2, px: 1.5,
                    bgcolor: active ? 'primary.main' : 'transparent',
                    color: active ? 'white' : 'text.primary',
                    '&:hover': {
                      bgcolor: active ? 'primary.dark' : 'primary.50',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ variant: 'body2', fontWeight: active ? 700 : 500 }}
                  />
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>
      </Box>

      {/* Logout */}
      <Divider />
      <Box sx={{ p: 1.5 }}>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main' }}>
          <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Sign Out"
            primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
          />
        </ListItemButton>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* AppBar (mobile) */}
      {isMobile && (
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            zIndex: theme.zIndex.drawer + 1,
            background: 'linear-gradient(90deg, #1a237e, #3949ab)',
          }}
        >
          <Toolbar>
            <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 1 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" fontWeight={700}>AppDash</Typography>
            <Box sx={{ flex: 1 }} />
            <Tooltip title="Sign Out">
              <IconButton color="inherit" onClick={handleLogout}>
                <LogoutIcon />
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>
      )}

      {/* Drawer */}
      <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}>
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH, borderRight: 'none' } }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            sx={{
              '& .MuiDrawer-paper': {
                width: DRAWER_WIDTH,
                borderRight: '1px solid rgba(0,0,0,0.08)',
                boxShadow: '2px 0 12px rgba(0,0,0,0.06)',
              },
            }}
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flex: 1,
          p: { xs: 2, md: 3 },
          mt: { xs: '64px', md: 0 },
          maxWidth: '100%',
          overflow: 'hidden',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
