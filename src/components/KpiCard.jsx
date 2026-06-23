import React from 'react'
import { Card, CardContent, Box, Typography, Avatar, Chip } from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'

export default function KpiCard({ title, value, subtitle, icon, color, trend, trendValue }) {
  const isPositive = trend === 'up'

  return (
    <Card
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `1px solid ${color}25`,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: `0 8px 24px ${color}20`,
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: `${color}20`,
              color: color,
              width: 44,
              height: 44,
            }}
          >
            {icon}
          </Avatar>
          <Chip
            size="small"
            icon={isPositive
              ? <TrendingUpIcon style={{ fontSize: 13 }} />
              : <TrendingDownIcon style={{ fontSize: 13 }} />}
            label={trendValue}
            sx={{
              bgcolor: isPositive ? '#e8f5e9' : '#fce4ec',
              color: isPositive ? '#2e7d32' : '#c62828',
              fontWeight: 700,
              fontSize: 11,
              height: 24,
            }}
          />
        </Box>
        <Typography variant="h4" fontWeight={800} color="text.primary" lineHeight={1}>
          {value}
        </Typography>
        <Typography variant="body2" fontWeight={600} color="text.primary" mt={0.5}>
          {title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  )
}
