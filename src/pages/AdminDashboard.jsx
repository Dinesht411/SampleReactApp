import React from 'react'
import {
  Box, Grid, Typography, Card, CardContent, CardHeader,
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Chip, Avatar
} from '@mui/material'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import PeopleIcon from '@mui/icons-material/People'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { useAuth } from '../context/AuthContext'
import KpiCard from '../components/KpiCard'
import { monthlyRevenue, weeklyUsers, recentTransactions } from '../data/mockData'

const statusConfig = {
  Completed: { color: 'success', label: 'Completed' },
  Pending: { color: 'warning', label: 'Pending' },
  Failed: { color: 'error', label: 'Failed' },
}

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Welcome back, {user?.name} 👋
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Here's your full admin overview — Monday, 22 June 2026
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <KpiCard
            title="Total Revenue"
            value="$746K"
            subtitle="Year to date"
            icon={<AttachMoneyIcon />}
            color="#3949ab"
            trend="up"
            trendValue="+12.4%"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <KpiCard
            title="Active Users"
            value="11,010"
            subtitle="This week"
            icon={<PeopleIcon />}
            color="#7b1fa2"
            trend="up"
            trendValue="+8.1%"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <KpiCard
            title="Total Orders"
            value="3,284"
            subtitle="This month"
            icon={<ShoppingCartIcon />}
            color="#00897b"
            trend="down"
            trendValue="-2.3%"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <KpiCard
            title="Conversion Rate"
            value="4.67%"
            subtitle="vs 4.12% last month"
            icon={<TrendingUpIcon />}
            color="#f57c00"
            trend="up"
            trendValue="+0.55%"
          />
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Revenue Line Chart */}
        <Grid item xs={12} lg={7}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Revenue vs Target"
              subheader="Monthly performance this year"
              titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
              subheaderTypographyProps={{ variant: 'caption' }}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={monthlyRevenue} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, '']} />
                  <Legend />
                  <Line
                    type="monotone" dataKey="revenue" name="Revenue"
                    stroke="#3949ab" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone" dataKey="target" name="Target"
                    stroke="#e0e0e0" strokeWidth={2} strokeDasharray="5 5" dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Weekly Users Bar Chart */}
        <Grid item xs={12} lg={5}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Weekly Users"
              subheader="Active vs new users"
              titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
              subheaderTypographyProps={{ variant: 'caption' }}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={weeklyUsers} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="active" name="Active Users" fill="#3949ab" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="new" name="New Users" fill="#7b1fa2" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Transactions Table */}
      <Card>
        <CardHeader
          title="Recent Transactions"
          subheader={`${recentTransactions.length} latest entries`}
          titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
          subheaderTypographyProps={{ variant: 'caption' }}
        />
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'grey.50', fontSize: 12 } }}>
                <TableCell>Transaction ID</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="center">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentTransactions.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{ '&:hover': { bgcolor: 'primary.50' }, '& td': { fontSize: 13 } }}
                >
                  <TableCell sx={{ fontFamily: 'monospace', color: 'primary.main', fontWeight: 600 }}>
                    {row.id}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 26, height: 26, fontSize: 11, bgcolor: 'primary.main' }}>
                        {row.user.charAt(0)}
                      </Avatar>
                      {row.user}
                    </Box>
                  </TableCell>
                  <TableCell>{row.category}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    ${row.amount.toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>{row.date}</TableCell>
                  <TableCell align="center">
                    <Chip
                      size="small"
                      label={statusConfig[row.status].label}
                      color={statusConfig[row.status].color}
                      sx={{ fontWeight: 600, fontSize: 11 }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  )
}
