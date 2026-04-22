'use client'
import { useEffect, useRef } from 'react'

export default function LiveMap() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapRef.current) return

    // dynamically import leaflet to avoid SSR issues
    import('leaflet').then((L) => {
      // fix default marker icons
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      // prevent double map initialization
      if ((mapRef.current as any)._leaflet_id) return

      // center on Agadir, Morocco
      const map = L.map(mapRef.current!, {
        center: [30.4278, -9.5981],
        zoom: 13,
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        scrollWheelZoom: false,
      })

      // dark tile layer from CartoDB
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(map)

      // custom blue pulsing marker icon
      const blueIcon = L.divIcon({
        className: '',
        html: `
          <div style="position:relative;width:20px;height:20px;">
            <div style="
              position:absolute;inset:0;
              background:#2563EB;
              border-radius:50%;
              border:2px solid white;
              z-index:2;
            "></div>
            <div style="
              position:absolute;inset:-6px;
              background:rgba(37,99,235,0.3);
              border-radius:50%;
              animation:ping 1.5s ease-out infinite;
              z-index:1;
            "></div>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      })

      // inject ping keyframe animation
      if (!document.getElementById('leaflet-ping-style')) {
        const style = document.createElement('style')
        style.id = 'leaflet-ping-style'
        style.textContent = `
          @keyframes ping {
            0% { transform: scale(1); opacity: 0.8; }
            100% { transform: scale(3); opacity: 0; }
          }
        `
        document.head.appendChild(style)
      }

      // route points simulating a vehicle moving through Agadir
      const routePoints: [number, number][] = [
        [30.4150, -9.6100],
        [30.4180, -9.6050],
        [30.4220, -9.6000],
        [30.4260, -9.5960],
        [30.4278, -9.5981],
        [30.4310, -9.5950],
        [30.4340, -9.5900],
        [30.4370, -9.5860],
        [30.4350, -9.5810],
        [30.4300, -9.5780],
      ]

      // draw the route line
      const polyline = L.polyline(routePoints, {
        color: '#2563EB',
        weight: 3,
        opacity: 0.8,
        dashArray: '6, 8',
      }).addTo(map)

      // add static markers for stops
      const stopIcon = L.divIcon({
        className: '',
        html: `<div style="width:10px;height:10px;background:#06B6D4;border-radius:50%;border:2px solid white;"></div>`,
        iconSize: [10, 10],
        iconAnchor: [5, 5],
      })

      L.marker([30.4150, -9.6100], { icon: stopIcon }).addTo(map)
      L.marker([30.4300, -9.5780], { icon: stopIcon }).addTo(map)

      // animated vehicle marker moving along the route
      const vehicleMarker = L.marker(routePoints[0], { icon: blueIcon }).addTo(map)

      let currentIndex = 0
      const animateVehicle = () => {
        currentIndex = (currentIndex + 1) % routePoints.length
        vehicleMarker.setLatLng(routePoints[currentIndex])
      }
      const interval = setInterval(animateVehicle, 900)

      // cleanup on unmount
      return () => {
        clearInterval(interval)
        map.remove()
      }
    })
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '1rem', overflow: 'hidden' }}>
      {/* leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      {/* Live tracking badge */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        right: '16px',
        background: 'rgba(10,15,30,0.85)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(37,99,235,0.4)',
        borderRadius: '12px',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        zIndex: 1000,
      }}>
        <div style={{ fontSize: '22px' }}>📍</div>
        <div>
          <div style={{ color: 'white', fontWeight: 700, fontSize: '14px' }}>Live Tracking</div>
          <div style={{ color: '#06B6D4', fontSize: '12px' }}>Précision &lt; 5 mètres</div>
        </div>
      </div>
    </div>
  )
}
