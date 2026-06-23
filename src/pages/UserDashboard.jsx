import React from 'react'
import {
  Box, Grid, Typography, Card, CardContent, CardHeader,
  LinearProgress, Divider, List, ListItem, ListItemText,
  ListItemIcon, Chip, Paper
} from '@mui/material'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PendingIcon from '@mui/icons-material/Pending'
import StarIcon from '@mui/icons-material/Star'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { useAuth } from '../context/AuthContext'
import KpiCard from '../components/KpiCard'
import { userPerformance } from '../data/mockData'

const myTasks = [
  { label: 'Complete Q2 report', done: true },
  { label: 'Review team feedback', done: true },
  { label: 'Update project timeline', done: false },
  { label: 'Submit expense claims', done: false },
  { label: 'Attend product sync', done: true },
]

const goals = [
  { label: 'Sales Target', value: 78, color: '#3949ab' },
  { label: 'Customer Satisfaction', value: 91, color: '#7b1fa2' },
  { label: 'Task Completion', value: 60, color: '#00897b' },
]

export default function UserDashboard() {
  const { user } = useAuth()

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Hello, {user?.name} 👋
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Your personal dashboard — Monday, 22 June 2026
        </Typography>
      </Box>

      {/* KPI Cards — limited set for User */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6}>
          <KpiCard
            title="My Performance Score"
            value="91 / 100"
            subtitle="August 2026"
            icon={<StarIcon />}
            color="#3949ab"
            trend="up"
            trendValue="+6 pts"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <KpiCard
            title="Tasks Completed"
            value="3 / 5"
            subtitle="This week"
            icon={<TrendingUpIcon />}
            color="#7b1fa2"
            trend="up"
            trendValue="+1 today"
          />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        {/* Performance Chart */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="My Performance Trend"
              subheader="Score over the past 8 months"
              titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
              subheaderTypographyProps={{ variant: 'caption' }}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={userPerformance} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3949ab" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3949ab" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => [v, 'Score']} />
                  <Area
                    type="monotone" dataKey="score" name="Score"
                    stroke="#3949ab" strokeWidth={2.5}
                    fill="url(#scoreGradient)"
                    dot={{ r: 4, fill: '#3949ab' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={5}>
          <Grid container direction="column" spacing={2.5} sx={{ height: '100%' }}>

            {/* Goals Progress */}
            <Grid item>
              <Card>
                <CardHeader
                  title="My Goals"
                  titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
                />
                <CardContent sx={{ pt: 0 }}>
                  {goals.map((g) => (
                    <Box key={g.label} sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2" fontWeight={500}>{g.label}</Typography>
                        <Typography variant="body2" fontWeight={700} color="text.secondary">
                          {g.value}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={g.value}
                        sx={{
                          height: 8, borderRadius: 4,
                          bgcolor: `${g.color}20`,
                          '& .MuiLinearProgress-bar': {
                            bgcolor: g.color,
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>

            {/* Tasks */}
            <Grid item sx={{ flex: 1 }}>
              <Card sx={{ height: '100%' }}>
                <CardHeader
                  title="My Tasks"
                  action={
                    <Chip
                      size="small"
                      label={`${myTasks.filter(t => t.done).length}/${myTasks.length}`}
                      color="primary"
                      sx={{ fontWeight: 700 }}
                    />
                  }
                  titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
                />
                <CardContent sx={{ pt: 0 }}>
                  <List disablePadding dense>
                    {myTasks.map((task, i) => (
                      <React.Fragment key={task.label}>
                        <ListItem disablePadding sx={{ py: 0.75 }}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            {task.done
                              ? <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                              : <PendingIcon sx={{ color: 'warning.main', fontSize: 20 }} />}
                          </ListItemIcon>
                          <ListItemText
                            primary={task.label}
                            primaryTypographyProps={{
                              variant: 'body2',
                              fontWeight: 500,
                              sx: {
                                textDecoration: task.done ? 'line-through' : 'none',
                                color: task.done ? 'text.disabled' : 'text.primary',
                              },
                            }}
                          />
                        </ListItem>
                        {i < myTasks.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  )
}
