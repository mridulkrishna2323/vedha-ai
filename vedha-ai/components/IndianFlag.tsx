import AshokaChakra from './AshokaChakra'

export default function IndianFlag({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = {
    sm: { w: 32, h: 21, chakra: 8 },
    md: { w: 48, h: 32, chakra: 12 },
    lg: { w: 72, h: 48, chakra: 18 },
  }
  const d = dims[size]

  return (
    <div
      style={{ width: d.w, height: d.h, display: 'inline-flex', flexDirection: 'column', borderRadius: 2, overflow: 'hidden', flexShrink: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.4)' }}
    >
      <div style={{ flex: 1, background: '#FF9933' }} />
      <div style={{ flex: 1, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AshokaChakra size={d.chakra} />
      </div>
      <div style={{ flex: 1, background: '#138808' }} />
    </div>
  )
}
