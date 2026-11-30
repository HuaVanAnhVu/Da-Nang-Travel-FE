import L from 'leaflet'
import { maplibreGL } from '@maplibre/maplibre-gl-leaflet'
import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'

// Cấu hình Worker cho MapLibre GL theo chuẩn Vite
setWorkerUrl(workerUrl)

// Đảm bảo gắn maplibreGL lên đối tượng Leaflet L nếu có
if (L && !L.maplibreGL) {
    L.maplibreGL = maplibreGL
}

export const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty'

export function createOpenFreeMapLayer(style = OPENFREEMAP_STYLE) {
    return maplibreGL({ style })
}

export { maplibreGL }
export default createOpenFreeMapLayer
