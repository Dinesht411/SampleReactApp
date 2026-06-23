import React, { useState } from 'react'
import {
  Box, Grid, Typography, Card, CardContent, CardHeader,
  ToggleButton, ToggleButtonGroup, Chip
} from '@mui/material'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts'
import { monthlyRevenue, categoryBreakdown } from '../data/mockData'

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  if (percent < 0.08) return null
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function Reports() {
  const [period, setPeriod] = useState('H2')

  const filteredRevenue = period === 'H1'
    ? monthlyRevenue.slice(0, 6)
    : monthlyRevenue.slice(6)

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Reports & Analytics</Typography>
          <Typography variant="body2" color="text.secondary">Deep-dive performance breakdown</Typography>
        </Box>
        <ToggleButtonGroup
          value={period}
          exclusive
          onChange={(_, v) => v && setPeriod(v)}
          size="small"
        >
          <ToggleButton value="H1" sx={{ px: 2.5 }}>H1 2026</ToggleButton>
          <ToggleButton value="H2" sx={{ px: 2.5 }}>H2 2026</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Grid container spacing={2.5}>
        {/* Revenue Bar Chart */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardHeader
              title={`Revenue Breakdown — ${period === 'H1' ? 'Jan–Jun' : 'Jul–Dec'} 2026`}
              subheader="Monthly revenue vs target"
              titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
              subheaderTypographyProps={{ variant: 'caption' }}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredRevenue} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, '']} />
                  <Legend />
                  <Bar dataKey="revenue" name="Revenue" fill="#3949ab" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="target" name="Target" fill="#e8eaf6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Pie */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Sales by Category"
              subheader="Distribution across segments"
              titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
              subheaderTypographyProps={{ variant: 'caption' }}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    dataKey="value"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    labelLine={false}
                    label={renderCustomLabel}
                  >
                    {categoryBreakdown.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, name) => [`${v}%`, name]} />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                {categoryBreakdown.map((item) => (
                  <Chip
                    key={item.category}
                    size="small"
                    label={`${item.category} ${item.value}%`}
                    sx={{
                      bgcolor: `${item.color}20`,
                      color: item.color,
                      fontWeight: 600,
                      fontSize: 11,
                      border: `1px solid ${item.color}40`,
                    }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        {[
          { label: 'Total Revenue (Selected)', value: `$${(filteredRevenue.reduce((s, r) => s + r.revenue, 0) / 1000).toFixed(0)}K`, color: '#3949ab' },
          { label: 'vs Target', value: `${((filteredRevenue.reduce((s, r) => s + r.revenue, 0) / filteredRevenue.reduce((s, r) => s + r.target, 0) - 1) * 100).toFixed(1)}%`, color: '#2e7d32' },
          { label: 'Best Month', value: filteredRevenue.reduce((best, r) => r.revenue > best.revenue ? r : best).month, color: '#7b1fa2' },
        ].map((stat) => (
          <Grid item xs={12} sm={4} key={stat.label}>
            <Card sx={{ textAlign: 'center', py: 1, border: `1px solid ${stat.color}25` }}>
              <CardContent>
                <Typography variant="h4" fontWeight={800} sx={{ color: stat.color }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
