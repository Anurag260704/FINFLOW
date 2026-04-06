export function getChartColors(theme) {
  const isDark = theme === 'dark'
  return {
    grid: isDark ? '#2A2E3B' : '#E2E8F0',
    tick: isDark ? '#6B7280' : '#94A3B8',
    tickAlt: isDark ? '#9CA3AF' : '#64748B',
    dotStroke: isDark ? '#0F1117' : '#FFFFFF',
    heatmapEmpty: isDark ? 'rgba(42, 46, 59, 0.5)' : 'rgba(226, 232, 240, 0.6)',
    gaugeTrack: isDark ? '#2A2E3B' : '#E2E8F0',
  }
}
